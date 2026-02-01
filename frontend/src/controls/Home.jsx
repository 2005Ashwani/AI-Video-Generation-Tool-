import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function Home() {
  const navigate = useNavigate(); 

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1 mb-6 rounded-full bg-white shadow text-sm font-medium text-gray-700"
          >
            ✨ AI Reel Generator
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900"
          >
            Make Reels from <br />
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
              Trending News
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-6 text-lg md:text-xl text-gray-600"
          >
            Turn breaking and trending news into engaging short videos using AI.
            Perfect for Instagram Reels, YouTube Shorts, and more.
          </motion.p>

          {/* Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            className="mt-10"
          >
            <button
              className="
                px-8 py-4 rounded-xl text-lg font-semibold text-white
                bg-gradient-to-r from-indigo-500 to-purple-600
                hover:scale-105 hover:shadow-xl
                transition-all duration-300 ease-out
              "
              onClick={() => navigate("/TrendingNews")} 
            >
              🚀 Generate Video
            </button>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}

export default Home;
