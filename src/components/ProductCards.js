const products = [
  { name: "Wireless Headphones", price: 129.99, stock: true },
  { name: "Mechanical Keyboard", price: 89.99, stock: false },
  { name: "Smart Watch", price: 199.99, stock: true },
];

export default function ProductCards() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-center">Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p, i) => (
          <div key={i} className="bg-white shadow-lg rounded-xl p-6 text-center">
            <div className="h-32 bg-gray-200 rounded mb-4"></div>

            <h2 className="font-semibold">{p.name}</h2>
            <p className="text-xl font-bold">${p.price}</p>

            <span
              className={`px-3 py-1 rounded-full text-sm ${
                p.stock
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {p.stock ? "In Stock" : "Out of Stock"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
