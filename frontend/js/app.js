const API_URL = 'http://localhost:3000/api';

function showScreen(id, btn) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
}

async function loadSchedules() {
  const res = await fetch(`${API_URL}/schedules`);
  const data = await res.json();
  const listEl = document.getElementById('schedule-list');
  listEl.innerHTML = data.map(item => `
    <div class="schedule-item">
      <div>
        <div class="item-title">${item.tieuDe}</div>
        <div class="item-sub">${item.gioTap} | ${item.tanSuat}</div>
      </div>
      <button class="btn-status ${item.trangThai ? 'on' : 'off'}" onclick="toggleSchedule(${item.maLich})">
        ${item.trangThai ? 'Đang bật nhắc' : 'Đã tắt nhắc'}
      </button>
    </div>
  `).join('');
}

async function saveSchedule(e) {
  e.preventDefault();
  const tieuDe = document.getElementById('ten-bai-tap').value.trim();
  const gioTap = document.getElementById('gio-tap').value.trim();
  const tanSuat = document.getElementById('tan-suat').value.trim();
  if (!tieuDe || !gioTap || !tanSuat) return alert('Vui lòng nhập đầy đủ thông tin!');
  await fetch(`${API_URL}/schedules`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tieuDe, gioTap, tanSuat })
  });
  loadSchedules();
}

async function toggleSchedule(id) {
  await fetch(`${API_URL}/schedules/${id}/toggle`, { method: 'PATCH' });
  loadSchedules();
}

async function loadVideo() {
  const res = await fetch(`${API_URL}/video`);
  const { video, comments } = await res.json();
  if (video) {
    document.getElementById('video-title').textContent = video.tieuDe;
    document.getElementById('video-meta').textContent = `Danh mục: ${video.danhMuc} | ${video.luotThich} lượt thích`;
  }
  document.getElementById('comment-list').innerHTML = comments.map(c =>
    `<div class="comment-item"><strong>${c.hoTen}:</strong> ${c.noiDung}</div>`
  ).join('');
}

async function likeVideo() {
  await fetch(`${API_URL}/video/1/like`, { method: 'POST' });
  loadVideo();
}

async function sendComment() {
  const input = document.getElementById('comment-input');
  if (!input.value.trim()) return;
  await fetch(`${API_URL}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ noiDung: input.value.trim(), maVideo: 1 })
  });
  input.value = '';
  loadVideo();
}

async function donateNow() {
  const res = await fetch(`${API_URL}/donate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ soTien: 50000, congThanhToan: 'VNPay' })
  });
  const data = await res.json();
  alert(data.message);
}

window.onload = () => {
  loadSchedules();
  loadVideo();
};
