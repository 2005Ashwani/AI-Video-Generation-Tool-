const mongoose = require("mongoose");

const TrendingNewsSchema = new mongoose.Schema(
    {
        
        latestNews: [
            {
                newsNumber: {
                    type: Number,
                    required: true,
                },
                title: {
                    type: String,
                    required: true,
                },
                link: {
                    type: String,
                    required: true,
                },
                pubDate: {
                    type: String,
                    required: true,
                },
                source: {
                    type: String,
                    required: true,
                },
            }
        ]
    },
    { timestamps: true }
);

const TrendingNews = mongoose.model("TrendingNews", TrendingNewsSchema);

module.exports = TrendingNews;