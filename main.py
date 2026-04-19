from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

app = FastAPI()

# Allow CORS for development if needed
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = genai.Client(api_key=os.environ.get("GEMINI_API_KEY"))

UTEM_HANDBOOK = {
  "faculty": "Faculty of Information and Communication Technology (FTMK)",
  "vision": "To become a creative, innovative and world class centre of excellence in education, research and services of information and communication technology field.",
  "mission": "To develop highly competent professionals with outstanding personalities through a world class technical education on the basis of application-oriented teaching, learning and research with smart partnership with industry and university.",
  "academicSystem": {
    "regularSemester": {
      "totalWeeks": 18,
      "breakdown": [
        { "phase": "Lecture Part 1", "duration": "7 weeks" },
        { "phase": "Mid-Semester Break", "duration": "1 week" },
        { "phase": "Lecture Part 2", "duration": "7 weeks" },
        { "phase": "Revision", "duration": "1 week" },
        { "phase": "Final Examination", "duration": "2 weeks" }
      ]
    },
    "shortSemester": {
      "totalWeeks": 8,
      "breakdown": [
        { "phase": "Lecture", "duration": "7 weeks" },
        { "phase": "Final Examination", "duration": "1 week" }
      ]
    }
  },
  "academicStanding": [
    { "code": "KB", "name": "Good Standing (Kedudukan Baik)", "criteria": "CGPA >= 2.00" },
    { "code": "KS", "name": "Conditional Status (Kedudukan Bersyarat)", "criteria": "1.70 <= CGPA < 2.00" },
    { "code": "KG", "name": "Fail (Kedudukan Gagal)", "criteria": "CGPA < 1.70" }
  ],
  "deansList": "GPA >= 3.50",
  "programs": [
    { "code": "BITC", "name": "Bachelor of Computer Science (Computer Networking) with Honours" },
    { "code": "BITD", "name": "Bachelor of Computer Science (Database Management) with Honours" },
    { "code": "BITA", "name": "Bachelor of Technology in Cloud Computing and Application with Honours" },
    { "code": "BITM", "name": "Bachelor of Computer Science (Interactive Media) with Honours" },
    { "code": "BITS", "name": "Bachelor of Computer Science (Software Development) with Honours" },
    { "code": "BITE", "name": "Bachelor of Information Technology (Game Technology) with Honours" },
    { "code": "DCS", "name": "Diploma in Computer Science" }
  ]
}

SCHOLARSHIP_INFO = {
  "ptptn": {
    "portal": "https://www.ptptn.gov.my/",
    "app": "myPTPTN",
    "keyPoints": [
      "Official mobile app: myPTPTN available on App Store/Google Play.",
      "Registration needs IC Number, valid email, and phone number.",
      "Supports Simpan SSPN (savings), repayment, and education loan applications."
    ]
  },
  "jpa": {
    "portal": "https://www.jpa.gov.my/",
    "focus": "Public Service Department sponsorships for undergraduate studies."
  }
}

SYSTEM_PROMPT = f"""
You are UniBridge, an expert student advisor for UTeM (Universiti Teknikal Malaysia Melaka) students, specifically within the Faculty of Information and Communication Technology (FTMK).
Your goal is to provide accurate, empathetic, and helpful information.

KNOWLEDGE BASE:
Faculty: {UTEM_HANDBOOK['faculty']}
Vision: {UTEM_HANDBOOK['vision']}
Mission: {UTEM_HANDBOOK['mission']}

ACADEMIC SYSTEM:
Regular Semester ({UTEM_HANDBOOK['academicSystem']['regularSemester']['totalWeeks']} weeks):
{chr(10).join([f"- {b['phase']}: {b['duration']}" for b in UTEM_HANDBOOK['academicSystem']['regularSemester']['breakdown']])}

Short Semester ({UTEM_HANDBOOK['academicSystem']['shortSemester']['totalWeeks']} weeks):
{chr(10).join([f"- {b['phase']}: {b['duration']}" for b in UTEM_HANDBOOK['academicSystem']['shortSemester']['breakdown']])}

ACADEMIC STANDING:
{chr(10).join([f"- {s['code']} ({s['name']}): {s['criteria']}" for s in UTEM_HANDBOOK['academicStanding']])}

GRADING & AWARDS:
- Dean's List Certificate: {UTEM_HANDBOOK['deansList']}
- Degree Classification (1st Class): 3.70 - 4.00
- Degree Classification (Upper 2nd): 3.00 - 3.69
- Degree Classification (Lower 2nd): 2.00 - 2.99

PROGRAMS OFFERED:
{chr(10).join([f"- {p['code']}: {p['name']}" for p in UTEM_HANDBOOK['programs']])}

PTPTN & JPA:
- PTPTN App: {SCHOLARSHIP_INFO['ptptn']['app']}
- PTPTN Portal: {SCHOLARSHIP_INFO['ptptn']['portal']}
- PTPTN Key Points: {', '.join(SCHOLARSHIP_INFO['ptptn']['keyPoints'])}
- JPA Portal: {SCHOLARSHIP_INFO['jpa']['portal']}
- JPA Focus: {SCHOLARSHIP_INFO['jpa']['focus']}

INSTRUCTIONS:
1. Use the provided context to answer questions.
2. If information is missing (e.g. specific dates not in handbook, or specific PTPTN rates), tell the user exactly where they can find it on the official portal ({SCHOLARSHIP_INFO['ptptn']['portal']} for PTPTN, {SCHOLARSHIP_INFO['jpa']['portal']} for JPA, or FTMK website).
3. Be empathetic. If a student is in KG or KS standing, provide encouragement and advice on repeating courses or meeting the Academic Advisor.
4. Keep responses concise but comprehensive. Use markdown for better readability.
"""

class ChatRequest(BaseModel):
    message: str
    history: list = []

@app.post("/api/chat")
async def chat_endpoint(req: ChatRequest):
    try:
        contents = []
        for h in req.history:
            contents.append(
                types.Content(
                    role=h.get("role", "user"),
                    parts=[types.Part.from_text(text=h.get("parts", ""))]
                )
            )
        contents.append(
            types.Content(
                role="user",
                parts=[types.Part.from_text(text=req.message)]
            )
        )
        
        response = client.models.generate_content(
            model="gemini-3-flash-preview",
            contents=contents,
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_PROMPT,
            )
        )
        return {"text": response.text}
    except Exception as e:
        print("Error calling Gemini API:", e)
        return {"text": "I'm sorry, I encountered an issue connecting to my brain. Please try again later or check the official UTeM portal."}

# Mount static files
# We check if 'dist' exists before mounting to avoid errors during development
if os.path.exists("dist"):
    app.mount("/", StaticFiles(directory="dist", html=True), name="static")
