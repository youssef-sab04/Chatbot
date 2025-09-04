const chat_body = document.querySelector(".chatbot-body");
const messageInput = document.querySelector(".message-input");
const sendMessageButton = document.querySelector("#send");

// Api setup
//
const API_KEY = "AIzaSyCZ1jACGLxZq5oyWKgs02pcMeoU1SwvAc0";
//Ta clé d'API pour accéder à l'API de Google.
const API_url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;
//L'URL de l'API qui génère du contenu en utilisant un modèle AI (ici, gemini-2.0-flash).
const userData = {
    message: null
}


// create element with dynamic classes and return it
const createMessageElemet = (content, ...classes) => {
    const div = document.createElement("div");
    div.classList.add("message", ...classes);
    div.innerHTML = content;
    return div;
}

//generate boot response using ai
const generetebotresponse = async (incomingmessagediv) => {
    const messageElement = incomingmessagediv.querySelector(".message-text");

    const requestOptions = {
        method: "post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: userData.message
                }]
            }]
        })
    }
    try {

        const response = await fetch(API_url, requestOptions);
        const data = await response.json();
        if (!response.ok) throw new Error(data.Error.message);
        //response.ok est un indicateur qui est true si la réponse HTTP a un code de statut dans la plage de succès et false si ce n'est pas le cas.


        // Extract and display boot's response
        const ApiResponseText = data.candidates[0].content.parts[0].text.replace(/\*(.*?)\*\*/g, "$1").trim();
        messageElement.innerText = ApiResponseText;
    }
    catch (error) {
        console.log(error);
        messageElement.innerText = error.message;
        messageElement.style.color = "red";

    } finally {
        incomingmessagediv.classList.remove(".thinking_edicator");
        chat_body.scrollTop = chat_body.scrollHeight;

    }

}

// handle outgoing user messages
const HandleOutGoingMessage = (e) => {
    e.preventDefault();
    userData.message = messageInput.value.trim();
    messageInput.value = "";

    // create and display user message
    const messageContent = `<div class="message-text"></div>`;
    const outgoingmessagediv = createMessageElemet(messageContent, "user-message");
    outgoingmessagediv.querySelector(".message-text").textContent = userData.message;
    chat_body.appendChild(outgoingmessagediv);
    chat_body.scrollTop = chat_body.scrollHeight;

    // simulate  boot response with thinking indicator witjj delay
    setTimeout(() => {
        const messageContent = ` <svg class="bot_avatar" xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 1024 1024">
                        <path d="M738.3 287.6H285.7c-59 0-106.8 47.8-106.8 106.8v303.1c0 59 47.8 106.8 106.8 106.8h81.5v111.1c0 .7.8 1.1 1.4.7l166.9-110.6 41.8-.8h117.4l43.6-.4c59 0 106.8-47.8 106.8-106.8V394.5c0-59-47.8-106.9-106.8-106.9zM351.7 448.2c0-29.5 23.9-53.5 53.5-53.5s53.5 23.9 53.5 53.5-23.9 53.5-53.5 53.5-53.5-23.9-53.5-53.5zm157.9 267.1c-67.8 0-123.8-47.5-132.3-109h264.6c-8.6 61.5-64.5 109-132.3 109zm110-213.7c-29.5 0-53.5-23.9-53.5-53.5s23.9-53.5 53.5-53.5 53.5 23.9 53.5 53.5-23.9 53.5-53.5 53.5zM867.2 644.5V453.1h26.5c19.4 0 35.1 15.7 35.1 35.1v121.1c0 19.4-15.7 35.1-35.1 35.1h-26.5zM95.2 609.4V488.2c0-19.4 15.7-35.1 35.1-35.1h26.5v191.3h-26.5c-19.4 0-35.1-15.7-35.1-35.1zM561.5 149.6c0 23.4-15.6 43.3-36.9 49.7v44.9h-30v-44.9c-21.4-6.5-36.9-26.3-36.9-49.7 0-28.6 23.3-51.9 51.9-51.9s51.9 23.3 51.9 51.9z"></path>
                    </svg>    
                </div>
                <div class="message-text">
                    <div class="thinking_edicator">
                        <div class="dot"></div>
                        <div class="dot"></div>
                        <div class="dot"></div>
                    </div>
                </div>` ;
        const incomingmessagediv = createMessageElemet(messageContent, "bot_message", "thinking");
        chat_body.appendChild(incomingmessagediv);
        chat_body.scrollTop = chat_body.scrollHeight;

        generetebotresponse(incomingmessagediv);
    }, 600);

}

// Handle enter key press for sending messages
messageInput.addEventListener("keydown", (e) => {
    const userMessage = e.target.value.trim();
    if (e.key === "Enter" && userMessage) {  // e.key = la touche presse .  e.key === "Enter" : la touche presser est entre

        HandleOutGoingMessage(e);
    }

});


sendMessageButton.addEventListener("click", (e) => HandleOutGoingMessage(e));

const start = document.querySelector(".Start");
const interface = document.querySelector(".abc");


start.addEventListener("click", () => {
interface.style.display = "none";
document.querySelector(".chatbot-popup").style.display = "block";
document.querySelector("#chatbot-toggler").style.display = "block";


});

document.querySelector("#chatbot-toggler").addEventListener("click", () => {
    interface.style.display = "block";
    document.querySelector(".chatbot-popup").style.display = "none";
    document.querySelector("#chatbot-toggler").style.display = "none";
    chat_body.innerHTML = `
    <div class="message bot-message">
                <svg class="bot_avatar" xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 1024 1024">
                    <path d="M738.3 287.6H285.7c-59 0-106.8 47.8-106.8 106.8v303.1c0 59 47.8 106.8 106.8 106.8h81.5v111.1c0 .7.8 1.1 1.4.7l166.9-110.6 41.8-.8h117.4l43.6-.4c59 0 106.8-47.8 106.8-106.8V394.5c0-59-47.8-106.9-106.8-106.9zM351.7 448.2c0-29.5 23.9-53.5 53.5-53.5s53.5 23.9 53.5 53.5-23.9 53.5-53.5 53.5-53.5-23.9-53.5-53.5zm157.9 267.1c-67.8 0-123.8-47.5-132.3-109h264.6c-8.6 61.5-64.5 109-132.3 109zm110-213.7c-29.5 0-53.5-23.9-53.5-53.5s23.9-53.5 53.5-53.5 53.5 23.9 53.5 53.5-23.9 53.5-53.5 53.5zM867.2 644.5V453.1h26.5c19.4 0 35.1 15.7 35.1 35.1v121.1c0 19.4-15.7 35.1-35.1 35.1h-26.5zM95.2 609.4V488.2c0-19.4 15.7-35.1 35.1-35.1h26.5v191.3h-26.5c-19.4 0-35.1-15.7-35.1-35.1zM561.5 149.6c0 23.4-15.6 43.3-36.9 49.7v44.9h-30v-44.9c-21.4-6.5-36.9-26.3-36.9-49.7 0-28.6 23.3-51.9 51.9-51.9s51.9 23.3 51.9 51.9z"></path>
                </svg>  
                <div class="message-text">
                    Hey there 👋 <br> How can I help you today?
                </div>
            </div> `; 
    userData.message = null;
    
    
    });

// chatbot-toggler





