import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';

const API_URL = 'http://localhost/api';

function App() {
  const [produtos, setProdutos] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoriaAtiva, setCategoriaAtiva] = useState('todos');

  const fetchProdutos = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/produtos`);
      setProdutos(response.data);
    } catch (error) {
      toast.error('Erro ao carregar produtos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProdutos();
  }, []);

  const handleMovimento = async (id, quantidade) => {
    try {
      await axios.post(`${API_URL}/produtos/${id}/movimento`, { quantidade });
      toast.success('Stock atualizado!');
      fetchProdutos();
    } catch (error) {
      if (error.response?.data?.error) {
        toast.error(error.response.data.error);
      }
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Eliminar produto?')) return;
    try {
      await axios.delete(`${API_URL}/produtos/${id}`);
      toast.success('Produto eliminado!');
      fetchProdutos();
    } catch (error) {
      toast.error('Erro ao eliminar');
    }
  };

  const filteredProdutos = produtos.filter(produto => 
    produto.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    produto.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categorias = [
    { id: 'todos', nome: 'Todos' },
    { id: 'portateis', nome: 'Portáteis' },
    { id: 'desktops', nome: 'Desktops' },
    { id: 'componentes', nome: 'Componentes' },
    { id: 'perifericos', nome: 'Periféricos' }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Toaster position="top-right" />
      
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-blue-600">Top Net Home</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm">Minha Conta</span>
              <span className="text-sm relative">
                Carrinho
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  0
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-2">Ecommerce Informática</h2>
          <p className="text-lg">Os melhores produtos de tecnologia</p>
        </div>
      </div>

      {/* Barra de pesquisa */}
      <div className="container mx-auto px-4 py-6">
        <input
          type="text"
          placeholder="Pesquisar produtos..."
          className="w-full border p-3 rounded-lg"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Categorias */}
      <div className="container mx-auto px-4">
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {categorias.map(cat => (
            <button
              key={cat.id}
              onClick={() => setCategoriaAtiva(cat.id)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap ${
                categoriaAtiva === cat.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white hover:bg-gray-100'
              }`}
            >
              {cat.nome}
            </button>
          ))}
        </div>
      </div>

      {/* Botão Novo Produto */}
      <div className="container mx-auto px-4 mb-6">
        <button
          onClick={() => setShowForm(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          + Novo Produto
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12">Carregando...</div>
      ) : (
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProdutos.map((produto, index) => (
              <div key={produto.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="h-40 bg-gray-200 flex items-center justify-center">
                  <span className="text-4xl">
                    {index === 0 && '💻'}
                    {index === 1 && '🖥️'}
                    {index === 2 && '⚙️'}
                    {index === 3 && '🎮'}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-2">{produto.nome}</h3>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-2xl font-bold text-blue-600">
                      €{parseFloat(produto.preco).toFixed(2)}
                    </span>
                    <span className="text-sm text-gray-500">
                      Stock: {produto.quantidade}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 mb-3">
                    {produto.sku}
                  </div>
                  <div className="grid grid-cols-4 gap-1">
                    <button onClick={() => handleMovimento(produto.id, 1)} className="bg-green-600 text-white text-xs py-2 rounded">+1</button>
                    <button onClick={() => handleMovimento(produto.id, -1)} className="bg-yellow-600 text-white text-xs py-2 rounded">-1</button>
                    <button onClick={() => handleMovimento(produto.id, -5)} className="bg-orange-600 text-white text-xs py-2 rounded">-5</button>
                    <button onClick={() => handleDelete(produto.id)} className="bg-red-600 text-white text-xs py-2 rounded">X</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4">Novo Produto</h2>
            <form onSubmit={async (e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const data = {
                sku: formData.get('sku'),
                nome: formData.get('nome'),
                preco: parseFloat(formData.get('preco')),
                quantidade: parseInt(formData.get('quantidade'))
              };
              try {
                await axios.post(`${API_URL}/produtos`, data);
                toast.success('Produto criado!');
                setShowForm(false);
                fetchProdutos();
              } catch (error) {
                toast.error('Erro ao criar');
              }
            }}>
              <input name="sku" placeholder="SKU" className="w-full border p-2 mb-3 rounded" required />
              <input name="nome" placeholder="Nome" className="w-full border p-2 mb-3 rounded" required />
              <input name="preco" type="number" step="0.01" placeholder="Preço" className="w-full border p-2 mb-3 rounded" required />
              <input name="quantidade" type="number" placeholder="Quantidade" className="w-full border p-2 mb-4 rounded" required />
              <div className="flex gap-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 bg-gray-200 p-2 rounded">Cancelar</button>
                <button type="submit" className="flex-1 bg-blue-600 text-white p-2 rounded">Criar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12 py-6">
        <div className="container mx-auto px-4 text-center">
          <p>© 2026 Top Net Home - Todos os direitos reservados</p>
        </div>
      </footer>
    </div>
  );
}

export default App;