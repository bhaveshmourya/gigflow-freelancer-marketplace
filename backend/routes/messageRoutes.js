const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const controller = require("../controllers/messageController");

console.log(controller);

const {
    sendMessage,
    getMessages,
    getConversations
} = controller;

router.post("/send", auth, sendMessage);
router.get("/:conversationId", auth, getMessages);
router.get("/", auth, getConversations);

module.exports = router;