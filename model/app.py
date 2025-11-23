"""
FastAPI Backend API for SmartSpend
Run: uvicorn app:app --reload
"""

import torch
from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from transformers import DistilBertTokenizer
from src.model import SmartSpendClassifier
from src.preprocess import clean_text
import yaml
import logging
from typing import List

# -------------------------------
# FastAPI App
# -------------------------------
app = FastAPI(title="SmartSpend API", description="FastAPI backend for transaction classification", version="1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("SmartSpend")

# -------------------------------
# Global variables
# -------------------------------
model = None
tokenizer = None
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# Load categories from YAML
with open("configs/categories.yaml") as f:
    categories = yaml.safe_load(f)["categories"]

num_labels = len(categories)

# -------------------------------
# Load model and tokenizer
# -------------------------------
tokenizer = DistilBertTokenizer.from_pretrained("distilbert-base-uncased")
model = SmartSpendClassifier(num_labels)
model.load_state_dict(torch.load("model.bin", map_location=device))
model.to(device)
model.eval()

# -------------------------------
# Pydantic request/response models
# -------------------------------
class TransactionRequest(BaseModel):
    date: str
    time: str
    text: str
    amount: int
    type: str
    email: str

class TransactionResponse(BaseModel):
    date: str
    time: str
    text: str
    amount: int
    type: str
    category: str
    email: str

# -------------------------------
# Prediction function
# -------------------------------
def predict_transaction(text: str):
    try:
        cleaned_text = clean_text(text)
        encoding = tokenizer(
            cleaned_text,
            return_tensors="pt",
            padding="max_length",
            truncation=True,
            max_length=128
        )
        input_ids = encoding["input_ids"].to(device)
        attention_mask = encoding["attention_mask"].to(device)

        with torch.no_grad():
            logits = model(input_ids, attention_mask)
            probs = torch.softmax(logits, dim=1)
            idx = probs.argmax(dim=1).item()
            confidence = probs[0][idx].item()
            category = categories[idx]

        return {
            "success": True,
            "category": category,
            "confidence": confidence,
            "cleaned_text": cleaned_text
        }

    except Exception as e:
        logger.error(f"Prediction error: {e}")
        return {"success": False, "error": str(e), "category": "Unknown"}

# -------------------------------
# Routes
# -------------------------------
@app.get("/")
def home():
    return {"status": "running", "model_loaded": model is not None}

@app.post("/api/classify", response_model=List[TransactionResponse])
def classify_transactions(transactions: List[TransactionRequest]):
    """Classify multiple transactions"""
    if not transactions:
        return []
    
    results = []
    for transaction in transactions:
        if not transaction.text.strip():
            # Keep original structure, add "Unknown" category for empty text
            result = transaction.dict()
            result["category"] = "Unknown"
        else:
            prediction = predict_transaction(transaction.text)
            result = transaction.dict()
            result["category"] = prediction.get("category", "Unknown")
        
        results.append(result)
    
    return results

@app.get("/api/categories")
def get_categories():
    return {"success": True, "categories": categories}

@app.get("/api/stats")
def stats():
    return {
        "success": True,
        "stats": {
            "device": str(device),
            "model_loaded": model is not None,
            "num_categories": num_labels,
            "categories": categories
        }
    }