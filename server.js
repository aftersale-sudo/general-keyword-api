const express = require("express");
const app = express();

app.use(express.json());

app.post("/extract", (req, res) => {
  const { text, keyword } = req.body;

  // Validasi input
  if (!text) {
    return res.json({ success: false, message: "Text is required" });
  }

  if (!keyword) {
    return res.json({ success: false, message: "Keyword is required" });
  }

  // Dynamic RegEx
  const regex = new RegExp(`${keyword}[A-Za-z0-9-]+`, "i");

  const match = text.match(regex);

  if (!match) {
    return res.json({
      success: false,
      message: `No word found starting with ${keyword}`
    });
  }

  return res.json({
    success: true,
    result: match[0]
  });
});

app.listen(3000, () => console.log("API running on port 3000"));
