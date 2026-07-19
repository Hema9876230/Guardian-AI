from app.services.ai import ask_ai


def generate_question(role):
    prompt = f"""
You are a technical interviewer.

Generate ONE interview question for a {role} developer.

Only return the question.
"""

    return ask_ai(prompt)


def evaluate_answer(role, question, answer):
    prompt = f"""
You are a senior interviewer.

Role:
{role}

Question:
{question}

Candidate Answer:
{answer}

Provide:

Score (/10)

Strengths

Weaknesses

Correct Answer

Improvement Suggestions
"""

    return ask_ai(prompt)