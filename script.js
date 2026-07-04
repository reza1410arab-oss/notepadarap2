// =====================================
// NOTEPAD ARAP
// SCRIPT.JS
// =====================================

const list = document.getElementById('list');
const search = document.getElementById('search');
const addBtn = document.getElementById('addBtn');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const titleInput = document.getElementById('titleInput');
const textInput = document.getElementById('textInput');
const cancelBtn = document.getElementById('cancelBtn');
const saveBtn = document.getElementById('saveBtn');

const defaultNotes = [
  {
    title: 'BATAS LINE TOGEL',
    text: 'BATAS LINE 4D 625 LINE 3D 150 LINE 2D 20 LINE 4D ANGKA TARUNG 625 LINE 3D ANGKA TARUNG 150 LINE 2D ANGKA TARUNG 20 LINE'
  },
  {
    title: 'GANGGUAN QRIS',
    text: 'Saat ini QRIS sedikit delay ya bosku, mohon ditunggu, saldo akan masuk otomatis.'
  },
  {
    title: 'KENDALA UMUM',
    text: 'Hapus history dan cache browser terlebih dahulu lalu login kembali ya bosku.'
  },
  {
    title: 'RUNGKAT',
    text: 'Apabila permainan yang bosku mainkan belum hoki, silakan coba permainan lainnya ya bosku.'
  }
];

let notes = JSON.parse(localStorage.getItem('arapNotes')) || defaultNotes;
let editingIndex = null;

function save() {
  localStorage.setItem('arapNotes', JSON.stringify(notes));
}

function render(data) {
  list.innerHTML = '';

  data.forEach((note) => {
    const index = notes.indexOf(note);
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-title">${note.title}</div>
      <div class="card-content">${note.text}</div>
      <div class="card-footer">
        <button class="copyBtn" data-index="${index}">COPY</button>
      </div>
    `;
    list.appendChild(card);
  });

  bindCopy();
}

function bindCopy() {
  const buttons = document.querySelectorAll('.copyBtn');

  buttons.forEach((btn) => {
    btn.onclick = async () => {
      const index = Number(btn.dataset.index);
      const text = notes[index].text;

      try {
        await navigator.clipboard.writeText(text);
        btn.innerHTML = '✔ COPIED';
        btn.style.background = '#22c55e';

        setTimeout(() => {
          btn.innerHTML = 'COPY';
          btn.style.background = '';
        }, 1200);
      } catch (error) {
        console.error('Gagal menyalin:', error);
      }
    };
  });
}

function openModal(index = null) {
  editingIndex = index;

  if (index === null) {
    modalTitle.textContent = 'Tambah Catatan';
    titleInput.value = '';
    textInput.value = '';
  } else {
    modalTitle.textContent = 'Edit Catatan';
    titleInput.value = notes[index].title;
    textInput.value = notes[index].text;
  }

  modal.style.display = 'flex';
  titleInput.focus();
}

function closeModal() {
  modal.style.display = 'none';
  editingIndex = null;
}

search.addEventListener('input', () => {
  const keyword = search.value.toLowerCase();
  const hasil = notes.filter((note) =>
    note.title.toLowerCase().includes(keyword) ||
    note.text.toLowerCase().includes(keyword)
  );

  render(hasil);
});

addBtn.addEventListener('click', () => openModal());
cancelBtn.addEventListener('click', closeModal);

saveBtn.addEventListener('click', () => {
  const title = titleInput.value.trim();
  const text = textInput.value.trim();

  if (!title || !text) return;

  if (editingIndex === null) {
    notes.unshift({ title, text });
  } else {
    notes[editingIndex] = { title, text };
  }

  save();
  render(notes);
  closeModal();
});

modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.style.display === 'flex') {
    closeModal();
  }
});

render(notes);