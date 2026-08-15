import React, { useState, useRef, useEffect, useCallback } from "react";
import axios from "axios";
import Webcam from "react-webcam";
import { QuestionAnswer, SessionSummary, LLMConfig, LLMProvider } from "../types";
import CombinedReport from "../components/CombinedReport";
import { Lightbulb, Eye } from "lucide-react";

const API = "http://localhost:8000";

type Phase = "setup" | "ready" | "recording" | "analyzing" | "result" | "finished";
type QuestionMode = "bank" | "custom" | "llm";

const CATEGORIES = ["HR", "Behavioral", "Technical", "HR Freshers"];

const CATEGORY_SIZES: Record<string, number> = {
  "HR": 8,
  "Behavioral": 5,
  "Technical": 5,
  "HR Freshers": 25
};

const PROVIDER_MODELS: Record<LLMProvider, string[]> = {
  auto:      [],
  openai:    ["gpt-4o-mini", "gpt-4o", "gpt-3.5-turbo"],
  groq:      ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "mixtral-8x7b-32768"],
  gemini:    ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-2.0-flash"],
  anthropic: ["claude-3-haiku-20240307", "claude-3-5-sonnet-20241022"],
  ollama:    ["llama3", "mistral", "phi3", "gemma2"],
};

const DEFAULT_LLM: LLMConfig = { provider: "auto", api_key: "", model: "", base_url: "" };

