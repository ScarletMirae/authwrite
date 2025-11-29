<?php
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('pages.home');
})->name('home');

Route::get('/options', function () {
    return view('pages.options'); // halaman bergaya top-up
})->name('options');

Route::get('/upload', function () {
    return view('pages.upload');
})->name('upload');
