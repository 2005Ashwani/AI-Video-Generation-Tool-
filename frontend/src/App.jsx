import "./App.css";
import Home from "./controls/Home";
import TrendingNews from "./controls/TrendingNews";
import TrendingScript from "./controls/Script";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
   

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/TrendingNews" element={<TrendingNews />} />
        <Route path="/TrendingScript" element={<TrendingScript />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
