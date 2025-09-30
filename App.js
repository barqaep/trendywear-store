import React, { useState } from "react";

// DropshipStore.jsx
// Single-file React component (Tailwind CSS assumed available) that demonstrates
// a minimal dropshipping storefront: product list, cart, checkout form (mock),
// and a tiny admin area to add products.
// Default export is the React component.

const SAMPLE_PRODUCTS = [
  {
    id: "p1",
    title: "Streetwear Oversized Tee",
    priceUSD: 18.0,
    img: "https://via.placeholder.com/480x480.png?text=Oversized+Tee",
    supplierUrl: "https://example-supplier.com/product/oversized-tee",
    weightGrams: 250,
    description: "Soft cotton oversized tee. Order from supplier when sold.",
  },
  {
    id: "p2",
    title: "Classic Hoodie",
    priceUSD: 28.0,
    img: "https://via.placeholder.com/480x480.png?text=Classic+Hoodie",
    supplierUrl: "https://example-supplier.com/product/classic-hoodie",
    weightGrams: 500,
    description: "Warm hoodie. Fast-selling street style.",
  },
  {
    id: "p3",
    title: "Dad Cap - Washed",
    priceUSD: 9.0,
    img: "https://via.placeholder.com/480x480.png?text=Dad+Cap",
    supplierUrl: "https://example-supplier.com/product/dad-cap",
    weightGrams: 120,
    description: "Lightweight cap, cheap shipping.",
  },
];

