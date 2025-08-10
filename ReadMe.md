🧠 NeoMed – Live Symptom Visualizer
An immersive, next-gen frontend web application to help users communicate health symptoms visually for remote consultations.

📌 Overview
NeoMed is a futuristic, interactive health reporting tool that transforms how patients describe symptoms to doctors.
Instead of relying solely on text or verbal descriptions, users interact with an animated 3D body map and a mobile-like simulation UI to visually log pain, severity, and other key details.
The platform integrates AI suggestions and generates shareable reports for remote healthcare professionals.

🚨 Problem
In telemedicine, patients often struggle to accurately communicate physical symptoms, leading to:

Misdiagnosis

Delayed treatments

Frustrating back-and-forth questions

💡 Solution
NeoMed bridges the gap by providing intuitive, visual, and AI-assisted symptom reporting:

Users can click, tap, and animate symptoms on a 3D body map.

Severity, type, and duration of symptoms can be fine-tuned visually.

AI-powered prompts ensure doctors get clear, structured, and comprehensive reports.

🧩 Core Features
🖱️ Symptom Logging
3D Body Map: Select affected body parts by clicking/touching.

Heat Animations: Visualize pain intensity, inflammation, or temperature changes.

Sliders & Toggles: Adjust severity, duration, and symptom type (burning, stabbing, etc.).

🎙️ Voice Input
Speak symptoms → Convert to structured text data in real-time.

🤖 AI Assistance
Integrated LLM (OpenAI API) for:

Asking clarifying questions.

Suggesting additional details to improve diagnosis.

📤 Reporting
Generate PDF or sharable link containing structured symptom data for remote doctors.

🎨 Design & Motion Requirements
Glassmorphism / Holographic UI for the simulated phone.

Smooth micro-interactions (tilt effects, cursor-follow animations).

Scroll-triggered reveals with GSAP / Framer Motion.

Dark futuristic theme with subtle particles & cinematic transitions.

Fully responsive across devices.

🛠 Tech Stack
Purpose	Technology
Frontend Framework	React / Next.js
Styling	TailwindCSS
Animations	GSAP + ScrollTrigger / Framer Motion
3D Interactions	React-Three-Fiber (optional)
AI Integration	OpenAI API
Voice Input	Web Speech API
Report Generation	jsPDF / PDFKit

🚀 Installation & Setup

# Clone the repository
git clone 
cd NeoMed

# Install dependencies
npm install

# Start development server
npm run dev

🤝 Contributing
Pull requests are welcome! Please fork the repo and create a feature branch before submitting changes.

📷 Preview 
![
](<Screenshot 2025-08-10 134139.png>)
    











