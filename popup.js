const MAX_PROMPTS = 5;
let prompts = [];
let currentEditIndex = null;

function loadPrompts() {
  chrome.storage.local.get(['prompts'], (result) => {
    prompts = result.prompts || Array(MAX_PROMPTS).fill(null);
    renderPrompts();
  });
}

function savePrompts() {
  chrome.storage.local.set({ prompts }, () => {
    renderPrompts();
  });
}

function renderPrompts() {
  const list = document.getElementById('promptsList');
  list.innerHTML = '';

  prompts.forEach((prompt, index) => {
    const item = document.createElement('div');
    item.className = 'prompt-item';
    item.dataset.index = index;

    if (prompt) {
      item.innerHTML = `
        <div class="prompt-header">
          <span class="prompt-title">${escapeHtml(prompt.title)}</span>
          <div class="prompt-actions">
            <button class="btn-icon btn-copy" title="Copy">📋</button>
            <button class="btn-icon btn-edit" title="Edit">✏️</button>
            <button class="btn-icon btn-delete" title="Delete">🗑️</button>
          </div>
        </div>
        <div class="prompt-content">${escapeHtml(prompt.content)}</div>
      `;
    } else {
      item.className = 'empty-slot';
      item.textContent = `+ Add Prompt ${index + 1}`;
    }

    list.appendChild(item);
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function copyPrompt(index) {
  const prompt = prompts[index];
  if (!prompt) return;

  navigator.clipboard.writeText(prompt.content).then(() => {
    const btn = document.querySelectorAll('.prompt-actions')[index].querySelector('.btn-icon');
    const originalText = btn.textContent;
    btn.textContent = '✅';
    setTimeout(() => {
      btn.textContent = originalText;
    }, 1000);
  });
}

function editPrompt(index) {
  currentEditIndex = index;
  const prompt = prompts[index] || { title: '', content: '' };

  document.getElementById('promptTitle').value = prompt.title;
  document.getElementById('promptContent').value = prompt.content;
  document.getElementById('editModal').classList.add('active');
}

function savePrompt() {
  const title = document.getElementById('promptTitle').value.trim();
  const content = document.getElementById('promptContent').value.trim();

  if (!title || !content) {
    alert('Please fill in both title and content');
    return;
  }

  prompts[currentEditIndex] = { title, content };
  savePrompts();
  closeModal();
}

function deletePrompt(index) {
  if (confirm('Are you sure you want to delete this prompt?')) {
    prompts[index] = null;
    savePrompts();
  }
}

function closeModal() {
  document.getElementById('editModal').classList.remove('active');
  document.getElementById('promptTitle').value = '';
  document.getElementById('promptContent').value = '';
  currentEditIndex = null;
}

document.getElementById('saveBtn').onclick = savePrompt;
document.getElementById('cancelBtn').onclick = closeModal;

document.getElementById('editModal').onclick = (e) => {
  if (e.target.id === 'editModal') {
    closeModal();
  }
};

document.getElementById('promptsList').addEventListener('click', (e) => {
  const btn = e.target;
  const item = btn.closest('.prompt-item, .empty-slot');

  if (!item) return;

  const index = parseInt(item.dataset.index);

  if (btn.classList.contains('btn-copy')) {
    copyPrompt(index);
  } else if (btn.classList.contains('btn-edit')) {
    editPrompt(index);
  } else if (btn.classList.contains('btn-delete')) {
    deletePrompt(index);
  } else if (item.classList.contains('empty-slot')) {
    editPrompt(index);
  }
});

document.addEventListener('DOMContentLoaded', loadPrompts);
