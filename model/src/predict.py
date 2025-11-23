import torch
from transformers import DistilBertTokenizer, DistilBertModel
from src.preprocess import clean_text
from src.model import SmartSpendClassifier
import yaml

# -----------------------------
# Load categories from YAML
# -----------------------------
config = yaml.safe_load(open("configs/categories.yaml"))
categories = config["categories"]

# -----------------------------
# Device setup
# -----------------------------
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# -----------------------------
# Load tokenizer and model
# -----------------------------
tokenizer = DistilBertTokenizer.from_pretrained("distilbert-base-uncased")

num_labels = len(categories)
model = SmartSpendClassifier(num_labels)
model.load_state_dict(torch.load("model.bin", map_location=device))
model.to(device)
model.eval()

# -----------------------------
# Prediction function
# -----------------------------
def predict(text: str):
    """
    Predict the category of a transaction message.

    Args:
        text (str): The raw transaction message

    Returns:
        tuple: (predicted_category, confidence_score)
    """
    text = clean_text(text)
    # Add prefix to help short inputs
    text = f"Transaction: {text}"

    enc = tokenizer(
        text,
        return_tensors="pt",
        padding='max_length',
        truncation=True,
        max_length=128
    )

    # Move tensors to device
    input_ids = enc["input_ids"].to(device)
    attention_mask = enc["attention_mask"].to(device)

    with torch.no_grad():
        logits = model(input_ids, attention_mask)
        probs = torch.softmax(logits, dim=1)
        idx = probs.argmax(dim=1).item()
        confidence = probs[0][idx].item()

    return categories[idx], confidence

# -----------------------------
# CLI testing
# -----------------------------
if __name__ == "__main__":
    msg = input("Enter transaction message: ")
    label, conf = predict(msg)
    print(f"Prediction: {label} ({conf:.2f} confidence)")
