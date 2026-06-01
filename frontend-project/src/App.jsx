import { useEffect, useState } from 'react';
import axios from 'axios';
import Nav from './components/Nav';
import LoginPage from './pages/LoginPage';
import ProductPage from './pages/ProductPage';
import WarehousePage from './pages/WarehousePage';
import TransactionsPage from './pages/TransactionsPage';
import ReportsPage from './pages/ReportsPage';

const API = 'http://localhost:6662';

const emptyTransaction = {
  transactionDate: '',
  productCode: '',
  warehouseCode: '',
  quantityMoved: '',
  transactionType: 'Stock In'
};

const formatDateForInput = (value) => {
  if (!value) return '';
  if (typeof value === 'string') return value.slice(0, 10);

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
};

function App() {
  const [page, setPage] = useState('Login');
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [message, setMessage] = useState('');
  const [product, setProduct] = useState({ productCode: '', productName: '', category: '', quantityInStock: '', unitPrice: '', supplierName: '', dateReceived: '' });
  const [warehouse, setWarehouse] = useState({ warehouseCode: '', warehouseName: '', warehouseLocation: '' });
  const [transaction, setTransaction] = useState(emptyTransaction);
  const [transactions, setTransactions] = useState([]);
  const [products, setProducts] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [editId, setEditId] = useState(null);
  const [reportPeriod, setReportPeriod] = useState('daily');
  const [reports, setReports] = useState({ stockIn: 0, stockOut: 0, availableStock: [] });

  useEffect(() => {
    if (page !== 'Login') {
      fetchTransactions();
      fetchProducts();
      fetchWarehouses();
      fetchReports(reportPeriod);
    }
  }, [page]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await axios.post(`${API}/login`, loginData);
      setPage('Product');
      setMessage('');
    } catch (err) {
      setMessage('Login failed. Use admin / password123');
    }
  };

  const handleSubmitProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/products`, product);
      setMessage('Product saved');
      setProduct({ productCode: '', productName: '', category: '', quantityInStock: '', unitPrice: '', supplierName: '', dateReceived: '' });
      fetchProducts();
    } catch (err) {
      setMessage('Error saving product');
    }
  };

  const handleSubmitWarehouse = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/warehouses`, warehouse);
      setMessage('Warehouse saved');
      setWarehouse({ warehouseCode: '', warehouseName: '', warehouseLocation: '' });
      fetchWarehouses();
    } catch (err) {
      setMessage('Error saving warehouse');
    }
  };

  const handleSubmitTransaction = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`${API}/transactions/${editId}`, transaction);
        setMessage('Transaction updated');
        setEditId(null);
      } else {
        await axios.post(`${API}/transactions`, transaction);
        setMessage('Transaction saved');
      }
      setTransaction(emptyTransaction);
      fetchTransactions();
      fetchReports(reportPeriod);
    } catch (err) {
      setMessage('Error saving transaction');
    }
  };

  const fetchTransactions = async () => {
    try {
      const res = await axios.get(`${API}/transactions`);
      setTransactions(res.data);
    } catch (err) {
      setTransactions([]);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API}/products`);
      setProducts(res.data);
    } catch (err) {
      setProducts([]);
    }
  };

  const fetchWarehouses = async () => {
    try {
      const res = await axios.get(`${API}/warehouses`);
      setWarehouses(res.data);
    } catch (err) {
      setWarehouses([]);
    }
  };

  const fetchReports = async (period) => {
    try {
      const res = await axios.get(`${API}/reports?period=${period}`);
      setReports(res.data);
    } catch (err) {
      setReports({ stockIn: 0, stockOut: 0, availableStock: [] });
    }
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setTransaction({
      transactionDate: formatDateForInput(item.transactionDate),
      productCode: item.productCode,
      warehouseCode: item.warehouseCode,
      quantityMoved: item.quantityMoved,
      transactionType: item.transactionType
    });
    setPage('Transactions');
    setMessage('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setTransaction(emptyTransaction);
    setMessage('');
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/transactions/${id}`);
      setMessage('Transaction deleted');
      fetchTransactions();
    } catch (err) {
      setMessage('Error deleting transaction');
    }
  };

  const handleLogout = () => {
    setPage('Login');
    setLoginData({ username: '', password: '' });
    setMessage('Logged out');
  };

  const renderMessage = () => message && <div className="text-sm text-blue-900 bg-blue-100 px-4 py-2 rounded">{message}</div>;

  if (page === 'Login') {
    return <LoginPage loginData={loginData} setLoginData={setLoginData} handleLogin={handleLogin} message={message} />;
  }

  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <div className="max-w-6xl mx-auto space-y-4">
        <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h1 className="text-3xl font-bold text-slate-900">StockHub SMS</h1>
          <Nav page={page} setPage={setPage} handleLogout={handleLogout} />
        </header>
        {renderMessage()}

        {page === 'Product' && <ProductPage product={product} setProduct={setProduct} handleSubmitProduct={handleSubmitProduct} />}
        {page === 'Warehouse' && <WarehousePage warehouse={warehouse} setWarehouse={setWarehouse} handleSubmitWarehouse={handleSubmitWarehouse} />}
        {page === 'Transactions' && (
          <TransactionsPage
            transaction={transaction}
            setTransaction={setTransaction}
            products={products}
            warehouses={warehouses}
            handleSubmitTransaction={handleSubmitTransaction}
            transactions={transactions}
            handleEdit={handleEdit}
            handleCancelEdit={handleCancelEdit}
            handleDelete={handleDelete}
            editId={editId}
          />
        )}
        {page === 'Reports' && <ReportsPage reportPeriod={reportPeriod} setReportPeriod={setReportPeriod} reports={reports} fetchReports={fetchReports} />}
      </div>
    </div>
  );
}

export default App;
