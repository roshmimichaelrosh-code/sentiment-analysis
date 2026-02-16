import os
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

# Get directory of this script
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Load dataset from the same folder as this script
data_path = os.path.join(BASE_DIR, "EmotionDetection.csv")
data = pd.read_csv(data_path)
print("EmotionDetection.csv loaded successfully")

# IMPORTANT: change column names if your CSV uses different names
X = data["text"]        # text column
y = data["Emotion"]     # label column

# Convert text into numerical features
vectorizer = TfidfVectorizer()
X_vectorized = vectorizer.fit_transform(X)

# Train model
model = LogisticRegression(max_iter=200)  # increase max_iter to ensure convergence
model.fit(X_vectorized, y)

# Prediction function
def predict_sentiment(text):
    text_vector = vectorizer.transform([text])
    prediction = model.predict(text_vector)
    return prediction[0]
