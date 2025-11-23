import torch
from transformers import DistilBertTokenizer
from src.model import SmartSpendClassifier
import matplotlib.pyplot as plt

tokenizer = DistilBertTokenizer.from_pretrained("distilbert-base-uncased")
model = SmartSpendClassifier(6)
model.load_state_dict(torch.load("model.bin"))
model.eval()

def explain(text):
    enc = tokenizer(text, return_tensors="pt", padding=True)
    input_ids = enc["input_ids"]
    attention = model.bert(input_ids)[0][0]
    tokens = tokenizer.convert_ids_to_tokens(input_ids[0])

    plt.figure(figsize=(15, 2))
    plt.bar(tokens, attention.norm(dim=1).tolist())
    plt.xticks(rotation=90)
    plt.title("Token Importance (Attention)")
    plt.show()

explain("₹450 spent at Zomato")
