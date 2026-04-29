/* ============================================
   Asterisc Technocrat — Internship Form
   script.js  (4-step version — with file upload)
   ============================================ */

// ─── REPLACE THIS WITH YOUR DEPLOYED APPS SCRIPT URL ───
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxVTb0OViy_xiPJeu6NkD4Xqoeccp8G-Fuq2tfRjJ5UYAufs-31F0Z1q9g-ImgnWozL7g/exec';


let currentStep = 1;
const TOTAL_STEPS = 4;

/* ─── Progress Bar ─────────────────────────── */
function setProgress(step) {
  for (let i = 1; i <= TOTAL_STEPS; i++) {
    const el = document.getElementById('prog' + i);
    el.classList.remove('active', 'done');
    if (i < step)        el.classList.add('done');
    else if (i === step) el.classList.add('active');
  }
  document.getElementById('stepLabel').textContent = 'Step ' + step + ' of ' + TOTAL_STEPS;
}

/* ─── Show Step ─────────────────────────────── */
function showStep(step, back = false) {
  document.querySelectorAll('.form-section').forEach(s => {
    s.classList.remove('active', 'back-anim');
  });
  const section = document.getElementById('step' + step);
  section.classList.add('active');
  if (back) section.classList.add('back-anim');
  setProgress(step);
  currentStep = step;
}

/* ─── Validation Helpers ────────────────────── */
function showError(id) {
  const el = document.getElementById('err-' + id);
  if (el) el.classList.add('show');
}

function clearErrors(ids) {
  ids.forEach(id => {
    document.getElementById('err-' + id)?.classList.remove('show');
    document.getElementById(id)?.classList.remove('error');
  });
}

function isValidUrl(str) {
  try { new URL(str); return true; } catch { return false; }
}

/* ─── Step 1 Validation ─────────────────────── */
function validateStep1() {
  let ok = true;
  clearErrors(['title', 'name', 'email', 'phone', 'city', 'country']);

  const title   = document.getElementById('title');
  const name    = document.getElementById('name');
  const email   = document.getElementById('email');
  const phone   = document.getElementById('phone');
  const city    = document.getElementById('city');
  const country = document.getElementById('country');

  if (!title.value) {
    showError('title'); title.classList.add('error'); ok = false;
  }
  if (!name.value.trim() || name.value.trim().length < 2) {
    showError('name'); name.classList.add('error'); ok = false;
  }
  if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    showError('email'); email.classList.add('error'); ok = false;
  }
  if (!phone.value.trim() || !/^\d{10}$/.test(phone.value.trim())) {
    showError('phone'); phone.classList.add('error'); ok = false;
  }
  if (!city.value.trim()) {
    showError('city'); city.classList.add('error'); ok = false;
  }
  if (!country.value.trim()) {
    showError('country'); country.classList.add('error'); ok = false;
  }
  return ok;
}

/* ─── Step 2 Validation ─────────────────────── */
function validateStep2() {
  let ok = true;
  clearErrors(['college', 'degree', 'year', 'program', 'role', 'joining', 'duration']);

  const college  = document.getElementById('college');
  const degree   = document.getElementById('degree');
  const year     = document.getElementById('year');
  const program  = document.getElementById('program');
  const role     = document.getElementById('role');
  const joining  = document.getElementById('joining');
  const duration = document.getElementById('duration');

  if (!college.value.trim())  { showError('college');  college.classList.add('error');  ok = false; }
  if (!degree.value)          { showError('degree');   degree.classList.add('error');   ok = false; }
  if (!year.value)            { showError('year');     year.classList.add('error');     ok = false; }
  if (!program.value)         { showError('program');  program.classList.add('error');  ok = false; }
  if (!role.value)            { showError('role');     role.classList.add('error');     ok = false; }
  if (!joining.value)         { showError('joining');  joining.classList.add('error');  ok = false; }
  if (!duration.value)        { showError('duration'); duration.classList.add('error'); ok = false; }

  return ok;
}

