import React, { useState } from "react";
import { API_BASE_URL } from "../config";

const Notes = () => {
    const [text, setText] = useState("");
    const [notes, setNotes] = useState("");

    const handleGenerate = async () => {
        const res = await fetch(`${API_BASE_URL}/generate/`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text, mode: "notes" }),
        });
        const data = await res.json();
        setNotes(data.result || "No notes generated.");
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <h1 className="text-3xl font-bold mb-4">Generate Notes</h1>
            <textarea
                className="w-full p-3 rounded bg-gray-800 mb-4"
                rows="5"
                placeholder="Paste your study material..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button
                onClick={handleGenerate}
                className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-white"
            >
                Generate
            </button>
            {notes && (
                <div className="mt-6 p-4 bg-gray-800 rounded">
                    <h2 className="text-xl font-semibold mb-2">Generated Notes</h2>
                    <p>{notes}</p>
                </div>
            )}
        </div>
    );
};

export default Notes;
