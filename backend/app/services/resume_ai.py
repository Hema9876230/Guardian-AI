import fitz  # PyMuPDF

from app.services.ai import ask_ai


def extract_text(pdf_file):
    document = fitz.open(stream=pdf_file.read(), filetype="pdf")

    text = ""

    for page in document:
        text += page.get_text()

    document.close()

    return text


def analyze_resume(pdf_file):
    resume_text = extract_text(pdf_file)

    prompt = f"""
You are an ATS Resume Reviewer.

Analyze this resume.

Provide:

1. ATS Score (/100)

2. Technical Skills

3. Missing Skills

4. Strengths

5. Weaknesses

6. Suggested Improvements

Resume:

{resume_text}
"""

    return ask_ai(prompt)