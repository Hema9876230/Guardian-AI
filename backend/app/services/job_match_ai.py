from app.services.ai import ask_ai


def analyze_job_match(resume_text, job_description):
    prompt = f"""
You are an ATS Resume Expert.

Compare the following resume with the job description.

Return your response in this format:

ATS Score:
(score out of 100)

Matching Skills:
- skill
- skill

Missing Skills:
- skill
- skill

Strengths:
- point
- point

Weaknesses:
- point
- point

Suggestions:
- point
- point

Resume:
{resume_text}

Job Description:
{job_description}
"""

    return ask_ai(prompt)