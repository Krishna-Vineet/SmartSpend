<div align="center">

# 🚀 SmartSpend  
### *Automatic Categorisation of UPI & Bank Transactions using Fine-Tuned Language Models*

![Python](https://img.shields.io/badge/Python-3.10-blue?logo=python)
![PyTorch](https://img.shields.io/badge/PyTorch-2.x-red?logo=pytorch)
![Transformers](https://img.shields.io/badge/HuggingFace-Transformers-yellow?logo=huggingface)
![Status](https://img.shields.io/badge/Status-Active-brightgreen)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

*A privacy-first, explainable, and ML-powered financial intelligence system designed for Indian UPI & bank SMS messages.*

</div>

---

## 📌 Overview

SmartSpend transforms raw UPI/bank transaction messages into structured spending categories such as:

✅ Food  
✅ Shopping  
✅ Utilities  
✅ Travel  
✅ Transfers  
✅ Income  
✅ Others  

It uses a **fine-tuned DistilBERT model**, **attention-based explainability**, and a **config-driven taxonomy** that can be modified without retraining.

Designed for ML hackathons, finance tools, personal expense tracking, and research.

---

## ✨ Features

- ✅ **Fine-Tuned DistilBERT** for Indian financial text  
- ✅ **Configurable taxonomy** via YAML (add categories without retraining!)  
- ✅ **Explainability** using transformer attention weights  
- ✅ **Noise-robust** SMS parsing & text cleaning  
- ✅ **Batch inference & confidence scores**  
- ✅ **Local-only processing** (no API calls → data stays private)  
- ✅ **Hackathon-ready deliverables** (metrics, demo, dataset docs)

---

## 📁 Project Structure



SmartSpend/
│
├── configs/
│   └── categories.yaml
├── data/
│   ├── sample_dataset.csv
│   └── README_DATASET.md
├── metrics/
│   └── confusion_matrix.png
├── src/
│   ├── *init*.py
│   ├── preprocess.py
│   ├── dataset.py
│   ├── model.py
│   ├── train.py
│   ├── evaluate.py
│   ├── predict.py
│   └── explain.py
├── requirements.txt
└── README.md

`

---

## 🧠 Installation

bash
git clone https://github.com/<Krishna-Vineet>/SmartSpend
cd SmartSpend

python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # Mac/Linux

pip install -r requirements.txt
`

---

## 🔧 Training the Model

bash
python -m src.train


✅ Cleans data
✅ Tokenizes
✅ Fine-tunes DistilBERT
✅ Saves model as `model.bin`

---

## 📈 Evaluate Performance

bash
python -m src.evaluate


Outputs:

* ✅ Macro F1-score
* ✅ Per-class F1
* ✅ Confusion matrix (saved in `metrics/`)

---

## 🔮 Make Predictions

bash
python -m src.predict


Example:


Enter transaction text: ₹450 spent at Zomato via GPay
Prediction: Food (0.97 confidence)


---

## 🔍 Explainability

bash
python -m src.explain


Displays token importance graph (attention heatmap).

---

## 🧩 Modify Categories (No Retraining Needed)

Open:

yaml
configs/categories.yaml


Add a new category:

yaml
- Subscriptions


Now run:


python -m src.predict


Model will classify Netflix/Spotify-style transactions → *Subscriptions*.

---

## 📦 Deliverables (Hackathon Ready)

* ✅ Source code repo (this repo)
* ✅ Dataset documentation (`data/README_DATASET.md`)
* ✅ Metrics report (macro F1, per-class F1 & confusion matrix)
* ✅ Short demo showcasing:

  * Pipeline execution
  * Evaluation
  * Predictions + confidence
  * Explainability
  * Taxonomy modification

---

## 🧪 Tech Stack

* **Python 3.10+**
* **PyTorch** (transformer fine-tuning)
* **HuggingFace Transformers**
* **Scikit-Learn** (metrics)
* **Matplotlib / Seaborn**
* **YAML Configs**

---

## 📜 License

This project is licensed under the **MIT License** — use freely, modify freely.

---

## ⭐ Show Support

If you find this project helpful, consider giving it a **star** ⭐ on GitHub!


⭐➡ [Github Source Code](https://github.com/Krishna-Vineet/SmartSpend)


---

<div align="center">

### Built with ❤ by Team ShubhLabh

*Transforming raw financial data into intelligent insights.*

</div>
