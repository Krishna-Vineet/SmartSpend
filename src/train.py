import torch
import pandas as pd
from torch.optim import AdamW
from torch.utils.data import DataLoader
from sklearn.model_selection import train_test_split
from transformers import DistilBertTokenizer

from src.preprocess import clean_text
from src.model import SmartSpendClassifier
from src.dataset import TransactionDataset

df = pd.read_csv("data/sample_dataset.csv")
df["message_text"] = df["message_text"].apply(clean_text)

tokenizer = DistilBertTokenizer.from_pretrained("distilbert-base-uncased")

train_df, val_df = train_test_split(df, test_size=0.2, random_state=42)

train_ds = TransactionDataset(train_df, tokenizer)
val_ds = TransactionDataset(val_df, tokenizer)

train_loader = DataLoader(train_ds, batch_size=4, shuffle=True)
val_loader = DataLoader(val_ds, batch_size=4, shuffle=False)

num_labels = df["category"].nunique()
model = SmartSpendClassifier(num_labels)

optimizer = AdamW(model.parameters(), lr=2e-5)
loss_fn = torch.nn.CrossEntropyLoss()

device = "cuda" if torch.cuda.is_available() else "cpu"
model.to(device)

print("✅ Training started...")

for epoch in range(3):
    model.train()
    total_loss = 0
    for batch in train_loader:
        input_ids = batch["input_ids"].to(device)
        mask = batch["attention_mask"].to(device)
        labels = batch["labels"].to(device)

        optimizer.zero_grad()
        outputs = model(input_ids, mask)
        loss = loss_fn(outputs, labels)
        loss.backward()
        optimizer.step()

        total_loss += loss.item()

    print(f"Epoch {epoch+1} Loss: {total_loss:.4f}")

torch.save(model.state_dict(), "model.bin")
print("✅ Training complete — model saved as model.bin")
