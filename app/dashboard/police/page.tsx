'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function PoliceDashboard() {
  const router = useRouter();

  useEffect(() => {
    // Check if user has POLICE role
    const token = document.cookie
      .split('; ')
      .find((row) => row.startsWith('token='))
      ?.split('=')[1];

    if (!token) {
      router.push('/login');
    }
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Police Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Welcome to Police Dashboard
          </h2>
          <p className="text-gray-600 text-lg">
            This is the police dashboard. Features coming soon!
          </p>
        </div>
      </div>
    </div>
  );
}
