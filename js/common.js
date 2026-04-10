function calculateDays(dateString) {
  const birthDate = new Date(dateString);
  const today = new Date();
  const diffTime = today - birthDate;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

function checkEligibility(days) {
  if (days >= -180 && days <= 0) {
    return { eligible: true, type: 'pregnant', message: '임산부 프리패스 대상입니다' };
  }
  if (days >= 100 && days <= 365) {
    return { eligible: true, type: 'worker', message: '감정노동자 프리패스 대상입니다' };
  }
  return { eligible: false, message: '대상 기간이 아닙니다' };
}

function openModal(content) {
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modalBody');
  modalBody.innerHTML = content;
  modal.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal').classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', function() {
  const dateInput = document.getElementById('birthDate');
  if (dateInput) {
    dateInput.addEventListener('change', function() {
      const days = calculateDays(this.value);
      const result = checkEligibility(days);
      const infoDiv = document.getElementById('calculatedInfo');
      const messageDiv = infoDiv.querySelector('.status-message');

      infoDiv.classList.remove('hidden');
      messageDiv.textContent = result.message;
      messageDiv.className = 'status-message ' + (result.eligible ? 'eligible' : 'not-eligible');

      if (result.eligible) {
        document.getElementById('programButtons').classList.remove('hidden');
        renderPrograms(result.type);
      } else {
        document.getElementById('programButtons').classList.add('hidden');
      }
    });
  }

  const modal = document.getElementById('modal');
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) closeModal();
    });
  }
});

function renderPrograms(type) {
  const grid = document.getElementById('buttonsGrid');
  if (!grid || typeof programs === 'undefined') return;

  const inst = window.institution || 'ilshim';
  const filtered = programs.filter(p => p.institution === inst);

  grid.innerHTML = filtered.map((program, index) => `
    <button class="program-btn available" onclick="showProgramDetail(${program.id})">
      <div class="btn-header">
        <span class="btn-number">${index + 1}</span>
        <span class="btn-status available">신청가능</span>
      </div>
      <div class="btn-title">${program.name}</div>
      <div class="btn-meta">
        <span>📅 ${program.schedule}</span>
        <span>📍 ${program.location}</span>
      </div>
    </button>
  `).join('');
}

function showProgramDetail(id) {
  const program = programs.find(p => p.id === id);
  if (!program) return;

  const content = `
    <div class="detail-header">
      <div class="detail-number">1</div>
      <h2 class="detail-title">${program.name}</h2>
      <p class="detail-desc">${program.description}</p>
    </div>
    <div class="detail-info">
      <div class="info-row">
        <div class="info-label">📅 일정</div>
        <div class="info-value">${program.schedule}</div>
      </div>
      <div class="info-row">
        <div class="info-label">📍 장소</div>
        <div class="info-value">${program.location}</div>
      </div>
      <div class="info-row">
        <div class="info-label">👥 정원</div>
        <div class="info-value">${program.capacity}명</div>
      </div>
    </div>
    <div class="freepass-box">
      <div class="freepass-label">프리패스 배정</div>
      <div class="freepass-value">${program.freepass}명</div>
    </div>
    <a href="${program.applyUrl}" class="apply-btn" target="_blank">신청하기</a>
  `;

  openModal(content);
}