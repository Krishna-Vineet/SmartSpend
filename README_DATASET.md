



# ✅ *📄 Dataset Documentation*



markdown

# 📊 SmartSpend – Dataset Documentation



This document describes the dataset used to train and evaluate **SmartSpend**, an automatic categorisation system for UPI & bank transaction messages using fine-tuned language models.



---



# ✅ 1. Dataset Overview



SmartSpend uses a **curated, anonymised, and partially synthetic dataset** representing Indian SMS-style financial transaction messages.  

These include:



- UPI payments  

- Debit/Credit card spends  

- Bank deposits & transfers  

- Bill payments  

- Merchant payments  

- Wallet transactions  

- Subscription deductions  



All data is synthetic or anonymised to ensure **zero personal or sensitive information**.



---



# ✅ 2. Data Sources



The dataset is built by combining multiple sources:



### ✅ **A. Public Datasets**

- Kaggle – Bank/UPI SMS datasets  

- Open-source financial text datasets  

- SMS transaction corpora from academic publications  



### ✅ **B. Synthetic Data Generation**

We generated additional Indian-style transaction messages such as:



- “₹450 spent at Zomato via UPI”

- “₹1200 paid to BESCOM using PhonePe”

- “₹5000 transferred to SBI Account XXXX 3421”



Synthetic generation ensures:

- Class balance  

- Linguistic diversity  

- Coverage of Indian UPI formats  

- No PII exposure  



### ✅ **C. Augmented Samples**

We added noise variations:

- Typos  

- Missing spaces  

- Hinglish mixed sentences  

- Abbreviation variations (GPay, G-Pay, Google Pay)  



This helps robustness.



---



# ✅ 3. Data Fields



| Field Name     | Type    | Description |

|----------------|---------|-------------|

| `id`           | Integer | Unique sample ID |

| `message_text` | String  | SMS-style transaction description |

| `category`     | String  | Assigned label for supervised training |



---



# ✅ 4. Category Definitions



SmartSpend uses the following default categories:



- **Food**  

- **Shopping**  

- **Utilities**  

- **Travel**  

- **Transfers**  

- **Income**  

- **Others**



These can be modified through:







configs/categories.yaml







---



# ✅ 5. Preprocessing Steps



Every message undergoes standardised cleaning:



### ✅ **1. Lowercasing**

Uniform text representation.



### ✅ **2. Masking sensitive tokens**

- Card numbers → `<CARD_NUM>`

- 4-digit patterns → `<NUM>`

- Amounts → `<AMOUNT>`

- UPI handles → `<UPI>`



### ✅ **3. Normalisation**

- Removing double spaces  

- Mapping GPay / Google Pay / PhonePe → `<UPI>`  



### ✅ **4. Tokenisation**

Performed using the DistilBERT tokenizer.



---



# ✅ 6. Data Split



The dataset is divided into:



- **70% Training**  

- **15% Validation**  

- **15% Test**



Splits maintain category balance.



---



# ✅ 7. Sample Rows







1, "₹450 spent at Zomato on HDFC Credit Card", Food

2, "₹1200 paid to BESCOM via PhonePe", Utilities

3, "₹2000 credited from ABC Pvt Ltd Salary", Income

4, "₹350 sent to Paytm Mall via UPI TXN 129834", Shopping

5, "₹620 paid at Uber Rides using Google Pay", Travel







---



# ✅ 8. Ethical Considerations



### ✅ **No real user financial data**  

All data is:

- Synthetic  

- Publicly available  

- Anonymised  



### ✅ **No PII**  

Masked fields include:

- Account numbers  

- UPI IDs  

- Phone numbers  

- Merchant IDs  



### ✅ **Safe for research & open-source use**



---



# ✅ 9. Limitations



- Some categories may overlap linguistically (e.g., Shopping vs Others)  

- Highly domain-specific merchants may require fine-tuning  

- Real-world SMS variations differ across banks  



---



# ✅ 10. Licensing



All synthetic components are released under the **MIT License**.  

Public datasets retain their original licenses.



---



# ✅ 11. Version



**Dataset Version:** 1.0  

**Last Updated:** 08-11-2025 

**Maintainer:** ShubhLabh (SmartSpend Project)







<div align="center">



✅ SmartSpend Dataset — Clean • Safe • Synthetic • Balanced  



</div>







