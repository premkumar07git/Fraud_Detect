# Fraud Detect Project Analysis

## Overview
Fraud Detect is the main review-analysis web application in this repository. It uses a Flask backend and a React + Vite frontend to analyze product reviews and classify a product as genuine, likely fake, or fake.

## Main Parts
- `FraudFilter - Minor Project/backend/`: Flask API, scraper, and ML prediction logic.
- `FraudFilter - Minor Project/frontend/`: React UI for CSV upload and product-link analysis.
- `FraudFilter - Minor Project/backend/model/`: Trained model and vectorizer files.

## How the App Works
1. A user uploads a CSV file or pastes a supported product review URL.
2. The backend scrapes or reads the review data.
3. The text is cleaned and converted into features.
4. The model predicts fake vs genuine reviews.
5. The frontend shows the final authenticity result.

## What Is Required To Run
Only the main app folder is required for the current project:
- `FraudFilter - Minor Project/`

The other two folders below are separate learning/demo projects and are not required for the main app:
- `Tiny Sentiment Analysis - Learning/`
- `tiny-fake-review-detector/`

They can stay in the workspace for reference, but they should usually be excluded from a clean GitHub upload.

## Notes For GitHub
- Ignore local environments like `venv/` and `node_modules/`.
- Ignore generated files like `dist/`, `uploads/`, and `scraped_files/`.
- Keep the README focused on the main app only.

## Short Summary
This repository is a fake review detection system focused on product authenticity analysis. The current frontend is a streamlined single-page experience, and the backend remains the core engine for scraping and prediction.