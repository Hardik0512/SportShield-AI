/* ============ SPORTSHIELD AI — JAVASCRIPT ============ */
(function () {
  'use strict';

  // ---- DOM refs ----
  const uploadZone   = document.getElementById('uploadZone');
  const fileInput    = document.getElementById('fileInput');
  const browseBtn    = document.getElementById('browseBtn');
  const uploadIdle   = document.getElementById('uploadIdle');
  const uploadPreview= document.getElementById('uploadPreview');
  const previewImg   = document.getElementById('previewImg');
  const previewVideo = document.getElementById('previewVideo');
  const fileNameEl   = document.getElementById('fileName');
  const removeBtn    = document.getElementById('removeBtn');
  const analyzeBtn   = document.getElementById('analyzeBtn');
  const loadingState = document.getElementById('loadingState');
  const resultCard   = document.getElementById('resultCard');
  const resetBtn     = document.getElementById('resetBtn');

  // result elements
  const resultBadge    = document.getElementById('resultBadge');
  const resultIcon     = document.getElementById('resultIcon');
  const resultLabel    = document.getElementById('resultLabel');
  const scoreValue     = document.getElementById('scoreValue');
  const resultBarFill  = document.getElementById('resultBarFill');
  const resultBarPct   = document.getElementById('resultBarPct');
  const detailStatus   = document.getElementById('detailStatus');
  const detailTime     = document.getElementById('detailTime');
  const detailHash     = document.getElementById('detailHash');
  const detailMeta     = document.getElementById('detailMeta');
  const explanationText= document.getElementById('explanationText');

  // steps
  const steps = [
    document.getElementById('step1'),
    document.getElementById('step2'),
    document.getElementById('step3'),
    document.getElementById('step4'),
  ];

  let currentFile = null;

  // ---- Upload zone drag-and-drop ----
  uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('drag-over');
  });
  uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('drag-over'));
  uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  });

  // click to browse
  browseBtn.addEventListener('click', (e) => { e.stopPropagation(); fileInput.click(); });
  uploadZone.addEventListener('click', () => { if (!currentFile) fileInput.click(); });
  fileInput.addEventListener('change', () => {
    if (fileInput.files[0]) handleFile(fileInput.files[0]);
  });

  // remove file
  removeBtn.addEventListener('click', (e) => { e.stopPropagation(); clearFile(); });

  // analyze
  analyzeBtn.addEventListener('click', runAnalysis);

  // reset
  resetBtn.addEventListener('click', () => {
    resultCard.style.display = 'none';
    clearFile();
  });

  // ---- File handling ----
  function handleFile(file) {
    currentFile = file;
    fileNameEl.textContent = file.name;

    const isVideo = file.type.startsWith('video/');
    const url = URL.createObjectURL(file);

    if (isVideo) {
      previewImg.style.display = 'none';
      previewVideo.style.display = 'block';
      previewVideo.src = url;
    } else {
      previewVideo.style.display = 'none';
      previewImg.style.display = 'block';
      previewImg.src = url;
    }

    uploadIdle.style.display = 'none';
    uploadPreview.style.display = 'flex';
    analyzeBtn.disabled = false;
    resultCard.style.display = 'none';
    loadingState.style.display = 'none';
  }

  function clearFile() {
    currentFile = null;
    fileInput.value = '';
    previewImg.src = '';
    previewVideo.src = '';
    uploadPreview.style.display = 'none';
    uploadIdle.style.display = 'flex';
    analyzeBtn.disabled = true;
    loadingState.style.display = 'none';
    resultCard.style.display = 'none';
    steps.forEach(s => { s.classList.remove('visible', 'done'); });
  }

  // ---- Analysis simulation ----
  function runAnalysis() {
    analyzeBtn.disabled = true;
    loadingState.style.display = 'block';
    resultCard.style.display = 'none';

    // scroll to loading
    loadingState.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // reveal steps one by one
    steps.forEach(s => { s.classList.remove('visible', 'done'); });
    const delays = [400, 900, 1500, 2100];
    delays.forEach((d, i) => {
      setTimeout(() => {
        steps[i].classList.add('visible');
      }, d);
    });
    delays.forEach((d, i) => {
      setTimeout(() => {
        steps[i].classList.add('done');
      }, d + 350);
    });

    // show result after 3s
    setTimeout(() => {
      loadingState.style.display = 'none';
      showResult();
    }, 3000);
  }

  function showResult() {
    // Random: 70% authentic, 30% tampered
    const isAuthentic = Math.random() < 0.70;
    const score = isAuthentic
      ? Math.floor(Math.random() * 14) + 86   // 86–99%
      : Math.floor(Math.random() * 20) + 55;  // 55–74%

    const analysisMs = (Math.random() * 1.5 + 1.5).toFixed(2);

    // badge
    resultBadge.className = 'result-badge ' + (isAuthentic ? 'authentic' : 'tampered');
    resultIcon.textContent  = isAuthentic ? '✅' : '❌';
    resultLabel.textContent = isAuthentic ? 'AUTHENTIC' : 'TAMPERED';

    // score
    scoreValue.textContent = score + '%';

    // bar (animate after tiny delay)
    resultBarFill.style.width = '0%';
    resultBarPct.textContent = '0%';
    resultCard.style.display = 'flex';
    resultCard.scrollIntoView({ behavior: 'smooth', block: 'center' });

    setTimeout(() => {
      resultBarFill.style.width = score + '%';
      animateCount(resultBarPct, 0, score, 1200);
    }, 120);

    // details
    detailStatus.textContent = isAuthentic ? '✅ Verified Original' : '❌ Manipulation Detected';
    detailStatus.style.color = isAuthentic ? 'var(--green)' : 'var(--red)';
    detailTime.textContent = analysisMs + 's';
    detailHash.textContent  = isAuthentic ? '✅ Match' : '❌ Mismatch';
    detailHash.style.color  = isAuthentic ? 'var(--green)' : 'var(--red)';
    detailMeta.textContent  = isAuthentic ? '✅ Intact' : '⚠️ Modified';
    detailMeta.style.color  = isAuthentic ? 'var(--green)' : '#ffb74d';

    // explanation
    explanationText.textContent = isAuthentic
      ? `Our AI engine analyzed ${currentFile ? currentFile.name : 'the uploaded file'} across ${score > 95 ? '14' : '11'} forensic layers including pixel-level entropy, metadata signatures, and compression artifacts. No signs of manipulation were detected. The asset matches all expected authenticity markers and a digital watermark has been embedded for future provenance tracking.`
      : `Potential manipulation was detected in ${currentFile ? currentFile.name : 'the uploaded file'}. Our model identified inconsistencies in pixel block boundaries, EXIF metadata timestamps, and DCT coefficient distributions. The confidence score of ${score}% indicates a moderate-to-high probability of tampering. We recommend further human review before publication.`;

    analyzeBtn.disabled = false;
  }

  function animateCount(el, from, to, duration) {
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(from + (to - from) * ease) + '%';
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // ---- Navbar scroll effect ----
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.style.background = 'rgba(6,8,16,0.92)';
    } else {
      navbar.style.background = 'rgba(6,8,16,0.7)';
    }
  });

  // ---- Feature card stagger animation ----
  const featureCards = document.querySelectorAll('.feature-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  featureCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.25s, box-shadow 0.25s';
    observer.observe(card);
  });

})();
