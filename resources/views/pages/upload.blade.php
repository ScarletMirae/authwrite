@extends('layouts.main')
@section('title','Upload Tulisan')
@section('content')
<div class="container-wide">
    <div class="upload-panel">
        <h2>Upload Dokumen</h2>
        <form method="POST" enctype="multipart/form-data" action="#">
            <label>Pilih paket</label>
            <select name="package" class="form-control">
                <option value="quick">Paket Cepat</option>
                <option value="standard">Paket Standard</option>
                <option value="pro">Paket Lengkap</option>
            </select>

            <div class="dropzone" onclick="document.getElementById('file').click()">
                <p>Tarik & lepas file atau klik untuk pilih</p>
                <input id="file" name="file" type="file" style="display:none" />
            </div>
            <div style="margin-top:1rem;">
                <button class="btn btn-primary">Kirim & Analisis</button>
                <a href="#" class="btn btn-secondary">Batal</a>
            </div>
        </form>
    </div>
</div>
@endsection
