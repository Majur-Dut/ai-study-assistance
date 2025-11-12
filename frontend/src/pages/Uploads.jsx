import React, { useState } from "react";
import { API_BASE_URL } from "../config";

const Upload = () => {
    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");
    const [preview, setPreview] = useState("");

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch(`${API_BASE_URL}/upload/`, {
            method: "POST",
            body: formData,
        });

        const data = await res.json();
        if (data && data.text) {
            setMessage("Upload complete!");
            setPreview(data.text);
        } else {
            setMessage(data.message || "Upload complete!");
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
            <h1 className="text-3xl font-bold mb-4">Upload Study Material</h1>
            <form onSubmit={handleUpload} className="bg-gray-800 p-6 rounded-xl shadow-lg">
                <input
                    type="file"
                    onChange={(e) => setFile(e.target.files[0])}
                    className="mb-4 text-gray-200"
                />
                <button
                    type="submit"
                    className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
                >
                    Upload
                </button>
            </form>
            {message && <p className="mt-4 text-green-400">{message}</p>}
            {preview && (
                <div className="mt-4 max-w-3xl bg-gray-800 p-4 rounded text-sm text-gray-200 whitespace-pre-wrap">
                    {preview.slice(0, 1500)}
                    {preview.length > 1500 ? "..." : ""}
                </div>
            )}
        </div>
    );
};

export default Upload;
