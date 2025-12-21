# 🏢 Real Estate AI Lead Manager

Automated Lead Scoring, Assignment & WhatsApp Notification System

## 📌 Project Overview
Real Estate AI Lead Manager is an end-to-end automated lead management system designed for real estate businesses.
The system captures property inquiries, intelligently scores leads (HOT / WARM / COLD), assigns agents automatically, sends WhatsApp/SMS notifications via Twilio, and stores all lead data securely in MongoDB.
This project demonstrates production-level backend development, workflow automation using n8n, Docker-based self-hosting, and real-world business logic implementation.

## 🎯 Key Objectives
- Automate real estate inquiry handling
- Reduce manual agent coordination
- Improve response time for HOT leads
- Maintain a clean and scalable CRM-style database
- Demonstrate modern backend + automation skills

## 🧠 System Architecture
Client Form / Frontend → Node.js (Express REST API) → MongoDB (Lead Storage) → n8n Workflow (Docker – Self Hosted) → Lead Scoring Logic (HOT / WARM / COLD) → Agent Assignment → Twilio (WhatsApp / SMS Notifications) → Database Update with Twilio Response

## ⚙️ Tech Stack
**Backend:** Node.js, Express.js, MongoDB, Mongoose  
**Automation:** n8n (Self-hosted), Docker & Docker Compose  
**Messaging:** Twilio (WhatsApp / SMS API)  
**Tools:** Postman, GitHub, Ngrok (for local webhook testing)

## 🔁 Lead Classification Logic
| Lead Type | Description | Action |
|-----------|------------|-------|
| HOT       | High budget, high urgency | Instant WhatsApp to senior agent |
| WARM      | Medium urgency, qualified | Assigned to follow-up agent |
| COLD      | Low urgency / just exploring | Confirmation message only |

## 📂 Project Folder Structure
```
real-estate-ai-lead-manager/
├── backend/
│ ├── config/
│ │ └── db.js
│ ├── controllers/
│ │ ├── customerController.js
│ │ └── leadController.js
│ ├── models/
│ │ ├── customerModel.js
│ │ └── leadModel.js
│ ├── node_modules/
│ ├── routers/
│ │ ├── customerRoutes.js
│ │ └── leadRoutes.js
│ ├── .env
│ ├── .gitignore
│ ├── package-lock.json
│ ├── package.json
│ └── server.js
├── frontend/
│ ├── .next/
│ ├── app/
│ ├── node_modules/
│ ├── public/
│ ├── .gitignore
│ ├── eslint.config.mjs
│ ├── next-env.d.ts
│ ├── next.config.ts
│ ├── package-lock.json
│ ├── package.json
│ ├── postcss.config.js
│ ├── README.md
│ └── tsconfig.json
├── n8n/
│ └── workflows/
│ └── My workflow (1).json
├── docker-compose.yaml

```

## 🗄️ Database Schema (Customer / Lead)
Each inquiry is stored with: Personal details, Property preferences, Budget range, Lead score, Lead type (HOT / WARM / COLD), Assigned agent, Twilio message response.

## 📬 Sample API Request (Submit Inquiry)
**Endpoint:** POST /api/submit-inquiry

**Request Body:**
```
{
  "full_name": "Ali Raza",
  "phone_no": "03011223344",
  "email": "ali.raza@example.com",
  "lead_type": "Buying",
  "property_type": "House",
  "property_size": 5,
  "location": "Lahore",
  "budget_range": { "min": 15000000, "max": 22000000 },
  "purpose": "Personal Use",
  "detailed_req": "Looking for a house in Lahore. No urgent timeline.",
  "urgency": "Medium",
  "prefer_contact": "Call",
  "best_time_to_contact": "Evening"
}
```

## 📲 WhatsApp Confirmation Messages
**HOT Lead:** 🔥 New HOT Lead, Location: DHA Phase 6, Budget: 20M–40M, Urgency: High, Assigned Agent: Senior Agent  
**WARM Lead:** ✅ Thank you for your inquiry! Our agent will contact you shortly.  
**COLD Lead:** 👋 Thanks for reaching out! We’ll contact you when suitable options are available.

## 🐳 Running the Project Locally (Docker + n8n)
1. Clone Repository
```
git clone https://github.com/yourusername/real-estate-ai-lead-manager
cd real-estate-ai-lead-manager
```

3. Start n8n via Docker
```
docker-compose up -d
```

Access n8n: http://localhost:5678  
Login: Username: admin, Password: strongpassword

3. Backend Setup
```
cd backend
npm install
npm run dev
```

## 🔐 Environment Variables
Create a `.env` file using `.env.example`:
```
PORT=5000
MONGO_URI=your_mongodb_uri
TWILIO_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE=your_twilio_whatsapp_number
```

> ❗ Never commit `.env` to GitHub

## 🚀 Production Readiness
- Self-hosted n8n (no SaaS dependency)  
- Dockerized automation engine  
- Secure environment configuration  
- Scalable workflow logic  
- Easy migration to AWS / VPS  

## 🧩 Why n8n?
- Visual workflow orchestration  
- Easy debugging & iteration  
- Replaceable or extendable logic  
- Ideal for automation-heavy systems  

## 🔮 Future Enhancements
- Admin dashboard  
- Agent login & role management  
- Lead analytics & reports  
- Email notifications  
- AI-based lead scoring  
- Cloud deployment (AWS / DigitalOcean)  

## 👨‍💻 Author
Muhammad Asim, Full Stack Developer | Automation Engineer  
📧 Email: muhammadasim4927@gmail.com  
🔗 LinkedIn: https://www.linkedin.com/in/muhammad-asim-764a8a273/

⭐ **Final Note**  
This project demonstrates real-world backend engineering, workflow automation, and production mindset. Suitable for portfolio showcase, client demos, and technical interviews.
