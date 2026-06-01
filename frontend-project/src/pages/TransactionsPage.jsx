export default function TransactionsPage({
  transaction,
  setTransaction,
  products,
  warehouses,
  handleSubmitTransaction,
  transactions,
  handleEdit,
  handleCancelEdit,
  handleDelete,
  editId
}) {
  const formatDisplayDate = (value) => {
    if (!value) return '';
    return String(value).slice(0, 10);
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">{editId ? 'Update Transaction' : 'Add Transaction'}</h2>
        <form onSubmit={handleSubmitTransaction} className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Date</label>
            <input type="date" className="border rounded px-3 py-2" value={transaction.transactionDate} onChange={(e) => setTransaction({ ...transaction, transactionDate: e.target.value })} />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Product</label>
            <select className="border rounded px-3 py-2" value={transaction.productCode} onChange={(e) => setTransaction({ ...transaction, productCode: e.target.value })}>
              <option value="">Select product</option>
              {products.map((p) => (
                <option key={p.productCode} value={p.productCode}>{p.productCode} - {p.productName}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Warehouse</label>
            <select className="border rounded px-3 py-2" value={transaction.warehouseCode} onChange={(e) => setTransaction({ ...transaction, warehouseCode: e.target.value })}>
              <option value="">Select warehouse</option>
              {warehouses.map((w) => (
                <option key={w.warehouseCode} value={w.warehouseCode}>{w.warehouseCode} - {w.warehouseName}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Quantity</label>
            <input type="number" className="border rounded px-3 py-2" value={transaction.quantityMoved} onChange={(e) => setTransaction({ ...transaction, quantityMoved: e.target.value })} />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Transaction Type</label>
            <select className="border rounded px-3 py-2" value={transaction.transactionType} onChange={(e) => setTransaction({ ...transaction, transactionType: e.target.value })}>
              <option value="Stock In">Stock In</option>
              <option value="Stock Out">Stock Out</option>
            </select>
          </div>
          <div className="md:col-span-2 flex flex-wrap gap-2">
            <button type="submit" className="bg-slate-800 text-white px-4 py-2 rounded">{editId ? 'Update' : 'Save'} Transaction</button>
            {editId && (
              <button type="button" className="bg-slate-200 text-slate-800 px-4 py-2 rounded" onClick={handleCancelEdit}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-4">Transactions</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-200">
                <th className="px-3 py-2 border">Date</th>
                <th className="px-3 py-2 border">Product</th>
                <th className="px-3 py-2 border">Warehouse</th>
                <th className="px-3 py-2 border">Qty</th>
                <th className="px-3 py-2 border">Type</th>
                <th className="px-3 py-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((item) => (
                <tr key={item.id} className="even:bg-slate-50">
                  <td className="px-3 py-2 border">{formatDisplayDate(item.transactionDate)}</td>
                  <td className="px-3 py-2 border">{item.productName || item.productCode}</td>
                  <td className="px-3 py-2 border">{item.warehouseName || item.warehouseCode}</td>
                  <td className="px-3 py-2 border">{item.quantityMoved}</td>
                  <td className="px-3 py-2 border">{item.transactionType}</td>
                  <td className="px-3 py-2 border space-x-2">
                    <button type="button" className="px-2 py-1 bg-yellow-500 text-white rounded" onClick={() => handleEdit(item)}>Edit</button>
                    <button type="button" className="px-2 py-1 bg-red-500 text-white rounded" onClick={() => handleDelete(item.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
