export default function ReportsPage({ reportPeriod, setReportPeriod, reports, fetchReports }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm space-y-4">
      <h2 className="text-xl font-semibold">Reports</h2>
      <div className="flex flex-wrap gap-3">
        {['daily', 'weekly', 'monthly'].map((period) => (
          <button key={period} onClick={() => { setReportPeriod(period); fetchReports(period); }} className={`px-4 py-2 rounded ${reportPeriod === period ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-800'}`}>
            {period.charAt(0).toUpperCase() + period.slice(1)}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="p-4 bg-slate-50 rounded shadow-sm">
          <h3 className="font-semibold">Stock In</h3>
          <p className="text-3xl">{reports.stockIn}</p>
        </div>
        <div className="p-4 bg-slate-50 rounded shadow-sm">
          <h3 className="font-semibold">Stock Out</h3>
          <p className="text-3xl">{reports.stockOut}</p>
        </div>
        <div className="p-4 bg-slate-50 rounded shadow-sm">
          <h3 className="font-semibold">Available Products</h3>
          <p className="text-3xl">{reports.availableStock.length}</p>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-200">
              <th className="px-3 py-2 border">Product</th>
              <th className="px-3 py-2 border">Code</th>
              <th className="px-3 py-2 border">Quantity</th>
            </tr>
          </thead>
          <tbody>
            {reports.availableStock.map((item) => (
              <tr key={item.productCode} className="even:bg-slate-50">
                <td className="px-3 py-2 border">{item.productName}</td>
                <td className="px-3 py-2 border">{item.productCode}</td>
                <td className="px-3 py-2 border">{item.quantityInStock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
