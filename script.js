/* script.js */
let darkMode=false;
function toggleTheme(){
darkMode=!darkMode;
document.body.style.background = darkMode? 'var(--bg-night)':'var(--bg-day)';
document.body.style.color = darkMode? 'var(--text-night)':'var(--text-day)';
}

let langVI=true;
function toggleLang(){
langVI=!langVI;
alert('Chuyển ngôn ngữ sang '+(langVI?'Tiếng Việt':'English'));
}

function sendChat(){
const input=document.getElementById('chat-input').value;
document.getElementById('chat-response').innerText="Bạn hỏi: "+input+"\nTrả lời: [Chatbot placeholder]";
}
