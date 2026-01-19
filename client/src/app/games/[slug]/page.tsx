'use client';

import { useState, useEffect } from 'react';
import { Game, Product } from '@/types';
import { useParams, useRouter } from 'next/navigation';

export default function GameDetailPage() {
  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState('');
  const [serverId, setServerId] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const params = useParams();
  const router = useRouter();
  const { slug } = params;

  const handleCheckout = async () => {
    if (!selectedProduct || !userId) {
      alert('Please enter your User ID and select a product.');
      return;
    }

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/transactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId: selectedProduct.id,
          userId,
          serverId,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to create transaction');
      }

      const data = await res.json();
      router.push(data.paymentUrl);
    } catch (error) {
      console.error(error);
      alert('Checkout failed. Please try again.');
    }
  };

  useEffect(() => {
    if (slug) {
      const fetchGame = async () => {
        try {
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/games/${slug}`);
          if (!res.ok) {
            throw new Error('Game not found');
          }
          const data = await res.json();
          setGame(data);
        } catch (err: any) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };
      fetchGame();
    }
  }, [slug]);

  if (loading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">{error}</div>;
  }

  if (!game) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <img src={game.image} alt={game.name} className="w-full rounded-lg" />
          <h1 className="text-3xl font-bold mt-4">{game.name}</h1>
          <p className="text-gray-400 mt-2">{game.description}</p>
        </div>

        <div className="md:col-span-2">
          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-cyan-400">1. Masukkan User ID</h2>
            <div className="flex space-x-4">
              <input
                type="text"
                placeholder="User ID"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="text"
                placeholder="Server ID (Opsional)"
                value={serverId}
                onChange={(e) => setServerId(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg mt-6">
            <h2 className="text-xl font-semibold mb-4 text-cyan-400">2. Pilih Nominal Top Up</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {game.products.map((product) => (
                <div
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedProduct?.id === product.id
                      ? 'border-purple-500 bg-purple-900 ring-2 ring-purple-500'
                      : 'border-gray-600 hover:bg-gray-700'
                  }`}
                >
                  <p className="font-semibold">{product.name}</p>
                  <p className="text-sm text-gray-300">
                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(product.price)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg mt-6">
            <h2 className="text-xl font-semibold mb-4 text-cyan-400">3. Ringkasan Pembayaran</h2>
            {selectedProduct ? (
              <div>
                <p><strong>Item:</strong> {selectedProduct.name}</p>
                <p><strong>Harga:</strong> {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(selectedProduct.price)}</p>
                <button
                  onClick={handleCheckout}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg mt-6 transition-colors duration-300"
                >
                  Checkout
                </button>
              </div>
            ) : (
              <p className="text-gray-500">Pilih nominal top up untuk melanjutkan.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
