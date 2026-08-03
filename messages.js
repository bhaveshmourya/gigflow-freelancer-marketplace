const API = "http://localhost:5000/api/messages";

const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user"));

let currentConversation = null;
let currentReceiver = null;

// =========================
// Load Conversations
// =========================

async function loadConversations() {

    try {

        const res = await fetch(API, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await res.json();

        console.log("========== API RESPONSE ==========");
        console.log(data);

        console.log("========== LOCAL USER ==========");
        console.log(user);

        const list = document.getElementById("conversationList");
        list.innerHTML = "";

        if (!data.success || data.conversations.length === 0) {

            list.innerHTML = `
                <div style="padding:20px;text-align:center;color:gray;">
                    No Conversations Yet
                </div>
            `;

            return;
        }

        data.conversations.forEach(conversation => {

            const otherUser = conversation.participants.find(
                p => String(p._id) !== String(user._id)
            );

            if (!otherUser) return;

            const card = document.createElement("div");

            card.style.padding = "16px";
            card.style.cursor = "pointer";
            card.style.borderBottom = "1px solid #ddd";

            card.innerHTML = `
                <strong>${otherUser.fullName}</strong><br>
                <small>${conversation.lastMessage || "No Messages Yet"}</small>
            `;

            card.onclick = () => {

                currentConversation = conversation._id;
                currentReceiver = otherUser._id;

                console.log("Selected Conversation:", currentConversation);
                console.log("Selected Receiver:", currentReceiver);

                document.getElementById("chatUserName").innerText =
                    otherUser.fullName;

                loadMessages();

            };

            list.appendChild(card);

        });

    } catch (err) {

        console.log("LOAD CONVERSATION ERROR:", err);

    }

}

// =========================
// Load Messages
// =========================

async function loadMessages() {

    if (!currentConversation) return;

    try {

        const res = await fetch(`${API}/${currentConversation}`, {

            headers: {
                Authorization: `Bearer ${token}`
            }

        });

        const data = await res.json();

        const box = document.getElementById("chatMessages");

        box.innerHTML = "";

        data.messages.forEach(msg => {

            const mine = String(msg.sender._id) === String(user._id);

            const div = document.createElement("div");

            div.style.maxWidth = "60%";
            div.style.padding = "12px";
            div.style.borderRadius = "10px";
            div.style.marginBottom = "10px";

            if (mine) {

                div.style.background = "#4f46e5";
                div.style.color = "#fff";
                div.style.marginLeft = "auto";

            } else {

                div.style.background = "#eee";

            }

            div.innerHTML = `
                ${msg.text}
                <br>
                <small>${new Date(msg.createdAt).toLocaleTimeString()}</small>
            `;

            box.appendChild(div);

        });

        box.scrollTop = box.scrollHeight;

    } catch (err) {

        console.log("LOAD MESSAGE ERROR:", err);

    }

}

// =========================
// Send Message
// =========================

async function sendMessage() {

    const input = document.getElementById("messageInput");
    const text = input.value.trim();

    console.log("========== SEND ==========");
    console.log("Conversation:", currentConversation);
    console.log("Receiver:", currentReceiver);
    console.log("Message:", text);

    if (!currentConversation) {
        alert("Please select a conversation.");
        return;
    }

    if (!currentReceiver) {
        alert("Receiver not found.");
        return;
    }

    if (!text) {
        alert("Enter a message.");
        return;
    }

    try {

        const res = await fetch(`${API}/send`, {

            method: "POST",

            headers: {

                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify({

                receiver: currentReceiver,
                text

            })

        });

        console.log("HTTP Status:", res.status);

        const data = await res.json();

        console.log("SEND RESPONSE:", data);

        if (!res.ok) {

            alert(data.message);
            return;

        }

        input.value = "";

        await loadMessages();
        await loadConversations();

    } catch (err) {

        console.log("SEND ERROR:", err);

    }

}

// =========================
// Enter Key Support
// =========================

document.getElementById("messageInput").addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        sendMessage();

    }

});

// =========================

loadConversations();

setInterval(() => {

    if(currentConversation){

        loadMessages();

    }

    loadConversations();

},3000);