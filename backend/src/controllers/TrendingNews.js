const Parser = require("rss-parser");
const TrendingNews = require("../models/TrendingNewsModel");

const getTrendingNews = async (req, res) => {
    try {
        const parser = new Parser();
        console.log("Fetching trending news from Google News RSS feed...");

        const feed = await parser.parseURL(
            "https://news.google.com/rss?hl=en-IN&gl=IN&ceid=IN:en"
        );

        if (!feed) {
            return res.status(404).json({ message: "No news found" });
        }

        // Randomly select 5 articles
        const articles = feed.items
            .sort(() => Math.random() - 0.5)
            .slice(0, 5)
            .map((item, index) => ({
                newsNumber: index + 1,
                title: item.title,
                link: item.link,
                pubDate: item.pubDate,
                source: "Google News",
            }));


        // update in DB
        const newsDocument = await TrendingNews.create({
            latestNews: articles
        });


        res.status(200).json(newsDocument);

    } catch (error) {
        console.error("Error fetching trending news:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch trending news",
            error: error.message,
        });
    }
};

module.exports = getTrendingNews;