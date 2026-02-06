function ProductCard({ title, price, stock }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-80 hover:scale-105 transition">

      {/* Image placeholder */}
      <div className="bg-gray-100 rounded-xl h-40 flex items-center justify-center mb-6">
        <div className="w-20 h-20 bg-gray-300 rounded-lg"></div>
      </div>

      {/* Title */}
      <h2 className="text-2xl font-bold mb-2">{title}</h2>

      {/* Price */}
      <p className="text-xl font-semibold mb-4">${price}</p>

      {/* Stock badge */}
      <span
        className={`px-4 py-2 rounded-full text-sm font-medium
          ${stock
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
          }`}
      >
        {stock ? "In Stock" : "Out of Stock"}
      </span>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center gap-8 p-10 flex-wrap">

      <ProductCard
        title="Wireless Headphones"
        price="129.99"
        stock={true}
      />

      <ProductCard
        title="Mechanical Keyboard"
        price="89.99"
        stock={false}
      />

      <ProductCard
        title="Smart Watch"
        price="199.99"
        stock={true}
      />

    </div>
  );
}
