import os
import tempfile
from typing import Tuple

import pdfplumber


def extract_text_from_uploaded_pdf(uploaded_file) -> Tuple[str, str]:
    """
    Persist uploaded file to a temporary path and extract text using pdfplumber.

    Returns a tuple of (extracted_text, temp_path) so caller can remove the file.
    """
    temp_path = None
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
            for chunk in uploaded_file.chunks():
                tmp.write(chunk)
            temp_path = tmp.name

        extracted_parts: list[str] = []
        with pdfplumber.open(temp_path) as pdf:
            for page in pdf.pages:
                text = page.extract_text() or ""
                if text:
                    extracted_parts.append(text)
        return "\n\n".join(extracted_parts).strip(), temp_path
    except Exception:
        # Ensure caller can still cleanup
        return "", temp_path


def build_analysis_prompt(extracted_text: str) -> str:
    """
    Build a strict instruction prompt for the LLM to categorize transactions
    and compute financial totals, returning valid JSON only.
    """
    return (
        "You are a financial transaction analysis assistant.\n"
        "You will receive raw text extracted from bank statements.\n"
        "Tasks:\n"
        "1) Parse transactions and categorize them into logical groups such as: "
        "Food, Transport, Bills, Rent, Payroll/Salary, Subscriptions, Taxes, Transfers, Other.\n"
        "2) Compute totals: total_income, total_expenses, net_profit (income - expenses).\n"
        "3) Return a single VALID JSON object only, with this structure:\n"
        "{\n"
        "  \"categories\": [ { \"name\": string, \"total_amount\": number, \"transactions\": [ {\n"
        "      \"date\": string | null, \"description\": string, \"amount\": number\n"
        "  } ] } ],\n"
        "  \"totals\": { \"total_income\": number, \"total_expenses\": number, \"net_profit\": number }\n"
        "}\n"
        "Rules:\n"
        "- Use numbers for amounts (no currency symbols).\n"
        "- ONLY categorize transactions that are clearly identifiable in the text.\n"
        "- IMPORTANT: Payroll/Salary expenses (employee payments, maaş, çırak maaşı) should be NEGATIVE amounts.\n"
        "- If a transaction is clearly an expense (payment, purchase, bill, salary payment), mark it as negative.\n"
        "- If a transaction is clearly income (revenue, payment received, deposit), mark it as positive.\n"
        "- If you cannot determine if it's income or expense, do NOT include it.\n"
        "- If dates are not present, use null.\n"
        "- Do NOT add fictional transactions or guess missing data.\n"
        "- Do NOT include any commentary outside JSON.\n\n"
        "Here is the extracted text to analyze:\n\n"
        f"{extracted_text}\n"
    )
