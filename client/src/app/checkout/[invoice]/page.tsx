'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

type TransactionStatus = 'PENDING' | 'SUCCESS' | 'FAILED';

export default function CheckoutPage() {
  const [status, setStatus] = useState<TransactionStatus>('PENDING');
  const [error, setError] = useState<string | null>(null);
  const params = useParams();
  const { invoice } = params;

  useEffect(() => {
    if (!invoice) return;

    const fetchStatus = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/transactions/${invoice}`);
        if (!res.ok) throw new Error('Transaction not found');
        const data = await res.json();
        setStatus(data.status);
      } catch (err: any) {
        setError(err.message);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 3000); // Poll every 3 seconds

    return () => clearInterval(interval);
  }, [invoice]);

  const simulateSuccessfulPayment = async () => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/webhooks/payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ invoice, status: 'SUCCESS' }),
      });
      setStatus('SUCCESS');
    } catch (err) {
      console.error('Failed to simulate payment');
    }
  };

  const renderStatus = () => {
    switch (status) {
      case 'PENDING':
        return (
          <div className="text-center text-yellow-400">
            <h2 className="text-2xl font-bold mb-2">Menunggu Pembayaran</h2>
            <p>Silakan selesaikan pembayaran Anda.</p>
            <div className="mt-4 animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400 mx-auto"></div>
          </div>
        );
      case 'SUCCESS':
        return (
          <div className="text-center text-green-400">
            <h2 className="text-2xl font-bold mb-2">Pembayaran Berhasil!</h2>
            <p>Top up Anda akan segera diproses.</p>
          </div>
        );
      case 'FAILED':
        return (
          <div className="text-center text-red-400">
            <h2 className="text-2xl font-bold mb-2">Pembayaran Gagal</h2>
            <p>Silakan coba lagi atau hubungi dukungan.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col items-center">
      <div className="w-full max-w-md bg-gray-800 p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">Status Transaksi</h1>
        <p className="text-center text-gray-400 mb-6">Invoice: {invoice}</p>
        {error ? <p className="text-red-500 text-center">{error}</p> : renderStatus()}
      </div>

      {status === 'PENDING' && (
        <div className="mt-6">
          <button
            onClick={simulateSuccessfulPayment}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
          >
            Simulasikan Pembayaran Berhasil (Untuk Demo)
          </button>
        </div>
      )}
    </div>
  );
}
