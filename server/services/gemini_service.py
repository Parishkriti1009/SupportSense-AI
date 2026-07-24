import google.generativeai as genai
from config import GEMINI_API_KEY

genai.configure(api_key=GEMINI_API_KEY)

model = genai.GenerativeModel("gemini-2.5-flash")


def ask_gemini(prompt):
    response = model.generate_content(prompt)
    return response.text.strip()


def load_prompt(filename):
    with open(f"prompts/{filename}", "r", encoding="utf-8") as file:
        return file.read()


def can_ai_answer(query):
    prompt = load_prompt("decision_prompt.txt")
    prompt = prompt.replace("{query}", query)
    return ask_gemini(prompt)

def run_prompt(prompt_file, query):
    prompt = load_prompt(prompt_file)
    prompt = prompt.replace("{query}", query)
    return ask_gemini(prompt)

def classify_ticket(query):
    return run_prompt("classification_prompt.txt", query)


def analyze_sentiment(query):
    return run_prompt("sentiment_prompt.txt", query)


def assign_priority(query):
    return run_prompt("priority_prompt.txt", query)


def generate_summary(query):
    return run_prompt("summary_prompt.txt", query)


def generate_suggested_reply(query):
    return run_prompt("reply_prompt.txt", query)

def generate_billing_reply(query):
    return run_prompt("billing_prompt.txt", query)


def generate_technical_reply(query):
    return run_prompt("technical_prompt.txt", query)


def generate_subscription_reply(query):
    return run_prompt("subscription_prompt.txt", query)


def generate_feature_reply(query):
    return run_prompt("feature_request_prompt.txt", query)


def generate_login_reply(query):
    return run_prompt("login_prompt.txt", query)


def generate_escalation_reply(query):
    return run_prompt("escalation_prompt.txt", query)