// ===== SHAKTI - Farmer Mother Tribute App =====

// ---- TASK TRACKER (Daily Routine) ----
let tasksDone = 0;
const totalTasks = 10;

function toggleTask(el) {
  if (el.classList.contains('done')) {
    el.classList.remove('done');
    el.innerHTML = '<span class="check-icon">✓</span> Mark Done';
    tasksDone = Math.max(0, tasksDone - 1);
  } else {
    el.classList.add('done');
    el.innerHTML = '<span class="check-icon">✓</span> Done!';
    tasksDone = Math.min(totalTasks, tasksDone + 1);
  }
  updateProgress();
}

function updateProgress() {
  const pct = Math.round((tasksDone / totalTasks) * 100);
  document.getElementById('progressPercent').textContent = pct + '%';
  document.getElementById('progressLabel').textContent =
    tasksDone + ' of ' + totalTasks + ' tasks done';

  // SVG ring: circumference = 2*PI*50 ≈ 314
  const circumference = 314;
  const offset = circumference - (pct / 100) * circumference;
  const ring = document.getElementById('progressRing');
  if (ring) ring.style.strokeDashoffset = offset;
}

function resetTasks() {
  document.querySelectorAll('.task-check').forEach(el => {
    el.classList.remove('done');
    el.innerHTML = '<span class="check-icon">✓</span> Mark Done';
  });
  tasksDone = 0;
  updateProgress();
}

// ---- MOTIVATION QUOTES ----
const quotes = [
  '"She did not choose an easy life. She chose to love her family more than her own comfort."',
  '"The strength of a mother is the backbone of a family. She bends but never breaks."',
  '"Her hands are rough from the fields, but her heart is soft as the soil she tends."',
  '"She wakes before sunrise and rests after everyone sleeps. That is what love looks like."',
  '"30 years of farming, cooking, sacrificing — all with a smile. She is the real hero."',
  '"Her sweat is the water that grows her children\'s dreams."',
  '"She never asked for thanks. But she deserves the whole world."',
  '"A farmer\'s mother feeds the soil and her soul to her family every single day."',
  '"Even with aching joints, she stands tall in her field. Strength is her identity."',
  '"She is not just a farmer. She is the foundation on which the whole family stands."',
];

let lastQuoteIndex = 0;

function newQuote() {
  let idx;
  do {
    idx = Math.floor(Math.random() * quotes.length);
  } while (idx === lastQuoteIndex);
  lastQuoteIndex = idx;
  const quoteEl = document.getElementById('motivationQuote');
  quoteEl.style.opacity = '0';
  setTimeout(() => {
    quoteEl.textContent = quotes[idx];
    quoteEl.style.opacity = '1';
  }, 300);
}

document.getElementById('motivationQuote').style.transition = 'opacity 0.3s';

// ---- WATER TRACKER ----
let waterCount = 0;
const totalWater = 8;

function initWaterGlasses() {
  const container = document.getElementById('waterGlasses');
  container.innerHTML = '';
  for (let i = 0; i < totalWater; i++) {
    const glass = document.createElement('div');
    glass.className = 'glass' + (i < waterCount ? ' filled' : '');
    glass.title = 'Glass ' + (i + 1);
    glass.onclick = () => toggleGlass(i);
    container.appendChild(glass);
  }
  document.getElementById('waterCount').textContent =
    waterCount + ' / ' + totalWater + ' glasses today';
}

function toggleGlass(index) {
  waterCount = (index < waterCount) ? index : index + 1;
  initWaterGlasses();
}

// ---- MEDICINE TRACKER ----
document.querySelectorAll('.med-check').forEach(checkbox => {
  checkbox.addEventListener('change', function () {
    const label = this.nextElementSibling;
    if (this.checked) {
      label.classList.add('checked');
    } else {
      label.classList.remove('checked');
    }
  });
});