export default function MockInterview() {
  const [phase, setPhase]           = useState<Phase>("setup");
  const [category, setCategory]     = useState("HR");
  const [count, setCount]           = useState(5);
  const [qMode, setQMode]           = useState<QuestionMode>("bank");
  const [customText, setCustomText] = useState("");
  const [llmTopic, setLlmTopic]     = useState("");
  const [llmDiff, setLlmDiff]       = useState("medium");
  const [llmConfig, setLlmConfig]   = useState<LLMConfig>(DEFAULT_LLM);
  const [showLLMPanel, setShowLLMPanel] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [generatedQs, setGeneratedQs] = useState<string[]>([]);

  const [sessionId, setSessionId]   = useState("");
  const [questions, setQuestions]   = useState<string[]>([]);
  const [qIndex, setQIndex]         = useState(0);
  const [timer, setTimer]           = useState(0);
  const [statusMsg, setStatusMsg]   = useState("");
  const [answers, setAnswers]       = useState<Record<number, QuestionAnswer>>({});
  const [currentResult, setCurrentResult] = useState<QuestionAnswer | null>(null);
  const [summary, setSummary]       = useState<SessionSummary | null>(null);
  const [camReady, setCamReady]     = useState(false);

  // TTS
  const [ttsVoice, setTtsVoice]     = useState("af_heart");
  const [voices, setVoices]         = useState<{id:string;name:string}[]>([]);
  const [ttsLoading, setTtsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const webcamRef = useRef<Webcam>(null);
  const mediaRef  = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef  = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    axios.get(`${API}/api/tts/voices`).then(r => setVoices(r.data)).catch(() => {});
  }, []);

  const speak = useCallback(async (text: string) => {
    setTtsLoading(true);
    try {
      const resp = await axios.post(`${API}/api/tts/speak`,
        { text, voice: ttsVoice, speed: 1.0 },
        { responseType: "blob" }
      );
      const url = URL.createObjectURL(resp.data);
      if (audioRef.current) {
        audioRef.current.pause();
        URL.revokeObjectURL(audioRef.current.src);
      }
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.play();
    } catch {
      window.speechSynthesis?.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.92;
      window.speechSynthesis?.speak(u);
    } finally {
      setTtsLoading(false);
    }
  }, [ttsVoice]);

  useEffect(() => {
    if (phase === "recording") {
      setTimer(0);
      timerRef.current = setInterval(() => setTimer(t => t + 1), 1000);
    } else {
      clearInterval(timerRef.current!);
    }
    return () => clearInterval(timerRef.current!);
  }, [phase]);

  async function generateQuestions() {
    if (!llmTopic.trim()) return;
    setGenerating(true);
    try {
      const { data } = await axios.post(`${API}/api/interview/generate`, {
        topic: llmTopic, count, difficulty: llmDiff, llm_config: llmConfig,
      });
      setGeneratedQs(data.questions);
    } catch (e: any) {
      alert("Generation failed: " + (e.response?.data?.detail ?? e.message));
    } finally {
      setGenerating(false);
    }
  }

  function parseCustomQuestions(): string[] {
    return customText.split("\n").map(s => s.trim()).filter(s => s.length > 5).slice(0, 10);
  }

  async function startSession() {
    let custom_questions: string[] = [];
    if (qMode === "custom")   custom_questions = parseCustomQuestions();
    if (qMode === "llm")      custom_questions = generatedQs;

    const { data } = await axios.post(`${API}/api/interview/start`, {
      category, count,
      custom_questions,
      llm_config: llmConfig.provider !== "auto" || llmConfig.api_key ? llmConfig : null,
    });
    setSessionId(data.session_id);
    setQuestions(data.questions);
    setQIndex(0);
    setAnswers({});
    setPhase("ready");
    speak(data.questions[0]);
  }

  function startRecording() {
    chunksRef.current = [];
    const stream = (webcamRef.current?.video as HTMLVideoElement)?.srcObject as MediaStream;
    if (!stream) return;
    const mr = new MediaRecorder(stream, { mimeType: "video/webm;codecs=vp8,opus" });
    mr.ondataavailable = e => { if (e.data.size > 0) chunksRef.current.push(e.data); };
    mr.onstop = () => submitAnswer();
    mr.start();
    mediaRef.current = mr;
    setPhase("recording");
  }

  function stopRecording() { mediaRef.current?.stop(); }

  async function submitAnswer() {
    setPhase("analyzing");
    setStatusMsg("Uploading recording…");
    const blob = new Blob(chunksRef.current, { type: "video/webm" });
    const form = new FormData();
    form.append("file", blob, "answer.webm");
    form.append("session_id", sessionId);
    form.append("q_index", String(qIndex));
    try {
      const { data: sub } = await axios.post(`${API}/api/interview/submit`, form);
      let result: QuestionAnswer | null = null;
      while (!result) {
        await new Promise(r => setTimeout(r, 2500));
        const { data: job } = await axios.get(`${API}/api/interview/status/${sub.job_id}`);
        if (job.status === "done")  { result = job.result; }
        if (job.status === "error") { throw new Error(job.detail); }
        setStatusMsg(`Analyzing… (${job.status})`);
      }
      const updated = { ...answers, [qIndex]: result! };
      setAnswers(updated);
      setCurrentResult(result);
      setPhase("result");
    } catch (e: any) {
      setPhase("ready");
      alert("Analysis failed: " + e.message);
    }
  }

  async function nextQuestion() {
    const next = qIndex + 1;
    if (next >= questions.length) {
      await axios.post(`${API}/api/interview/finish/${sessionId}`).catch(() => {});
      const { data } = await axios.get(`${API}/api/interview/session/${sessionId}`);
      setSummary(data.summary);
      setPhase("finished");
    } else {
      setQIndex(next);
      setCurrentResult(null);
      setPhase("ready");
      speak(questions[next]);
    }
  }

  function retryQuestion() {
    setCurrentResult(null);
    setPhase("ready");
    speak(questions[qIndex]);
  }

  // Live Answer Hints helper for candidate guidance
  const getLiveHints = (question: string) => {
    const qLower = (question || "").toLowerCase();
    if (qLower.includes("outage") || qLower.includes("pressure") || qLower.includes("crisis")) {
      return {
        whatToSay: [
          "Situation: State the system outage scope (e.g., 40% users affected).",
          "Task: Explain your responsibility as incident response lead.",
          "Action: Detail debugging steps, hotfix deployment, & team comms.",
          "Result: End with exact resolution time (e.g. 14 mins) & post-mortem doc.",
        ],
        whatToDo: [
          "Maintain direct eye contact with the camera lens.",
          "Speak at a steady cadence (130-150 WPM).",
          "Keep posture centered and shoulders level.",
          "Take a 1-sec breath before starting the Action phase.",
        ],
      };
    } else if (qLower.includes("weakness") || qLower.includes("improve") || qLower.includes("failure")) {
      return {
        whatToSay: [
          "Situation: Pick a genuine past weakness (e.g., over-committing scope).",
          "Task: Explain how it affected your sprint deliverables or stress.",
          "Action: Explain concrete steps taken (e.g., capacity buffers).",
          "Result: Quantify improvement (e.g. 94% sprint delivery rate).",
        ],
        whatToDo: [
          "Avoid looking down or shifting gaze away.",
          "Maintain calm vocal tone without nervous speedup.",
          "Smile naturally when sharing lessons learned.",
        ],
      };
    } else {
      return {
        whatToSay: [
          "Situation: Give 1-2 sentences of clear project background.",
          "Task: Define your specific goal or ownership metric.",
          "Action: Highlight your individual contribution & tools used.",
          "Result: End with quantifiable impact or key takeaways.",
        ],
        whatToDo: [
          "Look directly at the webcam lens.",
          "Keep posture upright and steady.",
          "Pace speech evenly at ~140 WPM.",
        ],
      };
    }
  };

  const fmt = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const scoreColor = (s: number) =>
    s >= 75 ? "var(--success)" : s >= 50 ? "var(--warning)" : "var(--danger)";

  // ── FINISHED ─────────────────────────────────────────────────────────────
  if (phase === "finished" && summary) {
    return (
      <CombinedReport
        summary={summary} answers={answers} questions={questions}
        onRestart={() => { setPhase("setup"); setSummary(null); setAnswers({}); }}
      />
    );
  }

  // ── SETUP ────────────────────────────────────────────────────────────────
  if (phase === "setup") {
    return (
      <div className="interview-setup">
        <div className="glass-card setup-card">
          <div className="setup-hero">
            <div className="setup-icon">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="3" width="20" height="14" rx="2"/>
                <path d="M8 21h8M12 17v4"/><circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <h2>Mock Interview</h2>
            <p>Answer questions on camera — get combined video + speech analysis per question and a full session report.</p>
          </div>

          {/* Question source tabs */}
          <div className="form-group">
            <label>Question Source</label>
            <div className="q-mode-tabs">
              {(["bank","custom","llm"] as QuestionMode[]).map(m => (
                <button key={m} className={`q-mode-tab ${qMode === m ? "active" : ""}`} onClick={() => setQMode(m)}>
                  {m === "bank" ? "Question Bank" : m === "custom" ? "Custom" : "AI Generate"}
                </button>
              ))}
            </div>
          </div>

          {/* Bank mode */}
          {qMode === "bank" && (
            <>
              <div className="form-group">
                <label>Category</label>
                <div className="category-pills">
                  {CATEGORIES.map(c => (
                    <button key={c} className={`category-pill ${category === c ? "active" : ""}`}
                      onClick={() => {
                        setCategory(c);
                        const maxVal = CATEGORY_SIZES[c] ?? 8;
                        if (count > maxVal) {
                          setCount(maxVal);
                        }
                      }}>{c}</button>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label>Questions: <strong>{count}</strong></label>
                <input type="range" min={1} max={CATEGORY_SIZES[category] ?? 8} value={count}
                  onChange={e => setCount(+e.target.value)} className="range-slider"/>
                <div className="range-labels"><span>1</span><span>{CATEGORY_SIZES[category] ?? 8}</span></div>
              </div>
            </>
          )}

          {/* Custom mode */}
          {qMode === "custom" && (
            <div className="form-group">
              <label>Enter questions (one per line)</label>
              <textarea
                className="custom-q-textarea"
                rows={6}
                placeholder={"Tell me about yourself.\nWhat is your greatest strength?\nDescribe a challenging project…"}
                value={customText}
                onChange={e => setCustomText(e.target.value)}
              />
              <div className="custom-q-actions">
                <span className="hint">{parseCustomQuestions().length} question(s) detected</span>
                <label className="btn-outline" style={{ cursor: "pointer", fontSize: 12, padding: "6px 12px" }}>
                  Upload .txt
                  <input type="file" accept=".txt" style={{ display: "none" }} onChange={e => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    const reader = new FileReader();
                    reader.onload = ev => setCustomText(ev.target?.result as string ?? "");
                    reader.readAsText(f);
                    e.target.value = "";
                  }}/>
                </label>
              </div>
            </div>
          )}

          {/* LLM generate mode */}
          {qMode === "llm" && (
            <div>
              <div className="form-group">
                <label>Topic / Role</label>
                <input className="text-input" type="text" placeholder="e.g. React developer, Data Scientist, Product Manager"
                  value={llmTopic} onChange={e => setLlmTopic(e.target.value)}/>
              </div>
              <div className="form-group" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label>Count</label>
                  <input type="range" min={1} max={8} value={count}
                    onChange={e => setCount(+e.target.value)} className="range-slider"/>
                  <div className="range-labels"><span>1</span><span>8 ({count})</span></div>
                </div>
                <div>
                  <label>Difficulty</label>
                  <select value={llmDiff} onChange={e => setLlmDiff(e.target.value)}>
                    {["easy","medium","hard"].map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              <LLMConfigPanel config={llmConfig} onChange={setLlmConfig} />
              <button className="btn-outline full-width" onClick={generateQuestions} disabled={generating || !llmTopic.trim()}>
                {generating ? <><div className="spinner" style={{width:14,height:14,borderWidth:2}}/> Generating…</> : "Generate Questions"}
              </button>
              {generatedQs.length > 0 && (
                <div className="generated-qs">
                  {generatedQs.map((q, i) => (
                    <div key={i} className="generated-q-row">
                      <span className="q-num-badge">Q{i+1}</span>
                      <span>{q}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* LLM config toggle for bank/custom modes */}
          {qMode !== "llm" && (
            <div style={{ marginTop: 8 }}>
              <button className="btn-outline full-width" style={{ fontSize: 12 }}
                onClick={() => setShowLLMPanel(v => !v)}>
                LLM Config (for answer scoring) {showLLMPanel ? "▲" : "▼"}
              </button>
              {showLLMPanel && <LLMConfigPanel config={llmConfig} onChange={setLlmConfig} />}
            </div>
          )}

          {/* TTS voice selector */}
          {voices.length > 0 && (
            <div className="form-group" style={{ marginTop: 16 }}>
              <label>AI Voice (Kokoro TTS)</label>
              <select value={ttsVoice} onChange={e => setTtsVoice(e.target.value)}>
                {voices.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
              </select>
            </div>
          )}

          <button className="btn-primary full-width" style={{ marginTop: 20 }}
            onClick={startSession}
            disabled={qMode === "llm" && generatedQs.length === 0}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            Start Interview
          </button>
        </div>
      </div>
    );
  }

  // ── INTERVIEW ROOM ────────────────────────────────────────────────────────
  const isRecording = phase === "recording";
  const isAnalyzing = phase === "analyzing";
  const isResult    = phase === "result";
  const isReady     = phase === "ready";
  const activeHints = getLiveHints(questions[qIndex]);

  return (
    <div className="interview-room">
      <div className="cam-panel">
        <div className={`cam-frame ${isRecording ? "recording-border" : ""}`}>
          <Webcam ref={webcamRef} audio={true} muted={true} width="100%"
            style={{ borderRadius: 12, display: "block" }}
            onUserMedia={() => setCamReady(true)}
            videoConstraints={{ facingMode: "user", width: 640, height: 480 }}
          />
          {isRecording && (
            <div className="rec-badge"><span className="rec-dot"/>REC {fmt(timer)}</div>
          )}
          {!camReady && (
            <div className="cam-placeholder">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5">
                <path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>
              </svg>
              <p>Waiting for camera…</p>
            </div>
          )}
        </div>

        <div className="cam-controls">
          {isReady && (
            <button className="btn-primary full-width" onClick={startRecording} disabled={!camReady}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8"/></svg>
              Start Answering
            </button>
          )}
          {isRecording && (
            <button className="btn-danger full-width" onClick={stopRecording}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="4" width="16" height="16"/></svg>
              Stop &amp; Submit
            </button>
          )}
          {isAnalyzing && (
            <div className="analyzing-row"><div className="spinner"/><span>{statusMsg}</span></div>
          )}
          {isResult && (
            <div className="result-actions">
              <button className="btn-outline" onClick={retryQuestion}>↩ Retry</button>
              <button className="btn-primary" onClick={nextQuestion}>
                {qIndex + 1 < questions.length ? "Next Question →" : "View Full Report →"}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="question-panel">
        <div className="q-progress-bar">
          <div className="q-progress-fill" style={{ width: `${((qIndex + 1) / questions.length) * 100}%` }}/>
        </div>
        <div className="q-progress-label">Question {qIndex + 1} of {questions.length} · {category}</div>

        <div className={`glass-card question-card ${isRecording ? "active-question" : ""}`}>
          <div className="q-number">Q{qIndex + 1}</div>
          <p className="q-text">{questions[qIndex]}</p>
          {isReady && (
            <button className="btn-outline q-speak-btn" onClick={() => speak(questions[qIndex])} disabled={ttsLoading}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
              </svg>
              {ttsLoading ? "Speaking…" : "Read Aloud"}
            </button>
          )}
        </div>

        {/* LIVE REAL-TIME ANSWER HINTS & DELIVERY GUIDELINES */}
        {(isReady || isRecording) && (
          <div
            className="glass-card"
            style={{
              padding: "1.25rem",
              borderRadius: "16px",
              background: "rgba(15, 23, 42, 0.85)",
              border: "1px solid rgba(99, 102, 241, 0.3)",
              display: "flex",
              flexDirection: "column",
              gap: "1.25rem",
            }}
          >
            {/* What to Say Hints (STAR Framework) */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontFamily: "var(--font-h)", fontSize: "0.92rem", fontWeight: 800, color: "#00f2fe", marginBottom: "8px" }}>
                <Lightbulb size={16} />
                <span>LIVE HINTS: WHAT TO SAY (STAR FORMAT)</span>
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.82rem", color: "#e2e8f0" }}>
                {activeHints.whatToSay.map((hint, idx) => (
                  <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "6px" }}>
                    <span style={{ color: "#00f2fe", fontWeight: 800 }}>•</span>
                    <span>{hint}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What to Do Hints (Body Language & Voice) */}
            <div style={{ paddingTop: "0.75rem", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontFamily: "var(--font-h)", fontSize: "0.92rem", fontWeight: 800, color: "#a855f7", marginBottom: "8px" }}>
                <Eye size={16} />
                <span>DELIVERY HINTS: WHAT TO DO</span>
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.82rem", color: "#e2e8f0" }}>
                {activeHints.whatToDo.map((hint, idx) => (
                  <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "6px" }}>
                    <span style={{ color: "#a855f7", fontWeight: 800 }}>•</span>
                    <span>{hint}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {isResult && currentResult && (
          <div className="quick-result glass-card">
            <div className="qr-header">
              <span className="qr-title">Question {qIndex + 1} Result</span>
              <span className="qr-score" style={{ color: scoreColor(currentResult.combined_score) }}>
                {currentResult.combined_score}/100
              </span>
            </div>
            <div className="qr-scores">
              <div className="qr-score-item">
                <span>Video</span>
                <strong style={{ color: scoreColor(currentResult.video_score) }}>{currentResult.video_score}</strong>
              </div>
              <div className="qr-score-item">
                <span>Audio</span>
                <strong style={{ color: scoreColor(currentResult.audio_score) }}>{currentResult.audio_score}</strong>
              </div>
              <div className="qr-score-item">
                <span>Readiness</span>
                <strong>{currentResult.audio?.scores?.interview_readiness ?? "—"}</strong>
              </div>
            </div>
            {currentResult.audio?.suggestions?.length > 0 && (
              <div className="qr-tip">{currentResult.audio.suggestions[0]}</div>
            )}
          </div>
        )}

        {Object.keys(answers).length > 0 && (
          <div className="prev-answers glass-card">
            <p className="tips-title">Completed</p>
            {Object.entries(answers).map(([qi, ans]) => (
              <div key={qi} className="prev-row">
                <span className="prev-q">Q{+qi + 1}</span>
                <span className="prev-text">{questions[+qi]?.slice(0, 45)}…</span>
                <span className="prev-score" style={{ color: scoreColor(ans.combined_score) }}>{ans.combined_score}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── LLM Config Panel ──────────────────────────────────────────────────────
function LLMConfigPanel({ config, onChange }: { config: LLMConfig; onChange: (c: LLMConfig) => void }) {
  const providers: LLMProvider[] = ["auto", "openai", "groq", "gemini", "anthropic", "ollama"];
  const models = PROVIDER_MODELS[config.provider] ?? [];

  return (
    <div className="llm-config-panel">
      <div className="llm-config-grid">
        <div className="form-group">
          <label>Provider</label>
          <select value={config.provider}
            onChange={e => onChange({ ...config, provider: e.target.value as LLMProvider, model: "" })}>
            {providers.map(p => <option key={p} value={p}>{p === "auto" ? "Auto (from .env)" : p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
          </select>
        </div>
        {config.provider !== "auto" && (
          <div className="form-group">
            <label>API Key</label>
            <input className="text-input" type="password" placeholder="sk-... / gsk_... / AIza..."
              value={config.api_key} onChange={e => onChange({ ...config, api_key: e.target.value })}/>
          </div>
        )}
        {models.length > 0 && (
          <div className="form-group">
            <label>Model</label>
            <select value={config.model} onChange={e => onChange({ ...config, model: e.target.value })}>
              <option value="">Default</option>
              {models.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
        )}
        {config.provider === "ollama" && (
          <div className="form-group">
            <label>Base URL</label>
            <input className="text-input" type="text" placeholder="http://localhost:11434/v1"
              value={config.base_url} onChange={e => onChange({ ...config, base_url: e.target.value })}/>
          </div>
        )}
      </div>
    </div>
  );
}
