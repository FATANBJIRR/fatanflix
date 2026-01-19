'use client';

import { useEffect, useState } from 'react';

interface Stats {
  totalRevenue: number;
  transactionsToday: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          throw new Error('No token found');
        }

        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/stats`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error('Failed to fetch stats');
        }

        const data = await res.json();
        setStats(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-lg font-semibold text-gray-400">Total Pendapatan</h2>
          <p className="text-3xl font-bold text-purple-400 mt-2">
            {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(stats?.totalRevenue || 0)}
          </p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-lg font-semibold text-gray-400">Transaksi Hari Ini</h2>
          <p className="text-3xl font-bold text-cyan-400 mt-2">{stats?.transactionsToday || 0}</p>
        </div>
      </div>
    </div>
  );
}
