// 1. Mobile Menu Toggle
// 1. Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
    });
  });
}

// 2. Hero Showcase Interactive Tabs (AI, Enterprise, Government)
const frameTabs = document.querySelectorAll('.frame-tab');
const showcaseContent = document.getElementById('showcaseContent');

const views = {
  ai: `
    <div class="sim-grid">
      <div class="sim-chat">
        <div class="msg user">
          Halo Jawara Data, apakah Custom AI Agent bisa terhubung ke WhatsApp resmi, SOP internal, sekaligus sistem CRM perusahaan kami?
        </div>
        <div class="msg ai">
          Tentu! Melalui <strong>AI Automation &amp; Integration</strong>, agen AI kami mempelajari SOP dan katalog Anda untuk menjawab pelanggan 24/7 di WhatsApp &amp; Website, lalu menyinkronkan data prospek langsung ke CRM dan Executive Dashboard.
        </div>
        <div class="msg user">
          Bagaimana jika ada negosiasi khusus atau kendala teknis lanjutan?
        </div>
        <div class="msg ai">
          Fitur <strong>Smart Human Handover</strong> otomatis meneruskan percakapan ke staf admin/konsultan Anda lengkap dengan ringkasan konteks interaksi.
        </div>
      </div>
      <div class="sim-metrics">
        <div class="metric-box">
          <small>Kecepatan Respon Pelanggan</small>
          <strong>&lt; 2 Detik</strong>
          <span class="trend up">↑ Aktif 24/7 tanpa antrean admin</span>
        </div>
        <div class="metric-box">
          <small>Integrasi Sistem</small>
          <strong>ERP • CRM • WA API</strong>
          <span class="trend">Business Process Automation</span>
        </div>
        <div class="metric-box">
          <small>Standar Implementasi</small>
          <strong>Enterprise Grade</strong>
          <span class="trend">Dedicated Knowledge Base</span>
        </div>
      </div>
    </div>
  `,
  enterprise: `
    <div class="sim-grid">
      <div class="sim-chat">
        <div class="msg user">
          Sistem apa saja yang termasuk dalam Enterprise Digital Solutions Jawara Data?
        </div>
        <div class="msg ai">
          Kami membangun ekosistem terpadu meliputi <strong>ERP, CRM, Business Process Automation, Enterprise Portal, Website, Mobile Application</strong>, dan <strong>Executive Dashboard</strong> yang disesuaikan dengan alur kerja perusahaan Anda.
        </div>
        <div class="msg ai">
          Seluruh modul saling terhubung sehingga pimpinan dapat memantau penjualan, operasional, dan performa tim secara real-time.
        </div>
      </div>
      <div class="sim-metrics">
        <div class="metric-box">
          <small>Cakupan Solusi Bisnis</small>
          <strong>7 Modul Utama</strong>
          <span class="trend up">↑ Terintegrasi dari hulu ke hilir</span>
        </div>
        <div class="metric-box">
          <small>Platform Produk Bisnis</small>
          <strong>DataUMKM &amp; Portal</strong>
          <span class="trend">Custom Information System</span>
        </div>
      </div>
    </div>
  `,
  gov: `
    <div class="sim-grid">
      <div class="sim-chat">
        <div class="msg user">
          Bagaimana dukungan Jawara Data untuk transformasi digital instansi pemerintah?
        </div>
        <div class="msg ai">
          Melalui <strong>Government Digital Solutions</strong>, kami mengembangkan <strong>SPBE, Smart City, GovTech, Government Dashboard, Command Center</strong>, dan <strong>Public Service Portal</strong> untuk mempercepat pelayanan masyarakat.
        </div>
        <div class="msg ai">
          Tersedia pula platform <strong>Jawara GovTech, Smart Village, dan Smart Tourism</strong> untuk mendukung digitalisasi daerah.
        </div>
      </div>
      <div class="sim-metrics">
        <div class="metric-box">
          <small>Fokus Tata Kelola</small>
          <strong>SPBE &amp; Smart City</strong>
          <span class="trend up">↑ Command Center &amp; Public Portal</span>
        </div>
        <div class="metric-box">
          <small>Produk Daerah</small>
          <strong>Smart Village &amp; Tourism</strong>
          <span class="trend">Terintegrasi Lintas Instansi</span>
        </div>
      </div>
    </div>
  `
};

frameTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    frameTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    const target = tab.getAttribute('data-view');
    if (showcaseContent && views[target]) {
      showcaseContent.innerHTML = views[target];
    }
  });
});

// 3. FAQ Accordion
document.querySelectorAll('.faq-item').forEach((item) => {
  const btn = item.querySelector('.faq-btn');
  const icon = item.querySelector('.faq-plus');

  if (btn && icon) {
    btn.addEventListener('click', () => {
      const active = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((el) => {
        el.classList.remove('open');
        const plus = el.querySelector('.faq-plus');
        if (plus) plus.textContent = '+';
      });
      if (!active) {
        item.classList.add('open');
        icon.textContent = '−';
      }
    });
  }
});

// 4. Interactive 3D Flip Cards (Fokus Layanan)
document.querySelectorAll('.flip-card').forEach((card) => {
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
  });

  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.classList.toggle('flipped');
    }
  });
});

// 5. Floating Widget Tanya Jawara AI
const aiTrigger = document.getElementById('aiTrigger');
const aiClose = document.getElementById('aiClose');
const aiBox = document.getElementById('aiBox');
const aiMessages = document.getElementById('aiMessages');

const replies = {
  'Apa saja fokus layanan Jawara Data?':
    'Jawara Data berfokus pada 4 pilar utama: <strong>AI &amp; Data Intelligence</strong>, <strong>Enterprise Digital Solutions</strong> (ERP, CRM, Automation, Dashboard), <strong>Government Digital Solutions</strong> (SPBE, Smart City, Command Center), serta <strong>Platform &amp; Products</strong>.',
  'Bagaimana tahapan pengerjaannya?':
    'Kami menerapkan 7 tahap terstruktur: <strong>Assessment → Strategy → Solution Design → Development → Implementation → Training → Support &amp; Continuous Improvement</strong>.',
  'Dimana lokasi & kontak resmi?':
    '<strong>PT Jawara Data Nusantara</strong> berlokasi di Banjarbaru, Kalimantan Selatan. Hubungi WhatsApp resmi di <strong>+62 822 80008 144</strong> atau email <strong>info@jawaradata.com</strong>.'
};

if (aiTrigger && aiBox) {
  aiTrigger.addEventListener('click', () => aiBox.classList.toggle('active'));
}

if (aiClose && aiBox) {
  aiClose.addEventListener('click', () => aiBox.classList.remove('active'));
}

document.querySelectorAll('.ai-chips button').forEach((btn) => {
  btn.addEventListener('click', () => {
    const q = (btn.getAttribute('data-q') || '').trim();
    const answer =
      replies[q] ||
      'Silakan hubungi WhatsApp resmi kami di <strong>+62 822 80008 144</strong> untuk berkonsultasi langsung dengan tim Jawara Data.';

    if (aiMessages) {
      aiMessages.innerHTML += `<div class="ai-msg user">${q}</div>`;
      aiMessages.innerHTML += `<div class="ai-msg bot">${answer}</div>`;
      aiMessages.scrollTop = aiMessages.scrollHeight;
    }
  });
});