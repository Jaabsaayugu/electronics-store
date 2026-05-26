import { useState } from 'react';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="mx-auto max-w-md rounded-xl bg-white p-6 shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">Sign In</h2>
      <label className="block mb-3">
        <span className="text-sm font-medium text-slate-700">Email</span>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-1 block w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2"
        />
      </label>
      <label className="block mb-4">
        <span className="text-sm font-medium text-slate-700">Password</span>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-1 block w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2"
        />
      </label>
      <button className="w-full rounded-lg bg-slate-900 px-4 py-2 text-white hover:bg-slate-700">
        Login
      </button>
    </div>
  );
}

export default LoginPage;
