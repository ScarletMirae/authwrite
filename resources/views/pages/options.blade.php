@extends('layouts.main')

@section('title', 'Pilih Paket Analisis')

@section('content')
<div class="container-wide">
    <div class="options-hero">
        <div>
            <h2>Mulai Analisis Tulisan — Pilih Opsi</h2>
            <p>Pilih paket analisis yang sesuai: cepat untuk pengecekan cepat, lengkap untuk analisis mendalam.</p>
            <a href="{{ route('upload') }}" class="btn btn-primary big">Upload Cepat</a>
        </div>
        <img src="{{ asset('images/hero-handwriting.png') }}" alt="hero" class="hero-img">
    </div>

    <section class="package-grid">
        <!-- Card 1 -->
        <div class="pkg-card" data-package="quick">
            <div class="pkg-badge">Popular</div>
            <h3>Paket Cepat</h3>
            <p class="price">Gratis / 1 menit</p>
            <ul>
                <li>Pemeriksaan kemiripan dasar</li>
                <li>Skor kemiripan</li>
            </ul>
            <button class="btn-select">Pilih Paket</button>
        </div>

        <!-- Card 2 -->
        <div class="pkg-card" data-package="standard">
            <h3>Paket Standard</h3>
            <p class="price">Rp 10.000</p>
            <ul>
                <li>Semua fitur Paket Cepat</li>
                <li>Deteksi tekanan & kemiringan</li>
                <li>Laporan PDF ringkas</li>
            </ul>
            <button class="btn-select">Pilih Paket</button>
        </div>

        <!-- Card 3 -->
        <div class="pkg-card" data-package="pro">
            <h3>Paket Lengkap</h3>
            <p class="price">Rp 35.000</p>
            <ul>
                <li>Analisis grafologi lengkap</li>
                <li>Perbandingan multi-sampel</li>
                <li>Grafik & rekomendasi</li>
            </ul>
            <button class="btn-select">Pilih Paket</button>
        </div>

        <!-- Card 4 -->
        <div class="pkg-card" data-package="bulk">
            <h3>Upload Batch</h3>
            <p class="price">Negosiasi</p>
            <ul>
                <li>Untuk dosen / TA</li>
                <li>Proses banyak file</li>
            </ul>
            <button class="btn-select">Pilih Paket</button>
        </div>
    </section>

    <section id="upload-area" class="upload-area hidden">
        <div class="upload-panel">
            <h3 id="selected-package-title">Paket</h3>
            <form id="uploadForm" method="POST" enctype="multipart/form-data" action="{{ route('upload') }}">
                @csrf
                <div class="dropzone" id="dropzone">
                    <p>Tarik & lepas file di sini, atau klik untuk memilih (jpg/png/pdf)</p>
                    <input type="file" id="fileInput" name="sample" accept="image/*,application/pdf" />
                </div>
                <div id="preview" class="preview"></div>
                <div class="actions">
                    <button type="submit" class="btn btn-primary">Kirim & Analisis</button>
                    <button type="button" id="cancelUpload" class="btn btn-secondary">Batal</button>
                </div>
            </form>
        </div>
    </section>
</div>

<script>
document.addEventListener('DOMContentLoaded', function(){
    const cards = document.querySelectorAll('.pkg-card');
    const uploadArea = document.getElementById('upload-area');
    const selectedTitle = document.getElementById('selected-package-title');
    cards.forEach(card=>{
        card.addEventListener('click', ()=> {
            // clear selection
            cards.forEach(c=>c.classList.remove('selected'));
            card.classList.add('selected');
            const pkg = card.dataset.package;
            selectedTitle.textContent = card.querySelector('h3').textContent;
            uploadArea.classList.remove('hidden');
            // auto-scroll to upload area
            uploadArea.scrollIntoView({behavior: 'smooth', block: 'center'});
        });
    });

    // simple drag & drop
    const dz = document.getElementById('dropzone');
    const fileInput = document.getElementById('fileInput');
    const preview = document.getElementById('preview');
    ['dragenter','dragover'].forEach(ev=> dz.addEventListener(ev, e=>{ e.preventDefault(); dz.classList.add('dragover'); }));
    ['dragleave','drop'].forEach(ev=> dz.addEventListener(ev, e=>{ e.preventDefault(); dz.classList.remove('dragover'); }));
    dz.addEventListener('drop', e=>{
        const f = e.dataTransfer.files[0];
        showPreview(f);
        fileInput.files = e.dataTransfer.files;
    });
    dz.addEventListener('click', ()=> fileInput.click());
    fileInput.addEventListener('change', ()=> showPreview(fileInput.files[0]));

    function showPreview(file) {
        preview.innerHTML = '';
        if(!file) return;
        if(file.type.startsWith('image/')) {
            const img = document.createElement('img');
            img.src = URL.createObjectURL(file);
            img.className = 'preview-img';
            preview.appendChild(img);
        } else {
            const p = document.createElement('p');
            p.textContent = file.name;
            preview.appendChild(p);
        }
    }

    document.getElementById('cancelUpload').addEventListener('click', ()=>{
        uploadArea.classList.add('hidden');
        cards.forEach(c=>c.classList.remove('selected'));
        preview.innerHTML = '';
        fileInput.value = '';
    });
});
</script>

@endsection
