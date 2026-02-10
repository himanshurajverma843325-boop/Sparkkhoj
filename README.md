# 🏃‍♂️ SparkKhoj — Talent Tracker AI

SparkKhoj is an AI-powered sports performance analysis platform that evaluates athlete movements from simple mobile videos and generates objective performance scores. The system enables fair, low-cost talent identification without the need for physical trials.

## ⭐ Key Features
- Upload or Record Performance Videos
- AI-Based Body Movement Detection
- Running Speed & Consistency Analysis (Phase-1)
- Automated Score Generation (0–100 Scale)
- District → State → National Leaderboards
- Coach & Scout Discovery Module (Coming Soon)
- Works on smartphones (No expensive hardware needed)

## 🎯 Problem We Solve
Traditional sports trials are biased, costly, geographically limited, and time-consuming. As a result, thousands of talented athletes are never discovered, especially from rural and small-town regions.

## 🚀 Our Solution
SparkKhoj replaces manual trials with an AI-driven evaluation pipeline. We use computer vision, pose estimation, biomechanics, and cloud computing to analyze athlete performance videos and generate fair, transparent rankings.

## 🧠 How It Works (Technical Workflow)
Video Upload → Pose Detection → Feature Extraction → Scoring Engine → Leaderboard

### Pose Estimation
We use MoveNet / MediaPipe to detect 17+ human body keypoints including hips, knees, and ankles.

### Feature Extraction
- Speed (distance/time)
- Step consistency
- Motion stability (future)
- Posture angles (future)

### Scoring Logic
Performance values are normalized on a 0–100 scale:
Final Score = 0.6×Speed + 0.4×Consistency

### Leaderboard
Sorted rankings are displayed at district, state, and national levels.

## 🧩 Tech Stack
Client (Web/Mobile): React / React Native, HTML, CSS, JavaScript  
AI/ML: TensorFlow.js (MoveNet), MediaPipe Pose, OpenCV (optional backend)  
Backend (optional): Node.js / Flask / FastAPI  
Storage: Firebase Storage / AWS S3  
Database: Firestore / PostgreSQL / MongoDB (upcoming)

## 📦 Repository Structure
/public  
/src  
 └── app.js  
 └── ai.js  
 └── utils/  
README.md

## 📈 Current Status (MVP – Phase 1)
- UI/UX prototype ready
- Basic running movement tracking (pilot)
- Leaderboard logic implementation
- Repository setup on GitHub

## 🌍 Future Roadmap
Phase 1 — Running (Completed)  
Phase 2 — Cricket / Football / Kabaddi integration  
Phase 3 — Real-time coaching + technique scoring  
Phase 4 — Athlete profiles & achievement tracking  
Phase 5 — AI training feedback and instant corrections  
Phase 6 — Wearable & sensor integration  

## 🏆 Impact
- Identifies hidden talent from rural and small towns
- Eliminates travel & trial costs
- Transparent and unbiased evaluation
- Accessible to anyone with a smartphone

## 🤝 Contributors
Founder & Developer: Himanshu Raj, Ankit Kumar

Open to collaborations and mentorship support.

## 📬 Contact
Email: your-email-here  
Website: Coming Soon  
Location: India

⭐ If you like this project, consider giving a star to support development!
