import sys
import os
import pptx
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

def create_presentation():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    # Design Constants - Professional Clean Theme
    FONT_FAMILY = "Times New Roman"
    COLOR_BLACK = RGBColor(0, 0, 0)
    COLOR_DARK_TEXT = RGBColor(26, 26, 26)
    COLOR_MID_GRAY = RGBColor(80, 80, 80)
    COLOR_LIGHT_BG = RGBColor(245, 247, 250)
    COLOR_BOX_BG = RGBColor(250, 250, 250)
    COLOR_BOX_BORDER = RGBColor(120, 120, 120)
    COLOR_WHITE = RGBColor(255, 255, 255)
    COLOR_ACCENT_BG = RGBColor(235, 240, 248)
    COLOR_ACCENT_BORDER = RGBColor(70, 100, 150)

    blank_layout = prs.slide_layouts[6] # completely blank layout

    def add_blank_slide():
        slide = prs.slides.add_slide(blank_layout)
        background = slide.background
        fill = background.fill
        fill.solid()
        fill.fore_color.rgb = COLOR_WHITE
        return slide

    def add_header(slide, title_text, slide_num=None):
        tb = slide.shapes.add_textbox(Inches(0.8), Inches(0.4), Inches(11.733), Inches(0.8))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_left = tf.margin_top = tf.margin_right = tf.margin_bottom = 0
        p = tf.paragraphs[0]
        p.text = title_text
        p.font.name = FONT_FAMILY
        p.font.size = Pt(24)
        p.font.bold = True
        p.font.color.rgb = COLOR_DARK_TEXT
        
        # Bottom separator line
        shape = slide.shapes.add_shape(
            MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.15), Inches(11.733), Inches(0.02)
        )
        shape.fill.solid()
        shape.fill.fore_color.rgb = COLOR_MID_GRAY
        shape.line.color.rgb = COLOR_MID_GRAY

        # Slide Number Footer
        if slide_num is not None:
            ftb = slide.shapes.add_textbox(Inches(10.5), Inches(7.0), Inches(2.0), Inches(0.3))
            ftf = ftb.text_frame
            fp = ftf.paragraphs[0]
            fp.alignment = PP_ALIGN.RIGHT
            fp.text = f"MockMate AI | Slide {slide_num}"
            fp.font.name = FONT_FAMILY
            fp.font.size = Pt(11)
            fp.font.color.rgb = COLOR_MID_GRAY

    def set_speaker_notes(slide, notes_text):
        notes_slide = slide.notes_slide
        tf = notes_slide.notes_text_frame
        tf.text = notes_text

    # ==========================================
    # COVER SLIDE
    # ==========================================
    cover_slide = add_blank_slide()
    outer_box = cover_slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.6), Inches(0.5), Inches(12.133), Inches(6.5))
    outer_box.fill.background()
    outer_box.line.color.rgb = COLOR_MID_GRAY
    outer_box.line.width = Pt(1.5)

    tb1 = cover_slide.shapes.add_textbox(Inches(1.0), Inches(0.8), Inches(11.333), Inches(1.4))
    tf1 = tb1.text_frame
    tf1.word_wrap = True
    p1 = tf1.paragraphs[0]
    p1.alignment = PP_ALIGN.CENTER
    p1.text = "MockMate AI — AI Interview Coach"
    p1.font.name = FONT_FAMILY
    p1.font.size = Pt(32)
    p1.font.bold = True
    p1.font.color.rgb = COLOR_BLACK

    p1_sub = tf1.add_paragraph()
    p1_sub.alignment = PP_ALIGN.CENTER
    p1_sub.text = "Audio-Video Mock Interview Analyzer for Students & Job Seekers"
    p1_sub.font.name = FONT_FAMILY
    p1_sub.font.size = Pt(20)
    p1_sub.font.italic = True
    p1_sub.font.color.rgb = COLOR_MID_GRAY
    p1_sub.space_before = Pt(6)

    tb_det = cover_slide.shapes.add_textbox(Inches(1.2), Inches(2.4), Inches(10.933), Inches(4.3))
    tfd = tb_det.text_frame
    tfd.word_wrap = True

    metadata_lines = [
        ("Domain", "Artificial Intelligence, Computer Vision, Speech Processing, Natural Language Processing"),
        ("Developed By", "Kalyani Agarwal (Roll No: 242114)  &  Sriyansh (Roll No: 24040)"),
        ("Project Type", "B.Tech Summer Internship Project Presentation 2026"),
        ("Department", "Department of Artificial Intelligence, Amrita School of AI"),
        ("Institution", "Amrita Vishwa Vidyapeetham"),
        ("Project Guides", "Avinash Rauniyar  &  Guru Ashwini Dath"),
        ("Dean of Department", "Dr. Kamal Bijlani"),
        ("Academic Year", "2025 – 2026")
    ]

    for label, val in metadata_lines:
        p = tfd.add_paragraph()
        p.space_after = Pt(6)
        p.alignment = PP_ALIGN.CENTER
        r1 = p.add_run()
        r1.text = f"{label}: "
        r1.font.name = FONT_FAMILY
        r1.font.bold = True
        r1.font.size = Pt(15)
        r1.font.color.rgb = COLOR_DARK_TEXT
        
        r2 = p.add_run()
        r2.text = val
        r2.font.name = FONT_FAMILY
        r2.font.bold = False
        r2.font.size = Pt(15)
        r2.font.color.rgb = COLOR_DARK_TEXT

    set_speaker_notes(cover_slide, 
        "Welcome everyone. Today we present MockMate AI — an AI-powered personal interview coach designed to analyze both what candidates say and how they present themselves in mock interviews."
    )

    # ==========================================
    # SLIDE 1: Project Objective (Problem + Solution)
    # ==========================================
    slide1 = add_blank_slide()
    add_header(slide1, "Slide 1: Project Objective (Problem + Solution)", 1)

    # Problem Box (Left Column)
    prob_box = slide1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.4), Inches(5.7), Inches(4.3))
    prob_box.fill.solid()
    prob_box.fill.fore_color.rgb = COLOR_BOX_BG
    prob_box.line.color.rgb = COLOR_BOX_BORDER
    prob_box.line.width = Pt(1)
    ptf = prob_box.text_frame
    ptf.word_wrap = True
    ptf.margin_top = Inches(0.15)
    ptf.margin_left = Inches(0.2)
    ptf.margin_right = Inches(0.2)

    pp0 = ptf.paragraphs[0]
    pp0.text = "PROBLEM STATEMENT"
    pp0.font.name = FONT_FAMILY
    pp0.font.size = Pt(18)
    pp0.font.bold = True
    pp0.font.color.rgb = COLOR_BLACK

    prob_bullets = [
        ("Human Peer Dependency", "Traditional mock interviews rely on human reviewers, making feedback slow, subjective, expensive, and unavailable on-demand."),
        ("Cloud Privacy Risks", "Existing AI prep platforms upload sensitive audio-video recordings and biometric face feeds to remote cloud servers."),
        ("Single-Dimensional Focus", "Most systems analyze speech transcripts only and completely ignore non-verbal communication (eye contact, posture, gestures)."),
        ("API & Vendor Lock-In", "Dependency on single cloud SaaS vendors causes service vulnerability, recurring cost overhead, and total offline failure.")
    ]

    for b_title, b_desc in prob_bullets:
        p = ptf.add_paragraph()
        p.space_before = Pt(8)
        r1 = p.add_run()
        r1.text = f"• {b_title}: "
        r1.font.name = FONT_FAMILY
        r1.font.bold = True
        r1.font.size = Pt(13)
        r1.font.color.rgb = COLOR_DARK_TEXT

        r2 = p.add_run()
        r2.text = b_desc
        r2.font.name = FONT_FAMILY
        r2.font.size = Pt(13)
        r2.font.color.rgb = COLOR_DARK_TEXT

    # Objective Box (Right Column)
    obj_box = slide1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(6.8), Inches(1.4), Inches(5.733), Inches(4.3))
    obj_box.fill.solid()
    obj_box.fill.fore_color.rgb = COLOR_BOX_BG
    obj_box.line.color.rgb = COLOR_BOX_BORDER
    obj_box.line.width = Pt(1)
    otf = obj_box.text_frame
    otf.word_wrap = True
    otf.margin_top = Inches(0.15)
    otf.margin_left = Inches(0.2)
    otf.margin_right = Inches(0.2)

    op0 = otf.paragraphs[0]
    op0.text = "PROJECT OBJECTIVES"
    op0.font.name = FONT_FAMILY
    op0.font.size = Pt(18)
    op0.font.bold = True
    op0.font.color.rgb = COLOR_BLACK

    obj_bullets = [
        ("Privacy-Preserving Edge Architecture", "Develop an offline-first AI interview coach where audio, video, and biometric telemetry never leave the device."),
        ("Comprehensive Automated Evaluation", "Evaluate candidates across speech quality (WPM, clarity, fillers), answer structure (STAR methodology), eye contact, posture stability, hand gestures, and facial expressions."),
        ("Multi-LLM & Failover Support", "Enable seamless routing across OpenAI, Gemini, Groq, Anthropic, and local Ollama instances with rule-based fallback."),
        ("Persistent Analytics Dashboard", "Save session reports locally to track long-term candidate improvements across practice interviews.")
    ]

    for b_title, b_desc in obj_bullets:
        p = otf.add_paragraph()
        p.space_before = Pt(8)
        r1 = p.add_run()
        r1.text = f"• {b_title}: "
        r1.font.name = FONT_FAMILY
        r1.font.bold = True
        r1.font.size = Pt(13)
        r1.font.color.rgb = COLOR_DARK_TEXT

        r2 = p.add_run()
        r2.text = b_desc
        r2.font.name = FONT_FAMILY
        r2.font.size = Pt(13)
        r2.font.color.rgb = COLOR_DARK_TEXT

    # One-Line Pitch Banner at Bottom
    pitch_box = slide1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(5.9), Inches(11.733), Inches(0.9))
    pitch_box.fill.solid()
    pitch_box.fill.fore_color.rgb = COLOR_ACCENT_BG
    pitch_box.line.color.rgb = COLOR_ACCENT_BORDER
    pitch_box.line.width = Pt(1.5)
    ptf_pitch = pitch_box.text_frame
    ptf_pitch.word_wrap = True
    
    pp_p = ptf_pitch.paragraphs[0]
    pp_p.alignment = PP_ALIGN.CENTER
    r_p1 = pp_p.add_run()
    r_p1.text = "ONE-LINE PITCH:  "
    r_p1.font.name = FONT_FAMILY
    r_p1.font.bold = True
    r_p1.font.size = Pt(16)
    r_p1.font.color.rgb = COLOR_ACCENT_BORDER

    r_p2 = pp_p.add_run()
    r_p2.text = '"An AI-powered personal interview coach that analyzes what you say and how you present yourself."'
    r_p2.font.name = FONT_FAMILY
    r_p2.font.italic = True
    r_p2.font.bold = True
    r_p2.font.size = Pt(16)
    r_p2.font.color.rgb = COLOR_DARK_TEXT

    set_speaker_notes(slide1,
        "TIMING: 0:00 – 0:40 (Problem + Objective)\n\n"
        "SPEAKING SCRIPT:\n"
        "Good morning everyone. Traditional mock interviews present a major barrier for students. Peer mock interviews are slow, subjective, and expensive, while existing commercial AI tools upload sensitive facial video feeds and audio recordings to third-party cloud servers. Furthermore, standard software only looks at text transcripts, ignoring non-verbal cues like eye contact, posture, and body language.\n\n"
        "To solve this, we created MockMate AI — an offline-first, privacy-preserving personal interview coach. Our one-line pitch is: 'An AI-powered personal interview coach that analyzes what you say and how you present yourself.' It runs completely on consumer laptops, preserving complete biometric data privacy while delivering full audio-visual analysis."
    )

    # ==========================================
    # SLIDE 2: Framework / Methodology
    # ==========================================
    slide2 = add_blank_slide()
    add_header(slide2, "Slide 2: Framework & Methodology", 2)

    # Top Architecture Diagram Area
    diag_bg = slide2.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.35), Inches(11.733), Inches(2.25))
    diag_bg.fill.solid()
    diag_bg.fill.fore_color.rgb = COLOR_BOX_BG
    diag_bg.line.color.rgb = COLOR_BOX_BORDER
    diag_bg.line.width = Pt(1)

    # Process Flow Boxes
    flow_steps = [
        ("Candidate\nInterview", Inches(0.95), Inches(1.5), Inches(1.5), Inches(0.8)),
        ("Audio + Video\nCapture", Inches(2.7), Inches(1.5), Inches(1.5), Inches(0.8)),
        ("Speech Pipeline\n(Whisper ASR)", Inches(4.5), Inches(1.5), Inches(1.7), Inches(0.8)),
        ("Vision Pipeline\n(MediaPipe+OpenCV)", Inches(6.5), Inches(1.5), Inches(1.8), Inches(0.8)),
        ("LLM Evaluation\n(Multi-LLM/Ollama)", Inches(8.6), Inches(1.5), Inches(1.8), Inches(0.8)),
        ("STAR Score &\nDashboard", Inches(10.7), Inches(1.5), Inches(1.6), Inches(0.8))
    ]

    for title, left_x, top_y, w_val, h_val in flow_steps:
        box = slide2.shapes.add_shape(MSO_SHAPE.RECTANGLE, left_x, top_y, w_val, h_val)
        box.fill.solid()
        box.fill.fore_color.rgb = COLOR_WHITE
        box.line.color.rgb = COLOR_BOX_BORDER
        box.line.width = Pt(1)
        tf = box.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.alignment = PP_ALIGN.CENTER
        p.text = title
        p.font.name = FONT_FAMILY
        p.font.size = Pt(12)
        p.font.bold = True
        p.font.color.rgb = COLOR_DARK_TEXT

    # Pipeline Detail Sub-labels inside diagram
    tb_sub = slide2.shapes.add_textbox(Inches(0.95), Inches(2.45), Inches(11.35), Inches(1.05))
    tf_sub = tb_sub.text_frame
    tf_sub.word_wrap = True
    p_sub = tf_sub.paragraphs[0]
    p_sub.text = "• Input: React Webcam Blob (MP4) | • Audio Extraction: FFmpeg 16kHz WAV | • Vision downscaling: 480px (28 FPS) | • Features: 468 Face, 33 Pose, 42 Hand Landmarks | • Evaluation: STAR (Situation, Task, Action, Result) + Rule-Based Fallback"
    p_sub.font.name = FONT_FAMILY
    p_sub.font.size = Pt(12)
    p_sub.font.color.rgb = COLOR_MID_GRAY
    p_sub.alignment = PP_ALIGN.CENTER

    # Technology Stack Table (Bottom Left)
    t_rows, t_cols = 8, 2
    t_left, t_top, t_width, t_height = Inches(0.8), Inches(3.7), Inches(6.0), Inches(3.0)
    table_shape = slide2.shapes.add_table(t_rows, t_cols, t_left, t_top, t_width, t_height)
    table = table_shape.table
    table.columns[0].width = Inches(2.2)
    table.columns[1].width = Inches(3.8)

    tech_stack_data = [
        ("Component", "Technology Stack"),
        ("Frontend", "React 19.2.7 + TypeScript (react-webcam)"),
        ("Backend Gateway", "FastAPI 0.111.0 + Uvicorn (Python 3.10+)"),
        ("Speech Recognition", "OpenAI Whisper (Local ASR, 16kHz WAV)"),
        ("Neural TTS", "Kokoro-ONNX v1.0 (High-fidelity offline voice)"),
        ("Computer Vision", "MediaPipe (Face, Pose, Hands) + OpenCV 4.9"),
        ("Evaluation Engine", "Multi-LLM (OpenAI, Gemini, Groq, Ollama)"),
        ("Storage Layer", "Local JSON Database (data/sessions/)")
    ]

    for r_idx, (c1, c2) in enumerate(tech_stack_data):
        cell1, cell2 = table.cell(r_idx, 0), table.cell(r_idx, 1)
        cell1.fill.solid()
        cell2.fill.solid()
        if r_idx == 0:
            cell1.fill.fore_color.rgb = COLOR_MID_GRAY
            cell2.fill.fore_color.rgb = COLOR_MID_GRAY
            tc1, tc2 = COLOR_WHITE, COLOR_WHITE
            b_flag = True
        else:
            cell1.fill.fore_color.rgb = COLOR_BOX_BG if r_idx % 2 == 0 else COLOR_WHITE
            cell2.fill.fore_color.rgb = COLOR_BOX_BG if r_idx % 2 == 0 else COLOR_WHITE
            tc1, tc2 = COLOR_DARK_TEXT, COLOR_DARK_TEXT
            b_flag = False

        for cell, txt, is_b, col in [(cell1, c1, b_flag, tc1), (cell2, c2, False, tc2)]:
            p = cell.text_frame.paragraphs[0]
            p.text = txt
            p.font.name = FONT_FAMILY
            p.font.size = Pt(11)
            p.font.bold = is_b
            p.font.color.rgb = col

    # Methodology Steps Box (Bottom Right)
    meth_box = slide2.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(7.0), Inches(3.7), Inches(5.533), Inches(3.0))
    meth_box.fill.solid()
    meth_box.fill.fore_color.rgb = COLOR_BOX_BG
    meth_box.line.color.rgb = COLOR_BOX_BORDER
    meth_box.line.width = Pt(1)
    mtf = meth_box.text_frame
    mtf.word_wrap = True
    mtf.margin_top = Inches(0.12)
    mtf.margin_left = Inches(0.15)
    mtf.margin_right = Inches(0.15)

    mp0 = mtf.paragraphs[0]
    mp0.text = "EXECUTION METHODOLOGY"
    mp0.font.name = FONT_FAMILY
    mp0.font.size = Pt(16)
    mp0.font.bold = True
    mp0.font.color.rgb = COLOR_BLACK

    m_steps = [
        ("1. Voice Prompting", "Kokoro ONNX synthesizes natural interviewer voice prompts locally."),
        ("2. Dual Stream Capture", "React webcam captures candidate response blobs in-browser."),
        ("3. Parallel Feature Processing", "MediaPipe computes landmark mesh (28 FPS); FFmpeg + Whisper transcribes mono WAV audio."),
        ("4. STAR Answer Evaluation", "Multi-LLM evaluates transcript structure (Situation, Task, Action, Result) with rule fallback."),
        ("5. Dashboard Rendering", "Combines audio & vision scores (Final = 0.4*Video + 0.6*Audio) and saves session JSON.")
    ]

    for step_t, step_d in m_steps:
        p = mtf.add_paragraph()
        p.space_before = Pt(5)
        r1 = p.add_run()
        r1.text = f"• {step_t}: "
        r1.font.name = FONT_FAMILY
        r1.font.bold = True
        r1.font.size = Pt(12)
        r1.font.color.rgb = COLOR_DARK_TEXT

        r2 = p.add_run()
        r2.text = step_d
        r2.font.name = FONT_FAMILY
        r2.font.size = Pt(12)
        r2.font.color.rgb = COLOR_DARK_TEXT

    set_speaker_notes(slide2,
        "TIMING: 0:40 – 1:30 (Methodology + Architecture)\n\n"
        "SPEAKING SCRIPT:\n"
        "Let's look at our architecture and methodology. MockMate AI operates on a dual-pipeline edge architecture. When an interview begins, our backend uses Kokoro ONNX to generate realistic neural voice prompts locally. As the candidate responds, the React frontend records audio and video.\n\n"
        "The response is processed concurrently by two specialized pipelines: First, the Speech Pipeline uses FFmpeg to extract 16kHz mono audio, which is processed by local OpenAI Whisper for speech-to-text, calculating WPM and filler words. Second, the Vision Pipeline uses MediaPipe and OpenCV downscaling to track 468 facial mesh landmarks, 33 body posture keypoints, and 42 hand landmarks at 28 FPS. Finally, the transcript and visual metrics are fed into our Multi-LLM engine to compute a STAR methodology score and render an interactive report saved in a local JSON database."
    )

    # ==========================================
    # SLIDE 3: Significance of Solution
    # ==========================================
    slide3 = add_blank_slide()
    add_header(slide3, "Slide 3: Significance of Solution (Why MockMate AI?)", 3)

    # 3 Core Value Pillars (Top)
    pillar_data = [
        ("1. Privacy-Preserving AI", "Audio/video processed 100% locally. Biometric features and face meshes never leave the candidate's device."),
        ("2. Multimodal Evaluation", "Simultaneously evaluates speech acoustics, STAR answer structure, eye gaze, posture alignment, and hand gestures."),
        ("3. High Affordability", "Zero expensive coaching or cloud SaaS fees ($300/yr savings). Runs smoothly on consumer laptops without discrete GPUs.")
    ]

    pw, ph, pg = Inches(3.7), Inches(1.7), Inches(0.3)
    p_start_x, p_top = Inches(0.8), Inches(1.35)

    for idx, (p_title, p_desc) in enumerate(pillar_data):
        px = p_start_x + idx * (pw + pg)
        p_box = slide3.shapes.add_shape(MSO_SHAPE.RECTANGLE, px, p_top, pw, ph)
        p_box.fill.solid()
        p_box.fill.fore_color.rgb = COLOR_ACCENT_BG
        p_box.line.color.rgb = COLOR_ACCENT_BORDER
        p_box.line.width = Pt(1)
        ptf = p_box.text_frame
        ptf.word_wrap = True
        ptf.margin_top = Inches(0.12)
        ptf.margin_left = Inches(0.15)
        ptf.margin_right = Inches(0.15)

        pp0 = ptf.paragraphs[0]
        pp0.text = p_title
        pp0.font.name = FONT_FAMILY
        pp0.font.size = Pt(15)
        pp0.font.bold = True
        pp0.font.color.rgb = COLOR_ACCENT_BORDER

        pp1 = ptf.add_paragraph()
        pp1.text = p_desc
        pp1.font.name = FONT_FAMILY
        pp1.font.size = Pt(12)
        pp1.font.color.rgb = COLOR_DARK_TEXT
        pp1.space_before = Pt(4)

    # Detailed Comparative Matrix Table (Bottom)
    c_rows, c_cols = 7, 4
    c_left, c_top, c_width, c_height = Inches(0.8), Inches(3.2), Inches(11.733), Inches(3.6)
    c_table_shape = slide3.shapes.add_table(c_rows, c_cols, c_left, c_top, c_width, c_height)
    c_table = c_table_shape.table
    c_table.columns[0].width = Inches(2.933)
    c_table.columns[1].width = Inches(2.933)
    c_table.columns[2].width = Inches(2.933)
    c_table.columns[3].width = Inches(2.934)

    comp_matrix_data = [
        ("Evaluation Feature / Metric", "Monolithic Cloud SaaS", "Traditional Prep Tools", "MockMate AI (Proposed)"),
        ("Speech & Vocal Analysis", "Basic Text Transcript", "Text / Keyword Search", "✓ Whisper ASR + WPM + Fillers"),
        ("Eye Contact & Gaze Vector", "Limited / Basic Expression", "✗ None", "✓ Full 3D Eye Gaze & Head Pose"),
        ("Posture & Torso Stability", "✗ None", "✗ None", "✓ 33-Landmark Torso & Shoulder Tracking"),
        ("Hand Gesture & Fidgeting", "✗ None", "✗ None", "✓ 21-Landmark Hand Gesture Tracking"),
        ("Offline Execution & Privacy", "✗ None (Mandatory Upload)", "✗ None", "✓ 100% Offline (Kokoro + Ollama)"),
        ("Voice Prompt Quality (TTS)", "Web Speech API (Robotic)", "Web Speech API (Robotic)", "✓ Kokoro ONNX Neural Human Voice")
    ]

    for r_idx, (c1, c2, c3, c4) in enumerate(comp_matrix_data):
        cell1, cell2, cell3, cell4 = c_table.cell(r_idx, 0), c_table.cell(r_idx, 1), c_table.cell(r_idx, 2), c_table.cell(r_idx, 3)
        for cell in [cell1, cell2, cell3, cell4]:
            cell.fill.solid()

        if r_idx == 0:
            for cell in [cell1, cell2, cell3, cell4]:
                cell.fill.fore_color.rgb = COLOR_MID_GRAY
            tc_list = [COLOR_WHITE]*4
            b_flag = True
        else:
            bg_col = COLOR_BOX_BG if r_idx % 2 == 0 else COLOR_WHITE
            cell1.fill.fore_color.rgb = bg_col
            cell2.fill.fore_color.rgb = bg_col
            cell3.fill.fore_color.rgb = bg_col
            cell4.fill.fore_color.rgb = COLOR_ACCENT_BG
            tc_list = [COLOR_DARK_TEXT, COLOR_DARK_TEXT, COLOR_DARK_TEXT, COLOR_ACCENT_BORDER]
            b_flag = False

        for cell, txt, col in zip([cell1, cell2, cell3, cell4], [c1, c2, c3, c4], tc_list):
            p = cell.text_frame.paragraphs[0]
            p.text = txt
            p.font.name = FONT_FAMILY
            p.font.size = Pt(12)
            p.font.bold = b_flag or (cell == cell4)
            p.font.color.rgb = col

    set_speaker_notes(slide3,
        "TIMING: 1:30 – 2:10 (Significance + Impact)\n\n"
        "SPEAKING SCRIPT:\n"
        "Why is MockMate AI significant? Unlike existing platforms that analyze only speech or force users to upload biometric video files to cloud servers, MockMate AI provides three key advantages:\n\n"
        "First, Privacy-Preserving AI: 100% of video frame processing and speech recognition runs locally. Biometric data never leaves the user's laptop. Second, Multimodal Evaluation: As shown in our feature comparison matrix, commercial tools completely ignore posture, eye contact, and hand gestures. MockMate AI captures all of these, giving candidate feedback on both content and non-verbal presence. Third, Affordability: By eliminating expensive cloud backend infrastructure, MockMate AI reduces recurring costs to zero while running on consumer laptops."
    )

    # ==========================================
    # SLIDE 4: Expected Impact + Results
    # ==========================================
    slide4 = add_blank_slide()
    add_header(slide4, "Slide 4: Expected Impact & Performance Results", 4)

    # Stakeholder Impact Box (Left Side)
    imp_box = slide4.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.35), Inches(5.7), Inches(5.35))
    imp_box.fill.solid()
    imp_box.fill.fore_color.rgb = COLOR_BOX_BG
    imp_box.line.color.rgb = COLOR_BOX_BORDER
    imp_box.line.width = Pt(1)
    itf = imp_box.text_frame
    itf.word_wrap = True
    itf.margin_top = Inches(0.15)
    itf.margin_left = Inches(0.2)
    itf.margin_right = Inches(0.2)

    ip0 = itf.paragraphs[0]
    ip0.text = "EXPECTED STAKEHOLDER IMPACT"
    ip0.font.name = FONT_FAMILY
    ip0.font.size = Pt(17)
    ip0.font.bold = True
    ip0.font.color.rgb = COLOR_BLACK

    stakeholder_items = [
        ("Students & Job Seekers", "Dramatically improves interview confidence; enables unlimited, private mock practice; delivers instant, objective AI feedback without peer availability friction."),
        ("Universities & Colleges", "Automates placement training at scale; standardizes evaluation criteria; reduces mentor workload while elevating graduate hiring rates."),
        ("Recruiters & Hiring Managers", "Establishes objective baseline candidate assessments; provides structured STAR methodology ratings; eliminates initial screening bias.")
    ]

    for s_name, s_desc in stakeholder_items:
        p = itf.add_paragraph()
        p.space_before = Pt(10)
        r1 = p.add_run()
        r1.text = f"• {s_name}: "
        r1.font.name = FONT_FAMILY
        r1.font.bold = True
        r1.font.size = Pt(13)
        r1.font.color.rgb = COLOR_DARK_TEXT

        r2 = p.add_run()
        r2.text = s_desc
        r2.font.name = FONT_FAMILY
        r2.font.size = Pt(13)
        r2.font.color.rgb = COLOR_DARK_TEXT

    # Performance Benchmarks Box (Right Side)
    perf_box = slide4.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(6.8), Inches(1.35), Inches(5.733), Inches(5.35))
    perf_box.fill.solid()
    perf_box.fill.fore_color.rgb = COLOR_BOX_BG
    perf_box.line.color.rgb = COLOR_BOX_BORDER
    perf_box.line.width = Pt(1)
    ptf = perf_box.text_frame
    ptf.word_wrap = True
    ptf.margin_top = Inches(0.15)
    ptf.margin_left = Inches(0.2)
    ptf.margin_right = Inches(0.2)

    pp0 = ptf.paragraphs[0]
    pp0.text = "MEASURED SYSTEM BENCHMARKS"
    pp0.font.name = FONT_FAMILY
    pp0.font.size = Pt(17)
    pp0.font.bold = True
    pp0.font.color.rgb = COLOR_BLACK

    bench_items = [
        ("MediaPipe CV Frame Rate", "~28 FPS real-time processing on Intel Core i7 CPU (downscaling frames to 480px reduces CPU load by 60%)."),
        ("Whisper ASR Latency", "~2.5 seconds transcription time for 30-second audio clips using whisper-tiny model with >95% accuracy."),
        ("Kokoro Neural TTS Latency", "0.4 – 0.8 seconds audio synthesis per sentence."),
        ("End-to-End Analysis Pipeline", "3.5 – 6.5 seconds total processing latency from video submit to dashboard render."),
        ("Multi-Metric Report Output", "Generates weighted score: Final = (Video * 0.4) + (Audio * 0.6), STAR classification, eye contact graph, posture stability, and qualitative recommendations.")
    ]

    for b_title, b_desc in bench_items:
        p = ptf.add_paragraph()
        p.space_before = Pt(8)
        r1 = p.add_run()
        r1.text = f"• {b_title}: "
        r1.font.name = FONT_FAMILY
        r1.font.bold = True
        r1.font.size = Pt(13)
        r1.font.color.rgb = COLOR_DARK_TEXT

        r2 = p.add_run()
        r2.text = b_desc
        r2.font.name = FONT_FAMILY
        r2.font.size = Pt(13)
        r2.font.color.rgb = COLOR_DARK_TEXT

    set_speaker_notes(slide4,
        "TIMING: 2:10 – 2:45 (Results)\n\n"
        "SPEAKING SCRIPT:\n"
        "Now let's review our empirical results and expected impact. In real-world benchmarks on a standard Intel Core i7 laptop without GPU acceleration, our computer vision pipeline achieves 28 frames per second. By downscaling frames to 480px, we reduced CPU overhead by 60% without compromising landmark accuracy.\n\n"
        "For speech, Whisper transcription processes a 30-second audio response in just 2.5 seconds with over 95% accuracy. The total end-to-end pipeline completes analysis in 3.5 to 6.5 seconds. For users, students can practice endlessly to build confidence, universities gain a scalable placement training tool, and recruiters receive standardized candidate STAR evaluations."
    )

    # ==========================================
    # SLIDE 5: TRL + Startup Roadmap
    # ==========================================
    slide5 = add_blank_slide()
    add_header(slide5, "Slide 5: TRL Assessment & Startup Roadmap", 5)

    # Current TRL Card (Top Left)
    trl_box = slide5.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.35), Inches(5.7), Inches(2.2))
    trl_box.fill.solid()
    trl_box.fill.fore_color.rgb = COLOR_ACCENT_BG
    trl_box.line.color.rgb = COLOR_ACCENT_BORDER
    trl_box.line.width = Pt(1)
    ttf = trl_box.text_frame
    ttf.word_wrap = True
    ttf.margin_top = Inches(0.12)
    ttf.margin_left = Inches(0.15)
    ttf.margin_right = Inches(0.15)

    tp0 = ttf.paragraphs[0]
    tp0.text = "CURRENT TRL LEVEL: TRL 5 – 6"
    tp0.font.name = FONT_FAMILY
    tp0.font.size = Pt(16)
    tp0.font.bold = True
    tp0.font.color.rgb = COLOR_ACCENT_BORDER

    trl_reasons = [
        ("Functional Prototype", "Fully integrated end-to-end prototype operational with React UI and FastAPI backend."),
        ("Real Scenario Testing", "Validated on real student mock interview audio-video recordings."),
        ("Consumer Hardware", "Runs reliably on standard consumer laptops without specialized GPU servers.")
    ]

    for r_title, r_desc in trl_reasons:
        p = ttf.add_paragraph()
        p.space_before = Pt(4)
        r1 = p.add_run()
        r1.text = f"• {r_title}: "
        r1.font.name = FONT_FAMILY
        r1.font.bold = True
        r1.font.size = Pt(12)
        r1.font.color.rgb = COLOR_DARK_TEXT

        r2 = p.add_run()
        r2.text = r_desc
        r2.font.name = FONT_FAMILY
        r2.font.size = Pt(12)
        r2.font.color.rgb = COLOR_DARK_TEXT

    # Startup Roadmap Timeline (Top Right / Center Right)
    road_box = slide5.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(6.8), Inches(1.35), Inches(5.733), Inches(5.35))
    road_box.fill.solid()
    road_box.fill.fore_color.rgb = COLOR_BOX_BG
    road_box.line.color.rgb = COLOR_BOX_BORDER
    road_box.line.width = Pt(1)
    rtf = road_box.text_frame
    rtf.word_wrap = True
    rtf.margin_top = Inches(0.15)
    rtf.margin_left = Inches(0.2)
    rtf.margin_right = Inches(0.2)

    rp0 = rtf.paragraphs[0]
    rp0.text = "ROADMAP TO STARTUP PRODUCT"
    rp0.font.name = FONT_FAMILY
    rp0.font.size = Pt(17)
    rp0.font.bold = True
    rp0.font.color.rgb = COLOR_BLACK

    roadmap_stages = [
        ("TRL 7 — University Pilot Deployment", "Deploy pilot version in universities & placement cells; collect anonymized multi-modal datasets; refine micro-expression & vocal stress models."),
        ("TRL 8 — Enterprise Platform & Mobile App", "Launch Enterprise Placement Cell Dashboard; add PDF resume-based personalized interview question generation; build cross-platform mobile app (ONNX Mobile)."),
        ("TRL 9 — Commercial SaaS & Hiring Partnerships", "Commercial AI interview platform launch; establish formal partnerships with corporate recruiters, HR software providers, and higher-ed institutions.")
    ]

    for stage_t, stage_d in roadmap_stages:
        p = rtf.add_paragraph()
        p.space_before = Pt(10)
        r1 = p.add_run()
        r1.text = f"▶ {stage_t}\n"
        r1.font.name = FONT_FAMILY
        r1.font.bold = True
        r1.font.size = Pt(13)
        r1.font.color.rgb = COLOR_ACCENT_BORDER

        r2 = p.add_run()
        r2.text = stage_d
        r2.font.name = FONT_FAMILY
        r2.font.size = Pt(12)
        r2.font.color.rgb = COLOR_DARK_TEXT

    # Future Technical Scope Box (Bottom Left)
    fut_box = slide5.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(3.7), Inches(5.7), Inches(3.0))
    fut_box.fill.solid()
    fut_box.fill.fore_color.rgb = COLOR_BOX_BG
    fut_box.line.color.rgb = COLOR_BOX_BORDER
    fut_box.line.width = Pt(1)
    ftf = fut_box.text_frame
    ftf.word_wrap = True
    ftf.margin_top = Inches(0.12)
    ftf.margin_left = Inches(0.15)
    ftf.margin_right = Inches(0.15)

    fp0 = ftf.paragraphs[0]
    fp0.text = "FUTURE TECHNICAL EXTENSIONS"
    fp0.font.name = FONT_FAMILY
    fp0.font.size = Pt(16)
    fp0.font.bold = True
    fp0.font.color.rgb = COLOR_BLACK

    fut_items = [
        ("Resume-Driven Questions", "Automated resume parsing to generate domain-tailored interview prompts."),
        ("Multilingual Support", "Expanding Whisper & Kokoro models for regional languages & accents."),
        ("Real-Time Telemetry", "Live HUD alerts during recording for gaze drift & speaking pace."),
        ("Local LLM Execution", "Native offline LLM evaluation host via Ollama and LlamaEdge.")
    ]

    for f_title, f_desc in fut_items:
        p = ftf.add_paragraph()
        p.space_before = Pt(4)
        r1 = p.add_run()
        r1.text = f"• {f_title}: "
        r1.font.name = FONT_FAMILY
        r1.font.bold = True
        r1.font.size = Pt(12)
        r1.font.color.rgb = COLOR_DARK_TEXT

        r2 = p.add_run()
        r2.text = f_desc
        r2.font.name = FONT_FAMILY
        r2.font.size = Pt(12)
        r2.font.color.rgb = COLOR_DARK_TEXT

    set_speaker_notes(slide5,
        "TIMING: 2:45 – 3:00 (TRL + Startup Vision)\n\n"
        "SPEAKING SCRIPT:\n"
        "Currently, MockMate AI sits at Technology Readiness Level TRL 5 to 6. We have a fully functional integrated prototype tested under realistic user interview scenarios on standard hardware.\n\n"
        "Our roadmap to a commercial startup product has three steps: TRL 7 involves pilot deployments across university placement cells to collect datasets and refine models. TRL 8 introduces an enterprise dashboard, PDF resume parsing for personalized question generation, and a mobile app. At TRL 9, we launch commercially in partnership with hiring platforms. Thank you, and we welcome your questions!"
    )

    output_path = "MockMate_AI_Project_Presentation.pptx"
    prs.save(output_path)
    print(f"Presentation saved successfully to {output_path}")

if __name__ == "__main__":
    create_presentation()
