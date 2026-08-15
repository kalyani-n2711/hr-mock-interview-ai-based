// ── Audio / Speech types ──────────────────────────────────────────────────
export interface AudioMetrics {
  duration_sec: number;
  word_count: number;
  wpm: number;
  pauses_count: number;
  long_pauses: number;
  average_pause_sec: number;
  total_pause_time: number;
  fillers_count: number;
  filler_percentage: number;
  most_frequent_filler: string;
  clarity_percentage: number;
  voice_pitch: string;
  voice_volume: string;
  voice_energy: string;
  voice_confidence: number;
}

export interface AudioScores {
  overall_score: number;
  interview_readiness: string;
  answer_quality: number;
  speech_delivery: number;
  language_quality: number;
  communication_effectiveness: number;
  relevance: number;
  structure: number;
  clarity: number;
  professionalism: number;
  examples: number;
  confidence: number;
  conciseness: number;
  grammar: number;
  vocabulary: number;
}

export interface StarAnalysis {
  is_behavioral: boolean;
  situation: boolean;
  situation_feedback: string;
  task: boolean;
  task_feedback: string;
  action: boolean;
  action_feedback: string;
  result: boolean;
  result_feedback: string;
}

export interface UnclearWord {
  word: string;
  confidence: number;
}

export interface AudioReport {
  question: string;
  transcript: string;
  metrics: AudioMetrics;
  scores: AudioScores;
  level_info: { level: string; meaning: string };
  strengths: string[];
  suggestions: string[];
  recommendations: string[];
  next_practice_steps: string[];
  star_analysis: StarAnalysis;
  unclear_words: UnclearWord[];
  filler_counts: Record<string, number>;
}

// ── Video / Visual types ──────────────────────────────────────────────────
export interface TimelineEntry {
  t: number;
  eye: string;
  at_camera: boolean;
  yaw: number;
  pitch: number;
  posture: string;
  movement: number;
  gesture: string;
  expression: string;
  brightness: number;
  blur_score: number;
}

export interface VideoEvent {
  type: string;
  start: number;
  end: number;
  duration: number;
  label: string;
  direction?: string;
}

export interface VideoReport {
  report_id: string;
  scores: Record<string, number>;
  recommendations: string[];
  generated_at: string;
  timeline: TimelineEntry[];
  events: VideoEvent[];
}

// ── LLM config ──────────────────────────────────────────────────────────────
export type LLMProvider = "openai" | "groq" | "gemini" | "anthropic" | "ollama" | "auto";

export interface LLMConfig {
  provider: LLMProvider;
  api_key: string;
  model: string;
  base_url: string;
}

// ── Combined Mock Interview types ─────────────────────────────────────────
export interface QuestionAnswer {
  question: string;
  video: VideoReport;
  audio: AudioReport;
  combined_score: number;
  video_score: number;
  audio_score: number;
}

export interface SessionSummary {
  overall_avg: number;
  video_avg: number;
  audio_avg: number;
  questions_done: number;
  questions_total: number;
  per_question: {
    index: number;
    question: string;
    combined_score: number;
    video_score: number;
    audio_score: number;
  }[];
}

export interface InterviewSession {
  session_id: string;
  category: string;
  questions: string[];
  answers: Record<number, QuestionAnswer>;
  job_ids: Record<number, string>;
  status: string;
  summary: SessionSummary | null;
}

export interface HistorySession {
  session_id: string;
  category: string;
  started_at: string;
  completed_at: string;
  status: string;
  summary: SessionSummary | null;
}