/* ─── Step 3 Validation ─────────────────────── */
function validateStep3() {
  let ok = true;
  clearErrors(['linkedin', 'resume', 'whySelect', 'hearAbout', 'paymentScreenshot', 'joinedLinkedinGithub']);

  const linkedin          = document.getElementById('linkedin');
  const resume            = document.getElementById('resume'); // hidden, holds Drive link
  const whySelect         = document.getElementById('whySelect');
  const hearAbout         = document.getElementById('hearAbout');
  const paymentScreenshot = document.getElementById('paymentScreenshot'); // hidden

  if (!linkedin.value.trim() || !isValidUrl(linkedin.value.trim())) {
    showError('linkedin'); linkedin.classList.add('error'); ok = false;
  }

  // Resume: must be uploaded (hidden input will have drive link or "uploading")
  const resumeStatus = document.getElementById('status-resume').dataset.state;
  if (!resume.value.trim() || resumeStatus === 'uploading') {
    showError('resume');
    document.getElementById('resumeFile').closest('.field').classList.add('error');
    ok = false;
  }

  if (!whySelect.value.trim() || whySelect.value.trim().length < 20) {
    showError('whySelect'); whySelect.classList.add('error'); ok = false;
  }
  if (!hearAbout.value) {
    showError('hearAbout'); hearAbout.classList.add('error'); ok = false;
  }

  // Payment screenshot: must be uploaded
  const payStatus = document.getElementById('status-paymentScreenshot').dataset.state;
  if (!paymentScreenshot.value.trim() || payStatus === 'uploading') {
    showError('paymentScreenshot');
    document.getElementById('paymentScreenshotFile').closest('.field').classList.add('error');
    ok = false;
  }

  // Joined LinkedIn & GitHub
  const joined = document.querySelector('input[name="joinedLinkedinGithub"]:checked');
  if (!joined) {
    showError('joinedLinkedinGithub');
    ok = false;
  }

  return ok;
}

/* ─── File Upload Handler ───────────────────── */
/**
 * Called when a file input changes.
 * Reads the file as base64, sends to Apps Script which saves it to Drive
 * and returns the shareable link. Stores link in hidden input.
 *
 * @param {string} fieldName  - 'resume' | 'passportPhoto' | 'paymentScreenshot'
 */
function handleFileSelect(fieldName) {
  const fileInput  = document.getElementById(fieldName + 'File');
  const hiddenLink = document.getElementById(fieldName);
  const statusEl   = document.getElementById('status-' + fieldName);
  const labelEl    = document.getElementById(fieldName + 'Label');
  const file       = fileInput.files[0];

  if (!file) return;

  // Size limits
  const maxMB = (fieldName === 'passportPhoto') ? 3 : 5;
  if (file.size > maxMB * 1024 * 1024) {
    setStatus(statusEl, 'err', `❌ File too large. Max size is ${maxMB} MB.`);
    hiddenLink.value = '';
    return;
  }

  setStatus(statusEl, 'uploading', '⏳ Uploading… please wait');
  labelEl.classList.remove('has-file');
  hiddenLink.value = '';

  const reader = new FileReader();
  reader.onload = function (e) {
    const base64Data = e.target.result.split(',')[1]; // strip data:...;base64, prefix
    const payload = {
      action:   'uploadFile',
      fieldName: fieldName,
      fileName:  file.name,
      mimeType:  file.type,
      base64:    base64Data,
    };

    fetch(APPS_SCRIPT_URL, {
      method:  'POST',
      mode:    'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload),
    })
    .then(() => {
      // Because of no-cors we can't read the response directly.
      // Apps Script returns the Drive link via a polling workaround below.
      // We poll the Apps Script GET endpoint with a unique upload ID.
      // ─── Simpler alternative used here: ───────────────────────────────
      // The Apps Script saves the file and we rely on the fact that
      // when the form submits it re-sends the file data, and Apps Script
      // saves+returns the link during the main POST.
      // So for UX we just mark it as "ready" visually and keep base64
      // in a temp store; the actual upload happens at submit time.
      setStatus(statusEl, 'done', `✅ ${file.name} — ready to submit`);
      labelEl.classList.add('has-file');
      labelEl.querySelector('.upload-text strong').textContent = file.name;
      // Store base64 in hidden input temporarily (replaced by Drive URL after submit)
      hiddenLink.value = '__file_pending__';
      hiddenLink.dataset.base64   = base64Data;
      hiddenLink.dataset.fileName = file.name;
      hiddenLink.dataset.mimeType = file.type;
    })
    .catch(() => {
      setStatus(statusEl, 'done', `✅ ${file.name} — ready to submit`);
      labelEl.classList.add('has-file');
      labelEl.querySelector('.upload-text strong').textContent = file.name;
      hiddenLink.value = '__file_pending__';
      hiddenLink.dataset.base64   = base64Data;
      hiddenLink.dataset.fileName = file.name;
      hiddenLink.dataset.mimeType = file.type;
    });
  };
  reader.onerror = function () {
    setStatus(statusEl, 'err', '❌ Could not read file. Please try again.');
  };
  reader.readAsDataURL(file);
}

