try:
    import tensorflow as tf
except ImportError:
    tf = None
import numpy as np
from PIL import Image
import io
import os

class DiseaseDetector:
    def __init__(self, model_path="models/crop_disease_model.h5"):
        self.model_path = model_path
        self.model = None
        self.classes = [
            "Apple___Apple_scab", "Apple___Black_rot", "Apple___Cedar_apple_rust", "Apple___healthy",
            "Blueberry___healthy", "Cherry_(including_sour)___Powdery_mildew", "Cherry_(including_sour)___healthy",
            "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot", "Corn_(maize)___Common_rust_",
            "Corn_(maize)___Northern_Leaf_Blight", "Corn_(maize)___healthy", "Grape___Black_rot",
            "Grape___Esca_(Black_Measles)", "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)", "Grape___healthy",
            "Orange___Haunglongbing_(Citrus_greening)", "Peach___Bacterial_spot", "Peach___healthy",
            "Pepper,_bell___Bacterial_spot", "Pepper,_bell___healthy", "Potato___Early_blight",
            "Potato___Late_blight", "Potato___healthy", "Raspberry___healthy", "Soybean___healthy",
            "Squash___Powdery_mildew", "Strawberry___Leaf_scorch", "Strawberry___healthy",
            "Tomato___Bacterial_spot", "Tomato___Early_blight", "Tomato___Late_blight", "Tomato___Leaf_Mold",
            "Tomato___Septoria_leaf_spot", "Tomato___Spider_mites Two-spotted_spider_mite",
            "Tomato___Target_Spot", "Tomato___Tomato_Yellow_Leaf_Curl_Virus", "Tomato___Tomato_mosaic_virus",
            "Tomato___healthy"
        ]
        self.treatments = {
            "Tomato___Early_blight": "Remove infected leaves, apply fungicide (copper-based), improve air circulation.",
            "Potato___Late_blight": "Apply fungicides immediately, avoid overhead watering, remove infected plants.",
            "Apple___Apple_scab": "Remove fallen leaves, prune trees for better air flow, apply sulfur or copper sprays.",
            "default": "Consult a local agronomist, ensure proper drainage, and remove affected plant parts."
        }

    def _load_model(self):
        if self.model is None:
            if os.path.exists(self.model_path):
                self.model = tf.keras.models.load_model(self.model_path)
            else:
                # For demo purposes, we'll use a mock if model file is missing
                # In production, we'd ensure the model is downloaded/present
                print(f"Model not found at {self.model_path}. Using mock inference.")
                pass

    def detect(self, image_bytes):
        self._load_model()

        # Preprocessing (MobileNet standard)
        img = Image.open(io.BytesIO(image_bytes)).convert('RGB')
        img = img.resize((224, 224))
        img_array = np.array(img) / 255.0
        img_array = np.expand_dims(img_array, axis=0)

        if self.model:
            predictions = self.model.predict(img_array)
            idx = np.argmax(predictions[0])
            disease = self.classes[idx]
            confidence = float(predictions[0][idx])
        else:
            # Mock result for demo
            disease = "Tomato___Early_blight"
            confidence = 0.92

        treatment = self.treatments.get(disease, self.treatments["default"])

        return {
            "disease_name": disease.replace("___", " ").replace("_", " "),
            "confidence": round(confidence * 100, 2),
            "treatment": treatment
        }

detector = DiseaseDetector()
