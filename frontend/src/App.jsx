import { useState } from "react";
import { Home, Folder, User } from "lucide-react";
import { API_BASE_URL } from "../config";


export default function App() {
  const [active, setActive] = useState("home");

  return (
    <div className="flex h-screen bg-[#0f172a] text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1e293b] p-4 flex flex-col justify-between">
        <div>
          <h1 className="text-xl font-bold mb-6">Beeka AI</h1>
          <nav className="space-y-2">
            <button
              onClick={() => setActive("home")}
              className={`flex items-center w-full px-3 py-2 rounded-lg hover:bg-[#334155] ${active === "home" ? "bg-[#334155]" : ""
                }`}
            >
              <Home className="mr-2 w-5 h-5" /> Home
            </button>
            <button
              onClick={() => setActive("folder")}
              className={`flex items-center w-full px-3 py-2 rounded-lg hover:bg-[#334155] ${active === "folder" ? "bg-[#334155]" : ""
                }`}
            >
              <Folder className="mr-2 w-5 h-5" /> Create Folder
            </button>
          </nav>
        </div>

        <div className="space-y-2">
          <button className="flex items-center w-full px-3 py-2 rounded-lg hover:bg-[#334155]">
            <User className="mr-2 w-5 h-5" /> Profile
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8 overflow-auto">
        <h2 className="text-2xl font-semibold mb-6">Study Guide</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card title="Chat with AI" desc="Get instant help and explanations" />
          <Card title="Generate Notes" desc="Create AI-powered study notes" />
          <Card title="Quiz" desc="Test your knowledge" />
          <Card title="Flashcards" desc="Review with smart flashcards" />
          <Card title="Solve" desc="Writing Essays, Reports, and more" />
        </div>
      </main>
    </div>
  );
}

function Card({ title, desc }) {
  return (
    <div className="bg-[#1e293b] rounded-xl p-6 hover:bg-[#334155] transition">
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-gray-400">{desc}</p>
    </div>
  );
}
