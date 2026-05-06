from flask import Flask, request, jsonify
from flask_cors import CORS
from pdfminer.high_level import extract_text

app = Flask(__name__)
CORS(app)

SKILLS_DB = [
    "python", "java", "react", "flask",
    "html", "css", "javascript", "sql"
]

#extract text from pdf
def extract_resume_text(file):
    try:
        text = extract_text(file.stream)
        return text.lower()
    except Exception as e:
        print("error",e)
        return ""

#extract skills
def extract_skills(text):
    skills = []
    for skill in SKILLS_DB:
        if skill in text:
            skills.append(skill)
    return skills

#calculate score
def calculate_score(skills):
    return int((len(skills) / len(SKILLS_DB))*100)

@app.route("/analyze", methods=["POST"])

def analyze_resume():
    file = request.files["resume"]
    text = extract_resume_text(file)
    skills = extract_skills(text)
    score = calculate_score(skills)

    return jsonify({
        "skills" : skills,
        "score" : score
    })
if __name__ == "__main__":
    import os
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)

