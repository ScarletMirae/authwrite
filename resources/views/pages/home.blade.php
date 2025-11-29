@extends('layouts.main')

@section('title', 'Beranda')

@section('content')
    <section class="home">
        <h2>Selamat Datang di Sistem Analisis Keaslian Tulisan Tangan</h2>
        <p>Sistem ini membantu mendeteksi keaslian tulisan tangan pada laporan praktikum menggunakan pendekatan grafologi.</p>
        <a href="/upload" class="btn">Mulai Analisis</a>
    </section>
@endsection
