/**
 * Garden Plants Manager — Frontend
 * Terhubung ke Laravel API: http://127.0.0.1:8000/api/garden-plants
 */

const API_BASE = 'http://127.0.0.1:8000/api/garden-plants';

// ── DOM REFS ──────────────────────────────────────────────────────────────────
const form        = document.getElementById('plant-form');
const formTitle   = document.getElementById('form-title');
const inputId     = document.getElementById('plant-id');
const inputName   = document.getElementById('flower-name');
const inputWater  = document.getElementById('waters-need');
const errName     = document.getElementById('err-name');
const errWater    = document.getElementById('err-water');
const btnSubmit   = document.getElementById('btn-submit');
const btnCancel   = document.getElementById('btn-cancel');
const btnRefresh  = document.getElementById('btn-refresh');
const tbody       = document.getElementById('plant-tbody');
const countBadge  = document.getElementById('plant-count');
const loading     = document.getElementById('loading');
const emptyState  = document.getElementById('empty-state');
const tableWrap   = document.getElementById('table-wrap');
const toast       = document.getElementById('toast');
const modalOverlay   = document.getElementById('modal-overlay');
const modalMsg       = document.getElementById('modal-msg');
const btnModalCancel  = document.getElementById('btn-modal-cancel');
const btnModalConfirm = document.getElementById('btn-modal-confirm');

// ── STATE ─────────────────────────────────────────────────────────────────────
let editMode      = false;
let toastTimer    = null;
let deleteTarget  = null;   // { id, name }

// ── TOAST ─────────────────────────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  clearTimeout(toastTimer);
  toast.textContent = (type === 'success' ? '✅ ' : '❌ ') + msg;
  toast.className = `toast ${type}`;
  toastTimer = setTimeout(() => { toast.className = 'toast hidden'; }, 3000);
}

// ── VALIDATION ────────────────────────────────────────────────────────────────
function validate() {
  let ok = true;

  const name = inputName.value.trim();
  if (!name) {
    errName.textContent = 'Nama bunga tidak boleh kosong.';
    inputName.classList.add('invalid');
    ok = false;
  } else {
    errName.textContent = '';
    inputName.classList.remove('invalid');
  }

  const water = inputWater.value;
  if (water === '' || isNaN(water)) {
    errWater.textContent = 'Kebutuhan air harus diisi.';
    inputWater.classList.add('invalid');
    ok = false;
  } else if (Number(water) < 0) {
    errWater.textContent = 'Nilai tidak boleh negatif.';
    inputWater.classList.add('invalid');
    ok = false;
  } else {
    errWater.textContent = '';
    inputWater.classList.remove('invalid');
  }

  return ok;
}

