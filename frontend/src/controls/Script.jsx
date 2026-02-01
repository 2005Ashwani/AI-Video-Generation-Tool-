import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

function TrendingScript() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [scriptData, setScriptData] = useState([]);
  const [error, setError] = useState("");

  if (!state?.news) {
    navigate("/TrendingScript");
    return null;
  }

  const { news } = state;

  const generateScript = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.post("http://localhost:3000/newsToScript", {
        title: news.title,
        source: news.source,
        platform: "Instagram Reels",
        targetAudience: "Indian students & job seekers",
        tone: "Suspenseful, Informative",
      });

      setScriptData(response.data.data || []);
    } catch (err) {
      setError("Failed to generate script. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const updateLine = (index, value) => {
    const updated = [...scriptData];
    updated[index].imageScript = value;
    setScriptData(updated);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white flex flex-col items-center px-6 py-10">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-extrabold mb-6 tracking-wide text-center"
      >
        🎬 Make Reel from Trending News
      </motion.h1>

      {/* Selected News Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-3xl bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-2xl shadow-xl mb-8"
      >
        <h2 className="text-xl font-semibold">{news.title}</h2>
        <p className="text-sm opacity-80 mt-1">{news.source}</p>
      </motion.div>

      {/* Generate Button */}
      <button
        onClick={generateScript}
        className="mb-10 px-8 py-3 rounded-full bg-pink-500 hover:bg-pink-600 transition font-semibold shadow-lg"
      >
        🚀 Generate Reel Script
      </button>

      {/* Loader */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-gray-300">Generating viral script...</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error */}
      {error && <p className="text-red-400 mt-4">{error}</p>}

      {/* Script Output */}
      <div className="w-full max-w-4xl mt-10 space-y-6">
        {scriptData.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            {item.imageScript}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default TrendingScript;
