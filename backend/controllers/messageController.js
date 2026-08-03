const Conversation = require("../models/Conversation");
const Message = require("../models/Message");

console.log("✅ Message Controller Loaded");

// ===============================
// Send Message
// ===============================
const sendMessage = async (req, res) => {

    try {

        console.log("\n========== SEND MESSAGE ==========");

        const sender = req.user.id;
        const { receiver, text } = req.body;

        console.log("Sender:", sender);
        console.log("Receiver:", receiver);
        console.log("Text:", text);

        let conversation = await Conversation.findOne({
            participants: { $all: [sender, receiver] }
        });

        console.log("Existing Conversation:", conversation);

        if (!conversation) {

            console.log("⚡ Creating New Conversation...");

            conversation = await Conversation.create({
                participants: [sender, receiver]
            });

            console.log("✅ Conversation Created:");
            console.log(conversation);

        }

        console.log("Saving Message...");

        const message = await Message.create({
            conversation: conversation._id,
            sender,
            receiver,
            text
        });

        console.log("✅ Message Saved:", message._id);

        conversation.lastMessage = text;
        conversation.lastMessageTime = new Date();

        await conversation.save();

        console.log("✅ Conversation Updated");

        return res.status(201).json({
            success: true,
            message: "Message Sent Successfully",
            data: message
        });

    } catch (err) {

        console.log("❌ SEND MESSAGE ERROR");
        console.log(err);

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

// ===============================
// Get Messages
// ===============================
const getMessages = async (req, res) => {

    try {

        console.log("\n========== GET MESSAGES ==========");

        const messages = await Message.find({
            conversation: req.params.conversationId
        })
        .populate("sender", "fullName profileImage")
        .sort({ createdAt: 1 });

        console.log("Messages Found:", messages.length);

        return res.json({
            success: true,
            messages
        });

    } catch (err) {

        console.log(err);

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

// ===============================
// Get Conversations
// ===============================
const getConversations = async (req, res) => {

    try {

        console.log("\n========== GET CONVERSATIONS ==========");
        console.log("Logged User:", req.user);

        const conversations = await Conversation.find({
            participants: req.user.id
        })
        .populate("participants", "fullName profileImage")
        .sort({ lastMessageTime: -1 });

        console.log("Conversations Found:", conversations.length);
        console.log(JSON.stringify(conversations, null, 2));

        return res.json({
            success: true,
            conversations
        });

    } catch (err) {

        console.log(err);

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

module.exports = {
    sendMessage,
    getMessages,
    getConversations
};