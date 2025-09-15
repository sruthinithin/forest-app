// AppDesign.jsx
// Single-file React component for the "Forest Jewelry" design prototype.
// Drop this file in your React app at: src/AppDesign.jsx
// - Requires Tailwind CSS configured in the project (instructions in the chat message)
// - Requires `lucide-react` for icons (or swap icons as you like)

import React, { useState } from "react";
import { ShoppingCart, Menu, Search, X } from "lucide-react";

const SAMPLE_PRODUCTS = [
  { id: 1, title: "Classic Gold Necklace", price: 129.0, img: "https://source.unsplash.com/collection/1118912/400x400?sig=1" },
  { id: 2, title: "Silver Hoop Earrings", price: 49.0, img: "https://source.unsplash.com/collection/1118912/400x400?sig=2" },
  { id: 3, title: "Emerald Pendant", price: 199.0, img: "https://source.unsplash.com/collection/1118912/400x400?sig=3" },
  { id: 4, title: "Pearl Bracelet", price: 79.0, img: "https://source.unsplash.com/collection/1118912/400x400?sig=4" },
  { id: 5, title: "Diamond Studs", price: 259.0, img: "https://source.unsplash.com/collection/1118912/400x400?sig=5" },
  { id: 6, title: "Minimalist Ring", price: 39.0, img: "https://source.unsplash.com/collection/1118912/400x400?sig=6" }
];

function Navbar({ cartCount, onToggleMobile }) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <button className="sm:hidden p-2 rounded-md hover:bg-gray-100" onClick={onToggleMobile} aria-label="Open menu">
              <Menu size={20} />
            </button>
            <a className="text-2xl font-bold tracking-tight text-pink-600" href="#">Forest Jewelry</a>
          </div>

          <nav className="hidden sm:flex sm:items-center sm:gap-6">
            <a href="#shop" className="hover:text-pink-600">Shop</a>
            <a href="#collections" className="hover:text-pink-600">Collections</a>
            <a href="#about" className="hover:text-pink-600">About</a>
            <a href="#contact" className="hover:text-pink-600">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center border rounded-md overflow-hidden">
              <input className="px-3 py-1 w-40 focus:outline-none" placeholder="Search jewelry" />
              <button className="px-3 py-1">
                <Search size={16} />
              </button>
            </div>

            <a href="#cart" className="relative inline-flex items-center px-3 py-2 border rounded-md hover:bg-gray-50">
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{cartCount}</span>
              )}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-gradient-to-r from-pink-50 to-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-gray-900">Handpicked jewelry — timeless stories.</h1>
          <p className="mt-4 text-gray-600 max-w-xl">Beautifully crafted necklaces, rings, and earrings. Light on the pockets, heavy on the shine. Discover curated pieces for every occasion.</p>
          <div className="mt-6 flex gap-3">
            <a href="#shop" className="px-5 py-3 bg-pink-600 text-white rounded-md shadow-sm hover:bg-pink-700">Shop Now</a>
            <a href="#collections" className="px-5 py-3 border rounded-md hover:bg-gray-50">Explore Collections</a>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-72 h-72 md:w-96 md:h-96 rounded-xl overflow-hidden shadow-lg">
            <img src="https://source.unsplash.com/600x600/?jewelry" alt="jewelry hero" className="object-cover w-full h-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onAdd, onQuickView }) {
  return (
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
      <div className="w-full h-56 overflow-hidden">
        <img src={product.img} alt={product.title} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800">{product.title}</h3>
        <p className="mt-2 text-pink-600 font-medium">₹ {product.price}</p>
        <div className="mt-4 flex gap-2">
          <button onClick={() => onAdd(product)} className="flex-1 px-3 py-2 rounded-md bg-pink-600 text-white hover:bg-pink-700">Add to cart</button>
          <button onClick={() => onQuickView(product)} className="px-3 py-2 border rounded-md">Quick view</button>
        </div>
      </div>
    </div>
  );
}

function ProductGrid({ products, onAdd, onQuickView }) {
  return (
    <section id="shop" className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Featured pieces</h2>
          <div className="text-sm text-gray-500">Showing {products.length} items</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} onQuickView={onQuickView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function QuickViewModal({ product, onClose, onAdd }) {
  if (!product) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-40">
      <div className="bg-white rounded-lg max-w-3xl w-full mx-4 overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold">{product.title}</h3>
          <button onClick={onClose} className="p-1 rounded-md hover:bg-gray-100"><X size={18} /></button>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="w-full h-72 overflow-hidden rounded">
            <img src={product.img} alt={product.title} className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-pink-600 text-xl font-semibold">₹ {product.price}</p>
            <p className="mt-4 text-gray-600">A beautiful handcrafted piece that adds elegance to any outfit. Perfect for gifts or self-treat.</p>

            <div className="mt-6 flex gap-3">
              <button onClick={() => { onAdd(product); onClose(); }} className="px-4 py-2 bg-pink-600 text-white rounded-md">Add to cart</button>
              <button onClick={onClose} className="px-4 py-2 border rounded-md">Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row justify-between items-start gap-6">
        <div>
          <h4 className="font-bold text-lg">Forest Jewelry</h4>
          <p className="mt-2 text-sm text-gray-600">Small brand. Big shine. Crafted with care.</p>
        </div>
        <div className="flex gap-6">
          <div>
            <h5 className="font-semibold">Shop</h5>
            <ul className="mt-2 text-sm text-gray-600">
              <li>Necklaces</li>
              <li>Rings</li>
              <li>Earrings</li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold">Company</h5>
            <ul className="mt-2 text-sm text-gray-600">
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function AppDesign() {
  const [cart, setCart] = useState([]);
  const [quickView, setQuickView] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleAdd(product) {
    setCart((c) => [...c, product]);
  }

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Navbar cartCount={cart.length} onToggleMobile={() => setMobileOpen((s) => !s)} />

      {mobileOpen && (
        <div className="sm:hidden bg-white border-b">
          <div className="px-4 py-3">
            <a className="block py-2" href="#shop">Shop</a>
            <a className="block py-2" href="#collections">Collections</a>
            <a className="block py-2" href="#about">About</a>
          </div>
        </div>
      )}

      <main>
        <Hero />
        <ProductGrid products={SAMPLE_PRODUCTS} onAdd={handleAdd} onQuickView={(p) => setQuickView(p)} />
      </main>

      <Footer />

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} onAdd={handleAdd} />

      {/* Small floating cart summary */}
      <div className="fixed right-4 bottom-4">
        <a href="#cart" className="inline-flex items-center gap-2 bg-pink-600 text-white px-4 py-2 rounded-full shadow-md">
          <ShoppingCart size={18} />
          <span className="font-medium">Cart ({cart.length})</span>
        </a>
      </div>
    </div>
  );
}
