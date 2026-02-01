import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
};

const SkeletonItem = () => (
  <div className="p-5 rounded-2xl bg-white/50 border border-gray-200 animate-pulse">
    <div className="h-5 bg-gray-200 rounded-md w-3/4 mb-3"></div>
    <div className="h-3 bg-gray-100 rounded-md w-1/2"></div>
  </div>
);

function TrendingScript() {
  const navigate = useNavigate();

  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch("http://localhost:3000/trendingNews");
        const data = await res.json();
        setNews(data.latestNews || []);
      } catch (err) {
        console.error("Failed to fetch news", err);
      } finally {
        // Keeping the loader for at least 1.5s for "vibe" consistency if needed
        setTimeout(() => setLoading(false), 800);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans antialiased text-slate-900">
      <Navbar />

      <main className="max-w-3xl mx-auto px-6 py-16">
        {/* Heading Section */}
        <header className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-widest uppercase bg-indigo-100 text-indigo-600 rounded-full"
          >
            Real-time Updates
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black tracking-tight text-slate-900"
          >
            Trending <span className="text-indigo-600">Stories</span>
          </motion.h1>
          <p className="mt-4 text-slate-500 text-lg">
            Select a headline to start crafting your script.
          </p>
        </header>

        {/* Content Area */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loader"
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {[1, 2, 3, 4, 5].map((i) => (
                  <SkeletonItem key={i} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="list"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                {news.map((item) => (
                  <motion.div
                    key={item._id}
                    variants={itemVariants}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelected(item)}
                    className={`
                      group cursor-pointer p-6 rounded-2xl border transition-all duration-300
                      ${
                        selected?._id === item._id
                          ? "border-indigo-500 bg-white shadow-[0_20px_50px_rgba(79,70,229,0.15)] ring-1 ring-indigo-500/20"
                          : "border-slate-200 bg-white hover:border-indigo-300 hover:shadow-xl"
                      }
                    `}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h2
                          className={`text-lg font-bold leading-snug transition-colors ${selected?._id === item._id ? "text-indigo-600" : "text-slate-800"}`}
                        >
                          {item.title}
                        </h2>
                        <div className="flex items-center gap-3 mt-3">
                          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors">
                            {item.source}
                          </span>
                          <span className="text-xs text-slate-400">
                            {new Date(item.pubDate).toLocaleDateString(
                              undefined,
                              { month: "short", day: "numeric" },
                            )}
                          </span>
                        </div>
                      </div>
                      <div
                        className={`transition-opacity ${selected?._id === item._id ? "opacity-100" : "opacity-0"}`}
                      >
                        <div className="bg-indigo-600 p-1.5 rounded-full text-white">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Floating Action/Output Section */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-8 left-6 right-6 md:left-auto md:right-auto md:w-full md:max-w-3xl"
            >
              <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-2xl border border-slate-700 backdrop-blur-xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex-1">
                    <p className="text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
                      Ready to create?
                    </p>
                    <h3 className="text-lg font-medium line-clamp-1">
                      {selected.title}
                    </h3>
                  </div>
                  <button
                    className="
                      relative overflow-hidden group px-8 py-3.5 rounded-xl font-bold text-white
                      bg-indigo-600 hover:bg-indigo-500 transition-all active:scale-95 whitespace-nowrap
                    "
                    onClick={() =>
                      navigate("/TrendingScript", {
                        state: {
                          news: selected,
                        },
                      })
                    }
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      ✨ Generate Script
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default TrendingScript;
