# Calculator Net

A collection of powerful and easy-to-use calculator tools built with **Next.js** (frontend) and **Python Flask** (backend).  
This project provides a variety of calculators with a clean UI and reliable backend logic.

---

## 🚀 Features

- 🧮 150+ different calculators (Math, Finance, Health, Real Estate, etc.)
- 🎨 Responsive and modern UI using **Next.js** + **Tailwind CSS**
- ⚡ Fast backend powered by **Python Flask**
- 🔗 Seamless API integration between frontend and backend
- 🖥️ Easy to run locally with helper scripts
- 📦 Well-structured and extendable codebase

---

## 📁 Project Structure

```
/
├── api/                   ← Flask backend code  
│   ├── app.py             ← Main Flask app with endpoints  
│   ├── requirements.txt   ← Python dependencies  
│   └── run_api.bat        ← Script to run Flask server  
├── public/                ← Static assets (images, icons)  
├── src/                   ← Frontend (Next.js)  
│   ├── app/               ← Next.js app pages & components  
│   └── …  
├── run_app.bat            ← Script to run both frontend + backend  
├── package.json           ← Frontend dependencies & scripts  
├── tailwind.config.mjs    ← Tailwind CSS config  
├── next.config.mjs        ← Next.js config  
├── postcss.config.mjs     ← PostCSS config  
├── .eslint.config.mjs     ← ESLint config  
└── .gitignore  
```

---

## 🛠 Tech Stack

- **Frontend**: Next.js, React, Tailwind CSS  
- **Backend**: Python, Flask  
- **Languages**: JavaScript (frontend), Python (backend)  
- **Tools**: ESLint, PostCSS, Tailwind, GitHub

---

## 🔧 Prerequisites

Before running this project, make sure you have installed:

- [Node.js](https://nodejs.org/) (v14 or higher)  
- [Python](https://www.python.org/downloads/) (v3.8 or higher)  
- npm or yarn

---

## 📦 Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Yashpatel0804/calculator-net.git
cd calculator-net
```

### 2️⃣ Install frontend dependencies

```bash
npm install
# or
yarn install
```

### 3️⃣ Setup Python virtual environment & install backend dependencies

```bash
cd api
python -m venv venv

# Activate venv
# On Windows:
venv\Scripts\activate
# On macOS / Linux:
source venv/bin/activate

# Install requirements
pip install -r requirements.txt
```

---

## ▶ Running the Application

### Option 1: Run everything with one command

From project root:

```bash
run_app.bat
```

This will start:
- Flask backend → `http://localhost:5000`  
- Next.js frontend → `http://localhost:3000`  

### Option 2: Run frontend & backend separately

#### Run Flask backend

```bash
cd api
run_api.bat
# or (Linux/macOS)
python app.py
```

#### Run Next.js frontend

```bash
npm run dev
# or
yarn dev
```

---

## 🌐 Accessing the App

- **Frontend (UI)** → [http://localhost:3000](http://localhost:3000)  
- **Backend API** → [http://localhost:5000](http://localhost:5000)

---

## 📡 Example API Endpoint

| Route                     | Method | Description                                   |
|---------------------------|--------|-----------------------------------------------|
| `/api/calculate-average`  | POST   | Calculates the average of given numbers       |  

**Example Request**

```http
POST /api/calculate-average
Content-Type: application/json

{
  "numbers": [10, 20, 30, 40]
}
```

**Example Response**

```json
{
  "average": 25,
  "sum": 100,
  "count": 4
}
```

---

## 📷 Screenshots

### Homepage
![Homepage](public/screenshot-home.png)

### Example Calculator
![Calculator](public/screenshot-calculator.png)



---

## 👥 Contributors

- [Yash Patel](https://github.com/Yashpatel0804)  

---

## 📜 License

This project is licensed under the **MIT License**.  
See the [LICENSE](LICENSE) file for more details.

---

## 🌟 Show your support

If you like this project, please ⭐ the repo to support development!
