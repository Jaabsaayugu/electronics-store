function InventoryPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-3">Inventory Catalog</h2>
        <p className="text-slate-600">Manage product stock, SKUs, IMEI, serial numbers, and suppliers.</p>
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="py-3">Product</th>
              <th className="py-3">Stock</th>
              <th className="py-3">Category</th>
              <th className="py-3">Branch</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100">
              <td className="py-3">Smart TV 55"</td>
              <td className="py-3">8</td>
              <td className="py-3">TVs</td>
              <td className="py-3">Nairobi</td>
            </tr>
            <tr className="border-b border-slate-100">
              <td className="py-3">Gaming Laptop</td>
              <td className="py-3">14</td>
              <td className="py-3">Laptops</td>
              <td className="py-3">Mombasa</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default InventoryPage;
