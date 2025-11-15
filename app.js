// Хранение пользователей и текущего
let users = JSON.parse(localStorage.getItem('users')) || {};
let currentUser = null;

// Кнопки регистрации и входа
document.getElementById('registerBtn').onclick = () => {
  const username = prompt("Введите ник для регистрации:");
  if (!username) return alert("Ник пустой!");
  if (users[username]) return alert("Ник уже занят!");
  users[username] = { friends: [], messages: [] };
  localStorage.setItem('users', JSON.stringify(users));
  alert("Регистрация успешна!");
};

document.getElementById('loginBtn').onclick = () => {
  const username = prompt("Введите ник для входа:");
  if (!users[username]) return alert("Пользователь не найден!");
  currentUser = username;
  alert(`Вход успешен! Привет, ${currentUser}`);
  document.getElementById('chatContainer').classList.remove('hidden');
  updateFriendsList();
  loadMessages();
};

// Друзья
document.getElementById('addFriendBtn').onclick = () => {
  const friendName = document.getElementById('friendInput').value.trim();
  if (!users[friendName]) return alert("Такого пользователя нет!");
  if (friendName === currentUser) return alert("Нельзя добавить себя!");
  if (!users[currentUser].friends.includes(friendName)) {
    users[currentUser].friends.push(friendName);
    localStorage.setItem('users', JSON.stringify(users));
    updateFriendsList();
  }
};

function updateFriendsList() {
  const friendsEl = document.getElementById('friends');
  friendsEl.innerHTML = '';
  users[currentUser].friends.forEach(friend => {
    const li = document.createElement('li');
    li.textContent = friend;
    friendsEl.appendChild(li);
  });
}

// Сообщения
document.getElementById('sendBtn').onclick = () => {
  const msg = document.getElementById('messageInput').value.trim();
  if (!msg) return;
  if (!currentUser) return alert("Сначала войдите!");
  
  // Добавляем сообщение к каждому другу
  users[currentUser].friends.forEach(friend => {
    if (!users[friend].messages) users[friend].messages = [];
    users[friend].messages.push({ from: currentUser, text: msg });
  });
  
  // Добавляем себе
  if (!users[currentUser].messages) users[currentUser].messages = [];
  users[currentUser].messages.push({ from: currentUser, text: msg });
  
  localStorage.setItem('users', JSON.stringify(users));
  loadMessages();
  document.getElementById('messageInput').value = '';
};

function loadMessages() {
  const messagesEl = document.getElementById('messages');
  messagesEl.innerHTML = '';
  if (!users[currentUser].messages) return;
  users[currentUser].messages.forEach(msg => {
    const div = document.createElement('div');
    div.textContent = `${msg.from}: ${msg.text}`;
    messagesEl.appendChild(div);
  });
}
