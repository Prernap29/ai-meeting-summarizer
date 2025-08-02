const router = require("express").Router();
const multer = require("multer");
const auth = require("../middleware/authMiddleware");
const { uploadMeeting } = require("../controllers/meetingController");

const upload = multer({ dest: "uploads/" });

router.post("/upload", auth, upload.single("file"), uploadMeeting);

module.exports = router;