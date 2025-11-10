import re

def clean_text(text):
    text = text.lower()
    text = re.sub(r'xx+\d+', "<CARD_NUM>", text)
    text = re.sub(r'\d{4}', "<NUM>", text)
    text = re.sub(r'₹\s*\d+', "<AMOUNT>", text)
    text = re.sub(r'upi|gpay|google pay|phonepe', "<UPI>", text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text
