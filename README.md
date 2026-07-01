# Fraud Detect - Fake Product Detection System  

**Fake Product Review Detection System 📌**  
The **Fake Product Detection System** is a **machine learning-powered web application** that helps users identify whether a product has **genuine or manipulated reviews** on eCommerce platforms. It leverages **Natural Language Processing (NLP)** and **supervised learning models** to analyze reviews and detect fake ones.

---

## Project Analysis

The detailed repository analysis is in [PROJECT_ANALYSIS.md](PROJECT_ANALYSIS.md). It explains the app scope, the main backend/frontend folders, and why the two learning/demo folders are not needed for the current run.

---
## 🌟 Features  

| **Feature**                    | **Description**                                                                                          |
|---------------------------------|----------------------------------------------------------------------------------------------------------|
| **Fake Review Detection**       | Classifies reviews as **Fake** or **Original** using a trained ML model.                                 |
| **User-Friendly Interface**     | Simple, intuitive UI built with **React & Tailwind CSS**.                                                |
| **API Integration**             | Connects to a **Flask backend** for real-time predictions.                                               |
| **Data Upload Support**         | Allows users to upload **CSV datasets** for batch analysis.                                              |
| **Visualization & Insights**    | Displays **review authenticity percentage** with meaningful insights.                                    |
| **Fast & Efficient Processing** | Uses **vectorization techniques** for quick text analysis.                                               |

---

## 🛠 Tech Stack  

✅ **Frontend:** Vite + React + Tailwind CSS  
✅ **Backend:** Flask (REST API)  
✅ **Machine Learning:** Scikit-learn (Logistic Regression)  
✅ **Model Storage:** Joblib for saving/loading `.pkl` models  
✅ **Data Processing:** Pandas & NumPy  

---

## 📌 How It Works ?  

1️⃣ **Train the Machine Learning model** using real & fake review datasets.  
2️⃣ **Save the trained model** as `fake_review_model.pkl`.  
3️⃣ **Run the Flask backend server** to expose a REST API.  
4️⃣ **Connect the React frontend** to interact with the API.  
5️⃣ **Upload or enter product reviews** to get authenticity results.  

⚡ **This system empowers consumers to make informed purchasing decisions by identifying fraudulent product reviews!**  

---

## Project Layout

```sh
FraudDetect - Minor Project/
├── backend/        # Flask API, scraper, and ML model loader
├── frontend/       # React + Vite UI
└── project_images/ # Old screenshots and reference images




You can keep `PROJECT_ANALYSIS.md` and `README.md` in the repo as documentation for the main app.


## Summary

Fraud Detect is a review-analysis web app that scrapes product reviews, runs them through a trained model, and shows whether the product looks genuine, likely fake, or fake. The current UI focuses on a single landing page and analysis page, with the backend unchanged.
