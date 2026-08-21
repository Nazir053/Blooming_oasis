document.addEventListener('DOMContentLoaded', () => {
    // 1. Plant Matchmaker Logic
    const sunlightSelect = document.getElementById('sunlight');
    const careSelect = document.getElementById('care');
    const petsSelect = document.getElementById('pets');
    const suggestionElement = document.getElementById('plant-suggestion');

    if (sunlightSelect && careSelect && petsSelect && suggestionElement) {
        const updateSuggestion = () => {
            const s = sunlightSelect.value;
            const c = careSelect.value;
            const p = petsSelect.value;

            let result = "The Versatile ZZ Plant";

            if (p === 'yes') {
                if (s === 'bright') result = "The Radiant Spider Plant";
                else if (c === 'dedicated') result = "The Elegant Calathea";
                else result = "The Friendly Boston Fern";
            } else {
                if (s === 'low' && c === 'easy') result = "The Resilient Snake Plant";
                else if (s === 'bright') result = "The Majestic Bird of Paradise";
                else if (c === 'dedicated') result = "The Iconic Monstera Deliciosa";
                else result = "The Graceful Peace Lily";
            }

            // Simple animation effect
            suggestionElement.style.opacity = 0;
            setTimeout(() => {
                suggestionElement.textContent = result;
                suggestionElement.style.opacity = 1;
            }, 200);
        };

        sunlightSelect.addEventListener('change', updateSuggestion);
        careSelect.addEventListener('change', updateSuggestion);
        petsSelect.addEventListener('change', updateSuggestion);
    }



    // 3. Chat Widget Logic (Contact Page)
    const chatButton = document.getElementById('chat-button');
    const chatWindow = document.getElementById('chat-window');
    const chatClose = document.getElementById('chat-close');
    const chatInput = document.getElementById('chat-input-field');
    const chatSend = document.getElementById('chat-send');
    const chatBody = document.getElementById('chat-body');

    if (chatButton && chatWindow) {
        chatButton.addEventListener('click', () => {
            chatWindow.classList.add('open');
        });

        if (chatClose) {
            chatClose.addEventListener('click', () => {
                chatWindow.classList.remove('open');
            });
        }

        const sendMessage = () => {
            const text = chatInput.value.trim();
            if (text) {
                // Add user message
                const msg = document.createElement('div');
                msg.className = 'chat-message user';
                msg.textContent = text;
                chatBody.appendChild(msg);
                chatInput.value = '';

                // Scroll to bottom
                chatBody.scrollTop = chatBody.scrollHeight;

                // Simulate reply
                setTimeout(() => {
                    const reply = document.createElement('div');
                    reply.className = 'chat-message';
                    reply.textContent = "Thanks for reaching out! A specialist will respond shortly.";
                    chatBody.appendChild(reply);
                    chatBody.scrollTop = chatBody.scrollHeight;
                }, 1000);
            }
        };

        if (chatSend && chatInput) {
            chatSend.addEventListener('click', sendMessage);
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') sendMessage();
            });
        }
    }
});
