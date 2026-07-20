# 🤖 Guardian AI

Guardian AI is an AI-powered career assistant designed to help students and professionals enhance their job readiness. It provides intelligent resume analysis, job matching, AI-powered mock interviews, cover letter generation, personalized career roadmaps, and an AI chatbot—all through a modern, responsive web application.

---

## ✨ Features

- 🔐 Secure JWT Authentication
- 💬 AI Chat Assistant
- 📄 AI Resume Analyzer
- 🎯 Resume Job Match Analysis
- 🎤 AI Mock Interview
- ✉️ AI Cover Letter Generator
- 🗺️ Personalized Career Roadmap
- 📂 Report History
- 📜 Chat History
- 👤 User Profile Management
- 📥 PDF Export for Reports
- 🌙 Dark Mode
- 📊 Dashboard with Analytics
- 📱 Responsive UI

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- Context API
- CSS3

### Backend
- FastAPI
- SQLAlchemy
- SQLite
- JWT Authentication
- PyMuPDF
- Ollama (Qwen 2.5)
- Python

---

## 📁 Project Structure

```
Guardian-AI/
│
├── backend/
│   ├── app/
│   │   ├── models/
│   │   ├── routers/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── dependencies/
│   │   ├── database.py
│   │   └── main.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── styles/
│   │   └── utils/
│   └── package.json
│
└── README.md
```

---

# 🚀 Installation

## Clone the Repository

```bash
git clone https://github.com/your-username/guardian-ai.git
cd guardian-ai
```

---

## Backend Setup

```bash
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

# Linux / macOS
source venv/bin/activate

pip install -r requirements.txt
```

Create a `.env` file inside the backend folder.

```env
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60

DATABASE_URL=sqlite:///./guardian_ai.db

OLLAMA_URL=http://localhost:11434
MODEL_NAME=qwen2.5:7b
```

Run the backend server:

```bash
uvicorn app.main:app --reload
```

Backend runs at:

```
http://localhost:8000
```

API Documentation:

```
http://localhost:8000/docs
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

# 🤖 Ollama Setup

Install Ollama from:

https://ollama.com

Pull the model:

```bash
ollama pull qwen2.5:7b
```

Start Ollama:

```bash
ollama serve
```

---

# 📋 Available Modules

### 🔐 Authentication
- User Registration
- Login
- JWT Authentication

### 📊 Dashboard
- Total Chats
- AI Responses
- Resume Analysis Count
- Quick Access Cards

### 💬 AI Chat
- AI Career Assistant
- Conversation History

### 📄 Resume Analyzer
- Upload Resume PDF
- AI Feedback
- Resume Improvement Suggestions
- PDF Export

### 🎯 Resume Job Match
- Resume vs Job Description
- Skill Gap Analysis
- Match Percentage

### 🎤 Mock Interview
- AI Generated Questions
- Interview Practice
- Personalized Feedback

### ✉️ Cover Letter Generator
- AI Generated Professional Cover Letters

### 🗺️ Career Roadmap
- Personalized Learning Path
- Skill Recommendations
- PDF Export

### 📂 Report History
- View Saved Reports
- Download Reports
- Delete Reports

### 👤 User Profile
- View Account Information
- Manage Profile

---

# 🔒 Authentication

Guardian AI uses:

- JWT Authentication
- Password Hashing (bcrypt)
- Protected Routes
- Secure FastAPI APIs

---

# 📦 Backend Dependencies

- FastAPI
- SQLAlchemy
- PyMuPDF
- Ollama
- Passlib
- Python-JOSE
- Uvicorn
- HTTPX
- Requests

---

# 📸 Screenshots

## 📸 Screenshots

### Login Page

![Login](screenshots/login.png)

---

### Dashboard

![Dashboard](screenshots/dashboard.png)

---

### AI Chat

![AI Chat](screenshots/ai-chat.png)

---

### Resume Analyzer

![Resume Analyzer](screenshots/resume-analyzer.png)

---

### Resume Job Match

![Job Match](screenshots/job-match.png)

---

### Mock Interview

![Mock Interview](screenshots/mock-interview.png)

---

### Cover Letter Generator

![Cover Letter](screenshots/cover-letter.png)

---

### Career Roadmap

![Career Roadmap](screenshots/career-roadmap.png)

---

### Report History

![Report History](screenshots/report-history.png)

---

# 🌟 Future Enhancements

- PostgreSQL Support
- Docker Deployment
- Cloud AI Models
- Email Reports
- ATS Score Dashboard
- Admin Panel
- Multi-language Support
- AI Interview Scoring

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository.

2. Create a feature branch.

```bash
git checkout -b feature-name
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push the branch.

```bash
git push origin feature-name
```

5. Open a Pull Request.

---

# 📄 License

This project is licensed under the MIT License.

---

# 👩‍💻 Author

**Hema Rani**

- 🎓 B.Tech CSE (AI & ML)
- 💻 Full Stack Developer
- 🤖 AI & Machine Learning Enthusiast

---

## ⭐ Support

If you found this project helpful, please consider giving it a **⭐ Star** on GitHub.

Your support motivates future improvements!
