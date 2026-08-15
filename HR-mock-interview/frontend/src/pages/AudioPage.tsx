import React, { useState, useRef, useEffect, useCallback } from "react";
import axios from "axios";
import { AudioReport } from "../types";
import AudioDashboard from "../components/AudioDashboard";

const API = "http://localhost:8000";

const QUESTION_BANK: Record<string, string[]> = {
  HR: [
    "Tell me about yourself.",
    "What are your strengths and weaknesses?",
    "Why should we hire you?",
    "Where do you see yourself in 5 years?",
    "Tell me about a time you failed.",
    "Describe a team project you worked on.",
    "How do you handle pressure?",
    "Why do you want this role?",
  ],
  Behavioral: [
    "Tell me about a time you solved a difficult problem. (Use STAR format)",
    "Tell me about a conflict in a team. (Use STAR format)",
    "Tell me about a time you showed leadership. (Use STAR format)",
    "Tell me about a time you learned something quickly. (Use STAR format)",
  ],
  Technical: [
    "Explain your final-year project.",
    "Explain machine learning to a non-technical person.",
    "Explain a database index.",
    "Explain the difference between supervised and unsupervised learning.",
  ],
};

export default function AudioPage() {
  const [category, setCategory]   = useState("HR");
  const [question, setQuestion]   = useState(QUESTION_BANK["HR"][0]);
  const [recording, setRecording] = useState(false);
  const [status, setStatus]       = useState<"idle" | "recording" | "loading" | "done">("idle");
  const [loadingMsg, setLoadingMsg] = useState("");
  const [report, setReport]       = useState<AudioReport | null>(null);
  const [timer, setTimer]         = useState(0);

  const mediaRef   = useRef<MediaRecorder | null>(null);
  const chunksRef  = useRef<Blob[]>([]);
  const timerRef   = useRef<ReturnType<typeof setInterval> | null>(null);
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef     = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const questions = QUESTION_BANK[category] || [];

  useEffect(() => {
    if (QUESTION_BANK[category]) setQuestion(QUESTION_BANK[category][0]);
  }, [category]);

  const drawWave = useCallback(() => {
    const canvas = canvasRef.current;
    const analyser = analyserRef.current;
    if (!canvas || !analyser) return;
    const ctx = canvas.getContext("2d")!;
    const buf = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteTimeDomainData(buf);
    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#4f46e5";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    const sw = canvas.width / buf.length;
    buf.forEach((v, i) => {
      const y = (v / 128) * (canvas.height / 2);
      i === 0 ? ctx.moveTo(0, y) : ctx.lineTo(i * sw, y);
    });
    ctx.stroke();
    rafRef.current = requestAnimationFrame(drawWave);
  }, []);

  const drawIdle = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#d1d5db";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();
  }, []);

  useEffect(() => { drawIdle(); }, [drawIdle]);

  async function startRecording() {
    chunksRef.current = [];
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mr = new MediaRecorder(stream, { mimeType: "audio/webm" });
    mr.ondataavailable = e => { if (e.data.size > 0) chunksRef.current.push(e.data); };
    mr.onstop = () => submitAudio();
    mr.start();
    mediaRef.current = mr;

    audioCtxRef.current = new AudioContext();
    const src = audioCtxRef.current.createMediaStreamSource(stream);
    const analyser = audioCtxRef.current.createAnalyser();
    analyser.fftSize = 256;
    src.connect(analyser);
    analyserRef.current = analyser;
    drawWave();

    setTimer(0);
    setRecording(true);
    setStatus("recording");
    timerRef.current = setInterval(() => setTimer(t => t + 1), 1000);
  }

  function stopRecording() {
    mediaRef.current?.stop();
    mediaRef.current?.stream.getTracks().forEach(t => t.stop());
    clearInterval(timerRef.current!);
    cancelAnimationFrame(rafRef.current);
    audioCtxRef.current?.close();
    analyserRef.current = null;
    setRecording(false);
    drawIdle();
  }

  async function submitAudio(file?: File) {
    setStatus("loading");
    setLoadingMsg("Uploading audio…");
    const blob = file ?? new Blob(chunksRef.current, { type: "audio/webm" });
    const form = new FormData();
    form.append("file", blob, file?.name ?? "response.webm");
    form.append("question", question);
    try {
      setLoadingMsg("Transcribing with Whisper…");
      const { data } = await axios.post(`${API}/api/audio/upload`, form);
      setReport(data);
      setStatus("done");
    } catch (e: any) {
      setStatus("idle");
      alert("Analysis failed: " + (e.response?.data?.detail ?? e.message));
    }
  }

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) submitAudio(f);
    e.target.value = "";
  }

  function speakQuestion() {
    window.speechSynthesis?.cancel();
    const u = new SpeechSynthesisUtterance(question);
    u.rate = 0.95;
    window.speechSynthesis?.speak(u);
  }

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  if (status === "done" && report) {
    return <AudioDashboard report={report} onReset={() => { setReport(null); setStatus("idle"); }} />;
  }

  return (
    <div className="audio-layout">
      {/* Left panel */}
      <section className="control-panel">
        {/* Step 1 */}
        <div className="glass-card">
          <div className="card-header">
            <span className="step-badge">1</span>
            <h2>Select Question</h2>
          </div>
          <div className="form-group">
            <label>Interview Type</label>
            <select value={category} onChange={e => setCategory(e.target.value)}>
              {Object.keys(QUESTION_BANK).map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Question</label>
            <select value={question} onChange={e => setQuestion(e.target.value)}>
              {questions.map(q => <option key={q} value={q}>{q.length > 55 ? q.slice(0, 55) + "…" : q}</option>)}
            </select>
          </div>
          <button className="btn-outline full-width" onClick={speakQuestion}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
            </svg>
            Ask Question
          </button>
          <div className="question-preview">{question}</div>
        </div>

        {/* Step 2 */}
        <div className="glass-card text-center">
          <div className="card-header">
            <span className="step-badge">2</span>
            <h2>Voice Responder</h2>
          </div>
          <div className="timer">{fmt(timer)}</div>
          <div className="waveform-box">
            <canvas ref={canvasRef} width={300} height={80} style={{ width: "100%", height: "100%" }} />
          </div>
          <div className="rec-controls">
            {!recording
              ? <button className="btn-primary full-width" onClick={startRecording} disabled={status === "loading"}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8"/></svg>
                  Start Recording
                </button>
              : <button className="btn-danger full-width" onClick={stopRecording}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="4" width="16" height="16"/></svg>
                  Stop &amp; Analyze
                </button>
            }
          </div>
          <div className="or-sep"><span>or</span></div>
          <label className="btn-outline full-width" style={{ cursor: "pointer" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Upload Audio File
            <input type="file" accept="audio/*" style={{ display: "none" }} onChange={handleFileUpload} />
          </label>
          {status === "recording" && <p className="hint recording-pulse">Recording in progress…</p>}
          {status === "idle"      && <p className="hint">Click Start to record your answer.</p>}
        </div>
      </section>

      {/* Right panel */}
      <section className="results-area">
        {status === "idle" && (
          <div className="glass-card welcome-card">
            <div className="welcome-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>
              </svg>
            </div>
            <h2>Interview Feedback Room</h2>
            <p>Select a question, record your response, and get a full AI-powered speech analytics report.</p>
            <div className="feature-pills">
              {["Whisper Speech-to-Text", "Speaking Speed WPM", "Pause Analysis", "LLM Answer Quality", "STAR Framework Check", "Filler Word Detection"].map(f => (
                <span key={f} className="pill">{f}</span>
              ))}
            </div>
          </div>
        )}
        {status === "loading" && (
          <div className="glass-card welcome-card">
            <div className="spinner-wrap"><div className="spinner" /></div>
            <h2>Analyzing Audio…</h2>
            <p className="hint">{loadingMsg}</p>
          </div>
        )}
      </section>
    </div>
  );
}
