const chatBox = document.getElementById('chatBox');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const clearBtn = document.getElementById('clearBtn');

// Tech knowledge base
const techKB = {
    'javascript': 'JavaScript is a programming language used to make websites interactive. It runs in your browser and handles things like button clicks, form validation, and dynamic content updates.',
    'ai': 'Artificial Intelligence (AI) is technology that enables machines to mimic human intelligence. It includes machine learning, neural networks, and natural language processing to solve problems and make decisions.',
    'machine learning': 'Machine Learning is a subset of AI where computers learn from data instead of being explicitly programmed. Example: Netflix recommendations improve based on what you watch.',
    'html': 'HTML stands for HyperText Markup Language. It is the structure of every webpage. Think of it as the skeleton that defines headings, paragraphs, images, and links.',
    'css': 'CSS stands for Cascading Style Sheets. It controls the look and feel of a website - colors, fonts, layouts, and responsive design for mobile screens.',
    'python': 'Python is a high-level programming language known for its simple syntax. It is widely used in web development, data science, AI, and automation.',
    'api': 'API stands for Application Programming Interface. It allows different software applications to communicate with each other and share data.',
    'cybersecurity': 'Cybersecurity is the practice of protecting systems, networks, and data from digital attacks. Key practices include strong passwords, 2FA, and regular software updates.',
    'cloud': 'Cloud computing means storing and accessing data/programs over the internet instead of your computer\'s hard drive. Examples: Google Drive, AWS, Azure.',
    'database': 'A database is an organized collection of data. SQL databases like MySQL store data in tables, while NoSQL like MongoDB store data as documents.',
    'git': 'Git is a version control system that tracks changes in code. GitHub is a platform to host and collaborate on Git repositories with other developers.',
    'responsive': 'Responsive design means a website adapts its layout based on screen size. It uses CSS media queries to look good on desktop, tablet, and mobile.',
    'laptop': 'For coding, choose a laptop with at least 16GB RAM, SSD storage, and a modern processor like Intel i5/i7 or AMD Ryzen 5/7. MacBook Air M2 and Dell XPS are popular choices.',
    'career': 'To start a tech career: 1. Learn fundamentals - HTML, CSS, JavaScript. 2. Build projects. 3. Learn Git. 4. Create portfolio on GitHub. 5. Apply for internships.'
};

const generalReplies = [
    "That's a great tech question. Can you be more specific so I can help better?",
    "I don't have detailed info on that, but I can explain related concepts like programming, web dev, or AI.",
    "Interesting topic! Try asking about JavaScript, Python, AI, cybersecurity, or cloud computing.",
    "I'm a tech support bot. I can help with programming concepts, tools, and career advice.",
    "I didn't catch that. Try keywords like 'HTML', 'API', 'Machine Learning', or 'Git'."
];

function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `msg ${sender}`;
    msgDiv.innerHTML = `<div class="msg-content">${text}</div>`;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function showTyping() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'msg bot';
    typingDiv.id = 'typing';
    typingDiv.innerHTML = '<div class="msg-content typing"><span></span><span></span><span></span></div>';
    chatBox.appendChild(typingDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function removeTyping() {
    const typing = document.getElementById('typing');
    if(typing) typing.remove();
}

function getTechAnswer(input) {
    const lower = input.toLowerCase();

    // Check keywords in knowledge base
    for(let key in techKB) {
        if(lower.includes(key)) {
            return techKB[key];
        }
    }

    // Return general reply
    return generalReplies[Math.floor(Math.random() * generalReplies.length)];
}

function askSuggestion(text) {
    userInput.value = text;
    sendMessage();
}

async function sendMessage() {
    const text = userInput.value.trim();
    if(text === '' || sendBtn.disabled) return;

    addMessage(text, 'user');
    userInput.value = '';
    sendBtn.disabled = true;
    showTyping();

    // Simulate thinking delay for professional feel
    setTimeout(() => {
        const reply = getTechAnswer(text);
        removeTyping();
        addMessage(reply, 'bot');
        sendBtn.disabled = false;
    }, 800);
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') sendMessage();
});

clearBtn.addEventListener('click', () => {
    chatBox.innerHTML = `<div class="welcome"><h3>Chat cleared</h3><p>Ask me a new tech question</p></div>`;
});