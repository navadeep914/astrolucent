import os
from fastapi import FastAPI
from dotenv import load_dotenv # Import the library

# Load all the variables from the .env file
load_dotenv() 

# Now you can access the variables using os.getenv()
HF_TOKEN_FROM_ENV = os.getenv("HF_TOKEN")

# ... rest of your FastAPI app code
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

# Import the function and the loaded model from your new processor file
from app.nlp_processor import extract_drug_entities, NLP_PIPELINE

# --- Application Setup ---
app = FastAPI(
    title="HandsDocAI NLP Microservice",
    description="A specialized service for drug name extraction using Hugging Face."
)

# --- API Data Models ---
class PrescriptionText(BaseModel):
    text: str

# --- API Endpoints ---
@app.get("/", tags=["Health Check"])
def read_root():
    """Check if the microservice is running and the model is loaded."""
    return {
        "status": "OK",
        "message": "Service is active.",
        "model_loaded": NLP_PIPELINE is not None
    }

@app.post("/extract-drugs", tags=["NLP"])
async def process_text_for_drugs(data: PrescriptionText):
    """
    Receives text and uses the NLP processor to extract drug names.
    """
    if not NLP_PIPELINE:
        raise HTTPException(
            status_code=503,
            detail="NLP model is not available. Please check server logs."
        )

    try:
        # Call the clean, imported function to do the heavy lifting
        unique_drugs = extract_drug_entities(data.text)
        return {"extracted_drugs": unique_drugs}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An error occurred during NLP processing: {e}")