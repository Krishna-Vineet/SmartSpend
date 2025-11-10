import torch
from transformers import DistilBertTokenizer
from preprocess import clean_text
from model import SmartSpendClassifier
import yaml

config = yaml.safe_load(open("configs/categories.yaml"))
categories = config["categories"]

tokenizer = DistilBertTokenizer.from_pretrained("distilbert-base-uncased")

num_labels = len(categories)
model = SmartSpendClassifier(num_labels)
model.load_state_dict(torch.load("model.bin"))
model.eval()

def predict(text):
    text = clean_text(text)
    enc = tokenizer(text, return_tensors="pt", padding=True, truncation=True)
    out = model(enc["input_ids"], enc["attention_mask"])
    probs = out.softmax(dim=1)
    idx = probs.argmax().item()
    return categories[idx], probs[0][idx].item()

if __name__ == "__main__":
    msg = input("Enter message: ")
    label, conf = predict(msg)
    print(f"Prediction: {label} ({conf:.2f} confidence)")
