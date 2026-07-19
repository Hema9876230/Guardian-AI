from app.services.ai import ask_ai


def generate_roadmap(role, level, duration):
    prompt = f"""
You are an experienced software engineering mentor.

Create a detailed roadmap.

Target Role:
{role}

Current Level:
{level}

Duration:
{duration}

Include:

1. Weekly Study Plan
2. DSA Topics
3. Development Skills
4. Projects
5. Certifications
6. Interview Preparation
7. Final Checklist
"""

    return ask_ai(prompt)