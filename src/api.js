const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";


export async function predictCrop(imageFile) {
    const formData = new FormData();
    formData.append("file", imageFile);

    const res = await fetch(`${API_BASE}/predict`, {
        method: "POST",
        body: formData
    });

    if (!res.ok) {
        throw new Error("Prediction failed");
    }

    return res.json();
}

export async function getLanguage(lang) {
    const res = await fetch(`${API_BASE}/language/${lang}`);
    return res.json();
}
