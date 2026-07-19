from app.services.ai import ask_ai


def generate_cover_letter(resume_text, company, job_title):
    prompt = f"""
You are an expert HR recruiter.

Using the following resume, write a professional and personalized cover letter.

Company:
{company}

Job Title:
{job_title}

Resume:
{resume_text}

Requirements:

- Professional tone
- Around 300-400 words
- Mention relevant skills
- Explain why the candidate is suitable
- End with a thank-you note
"""

    return ask_ai(prompt)