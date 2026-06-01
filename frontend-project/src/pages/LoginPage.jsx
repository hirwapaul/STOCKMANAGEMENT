export default function LoginPage({ loginData, setLoginData, handleLogin, message }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-semibold mb-4">StockHub Login</h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Username</label>
            <input
              className="w-full border rounded px-3 py-2 mt-1"
              value={loginData.username}
              onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Password</label>
            <input
              type="password"
              className="w-full border rounded px-3 py-2 mt-1"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
            />
          </div>
          <button type="submit" className="w-full bg-slate-800 text-white py-2 rounded">Login</button>
        </form>
        <p className="mt-4 text-sm text-slate-600">Use <strong>admin</strong> / <strong>password123</strong></p>
        {message && <div className="mt-4 text-sm text-blue-900 bg-blue-100 px-4 py-2 rounded">{message}</div>}
      </div>
    </div>
  );
}