export default function DropshipStore() {
  const [products, setProducts] = useState(SAMPLE_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [view, setView] = useState("shop"); // shop | cart | checkout | admin | orderdone
  const [order, setOrder] = useState(null);

  // Add to cart
  function addToCart(product, qty = 1) {
    setCart((c) => {
      const found = c.find((i) => i.id === product.id);
      if (found) return c.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i));
      return [...c, { id: product.id, title: product.title, priceUSD: product.priceUSD, qty }];
    });
    setView("cart");
  }

  function updateQty(id, qty) {
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty } : i)).filter((i) => i.qty > 0));
  }

  function removeItem(id) {
    setCart((c) => c.filter((i) => i.id !== id));
  }

  function subtotal() {
    return cart.reduce((s, i) => s + i.priceUSD * i.qty, 0);
  }

  // Mock checkout: collect shipping info and 'place order'
  function CheckoutForm() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [country, setCountry] = useState("Saudi Arabia");
    const [loading, setLoading] = useState(false);

    async function placeOrder(e) {
      e.preventDefault();
      if (!name || !phone || !address) return alert("Please fill name, phone and address.");
      setLoading(true);

      // Build a mock order object. In real app you would call your backend or payment gateway.
      const orderObj = {
        id: `ORD-${Date.now()}`,
        customer: { name, phone, address, country },
        items: cart,
        subtotalUSD: subtotal(),
        createdAt: new Date().toISOString(),
      };

      // Simulate network delay
      await new Promise((r) => setTimeout(r, 800));
      setOrder(orderObj);
      setCart([]);
      setLoading(false);
      setView("orderdone");

      // IMPORTANT: After an order is placed, you (store owner) should manually login
      // to your supplier and place the order using the customer's shipping address.
      // This demo cannot automate that step because it requires supplier credentials.
    }

    return (
      <form onSubmit={placeOrder} className="max-w-xl mx-auto p-4 bg-white rounded-lg shadow">
        <h3 className="text-xl font-semibold mb-3">Checkout</h3>
        <label className="block mb-2 text-sm">Full name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 border rounded mb-3" />
        <label className="block mb-2 text-sm">Phone</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-2 border rounded mb-3" />
        <label className="block mb-2 text-sm">Shipping address</label>
        <textarea value={address} onChange={(e) => setAddress(e.target.value)} className="w-full p-2 border rounded mb-3" />
        <label className="block mb-2 text-sm">Country</label>
        <input value={country} onChange={(e) => setCountry(e.target.value)} className="w-full p-2 border rounded mb-3" />
        <div className="flex justify-between items-center mt-4">
          <div>
            <div className="text-sm text-gray-600">Subtotal: ${subtotal().toFixed(2)}</div>
            <div className="text-xs text-gray-400">Shipping & taxes calculated later</div>
          </div>
          <button disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded">
            {loading ? "Placing order..." : "Place order (mock)"}
          </button>
        </div>
      </form>
    );
  }

  function AdminPanel() {
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [img, setImg] = useState("");
    const [supplierUrl, setSupplierUrl] = useState("");

    function addProduct(e) {
      e.preventDefault();
      if (!title || !price) return alert("Title and price required");
      const p = {
        id: `p${Date.now()}`,
        title,
        priceUSD: parseFloat(price),
        img: img || "https://via.placeholder.com/480x480.png?text=Product",
        supplierUrl,
        weightGrams: 200,
        description: "Added from admin panel",
      };
      setProducts((s) => [p, ...s]);
      setTitle("");
      setPrice("");
      setImg("");
      setSupplierUrl("");
      alert("Product added. It will appear in the shop immediately.");
    }

    return (
      <div className="max-w-2xl mx-auto p-4 bg-white rounded shadow">
        <h3 className="text-lg font-semibold mb-3">Admin — Add product</h3>
        <form onSubmit={addProduct} className="grid grid-cols-1 gap-2">
          <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} className="p-2 border rounded" />
          <input placeholder="Price USD" value={price} onChange={(e) => setPrice(e.target.value)} className="p-2 border rounded" />
          <input placeholder="Image URL (optional)" value={img} onChange={(e) => setImg(e.target.value)} className="p-2 border rounded" />
          <input placeholder="Supplier product URL" value={supplierUrl} onChange={(e) => setSupplierUrl(e.target.value)} className="p-2 border rounded" />
          <div className="flex gap-2 mt-2">
            <button className="px-3 py-2 bg-green-600 text-white rounded">Add product</button>
            <button type="button" onClick={() => { navigator.clipboard && navigator.clipboard.writeText(JSON.stringify(products, null, 2)); alert('Products copied to clipboard (JSON)'); }} className="px-3 py-2 bg-gray-200 rounded">Export JSON</button>
          </div>
        </form>

        <div className="mt-6">
          <h4 className="font-medium mb-2">Existing products</h4>
          <ul className="space-y-2">
            {products.map((p) => (
              <li key={p.id} className="flex items-center gap-3 border p-2 rounded">
                <img src={p.img} alt="prod" className="w-16 h-16 object-cover rounded" />
                <div className="flex-1">
                  <div className="font-semibold">{p.title}</div>
                  <div className="text-sm text-gray-600">${p.priceUSD.toFixed(2)}</div>
                </div>
                <div>
                  <button onClick={() => setProducts((s) => s.filter((x) => x.id !== p.id))} className="text-red-500">Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">FastDrops — Demo Store</h1>
          <nav className="flex gap-2">
            <button onClick={() => setView("shop")} className="px-3 py-1 rounded bg-white border">Shop</button>
            <button onClick={() => setView("cart")} className="px-3 py-1 rounded bg-white border">Cart ({cart.length})</button>
            <button onClick={() => setView("admin")} className="px-3 py-1 rounded bg-white border">Admin</button>
          </nav>
        </header>

        <main>
          {view === "shop" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {products.map((p) => (
                <div key={p.id} className="bg-white rounded shadow p-3">
                  <img src={p.img} alt={p.title} className="w-full h-56 object-cover rounded mb-3" />
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{p.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-lg font-bold">${p.priceUSD.toFixed(2)}</div>
                    <div className="flex gap-2">
                      <button onClick={() => addToCart(p)} className="px-3 py-1 bg-blue-600 text-white rounded">Add</button>
                      <a href={p.supplierUrl} target="_blank" rel="noreferrer" className="px-3 py-1 border rounded">Supplier</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {view === "cart" && (
            <div className="bg-white p-4 rounded shadow">
              <h2 className="text-xl font-semibold mb-3">Your cart</h2>
              {cart.length === 0 ? (
                <div className="text-gray-600">Cart is empty.</div>
              ) : (
                <div className="space-y-3">
                  {cart.map((i) => (
                    <div key={i.id} className="flex items-center gap-3">
                      <div className="flex-1">
                        <div className="font-medium">{i.title}</div>
                        <div className="text-sm text-gray-600">${i.priceUSD.toFixed(2)} × {i.qty}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="number" value={i.qty} min={1} onChange={(e) => updateQty(i.id, Number(e.target.value) || 1)} className="w-16 p-1 border rounded" />
                        <div className="w-24 text-right">${(i.priceUSD * i.qty).toFixed(2)}</div>
                        <button onClick={() => removeItem(i.id)} className="text-red-500 ml-2">Remove</button>
                      </div>
                    </div>
                  ))}

                  <div className="flex justify-between items-center mt-4">
                    <div className="text-lg font-semibold">Subtotal: ${subtotal().toFixed(2)}</div>
                    <div className="flex gap-2">
                      <button onClick={() => setView("shop")} className="px-3 py-1 border rounded">Continue shopping</button>
                      <button onClick={() => setView("checkout")} className="px-3 py-1 bg-blue-600 text-white rounded">Checkout</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {view === "checkout" && <CheckoutForm />}

          {view === "admin" && <AdminPanel />}

          {view === "orderdone" && order && (
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-semibold mb-3">Order placed (demo)</h2>
              <p className="mb-2">Order ID: <span className="font-mono">{order.id}</span></p>
              <p className="mb-2">Customer: {order.customer.name} — {order.customer.phone}</p>
              <p className="mb-2">Shipping address: {order.customer.address}, {order.customer.country}</p>

              <div className="mt-4">
                <h4 className="font-medium mb-2">What you must do now</h4>
                <ol className="list-decimal ml-5 space-y-1 text-sm text-gray-700">
                  <li>Log in to your supplier website (the supplier product URLs are saved on each product in Admin).</li>
                  <li>Place the order using the customer's shipping address and any notes.</li>
                  <li>Use the payment method you received from the customer (you already collected money on your store).</li>
                  <li>Save tracking number and update the customer with it—this is essential to keep trust.</li>
                </ol>
              </div>

              <div className="mt-4">
                <h4 className="font-medium mb-2">Order details (copy to clipboard)</h4>
                <pre className="bg-gray-100 p-3 rounded text-sm overflow-auto">{JSON.stringify(order, null, 2)}</pre>
                <div className="mt-2">
                  <button onClick={() => { navigator.clipboard && navigator.clipboard.writeText(JSON.stringify(order, null, 2)); alert('Order JSON copied to clipboard'); }} className="px-3 py-2 bg-gray-200 rounded">Copy order JSON</button>
                </div>
              </div>

            </div>
          )}
        </main>

        <footer className="mt-8 text-sm text-gray-500">Demo store — customize and connect a real backend & payment gateway before selling.</footer>
      </div>
    </div>
  );
}
