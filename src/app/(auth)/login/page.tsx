'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '@/lib/auth';
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    const user = login(email, '');
    if (user) router.push('/');
    else setError('Email salah');
  };
  return (
    <div className=\"min-h-screen flex items-center justify-center bg-gray-100\">
      <div className=\"bg-white p-8 rounded shadow-md w-96\">
        <h1 className=\"text-2xl font-bold mb-4\">Login Toko Rukun Jaya</h1>
        {error && <p className=\"text-red-500\">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input type=\"email\" value={email} onChange={e => setEmail(e.target.value)} className=\"w-full p-2 border rounded mb-2\" placeholder=\"Email\" />
          <button type=\"submit\" className=\"w-full bg-blue-600 text-white p-2 rounded\">Login</button>
        </form>
        <p className=\"text-xs mt-4\">owner@tokorukun.com / kasir@tokorukun.com</p>
      </div>
    </div>
  );
}