// ── TABLE RENDER ──────────────────────────────────────────────────────────────
function renderTable(plants) {
  loading.classList.add('hidden');

  if (plants.length === 0) {
    tableWrap.classList.add('hidden');
    emptyState.classList.remove('hidden');
    countBadge.textContent = '0 tanaman';
    return;
  }

  emptyState.classList.add('hidden');
  tableWrap.classList.remove('hidden');
  countBadge.textContent = `${plants.length} tanaman`;

  tbody.innerHTML = plants.map(p => `
    <tr data-id="${p.Plant_id}">
      <td>${p.Plant_id}</td>
      <td>${escapeHtml(p.Flower_Name)}</td>
      <td>${p.Waters_Need_ML} mL</td>
      <td>
        <div class="action-btns">
          <button class="btn btn-warning btn-sm" onclick="startEdit(${p.Plant_id}, '${escapeAttr(p.Flower_Name)}', ${p.Waters_Need_ML})">
            ✏️ Edit
          </button>
          <button class="btn btn-danger btn-sm" onclick="confirmDelete(${p.Plant_id}, '${escapeAttr(p.Flower_Name)}')">
            🗑️
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

// ── FETCH ALL ─────────────────────────────────────────────────────────────────
async function fetchPlants() {
  loading.classList.remove('hidden');
  tableWrap.classList.add('hidden');
  emptyState.classList.add('hidden');

  try {
    const res  = await fetch(API_BASE);
    const json = await res.json();
    renderTable(json.data);
  } catch (err) {
    loading.classList.add('hidden');
    showToast('Gagal memuat data. Pastikan server Laravel berjalan.', 'error');
    console.error(err);
  }
}

// ── CREATE ────────────────────────────────────────────────────────────────────
async function createPlant(payload) {
  const res  = await fetch(API_BASE, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body:    JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Gagal menambahkan tanaman.');
  return json;
}

// ── UPDATE ────────────────────────────────────────────────────────────────────
async function updatePlant(id, payload) {
  const res  = await fetch(`${API_BASE}/${id}`, {
    method:  'PUT',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body:    JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Gagal memperbarui tanaman.');
  return json;
}

// ── DELETE ────────────────────────────────────────────────────────────────────
async function deletePlant(id) {
  const res  = await fetch(`${API_BASE}/${id}`, {
    method:  'DELETE',
    headers: { 'Accept': 'application/json' },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Gagal menghapus tanaman.');
  return json;
}

// ── FORM SUBMIT ───────────────────────────────────────────────────────────────
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!validate()) return;

  const payload = {
    Flower_Name:    inputName.value.trim(),
    Waters_Need_ML: Number(inputWater.value),
  };

  btnSubmit.disabled = true;
  btnSubmit.textContent = editMode ? '⏳ Menyimpan...' : '⏳ Menambahkan...';

  try {
    if (editMode) {
      await updatePlant(inputId.value, payload);
      showToast('Tanaman berhasil diperbarui.');
    } else {
      await createPlant(payload);
      showToast('Tanaman berhasil ditambahkan.');
    }
    resetForm();
    fetchPlants();
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    btnSubmit.disabled = false;
    btnSubmit.innerHTML = editMode
      ? '<span>💾</span> Simpan'
      : '<span>➕</span> Tambah';
  }
});

// ── EDIT MODE ─────────────────────────────────────────────────────────────────
function startEdit(id, name, water) {
  editMode = true;
  inputId.value    = id;
  inputName.value  = name;
  inputWater.value = water;

  formTitle.textContent = 'Edit Tanaman';
  btnSubmit.innerHTML   = '<span>💾</span> Simpan';
  btnCancel.classList.remove('hidden');

  // Scroll ke form
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  inputName.focus();
}

function resetForm() {
  editMode = false;
  form.reset();
  inputId.value = '';
  errName.textContent  = '';
  errWater.textContent = '';
  inputName.classList.remove('invalid');
  inputWater.classList.remove('invalid');
  formTitle.textContent = 'Tambah Tanaman';
  btnSubmit.innerHTML   = '<span>➕</span> Tambah';
  btnCancel.classList.add('hidden');
}

btnCancel.addEventListener('click', resetForm);

// ── DELETE MODAL ──────────────────────────────────────────────────────────────
function confirmDelete(id, name) {
  deleteTarget = { id, name };
  modalMsg.textContent = `Hapus "${name}" (ID: ${id})?`;
  modalOverlay.classList.remove('hidden');
}

btnModalCancel.addEventListener('click', () => {
  deleteTarget = null;
  modalOverlay.classList.add('hidden');
});

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    deleteTarget = null;
    modalOverlay.classList.add('hidden');
  }
});

btnModalConfirm.addEventListener('click', async () => {
  if (!deleteTarget) return;
  const { id, name } = deleteTarget;
  deleteTarget = null;
  modalOverlay.classList.add('hidden');

  try {
    await deletePlant(id);
    showToast(`"${name}" berhasil dihapus.`);
    fetchPlants();
  } catch (err) {
    showToast(err.message, 'error');
  }
});

// ── REFRESH ───────────────────────────────────────────────────────────────────
btnRefresh.addEventListener('click', fetchPlants);

// ── HELPERS ───────────────────────────────────────────────────────────────────
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(str) {
  return String(str).replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

// ── INIT ──────────────────────────────────────────────────────────────────────
fetchPlants();
