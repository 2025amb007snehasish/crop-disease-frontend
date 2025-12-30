async function sendImage() {
    const BACKEND_URL = "https://crop-disease-detection-g9kl.onrender.com/detect";

    const fileInput = document.getElementById("imageInput");
    const resultText = document.getElementById("result");

    if (fileInput.files.length === 0) {
        resultText.innerText = "❌ Please select an image";
        return;
    }

    const formData = new FormData();
    formData.append("image", fileInput.files[0]); // MUST be "image"

    resultText.innerText = "⏳ Predicting...";

    try {
        const response = await fetch(
            BACKEND_URL,
            {
                method: "POST",
                body: formData
            }
        );

        const data = await response.json();
        resultText.innerText = `🌱 Disease: ${data.disease}`;
    } catch (error) {
        resultText.innerText = "❌ Error connecting to backend";
        console.error(error);
    }
}