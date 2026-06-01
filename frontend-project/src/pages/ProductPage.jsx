export default function ProductPage({ product, setProduct, handleSubmitProduct }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <h2 className="text-xl font-semibold mb-4">Add Product</h2>
      <form onSubmit={handleSubmitProduct} className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Product Code</label>
          <input className="border rounded px-3 py-2" value={product.productCode} onChange={(e) => setProduct({ ...product, productCode: e.target.value })} />
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Product Name</label>
          <input className="border rounded px-3 py-2" value={product.productName} onChange={(e) => setProduct({ ...product, productName: e.target.value })} />
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Category</label>
          <input className="border rounded px-3 py-2" value={product.category} onChange={(e) => setProduct({ ...product, category: e.target.value })} />
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Quantity in Stock</label>
          <input type="number" className="border rounded px-3 py-2" value={product.quantityInStock} onChange={(e) => setProduct({ ...product, quantityInStock: e.target.value })} />
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Unit Price</label>
          <input type="number" step="0.01" className="border rounded px-3 py-2" value={product.unitPrice} onChange={(e) => setProduct({ ...product, unitPrice: e.target.value })} />
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Supplier Name</label>
          <input className="border rounded px-3 py-2" value={product.supplierName} onChange={(e) => setProduct({ ...product, supplierName: e.target.value })} />
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Date Received</label>
          <input type="date" className="border rounded px-3 py-2" value={product.dateReceived} onChange={(e) => setProduct({ ...product, dateReceived: e.target.value })} />
        </div>
        <div className="md:col-span-2">
          <button className="bg-slate-800 text-white px-4 py-2 rounded">Save Product</button>
        </div>
      </form>
    </div>
  );
}
