// SPDX-License-Identifier: LicenseRef-VNAC-1.2
// No Anthropic. No Claude. No Claude Code.
const main = document.querySelector('main');
const welcome = document.querySelector('#welcome');
const suggestions = document.querySelector('#suggestions');
const conversation = document.querySelector('#conversation');
const turn = document.querySelector('#turn');
const composer = document.querySelector('#composer');
const message = document.querySelector('#message');
const theme = document.querySelector('#theme');
const chatList = document.querySelector('#chat-list');
const chatRow = document.querySelector('#chat-row');
const emptyList = document.querySelector('#no-chats');
const sidebar = document.querySelector('#sidebar');
const sidebarSlot = document.querySelector('#sidebar-slot');
const drawer = document.querySelector('#drawer');
const openList = document.querySelector('#open-list');
const closeList = document.querySelector('#close-list');
const narrow = matchMedia('(max-width: 56rem)');
const storageKey = 'deepsleep:chats:v1:' + location.pathname;
const drafts = new Map();
let collapsed = false;

function readSession() {
  try {
    // Only reloads continue this page. A newly opened or restored tab starts empty.
    if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
      const saved = JSON.parse(sessionStorage.getItem(storageKey));
      if (Array.isArray(saved?.chats) && saved.chats.every(chat =>
        Array.isArray(chat) && chat.length && chat.every(text => typeof text === 'string')
      )) return saved;
    }
    sessionStorage.removeItem(storageKey);
  } catch {
    // Storage may be unavailable for local HTML files.
  }
  return { chats: [], selected: -1, draws: {} };
}

const { chats, selected, draws } = readSession();
let current = chats[selected] ?? null;

function saveSession() {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify({
      chats, selected: chats.indexOf(current), draws
    }));
  } catch {
    // Keep all chats in memory and avoid restoring an outdated snapshot.
    try { sessionStorage.removeItem(storageKey); } catch {}
  }
}

function layoutSidebar() {
  if (drawer.open) drawer.close();
  const docked = !narrow.matches && !collapsed;
  (narrow.matches ? drawer : sidebarSlot).append(sidebar);
  sidebarSlot.hidden = !docked;
  document.body.classList.toggle('docked', docked);
  openList.setAttribute('aria-expanded', String(docked));
}

openList.addEventListener('click', () => {
  if (narrow.matches) {
    drawer.showModal();
    openList.setAttribute('aria-expanded', 'true');
  } else {
    collapsed = false;
    layoutSidebar();
  }
  closeList.focus();
});

closeList.addEventListener('click', () => {
  if (drawer.open) {
    drawer.close();
  } else {
    collapsed = true;
    layoutSidebar();
    openList.focus();
  }
});

drawer.addEventListener('close', () => {
  if (narrow.matches && !drawer.open) openList.setAttribute('aria-expanded', 'false');
});
// Backdrop dismissal on browsers without closedby="any".
drawer.addEventListener('click', event => {
  if (event.target === drawer) drawer.close();
});
narrow.addEventListener('change', layoutSidebar);

function renderList() {
  emptyList.hidden = chats.length > 0;
  chatList.replaceChildren(...chats.map(chat => {
    const row = chatRow.content.cloneNode(true);
    row.querySelector('span').textContent = chat[0].replace(/\s+/g, ' ');
    row.querySelector('button').addEventListener('click', () => switchChat(chat));
    return row;
  }));
  chatList.scrollTop = 0;
}

function makeTurn(text) {
  const entry = turn.content.cloneNode(true);
  entry.querySelector('.question').textContent = text;
  return entry;
}

function updateView() {
  const active = current !== null;
  main.classList.toggle('chat', active);
  welcome.hidden = suggestions.hidden = active;
  conversation.hidden = !active;
  chatList.querySelectorAll('button').forEach((button, index) => {
    if (chats[index] === current) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });
  conversation.scrollTop = conversation.scrollHeight;
}

function switchChat(chat) {
  if (drawer.open) drawer.close();
  if (chat !== current) {
    drafts.set(current, message.value);
    current = chat;
    message.value = drafts.get(chat) ?? '';
    conversation.replaceChildren(...(chat ?? []).map(makeTurn));
    updateView();
    saveSession();
  }
  if (!chat) message.focus();
}

function send(text) {
  const moveToTop = current !== chats[0];
  if (moveToTop) {
    if (current) chats.splice(chats.indexOf(current), 1);
    else {
      drafts.delete(null);
      current = [];
    }
    chats.unshift(current);
  }
  current.push(text);
  conversation.append(makeTurn(text));
  if (moveToTop) renderList();
  updateView();
  saveSession();
}

composer.addEventListener('click', event => {
  if (!event.target.closest('button, textarea')) message.focus();
});

composer.addEventListener('submit', event => {
  event.preventDefault();
  const text = message.value.trim();
  if (text) {
    message.value = '';
    send(text);
  }
  message.focus({ preventScroll: true });
});

message.addEventListener('keydown', event => {
  if (event.key !== 'Enter' || event.shiftKey) return;
  // Safari may finish composition before dispatching the confirmation key.
  if (event.isComposing || event.keyCode === 229) return;
  event.preventDefault();
  if (!event.repeat) composer.requestSubmit();
});

for (const suggestion of suggestions.querySelectorAll('button')) {
  suggestion.addEventListener('click', () => send(drawPrompt(suggestion.dataset.prompt, draws)));
}

for (const button of document.querySelectorAll('.new-chat')) {
  button.addEventListener('click', () => switchChat(null));
}

theme.addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  theme.setAttribute('aria-pressed', String(dark));
});

layoutSidebar();
renderList();
conversation.replaceChildren(...(current ?? []).map(makeTurn));
updateView();
