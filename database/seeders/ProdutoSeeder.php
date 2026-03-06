<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProdutoSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('produtos')->insert([
            [
                'sku' => 'PROD001',
                'nome' => 'Mouse Gamer RGB',
                'quantidade' => 50,
                'preco' => 89.90,
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'sku' => 'PROD002',
                'nome' => 'Teclado Mecânico',
                'quantidade' => 30,
                'preco' => 299.90,
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'sku' => 'PROD003',
                'nome' => 'Monitor 24"',
                'quantidade' => 15,
                'preco' => 899.90,
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'sku' => 'PROD004',
                'nome' => 'SSD 1TB NVMe',
                'quantidade' => 100,
                'preco' => 459.90,
                'created_at' => now(),
                'updated_at' => now()
            ]
        ]);
    }
}