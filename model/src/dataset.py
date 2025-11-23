import pandas as pd
from torch.utils.data import Dataset

class TransactionDataset(Dataset):
    def __init__(self, df, tokenizer, max_len=128):
        self.texts = df['message_text'].tolist()
        self.labels = df['category'].astype('category').cat.codes
        self.tokenizer = tokenizer
        self.max_len = max_len

    def __len__(self):
        return len(self.texts)

    def __getitem__(self, i):
        enc = self.tokenizer(
            self.texts[i],
            padding="max_length",
            truncation=True,
            max_length=self.max_len,
            return_tensors="pt"
        )
        return {
            "input_ids": enc["input_ids"].flatten(),
            "attention_mask": enc["attention_mask"].flatten(),
            "labels": int(self.labels.iloc[i])
        }
