export default function Nav({ page, setPage, handleLogout }) {
  return (
    <nav className="bg-slate-800 text-white p-4 rounded-md flex flex-wrap gap-2">
      {['Product', 'Warehouse', 'Transactions', 'Reports'].map((item) => (
        <button
          key={item}
          onClick={() => setPage(item)}
          className={`px-3 py-2 rounded ${page === item ? 'bg-slate-600' : 'bg-slate-700 hover:bg-slate-600'}`}
        >
          {item}
        </button>
      ))}
      <button onClick={handleLogout} className="ml-auto px-3 py-2 rounded bg-red-600 hover:bg-red-500">
        Logout
      </button>
    </nav>
  );
}
