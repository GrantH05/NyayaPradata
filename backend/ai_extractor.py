import google.generativeai as genai
import json
import re
import os

from dotenv import load_dotenv

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel(
    "gemini-3-flash-preview"
)


def extract_directives(text):

    prompt = f"""
You are an expert Indian legal compliance AI.

Your task:
Extract ONLY enforceable judicial directives from the judgment.

IGNORE:
- observations
- commentary
- case history
- legal arguments
- judicial discussions
- non-actionable statements

Return ONLY valid JSON.

Format:
[
  {{
    "action": "...",
    "responsible_party": "...",
    "deadline": "...",
    "confidence": 0.0,
    "source_text": "..."
  }}
]

Rules:
- confidence must be between 0 and 1
- source_text must contain exact supporting text
- if no deadline exists, return "Not Specified"
- NEVER hallucinate
- RETURN JSON ONLY

Judgment Text:
{text[:15000]}
"""

    try:

        response = model.generate_content(
            prompt
        )

        raw = response.text

        print("\n========== RAW GEMINI RESPONSE ==========\n")
        print(raw)

        # REMOVE MARKDOWN

        raw = raw.replace(
            "```json",
            ""
        ).replace(
            "```",
            ""
        )

        # EXTRACT JSON ARRAY

        match = re.search(
            r"\[.*\]",
            raw,
            re.DOTALL
        )

        if not match:

            print("No valid JSON found.")

            return []

        json_str = match.group()

        directives = json.loads(
            json_str
        )

        # VALIDATE STRUCTURE

        cleaned = []

        for d in directives:

            cleaned.append({

                "action":
                    d.get(
                        "action",
                        ""
                    ),

                "responsible_party":
                    d.get(
                        "responsible_party",
                        "Unknown"
                    ),

                "deadline":
                    d.get(
                        "deadline",
                        "Not Specified"
                    ),

                "confidence":
                    float(
                        d.get(
                            "confidence",
                            0
                        )
                    ),

                "source_text":
                    d.get(
                        "source_text",
                        ""
                    ),
            })

        return cleaned

    except Exception as e:

        print("\n========== GEMINI ERROR ==========\n")
        print(e)

        return []