function addMedicine() {
  const input = document.getElementById('newMed');
  const name = input.value.trim();
  if (!name) return;

  const list = document.getElementById('medicineList');
  const id = 'med_' + Date.now();
  const item = document.createElement('div');
  item.className = 'medicine-item';
  item.innerHTML = `
    <input type="checkbox" id="${id}" class="med-check">
    <label for="${id}">${name}</label>
    <span onclick="this.parentElement.remove()" style="cursor:pointer;color:#e57373;margin-left:auto;font-size:1.1rem;" title="Remove">✕</span>
  `;
  item.querySelector('.med-check').addEventListener('change', function () {
    const lbl = this.nextElementSibling;
    lbl.classList.toggle('checked', this.checked);
  });
  list.appendChild(item);
  input.value = '';
}

// ---- SAVE HEALTH NOTES ----
function saveNotes() {
  const notes = document.querySelector('.notes-field').value;
  const date = document.getElementById('nextCheckup').value;
  if (notes || date) {
    const msg = (date ? `Next checkup: ${date}\n` : '') + (notes ? `Note: ${notes}` : '');
    alert('Health notes saved!\n\n' + msg + '\n\n(In a real app, this would be saved to a database.)');
  }
}

// ---- CHILDREN TRACKER ----
const childrenData = [];

function addChild() {
  const name = document.getElementById('childName').value.trim();
  const cls = document.getElementById('childClass').value.trim();
  const subject = document.getElementById('childSubject').value.trim();
  const hours = document.getElementById('childHours').value.trim();

  if (!name || !cls) {
    alert('Please enter at least the child\'s name and class.');
    return;
  }

  const child = { name, cls, subject: subject || 'General Studies', hours: hours || '0' };
  childrenData.push(child);
  renderChildren();

  document.getElementById('childName').value = '';
  document.getElementById('childClass').value = '';
  document.getElementById('childSubject').value = '';
  document.getElementById('childHours').value = '';
}

function renderChildren() {
  const container = document.getElementById('childrenList');
  container.innerHTML = childrenData.map((child, i) => `
    <div class="child-card">
      <div class="child-info">
        <h4>${child.name}</h4>
        <span>${child.cls} &bull; ${child.subject}</span>
      </div>
      <div>
        <div class="child-hours">${child.hours}h</div>
        <small style="color:#aaa;font-size:0.75rem;">today</small>
      </div>
      <button onclick="removeChild(${i})" style="background:none;border:none;cursor:pointer;color:#e57373;font-size:1.2rem;" title="Remove">✕</button>
    </div>
  `).join('');
}

function removeChild(index) {
  childrenData.splice(index, 1);
  renderChildren();
}

// ---- TRIBUTE BOARD ----
function addTribute() {
  const author = document.getElementById('tributeAuthor').value.trim() || 'Anonymous';
  const message = document.getElementById('tributeMessage').value.trim();
  if (!message) {
    alert('Please write a message before posting.');
    return;
  }

  const board = document.getElementById('tributeMessages');
  const card = document.createElement('div');
  card.className = 'tribute-card';
  card.style.animation = 'fadeIn 0.5s ease';
  card.innerHTML = `
    <div class="tribute-heart">💛</div>
    <p>"${message}"</p>
    <span class="tribute-by">— ${author}</span>
  `;

  board.insertBefore(card, board.firstChild);

  document.getElementById('tributeAuthor').value = '';
  document.getElementById('tributeMessage').value = '';
}

// ---- SMOOTH SCROLL FOR NAV ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- NAVBAR SCROLL EFFECT ----
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(44, 24, 16, 0.99)';
  } else {
    navbar.style.background = 'rgba(107, 66, 38, 0.97)';
  }
});

// ---- ANIMATION ON SCROLL ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.story-card, .health-card, .timeline-item, .tribute-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ---- ADD CSS ANIMATION ----
const style = document.createElement('style');
style.textContent = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);

// ---- INIT ----
initWaterGlasses();
updateProgress();

// Show welcome message
window.addEventListener('load', () => {
  setTimeout(() => {
    console.log('%c🌿 Shakti — A Tribute to Every Farmer Mother 🌿', 'color: #4A7C59; font-size: 1.2rem; font-weight: bold;');
    console.log('%cMade with love for a mother who gave everything for her family.', 'color: #D4A017;');
  }, 500);
});