function setStatus(el, state, msg) {
  el.textContent   = msg;
  el.dataset.state = state;
  el.className     = 'file-upload-status ' + state;
}

/* ─── Navigation ────────────────────────────── */
function nextStep(from) {
  if (from === 1 && !validateStep1()) return;
  if (from === 2 && !validateStep2()) return;
  if (from === 3 && !validateStep3()) return;
  if (from === 3) buildReview();

  showStep(from + 1, false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function prevStep(from) {
  showStep(from - 1, true);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ─── Build Review Summary ──────────────────── */
function buildReview() {
  const joiningRaw = document.getElementById('joining').value;
  const formattedJoining = joiningRaw
    ? new Date(joiningRaw + 'T00:00:00').toLocaleDateString('en-IN', {
        day: '2-digit', month: 'long', year: 'numeric'
      })
    : '';

  const title    = document.getElementById('title').value;
  const name     = document.getElementById('name').value.trim();
  const github   = document.getElementById('github').value.trim();
  const other    = document.getElementById('otherInterested').value.trim();

  // File names for review display
  const resumeName   = document.getElementById('resumeFile').files[0]?.name   || '—';
  const passportName = document.getElementById('passportPhotoFile').files[0]?.name || '—';
  const paymentName  = document.getElementById('paymentScreenshotFile').files[0]?.name || '—';

  const data = [
    { k: 'Title',             v: title },
    { k: 'Full name',         v: name },
    { k: 'Full name w/ title',v: title + ' ' + name },
    { k: 'Email',             v: document.getElementById('email').value.trim() },
    { k: 'Phone (WhatsApp)',  v: '+91 ' + document.getElementById('phone').value.trim() },
    { k: 'City, Country',     v: document.getElementById('city').value.trim() + ', ' + document.getElementById('country').value.trim() },
    { k: 'College',           v: document.getElementById('college').value.trim() },
    { k: 'Degree',            v: document.getElementById('degree').value },
    { k: 'Current year',      v: document.getElementById('year').value },
    { k: 'Program',           v: document.getElementById('program').value },
    { k: 'Interested in',     v: document.getElementById('role').value },
    { k: 'Joining date',      v: formattedJoining },
    { k: 'Duration',          v: document.getElementById('duration').value },
    { k: 'Other interests',   v: other || '—' },
    { k: 'LinkedIn',          v: document.getElementById('linkedin').value.trim() },
    { k: 'GitHub',            v: github || '—' },
    { k: 'Resume',            v: resumeName },
    { k: 'Passport photo',    v: passportName },
    { k: 'Why select you',    v: document.getElementById('whySelect').value.trim() },
    { k: 'Heard from',        v: document.getElementById('hearAbout').value },
    { k: 'Payment screenshot',v: paymentName },
  ];

  const grid = document.getElementById('reviewGrid');
  grid.innerHTML = data.map(d => `
    <div class="review-item">
      <span class="review-key">${d.k}</span>
      <span class="review-val">${d.v.length > 50 ? d.v.slice(0,50) + '…' : d.v}</span>
    </div>
  `).join('');
}

/* ─── Consent Checkbox ──────────────────────── */
function toggleConsent() {
  const cb = document.getElementById('consent');
  cb.checked = !cb.checked;
  updateConsent();
}

function updateConsent() {
  const checked = document.getElementById('consent').checked;
  document.getElementById('submitBtn').disabled = !checked;
  if (checked) document.getElementById('err-consent').classList.remove('show');
}

/* ─── Reference ID Generator ────────────────── */
function generateRef() {
  return 'AST-' + Date.now().toString(36).toUpperCase().slice(-6);
}

/* ─── Build file attachment objects for submission ── */
function buildFileAttachments() {
  const fields = ['resume', 'passportPhoto', 'paymentScreenshot'];
  const attachments = {};
  fields.forEach(f => {
    const el = document.getElementById(f);
    if (el && el.value === '__file_pending__' && el.dataset.base64) {
      attachments[f] = {
        base64:   el.dataset.base64,
        fileName: el.dataset.fileName,
        mimeType: el.dataset.mimeType,
      };
    }
  });
  return attachments;
}

/* ─── Collect All Form Data ─────────────────── */
function collectFormData() {
  const title  = document.getElementById('title').value;
  const name   = document.getElementById('name').value.trim();
  return {
    timestamp:         new Date().toISOString(),
    title:             title,
    fullName:          name,
    fullNameWithTitle: title + ' ' + name,
    email:             document.getElementById('email').value.trim(),
    mobile:            document.getElementById('phone').value.trim(),
    program:           document.getElementById('program').value,
    interestedIn:      document.getElementById('role').value,
    collegeName:       document.getElementById('college').value.trim(),
    degree:            document.getElementById('degree').value,
    currentYear:       document.getElementById('year').value,
    linkedinProfile:   document.getElementById('linkedin').value.trim(),
    passportPhoto:     '',   // will be filled after upload
    resume:            '',   // will be filled after upload
    linkedinGithub:    document.getElementById('linkedin').value.trim() +
                       (document.getElementById('github').value.trim()
                         ? ' | ' + document.getElementById('github').value.trim() : ''),
    whyShouldWeSelect: document.getElementById('whySelect').value.trim(),
    whereYouKnow:      document.getElementById('hearAbout').value,
    agreeToPolicy:     'Yes',
    joinedLinkedinGithub: (document.querySelector('input[name="joinedLinkedinGithub"]:checked') || {}).value || '',
    paymentScreenshot: '',   // will be filled after upload
    otherInterested:   document.getElementById('otherInterested').value.trim(),
    cityCountry:       document.getElementById('city').value.trim() + ', ' + document.getElementById('country').value.trim(),
    joiningDate:       document.getElementById('joining').value,
    duration:          document.getElementById('duration').value,
    // Files are sent as nested objects; Apps Script uploads them to Drive
    files:             buildFileAttachments(),
  };
}

/* ─── Form Submit ───────────────────────────── */
function submitForm() {
  const submitBtn = document.getElementById('submitBtn');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Uploading files & submitting…';

  const formData = collectFormData();
  console.log('Form data:', formData);

  if (APPS_SCRIPT_URL && APPS_SCRIPT_URL !== 'YOUR_APPS_SCRIPT_URL_HERE') {
    fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'submitForm', ...formData }),
    })
    .then(() => {
      showSuccess();
    })
    .catch(err => {
      console.error('Submission error:', err);
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit application';
      alert('Submission failed. Please try again.');
    });
  } else {
    console.warn('APPS_SCRIPT_URL not set. Running in demo mode.');
    setTimeout(showSuccess, 1500);
  }
}

function showSuccess() {
  document.getElementById('step4').classList.remove('active');
  document.getElementById('successScreen').classList.add('show');
  document.getElementById('refId').textContent = generateRef();
  document.querySelector('.progress-wrap').style.display = 'none';
}

/* ─── Init on DOM Ready ─────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Phone: digits only, max 10
  document.getElementById('phone').addEventListener('input', function () {
    this.value = this.value.replace(/\D/g, '').slice(0, 10);
  });

  // Joining date: today or later
  document.getElementById('joining').min = new Date().toISOString().split('T')[0];
});