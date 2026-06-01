export default function WarehousePage({ warehouse, setWarehouse, handleSubmitWarehouse }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <h2 className="text-xl font-semibold mb-4">Add Warehouse</h2>
      <form onSubmit={handleSubmitWarehouse} className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Warehouse Code</label>
          <input className="border rounded px-3 py-2" value={warehouse.warehouseCode} onChange={(e) => setWarehouse({ ...warehouse, warehouseCode: e.target.value })} />
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Warehouse Name</label>
          <input className="border rounded px-3 py-2" value={warehouse.warehouseName} onChange={(e) => setWarehouse({ ...warehouse, warehouseName: e.target.value })} />
        </div>
        <div className="flex flex-col md:col-span-2">
          <label className="text-sm font-medium mb-1">Warehouse Location</label>
          <input className="border rounded px-3 py-2" value={warehouse.warehouseLocation} onChange={(e) => setWarehouse({ ...warehouse, warehouseLocation: e.target.value })} />
        </div>
        <div className="md:col-span-2">
          <button className="bg-slate-800 text-white px-4 py-2 rounded">Save Warehouse</button>
        </div>
      </form>
    </div>
  );
}
