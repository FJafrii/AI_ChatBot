const app = document.querySelector('#app');

let user = JSON.parse(localStorage.getItem('studentData')) || null;



function renderSignup() {
  app.innerHTML = `
    <div class="flex h-full items-center justify-center">
      <div class="bg-white p-8 rounded-xl shadow-lg w-96 border border-gray-200">
        <h1 class="text-2xl font-bold text-blue-600 mb-2">Career Bot 🎓</h1>
        <p class="text-gray-500 mb-6">Class 10 Guidance</p>
        
        <label class="block text-sm font-bold mb-1">Name</label>
        <input id="name" type="text" placeholder="Enter your name" class="w-full border p-2 mb-4 rounded" />
        
        <label class="block text-sm font-bold mb-1">Interest</label>
        <input id="interest" type="text" placeholder="e.g. Science, Art, Gaming" class="w-full border p-2 mb-6 rounded" />
        
        <button id="btn-signup" class="w-full bg-blue-600 text-white p-2 rounded font-bold hover:bg-blue-700 transition">
          Start Journey
        </button>
      </div>
    </div>
  `;

  document.getElementById('btn-signup').addEventListener('click', () => {
    const name = document.getElementById('name').value;
    const interest = document.getElementById('interest').value;
    if (name && interest) {
      user = { name, interest };
      localStorage.setItem('studentData', JSON.stringify(user));
      renderDashboard();
    } else {
      alert("Please fill in all fields");
    }
  });
}

function renderDashboard() {
  app.innerHTML = `
    <div class="p-8 max-w-5xl mx-auto h-full flex flex-col relative">
      <header class="mb-8">
        <h1 class="text-3xl font-bold text-gray-800">Welcome, ${user.name} 👋</h1>
        <p class="text-gray-600">Let's explore your future in ${user.interest}.</p>
      </header>
      
      <div class="grid md:grid-cols-3 gap-6">
        <div class="prompt-card bg-white p-6 rounded-xl shadow cursor-pointer hover:shadow-lg hover:border-blue-400 border border-transparent transition">
          <p class="font-semibold text-gray-700">What are the best career options after Class 10?</p>
          <span class="text-blue-500 text-sm mt-2 block font-bold">Ask AI &rarr;</span>
        </div>
        <div class="prompt-card bg-white p-6 rounded-xl shadow cursor-pointer hover:shadow-lg hover:border-blue-400 border border-transparent transition">
          <p class="font-semibold text-gray-700">How do I choose between Science and Commerce?</p>
          <span class="text-blue-500 text-sm mt-2 block font-bold">Ask AI &rarr;</span>
        </div>
        <div class="prompt-card bg-white p-6 rounded-xl shadow cursor-pointer hover:shadow-lg hover:border-blue-400 border border-transparent transition">
          <p class="font-semibold text-gray-700">What careers match my interest in ${user.interest}?</p>
          <span class="text-blue-500 text-sm mt-2 block font-bold">Ask AI &rarr;</span>
        </div>
      </div>

      <button id="toggle-chat" class="fixed bottom-8 right-8 bg-blue-600 text-white p-4 rounded-full shadow-xl hover:bg-blue-700 transition transform hover:scale-105">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
      </button>

      <div id="chat-window" class="hidden fixed bottom-24 right-8 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
        <div class="bg-blue-600 p-4 text-white flex justify-between items-center shadow">
          <span class="font-bold">Career Assistant</span>
          <button id="close-chat" class="hover:bg-blue-500 p-1 rounded">✕</button>
        </div>
        
        <div id="messages" class="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
          <div class="text-left"><span class="inline-block p-3 rounded-lg bg-gray-200 text-gray-800 text-sm">Hello ${user.name}! Ask me anything about your career path.</span></div>
        </div>

        <div class="p-3 bg-white border-t flex gap-2">
          <input id="chat-input" type="text" class="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" placeholder="Type a question..." />
          <button id="send-btn" class="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700">Send</button>
        </div>
      </div>
    </div>
  `;

  
  const chatWindow = document.getElementById('chat-window');
  
  document.getElementById('toggle-chat').onclick = () => chatWindow.classList.remove('hidden');
  document.getElementById('close-chat').onclick = () => chatWindow.classList.add('hidden');


  document.querySelectorAll('.prompt-card').forEach(card => {
    card.onclick = () => {
      chatWindow.classList.remove('hidden');
      const text = card.querySelector('p').innerText;
      sendMessage(text);
    };
  });


  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('send-btn');

  const sendMessage = async (text) => {
    if (!text) return;
    
    
    addBubble(text, 'user');
    input.value = '';
    
    
    const loadingId = addBubble('Thinking...', 'bot');

    try {
      const res = await fetch('http://localhost:3000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, userDetails: user })
      });
      const data = await res.json();
      
      
      document.getElementById(loadingId).remove();
      addBubble(data.reply, 'bot');
    } catch (err) {
      console.error(err);
      document.getElementById(loadingId).innerText = "Error connecting to server.";
    }
  };

  sendBtn.onclick = () => sendMessage(input.value);
  input.onkeypress = (e) => { if(e.key === 'Enter') sendMessage(input.value) };
}

function addBubble(text, role) {
  const id = Math.random().toString(36).substr(2, 9);
  const div = document.createElement('div');
  div.className = role === 'user' ? 'text-right' : 'text-left';
  div.id = id;
  
  const bubble = document.createElement('span');
  bubble.className = `inline-block p-3 rounded-lg text-sm max-w-[85%] ${
    role === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'
  }`;
  bubble.innerText = text;
  
  div.appendChild(bubble);
  const container = document.getElementById('messages');
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return id;
}


if (user) renderDashboard();
else renderSignup();