const apiBase = '/api/students';

function escapeHtml(str){
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

async function fetchStudents() {
  const res = await fetch(apiBase);
  const students = await res.json();
  const tbody = document.querySelector('#students-table tbody');
  tbody.innerHTML = '';
  for (const s of students) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${escapeHtml(s.name)}</td>
      <td>${escapeHtml(s.email)}</td>
      <td>${s.age}</td>
      <td>
        <button data-id="${s._id}" class="edit">Edit</button>
        <button data-id="${s._id}" class="delete">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  }
}

async function addStudent(form) {
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const age = Number(form.age.value);
  try {
    const res = await fetch(apiBase, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ name, email, age })
    });
    if (!res.ok) {
      const err = await res.json();
      showMessage(err.error || 'Failed to add', true);
    } else {
      showMessage('Student added');
      form.reset();
      fetchStudents();
    }
  } catch (err) {
    showMessage(err.message, true);
  }
}

async function deleteStudent(id) {
  if (!confirm('Delete this student?')) return;
  const res = await fetch(apiBase + '/' + id, { method: 'DELETE' });
  if (!res.ok) {
    const err = await res.json();
    showMessage(err.error || 'Failed to delete', true);
  } else {
    showMessage('Student deleted');
    fetchStudents();
  }
}

async function openEdit(id) {
  const res = await fetch(apiBase + '/' + id);
  if (!res.ok) return showMessage('Could not load student', true);
  const s = await res.json();
  const modal = document.getElementById('edit-modal');
  modal.style.display = 'block';
  document.getElementById('edit-id').value = s._id;
  document.getElementById('edit-name').value = s.name;
  document.getElementById('edit-email').value = s.email;
  document.getElementById('edit-age').value = s.age;
}

async function updateStudent(form) {
  const id = form['edit-id'].value;
  const update = {
    name: form['edit-name'].value.trim(),
    email: form['edit-email'].value.trim(),
    age: Number(form['edit-age'].value)
  };
  const res = await fetch(apiBase + '/' + id, {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(update)
  });
  if (!res.ok) {
    const err = await res.json();
    showMessage(err.error || 'Failed to update', true);
  } else {
    showMessage('Student updated');
    closeEditModal();
    fetchStudents();
  }
}

function showMessage(msg, isError=false){
  const el = document.getElementById('message');
  el.textContent = msg;
  el.style.color = isError ? 'crimson' : 'green';
  setTimeout(()=> el.textContent = '', 4000);
}

function closeEditModal(){
  const modal = document.getElementById('edit-modal');
  modal.style.display = 'none';
}

// Event wiring
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('student-form');
  form.addEventListener('submit', (e) => { e.preventDefault(); addStudent(form); });
  document.getElementById('clear').addEventListener('click', () => form.reset());

  const tbody = document.querySelector('#students-table tbody');
  tbody.addEventListener('click', (e) => {
    if (e.target.matches('.delete')) deleteStudent(e.target.dataset.id);
    else if (e.target.matches('.edit')) openEdit(e.target.dataset.id);
  });

  document.getElementById('edit-form').addEventListener('submit', (e) => { e.preventDefault(); updateStudent(e.target); });
  document.getElementById('edit-cancel').addEventListener('click', (e)=>{ e.preventDefault(); closeEditModal(); });

  fetchStudents();
});
