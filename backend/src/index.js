const express = require("express");
const cors = require("cors");

const connectDB = require("./config/Database");
const TrendingNewsController = require("./controllers/TrendingNews");
const NewsToScriptController = require("./controllers/NewsToScript");
// const ScriptToImage = require("./controllers/scriptToVideo");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

app.get("/trendingNews", TrendingNewsController);
app.post("/newsToScript", NewsToScriptController);
// app.post("/scriptToImage", ScriptToImage);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});