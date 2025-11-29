@extends('layouts.main')

@section('title', 'Beranda')

@section('content')
<section class="hero">
    <div class="hero-text">
        <h1>AuthWrite</h1>
<p>Sistem ini membantu mendeteksi keaslian tulisan tangan pada laporan praktikum menggunakan pendekatan grafologi.</p>

        <a href="/upload" class="btn-glow">Mulai Analisis</a>
    </div>
    <div class="hero-image">
        <img src="https://via.placeholder.com/220x180?text=Hero" alt="hero">

    </div>
</section>

<section class="features">
    <h3>Kenapa Memilih GrafologiAI?</h3>
    <div class="feature-grid">
        <div class="feature-card">
            <h4>🔍 Deteksi Keaslian</h4>
            <p>Menganalisis tulisan tangan dengan detail berdasarkan tekanan, kemiringan, dan pola huruf.</p>
        </div>
        <div class="feature-card">
            <h4>⚙️ AI Pattern Recognition</h4>
            <p>Menggunakan algoritma pembelajaran mesin untuk membandingkan tulisan asli dengan laporan.</p>
        </div>
        <div class="feature-card">
            <h4>📊 Hasil Analisis Akurat</h4>
            <p>Menampilkan persentase kemiripan dan grafik perbandingan tulisan secara visual.</p>
        </div>
    </div>
</section>
@endsection
