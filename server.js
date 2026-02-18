const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

app.get("/clothing/:userId", async (req, res) => {
    const userId = req.params.userId;

    try {
        const response = await axios.post(
            "https://catalog.roblox.com/v1/search/items/details",
            {
                Category: 3,
                CreatorTargetId: parseInt(userId),
                CreatorType: "User",
                SortType: 3,
                Limit: 50,
                IncludeNotForSale: false
            }
        );

        res.json(response.data);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Failed to fetch" });
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
