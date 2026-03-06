import React from 'react';

const ProdutoTable = ({ produtos, onMovimento, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ID
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              SKU
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Nome
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Quantidade
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Preço (€)
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Ações
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {produtos.length === 0 ? (
            <tr>
              <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                Nenhum produto encontrado
              </td>
            </tr>
          ) : (
            produtos.map((produto) => (
              <tr key={produto.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {produto.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">
                  {produto.sku}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {produto.nome}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className={`font-bold ${
                    produto.quantidade > 10 
                      ? 'text-green-600' 
                      : produto.quantidade > 0 
                        ? 'text-yellow-600' 
                        : 'text-red-600'
                  }`}>
                    {produto.quantidade}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  € {parseFloat(produto.preco).toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onMovimento(produto.id, 1)}
                      className="bg-green-100 text-green-700 hover:bg-green-200 font-bold py-1 px-3 rounded transition"
                      title="Adicionar stock"
                    >
                      +1
                    </button>
                    <button
                      onClick={() => onMovimento(produto.id, -1)}
                      className="bg-yellow-100 text-yellow-700 hover:bg-yellow-200 font-bold py-1 px-3 rounded transition"
                      title="Remover 1 unidade"
                    >
                      -1
                    </button>
                    <button
                      onClick={() => onMovimento(produto.id, -5)}
                      className="bg-orange-100 text-orange-700 hover:bg-orange-200 font-bold py-1 px-3 rounded transition"
                      title="Remover 5 unidades"
                    >
                      -5
                    </button>
                    <button
                      onClick={() => onDelete(produto.id)}
                      className="bg-red-100 text-red-700 hover:bg-red-200 font-bold py-1 px-3 rounded transition"
                      title="Eliminar produto"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProdutoTable;