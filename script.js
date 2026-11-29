/* ==========================================================================
   Zulfa Ainin Nawa — Portfolio Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // 2. Toast Notification Helper
  const toastEl = document.getElementById('toast');
  let toastTimer;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2800);
  }

  // 3. Preview Ganti Foto Profil Langsung di Browser
  const profileUpload = document.getElementById('profileUpload');
  const profileImg = document.getElementById('profileImg');

  if (profileUpload && profileImg) {
    profileUpload.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        profileImg.src = event.target.result;
        showToast('Foto profil diperbarui untuk pratinjau');
      };
      reader.readAsDataURL(file);
    });
  }

  // 4. Preview Ganti Gambar Karya Publikasi yang Sudah Ada
  function bindCardImageInput(input) {
    input.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const card = input.closest('.work-card');
      const img = card ? card.querySelector('.work-img') : null;
      if (!img) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        img.src = event.target.result;
        showToast('Gambar karya berhasil diganti');
      };
      reader.readAsDataURL(file);
    });
  }

  document.querySelectorAll('.card-img-input').forEach(bindCardImageInput);

  // 5. Tambah Kartu Karya Publikasi Baru Secara Dinamis
  const addWorkInput = document.getElementById('addWorkInput');
  const galleryGrid = document.getElementById('galleryGrid');

  if (addWorkInput && galleryGrid) {
    addWorkInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const article = document.createElement('article');
        article.className = 'work-card reveal visible';
        article.innerHTML = `
          <div class="work-media">
            <img src="${event.target.result}" alt="Karya Publikasi Baru" class="work-img" />
            <div class="work-overlay">
              <label class="replace-btn">
                Ganti Gambar
                <input type="file" accept="image/*" class="card-img-input" hidden />
              </label>
            </div>
          </div>
          <div class="work-info">
            <div class="work-meta">
              <span>Social Media</span>
              <span>2026</span>
            </div>
            <h3 contenteditable="true">Judul Karya Publikasi</h3>
            <p contenteditable="true">Klik teks ini untuk menulis deskripsi singkat karya publikasi kamu.</p>
          </div>
        `;

        galleryGrid.appendChild(article);
        const newInput = article.querySelector('.card-img-input');
        if (newInput) bindCardImageInput(newInput);
        showToast('Karya baru ditambahkan — klik judul/deskripsi untuk mengedit');
      };
      reader.readAsDataURL(file);
    });
  }

  // 6. Filter Pengalaman Organisasi & Kepanitiaan
  const filterBtns = document.querySelectorAll('.filter-btn');
  const timelineRows = document.querySelectorAll('.timeline-row');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      timelineRows.forEach((row) => {
        const categories = row.dataset.category || '';
        if (filter === 'all' || categories.includes(filter)) {
          row.classList.remove('is-hidden');
        } else {
          row.classList.add('is-hidden');
        }
      });
    });
  });

  // 7. Salin Alamat Email
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast('Alamat email berhasil disalin');
      } catch {
        showToast(email);
      }
    });
  }

  // 8. Smooth Scroll Reveal
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
});
