import torch
import pandas as pd
from sklearn.metrics import classification_report, confusion_matrix
from transformers import DistilBertTokenizer
import seaborn as sns
import matplotlib.pyplot as plt

from src.preprocess import clean_text
from src.model import SmartSpendClassifier

from src.dataset import TransactionDataset
from src.model import SmartSpendClassifier

df = pd.read_csv("data/sample_dataset.csv")
df["message_text"] = df["message_text"].apply(clean_text)

tokenizer = DistilBertTokenizer.from_pretrained("distilbert-base-uncased")
dataset = TransactionDataset(df, tokenizer)

loader = torch.utils.data.DataLoader(dataset, batch_size=4)

num_labels = df["category"].nunique()
model = SmartSpendClassifier(num_labels)
model.load_state_dict(torch.load("model.bin"))
model.eval()

preds, labels = [], []

with torch.no_grad():
    for batch in loader:
        out = model(batch["input_ids"], batch["attention_mask"])
        preds.extend(out.argmax(1).tolist())
        labels.extend(batch["labels"].tolist())

print(classification_report(labels, preds))

cm = confusion_matrix(labels, preds)
sns.heatmap(cm, annot=True, fmt="d")
plt.savefig("metrics/confusion_matrix.png")
print("✅ Confusion matrix saved to metrics/")
