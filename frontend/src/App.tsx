import { Route, Routes, Link } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import InventoryPage from './pages/InventoryPage';
import POSPage from './pages/POSPage';
import ReportsPage from './pages/ReportsPage';
import StorefrontPage from './pages/StorefrontPage';
import LoginPage from './pages/LoginPage';

function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-900 text-white p-4 shadow-sm">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-xl font-semibold">Electronics Store</h1>
          <nav className="flex flex-wrap gap-3">
            <Link to="/" className="hover:underline">Dashboard</Link>
            <Link to="/pos" className="hover:underline">POS</Link>
            <Link to="/inventory" className="hover:underline">Inventory</Link>
            <Link to="/reports" className="hover:underline">Reports</Link>
            <Link to="/store" className="hover:underline">Storefront</Link>
            <Link to="/login" className="hover:underline">Login</Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/pos" element={<POSPage />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/store" element={<StorefrontPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
