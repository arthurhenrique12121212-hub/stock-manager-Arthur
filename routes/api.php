<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProdutoController;

// Rotas públicas da API
Route::get('/produtos', [ProdutoController::class, 'index']);
Route::get('/produtos/{id}', [ProdutoController::class, 'show']);
Route::post('/produtos', [ProdutoController::class, 'store']);
Route::post('/produtos/{id}/movimento', [ProdutoController::class, 'movimento']);
Route::delete('/produtos/{id}', [ProdutoController::class, 'destroy']);