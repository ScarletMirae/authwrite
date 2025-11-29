@extends('layouts.main')

@section('title', 'Dashboard')

@section('content')
<div class="text-center">
    <h1 class="mb-3">Selamat Datang di Sistem Analisis Tulisan Tangan</h1>
    <p>Unggah laporan praktikum dan sampel tulisan untuk memeriksa keasliannya.</p>
    <a href="{{ route('upload') }}" class="btn btn-primary">Mulai Analisis</a>
</div>
@endsection
