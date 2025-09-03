from transformers import pipeline
from typing import List, Dict

# --- 1. Load the NLP Model ---
# This model is loaded once when the application starts, making the API fast.
# We wrap it in a try-except block to handle potential download or loading errors.
try:
    print("Loading BioMedical NER model from Hugging Face...")
    # This model is specifically trained to recognize entities in medical text.
    # The 'aggregation_strategy="simple"' combines word pieces like "Lisin" and "opril"
    # into a single entity "Lisinopril".
    NLP_PIPELINE = pipeline(
        "ner",
        model="d4data/biomedical-ner-all",
        aggregation_strategy="simple"
    )
    print("Model loaded successfully! ✅")
except Exception as e:
    print(f"CRITICAL: Failed to load NLP model. The service will not be able to process text. Error: {e}")
    NLP_PIPELINE = None

# --- 2. Define the Processing Function ---
def extract_drug_entities(text: str) -> List[str]:
    """
    Processes a string of text to extract unique drug and chemical entities
    using the pre-loaded NER pipeline.

    Args:
        text: The input string from a prescription or medical note.

    Returns:
        A list of unique drug and chemical names found in the text.
    """
    # First, check if the model was loaded successfully
    if not NLP_PIPELINE:
        print("Cannot process text because NLP model is not available.")
        return []

    # Run the text through the NER pipeline to find all entities
    entities: List[Dict] = NLP_PIPELINE(text)

    # Filter the results to keep only the entities classified as "Drug" or "Chemical"
    drug_entities = [
        entity['word'] for entity in entities
        if entity['entity_group'] in ["Drug", "Chemical"]
    ]

    # Return a list of unique drug names by converting to a set and back to a list
    return list(set(drug_entities))