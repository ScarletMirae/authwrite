<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title') | AuthWrite</title>

    {{-- Vite (dev + build) --}}
    @vite(['resources/css/app.css','resources/js/app.js'])

    {{-- Fallback static CSS (safe to keep) --}}
    <link rel="stylesheet" href="{{ asset('css/style.css') }}">

    {{-- Optional font --}}
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">

    @stack('head')
</head>
<body class="theme-light">
    <!-- STAR BACKGROUND CONTAINER -->
    <div id="starfield" aria-hidden="true"></div>

    <!-- DARK MODE TOGGLE -->
    <button id="themeToggle" class="theme-toggle" title="Toggle dark mode" aria-pressed="false">
        <span id="themeIcon">🌙</span>
    </button>

    <!-- TOPBAR -->
    <header class="topbar">
        <div style="max-width:1200px;margin:0 auto; display:flex; align-items:center; gap:12px;">
            <h1 class="logo">AuthWrite</h1>
            <div style="flex:1"></div>
            <div class="nav-actions">
                <a href="{{ route('home') }}" class="btn-ghost needs-loading">Beranda</a>
                <a href="{{ route('options') }}" class="btn-ghost needs-loading">Pilih Paket</a>
                <a href="{{ route('upload') }}" class="btn-primary needs-loading">Upload Cepat</a>
            </div>
        </div>
    </header>

    <div class="wrap">
        <!-- SIDEBAR -->
        <aside class="sidebar" aria-label="sidebar">
            <h4>Quick Menu</h4>
            <a class="side-link needs-loading" href="{{ route('upload') }}">⬆️ Upload Cepat</a>
            <a class="side-link" href="#">📄 Riwayat Analisis</a>
            <a class="side-link" href="#">⚙️ Pengaturan</a>
            <a class="side-link" href="#">❓ Bantuan</a>

            <hr style="margin:12px 0; border:none; height:1px; background:#f1f1f6">
            <p style="font-size:0.9rem; color:var(--muted)">Referensi Skripsi:</p>

            <a class="side-link" href="/mnt/data/SKRIPSI IMPORT.docx" target="_blank" style="font-size:0.85rem; font-weight:600;">
                📁 Dokumen Project
            </a>
            <small style="display:block; color:#9a9aa9; margin-top:8px; font-size:0.8rem;">
                (lokal file: /mnt/data/SKRIPSI IMPORT.docx)
            </small>
        </aside>

        <!-- MAIN CONTENT -->
        <main class="mainpane">
            <div class="hero-card">
                <div class="hero-left">
                    <h2>@yield('page-title', 'Mulai Analisis — Pilih Paket')</h2>
                    <p>@yield('page-sub', 'Pilih paket analisis yang sesuai: cepat untuk cek singkat, lengkap untuk pemeriksaan mendalam.')</p>
                    <div style="display:flex; gap:10px; margin-top:8px;">
                        <a href="{{ route('upload') }}" class="btn btn-choose needs-loading">Upload Sekarang</a>
                        <a href="{{ route('options') }}" class="btn btn-ghost needs-loading">Lihat Semua Paket</a>
                    </div>
                </div>
                <div class="hero-right">
                    {{-- pastikan file hero ada di public/images/hero.png atau ganti path --}}
                    <img src="{{ asset('images/hero.png') }}" alt="hero" style="max-width:220px; opacity:0.98;">
                </div>
            </div>

            <section style="margin-top:18px;">
                @yield('content')
            </section>
        </main>
    </div>

    <!-- floating quick action -->
    <div class="quick-actions">
        <button class="qa-btn needs-loading" title="Upload Cepat" onclick="location.href='{{ route('upload') }}'">⚡</button>
        <button class="qa-btn" title="Bantuan" onclick="alert('Butuh bantuan? Hubungi admin atau buat issue di repo.')">❓</button>
    </div>

    <!-- Loading overlay (hidden by default) -->
    <div class="loading-overlay" id="appLoading">
      <div class="loading-box" role="status" aria-live="polite">
        <!-- Use the public image path (see instructions below) -->
        <img id="loaderImg" src="/images/loader-raiden.png" alt="loading" />
        <div class="loading-meta">
          <div class="txt">Memuat...</div>
          <div class="loading-bar"><div class="loading-progress" aria-hidden="true"></div></div>
        </div>
        <div class="loading-spinner" aria-hidden="true"></div>
      </div>
    </div>

    <footer class="footer">
        <div style="max-width:1200px;margin:0 auto;">© 2025 | AuthWrite — Handwriting Authenticity System</div>
    </footer>

    {{-- minimal script untuk active links & interactions --}}
    <script>
      // mark active sidebar links
      document.querySelectorAll('.side-link').forEach(a=>{
        try{ if(a.href === location.href) a.style.background = 'linear-gradient(90deg, rgba(92,39,163,0.06), rgba(123,63,228,0.04))'; }catch(e){}
      });
    </script>

    <!-- Loader control script: show overlay for elements with .needs-loading -->
    <script>
      (function(){
        const overlay = document.getElementById('appLoading');

        function showOverlay() {
          if (!overlay) return;
          overlay.classList.add('active');
          // auto-hide fallback after 10s to avoid stuck overlay in dev
          clearTimeout(window.__authwrite_hide_loader);
          window.__authwrite_hide_loader = setTimeout(()=> overlay.classList.remove('active'), 10000);
        }
        function hideOverlay() {
          if (!overlay) return;
          overlay.classList.remove('active');
          clearTimeout(window.__authwrite_hide_loader);
        }

        // Attach to any link/button with .needs-loading
        document.addEventListener('click', function (e) {
          const el = e.target.closest && e.target.closest('.needs-loading');
          if (!el) return;
          // if it's a normal link, show overlay, allow navigation
          showOverlay();

          // if link has target _blank or is external, hide overlay quickly
          const href = el.getAttribute('href');
          const isBlank = el.target === '_blank' || (href && href.startsWith('http') && !href.includes(location.host));
          if (isBlank) {
            setTimeout(hideOverlay, 600);
          }
        });

        // Hide overlay on page load (in case back/forward)
        window.addEventListener('load', hideOverlay);
        window.addEventListener('pageshow', hideOverlay);
      })();
    </script>

    @stack('scripts')
</body>
</html>
