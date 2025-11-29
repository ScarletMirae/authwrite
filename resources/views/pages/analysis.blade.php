@extends('layouts.main')

@section('title', 'Hasil Analisis')

@section('content')
<h2>Hasil Analisis Tulisan</h2>
<div class="card p-3">
    <p><strong>Kemiripan:</strong> 85%</p>
    <p><strong>Status:</strong> Kemungkinan tulisan asli.</p>
    <a href="{{ route('upload') }}" class="btn btn-secondary">Coba Ulang</a>
</div>
@endsection
