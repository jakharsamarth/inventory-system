import { Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-4 space-y-4">
        <h1 className="text-xl font-bold">Inventory</h1>
        <nav className="space-y-2">
          <Link to="/" className="block hover:bg-gray-700 rounded p-2">Dashboard</Link>
          <Link to="/products" className="block hover:bg-gray-700 rounded p-2">Products</Link>
          <Link to="/categories" className="block hover:bg-gray-700 rounded p-2">Categories</Link>
          <Link to="/suppliers" className="block hover:bg-gray-700 rounded p-2">Suppliers</Link>
          <Link to="/transactions" className="block hover:bg-gray-700 rounded p-2">Transactions</Link>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 bg-gray-100 p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;

