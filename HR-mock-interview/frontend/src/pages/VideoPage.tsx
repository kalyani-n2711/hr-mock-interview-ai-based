import React, { useState, useRef } from "react";
import Webcam from "react-webcam";
import axios from "axios";
import { VideoReport } from "../types";
import VideoDashboard from "../components/VideoDashboard";

const API = "http://localhost:8000";

export default function VideoPage() {
  const [mode, setMode]       = useState<"upload" | "webcam">("upload");
  const [status, setStatus]   = useState<"idle" | "recording" | "uploading" | "processing" | "done">("idle");
  const [statusMsg, setStatusMsg] = useState("");
  const [report, setReport]   = useState<VideoReport | null>(null);
  const [recording, setRecording] = useState(false);

  const webcamRef  = useRef<Webcam>(null);
  const mediaRef   = useRef<MediaRecorder | null>(null);
  const chunksRef  = useRef<Blob[]>([]);

  async function processFile(file: File) {
    setStatus("uploading");
    setStatusMsg("Uploading video…");
    const form = new FormData();
    form.append("file", file);
    const { data: up } = await axios.post(`${API}/api/video/upload`, form);

    setStatus("processing");
    setStatusMsg("Running CV pipeline (face mesh, pose, hands)…");
    await axios.post(`${API}/api/video/analyze`, { file_id: up.file_id });

    let report: VideoReport | null = null;
    while (!report) {
      await new Promise(r => setTimeout(r, 2500));
      const { data } = await axios.get(`${API}/api/video/status/${up.file_id}`);
      if (data.status === "done")   { report = data.report; }
      if (data.status === "error")  { throw new Error(data.detail); }
      setStatusMsg(`Processing… (${data.status})`);
    }
    setReport(report);
    setStatus("done");
  }

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) processFile(f).catch(err => { setStatus("idle"); alert("Error: " + err.message); });
  }

  function startRecording() {
    chunksRef.current = [];
    const stream = (webcamRef.current?.video as HTMLVideoElement)?.srcObject as MediaStream;
    if (!stream) return;
    const mr = new MediaRecorder(stream, { mimeType: "video/webm" });
    mr.ondataavailable = e => chunksRef.current.push(e.data);
    mr.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "video/webm" });
      processFile(new File([blob], "recording.webm")).catch(err => { setStatus("idle"); alert("Error: " + err.message); });
    };
    mr.start();
    mediaRef.current = mr;
    setRecording(true);
    setStatus("recording");
  }

  function stopRecording() {
    mediaRef.current?.stop();
    setRecording(false);
  }

  if (status === "done" && report) {
    return <VideoDashboard report={report} onReset={() => { setReport(null); setStatus("idle"); }} />;
  }

  const busy = status === "uploading" || status === "processing";

  return (
    <div className="video-upload-layout">
      <div className="glass-card" style={{ maxWidth: 600, margin: "0 auto" }}>
        <div className="card-header">
          <span className="step-badge">1</span>
          <h2>Video Interview Analysis</h2>
        </div>

        <div className="mode-toggle">
          <button className={`toggle-btn ${mode === "upload" ? "active" : ""}`} onClick={() => setMode("upload")}>
            📁 Upload Video
          </button>
          <button className={`toggle-btn ${mode === "webcam" ? "active" : ""}`} onClick={() => setMode("webcam")}>
            📷 Record Webcam
          </button>
        </div>

        {mode === "upload" && (
          <div className="drop-zone">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5">
              <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
            </svg>
            <p>Upload your interview video</p>
            <small>MP4, AVI, MOV, MKV, WebM — up to 500 MB</small>
            <label className="btn-primary" style={{ cursor: "pointer", marginTop: 16 }}>
              Choose File
              <input type="file" accept="video/*" style={{ display: "none" }} onChange={onFileChange} disabled={busy} />
            </label>
          </div>
        )}

        {mode === "webcam" && (
          <div className="webcam-wrap">
            <Webcam ref={webcamRef} audio={false} width="100%" style={{ borderRadius: 8 }} />
            <div style={{ marginTop: 12 }}>
              {!recording
                ? <button className="btn-primary full-width" onClick={startRecording} disabled={busy}>⏺ Start Recording</button>
                : <button className="btn-danger full-width" onClick={stopRecording}>⏹ Stop &amp; Analyze</button>
              }
            </div>
          </div>
        )}

        {busy && (
          <div className="loading-row">
            <div className="spinner" />
            <span>{statusMsg}</span>
          </div>
        )}
      </div>

      {status === "idle" && (
        <div className="glass-card welcome-card" style={{ maxWidth: 600, margin: "24px auto 0" }}>
          <div className="welcome-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
            </svg>
          </div>
          <h2>Body Language Analyzer</h2>
          <p>Upload or record a video to get a full visual analysis with annotated preview.</p>
          <div className="feature-pills">
            {["Face Mesh Overlay", "Eye Contact %", "Head Pose Angles", "Posture Detection", "Hand Gesture Tracking", "Body Stability", "Timeline Events"].map(f => (
              <span key={f} className="pill">{f}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
