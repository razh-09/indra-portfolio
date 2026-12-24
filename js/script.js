const projects = {
  p1: {
    cat: 'Simulasi Proses',
    title: 'Simulasi Antrean Laundry Kiloan dengan ProModel',
    problem: 'Antrean pelanggan dan beban mesin berubah mengikuti pola kedatangan serta waktu proses di tiap tahapan. Tanpa model alur, titik penumpukan sulit diidentifikasi.',
    method: 'Petakan penerimaan, pencucian, pengeringan, dan pengambilan pesanan. Bentuk model discrete-event di ProModel, masukkan waktu proses serta pola kedatangan dari observasi, lalu bandingkan skenario kapasitas dengan asumsi yang terdokumentasi.',
    impact: [['Waktu tunggu','Rata-rata per pesanan'],['Panjang antrean','Pada jam sibuk'],['Utilisasi mesin','Per stasiun kerja']],
    tools: ['ProModel','Discrete-event simulation','Process mapping']
  },
  p2: {
    cat: 'Perencanaan Persediaan',
    title: 'Analisis Persediaan MRP pada Bengkel Las',
    problem: 'Kebutuhan besi, elektroda, dan komponen pendukung mengikuti jadwal serta spesifikasi tiap pesanan. Perencanaan berbasis perkiraan dapat memicu kekurangan atau stok berlebih.',
    method: 'Susun bill of materials untuk produk yang dikaji, cocokkan dengan jadwal produksi, catat posisi stok dan lead time pemasok, lalu hitung kebutuhan bersih serta jadwal pemesanan menggunakan MRP.',
    impact: [['Kebutuhan bersih','Per item material'],['Lead time','Pemasok tercatat'],['Jadwal pesan','Berbasis MRP']],
    tools: ['MRP','Bill of materials','MS Excel']
  },
  p3: {
    cat: 'Pengendalian Kualitas',
    title: 'Evaluasi Pareto Bahan Baku Bakery',
    problem: 'Banyaknya jenis bahan baku membuat pemantauan biaya dan pemakaian tidak merata. Tim perlu mengetahui item mana yang paling berpengaruh untuk menentukan urutan pemeriksaan.',
    method: 'Kelompokkan data pemakaian atau biaya per bahan baku, urutkan kontribusinya dari terbesar, lalu sajikan dalam diagram Pareto. Verifikasi periode, satuan, dan kelengkapan data sebelum menetapkan prioritas kontrol.',
    impact: [['Kontribusi biaya','Per bahan baku'],['Frekuensi pakai','Periode observasi'],['Prioritas kontrol','Dari Pareto']],
    tools: ['Pareto analysis','Check sheet','MS Excel']
  }
};

document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  menuBtn.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('hidden') === false;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    menuBtn.innerHTML = '<i data-lucide="' + (open ? 'x' : 'menu') + '" class="w-6 h-6"></i>';
    lucide.createIcons();
  });

  // Smooth scrolling with navbar offset
  document.querySelectorAll('.nav-scroll').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 64, behavior: 'smooth' });
      mobileMenu.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Buka menu');
      menuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';
      lucide.createIcons();
    });
  });

  // Highlight the section currently passing through the viewport's reading area.
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const navSections = document.querySelectorAll('#tentang, #keahlian, #proyek, #pengalaman, #sertifikasi, #kontak');
  const navObserver = new IntersectionObserver(entries => {
    const activeEntry = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (!activeEntry) return;
    navLinks.forEach(link => {
      const active = link.getAttribute('href') === '#' + activeEntry.target.id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });
  navSections.forEach(section => navObserver.observe(section));

  // Project filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project');
  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    cards.forEach(c => {
      const show = f === 'all' || c.dataset.category === f;
      c.style.display = show ? '' : 'none';
      if (show) { c.animate([{opacity:0, transform:'translateY(12px)'},{opacity:1, transform:'none'}], {duration:350, easing:'ease-out'}); }
    });
  }));

  // Modal
  const modal = document.getElementById('modal');
  const openModal = id => {
    const p = projects[id];
    document.getElementById('mCat').textContent = p.cat;
    document.getElementById('mTitle').textContent = p.title;
    document.getElementById('mProblem').textContent = p.problem;
    document.getElementById('mMethod').textContent = p.method;
    document.getElementById('mImpact').innerHTML = p.impact.map(i =>
      '<div class="bg-paper border border-gray-300 rounded-sm p-3"><p class="font-mono text-xs font-semibold text-accent">' + i[0] + '</p><p class="text-[11px] text-slate2 mt-1">' + i[1] + '</p></div>').join('');
    document.getElementById('mTools').innerHTML = p.tools.map(t => '<span class="font-mono text-[11px] px-2 py-1 border border-gray-300 text-slate2">' + t + '</span>').join('');
    modal.classList.remove('hidden'); modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    lucide.createIcons();
  };
  const closeModal = () => { modal.classList.add('hidden'); modal.classList.remove('flex'); document.body.style.overflow = ''; };
  document.querySelectorAll('.open-modal').forEach(b => b.addEventListener('click', () => openModal(b.dataset.modal)));
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalCloseBottom').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // Certificate lightbox preview
  const certLightbox = document.getElementById('certLightbox');
  if (certLightbox) {
    const certImg = document.getElementById('certLightboxImg');
    const certTitle = document.getElementById('certLightboxTitle');
    const certMeta = document.getElementById('certLightboxMeta');
    const closeCert = () => {
      certLightbox.classList.add('hidden');
      certLightbox.classList.remove('flex');
      certImg.src = '';
      document.body.style.overflow = '';
    };
    document.querySelectorAll('.cert-lightbox-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        const thumb = btn.querySelector('img');
        certImg.src = btn.dataset.src || '';
        certImg.alt = thumb ? thumb.alt : (btn.dataset.title || 'Pratinjau sertifikat');
        certTitle.textContent = btn.dataset.title || '';
        certMeta.textContent = btn.dataset.meta || '';
        certLightbox.classList.remove('hidden');
        certLightbox.classList.add('flex');
        document.body.style.overflow = 'hidden';
      });
    });
    document.getElementById('certLightboxClose').addEventListener('click', closeCert);
    certLightbox.addEventListener('click', e => { if (e.target === certLightbox) closeCert(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !certLightbox.classList.contains('hidden')) closeCert(); });
  }

  // Reveal on scroll
  const io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('show'); io.unobserve(en.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
});
