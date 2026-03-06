<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ProdutoController extends Controller
{
    /**
     * GET /produtos - Listar todos os produtos
     */
    public function index()
    {
        $produtos = DB::table('produtos')->get();
        return response()->json($produtos);
    }

    /**
     * GET /produtos/{id} - Mostrar um produto específico
     */
    public function show($id)
    {
        $produto = DB::table('produtos')->where('id', $id)->first();
        
        if (!$produto) {
            return response()->json(['error' => 'Produto não encontrado'], 404);
        }
        
        return response()->json($produto);
    }

    /**
     * POST /produtos - Criar novo produto
     */
    public function store(Request $request)
    {
        // Validar dados
        $validator = Validator::make($request->all(), [
            'sku' => 'required|unique:produtos',
            'nome' => 'required',
            'preco' => 'required|numeric|min:0',
            'quantidade' => 'integer|min:0'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        // Inserir produto
        $id = DB::table('produtos')->insertGetId([
            'sku' => $request->sku,
            'nome' => $request->nome,
            'preco' => $request->preco,
            'quantidade' => $request->quantidade ?? 0,
            'created_at' => now(),
            'updated_at' => now()
        ]);

        $produto = DB::table('produtos')->where('id', $id)->first();
        return response()->json($produto, 201);
    }

    /**
     * POST /produtos/{id}/movimento - Movimentar stock (chama a SP)
     */
    public function movimento(Request $request, $id)
    {
        // Validar
        $validator = Validator::make($request->all(), [
            'quantidade' => 'required|integer|not_in:0'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        try {
            // Chamar a Stored Procedure (Função PostgreSQL)
            $result = DB::select(
                'SELECT * FROM fn_movimentar_stock(?, ?)',
                [$id, $request->quantidade]
            );

            $movimento = $result[0];

            if (!$movimento->success) {
                return response()->json([
                    'error' => $movimento->message
                ], 400);
            }

            // Buscar produto atualizado
            $produto = DB::table('produtos')->where('id', $id)->first();

            return response()->json([
                'message' => $movimento->message,
                'new_stock' => $movimento->new_stock,
                'produto' => $produto
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Erro ao movimentar stock: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * DELETE /produtos/{id} - Apagar produto
     */
    public function destroy($id)
    {
        $produto = DB::table('produtos')->where('id', $id)->first();
        
        if (!$produto) {
            return response()->json(['error' => 'Produto não encontrado'], 404);
        }

        DB::table('produtos')->where('id', $id)->delete();
        
        return response()->json(['message' => 'Produto removido com sucesso']);
    }
}