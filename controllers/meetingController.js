const fs = require("fs");
const path = require("path");
const transcriber = require("../utils/transcriber");
const summarizer = require("../utils/summarizer");

exports.uploadMeeting = async(req, res) => {
    const filePath = req.file.path;

    const text = await transcriber(filePath); // AI Speech → Text
    const summary = await summarizer(text); // Summarize content

    res.json({ text, summary });
};