import React, { useEffect, useMemo, useState } from "react";

// Demo menu data (24 items)
const MENU = [
  { id: 1, name: "Crispy Calamari", category: "Starters", price: 299, img: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=60", desc: "Lightly fried calamari with lemon aioli." },
  { id: 2, name: "Bruschetta Trio", category: "Starters", price: 199, img: "https://images.unsplash.com/photo-1547592166-5b9f1d3b3b6b?w=800&q=60", desc: "Three seasonal bruschetta variations." },
  { id: 3, name: "Tomato Basil Soup", category: "Starters", price: 149, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=60", desc: "Creamy tomato soup with basil oil." },
  { id: 4, name: "House Caesar Salad", category: "Salads", price: 249, img: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=60", desc: "Crisp romaine, shaved parmesan, crunchy croutons." },
  { id: 5, name: "Greek Salad", category: "Salads", price: 269, img: "https://images.unsplash.com/photo-1546554137-f86b9593a222?w=800&q=60", desc: "Feta, olives, cucumber and herb vinaigrette." },
  { id: 6, name: "Mango Prawn Salad", category: "Salads", price: 349, img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=60", desc: "Sweet mango with seared prawns." },
  { id: 7, name: "Neapolitan Pizza", category: "Mains", price: 499, img: "https://images.unsplash.com/photo-1548365328-8a5a2a5b8a6c?w=800&q=60", desc: "Classic tomato, mozzarella, basil." },
  { id: 8, name: "Truffle Pasta", category: "Mains", price: 599, img: "https://images.unsplash.com/photo-1521389508051-d7ffb5dc8d3e?w=800&q=60", desc: "Handmade pasta tossed with truffle cream." },
  { id: 9, name: "Grilled Salmon", category: "Mains", price: 699, img: "https://images.unsplash.com/photo-1553177592-10e0d0d1b0f2?w=800&q=60", desc: "Pan-seared salmon with herb butter." },
  { id: 10, name: "Tandoori Chicken", category: "Mains", price: 549, img: "https://images.unsplash.com/photo-1604908176963-6a9e5c9d2c3a?w=800&q=60", desc: "Charred spices and yogurt marinade." },
  { id: 11, name: "Beef Burger Deluxe", category: "Mains", price: 399, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=60", desc: "Double patty, cheddar, house sauce." },
  { id: 12, name: "Classic Fish & Chips", category: "Mains", price: 449, img: "https://images.unsplash.com/photo-1543779506-7f0d0f6f2f86?w=800&q=60", desc: "Crispy beer-battered fish with fries." },
  { id: 13, name: "Tiramisu", category: "Desserts", price: 199, img: "https://images.unsplash.com/photo-1604908177088-2b6b8f4b4c80?w=800&q=60", desc: "Coffee-soaked layers and mascarpone." },
  { id: 14, name: "Chocolate Lava Cake", category: "Desserts", price: 219, img: "https://images.unsplash.com/photo-1599785209791-04b1b7ef90bf?w=800&q=60", desc: "Warm gooey chocolate with vanilla ice cream." },
  { id: 15, name: "Pistachio Kulfi", category: "Desserts", price: 149, img: "https://images.unsplash.com/photo-1617191513619-3b1a3f2d7d8e?w=800&q=60", desc: "Creamy Indian frozen dessert." },
  { id: 16, name: "Mojito Mocktail", category: "Drinks", price: 129, img: "https://images.unsplash.com/photo-1551022376-41d0a6b5a7b8?w=800&q=60", desc: "Fresh mint, lime and sparkling soda." },
  { id: 17, name: "Cold Brew Coffee", category: "Drinks", price: 149, img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=60", desc: "Slow-brewed, smooth and mellow." },
  { id: 18, name: "Mango Lassi", category: "Drinks", price: 119, img: "https://images.unsplash.com/photo-1604908812093-7b1f6a4f2e1e?w=800&q=60", desc: "Sweet mango yogurt drink." },
  { id: 19, name: "Sushi Platter", category: "Starters", price: 699, img: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=60", desc: "Assorted nigiri and rolls." },
  { id: 20, name: "Avocado Toast", category: "Starters", price: 229, img: "https://images.unsplash.com/photo-1558021212-51b6b7a96f23?w=800&q=60", desc: "Smashed avocado on sourdough." },
  { id: 21, name: "Paneer Tikka", category: "Starters", price: 279, img: "https://images.unsplash.com/photo-1604908177005-5b6b8f4b4d8f?w=800&q=60", desc: "Smoky marinated cubes of paneer." },
  { id: 22, name: "Berry Cheesecake", category: "Desserts", price: 249, img: "https://images.unsplash.com/photo-1540420773428-0c0c2a2d4b3a?w=800&q=60", desc: "Creamy cheesecake with berry compote." },
  { id: 23, name: "Garlic Naan", category: "Sides", price: 59, img: "https://images.unsplash.com/photo-1543352634-6f5e7f3d2d27?w=800&q=60", desc: "Soft oven-baked flatbread." },
  { id: 24, name: "Masala Fries", category: "Sides", price: 129, img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=800&q=60", desc: "Crispy fries tossed in masala." }
];

const CATEGORIES = ["All", ...Array.from(new Set(MENU.map((m) => m.category)))];

function useInjectCSS() {
  useEffect(() => {
    const css = `
      /* Custom runtime animation styles */
      .glow { box-shadow: 0 8px 30px rgba(99,102,241,0.12), inset 0 1px 0 rgba(255,255,255,0.02); }
    `;
    const style = document.createElement("style");
    style.setAttribute("id", "menu-runtime-css");
    style.innerHTML = css;
    document.head.appendChild(style);
    return () => style.remove();
  }, []);
}

function FilterBar({ categories, active, onChange, search, setSearch }) {
  return (
    <div className="w-full flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
      <div className="flex gap-2 flex-wrap">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => onChange(c)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition shadow-sm ${active === c ? 'bg-indigo-600 text-white' : 'bg-white/60 text-gray-700 hover:scale-105'}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex gap-2 w-full md:w-auto">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search items..."
          className="px-3 py-2 rounded-md w-full md:w-64 text-sm shadow-inner"
        />
        <button
          onClick={() => { setSearch(""); onChange('All'); }}
          className="px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-sm"
        >Reset</button>
      </div>
    </div>
  );
}

function MenuItem({ item, onAdd }) {
  return (
    <div className="card-3d bg-white/80 rounded-2xl p-3 shadow-md hover:shadow-xl transition transform hover:-translate-y-1 floating">
      <div className="card-inner rounded-xl overflow-hidden">
        <div className="relative w-full h-44 md:h-36 lg:h-44">
          <img src={item.img} alt={item.name} className="object-cover w-full h-full img-tilt" />
          <div className="absolute inset-0 img-overlay"></div>
          <div className="absolute left-3 top-3 px-2 py-1 rounded-md bg-white/80 backdrop-blur-sm text-xs font-semibold">{item.category}</div>
        </div>
        <div className="p-3">
          <h3 className="font-semibold text-lg flex items-center justify-between">
            <span>{item.name}</span>
            <span className="text-indigo-600 font-bold">₹{item.price}</span>
          </h3>
          <p className="text-gray-600 text-sm mt-1 line-clamp-2">{item.desc}</p>
          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button onClick={() => onAdd(item)} className="px-3 py-1.5 rounded-full text-sm bg-indigo-600 text-white shadow hover:scale-105 transition">Add to Cart</button>
            </div>
            <div className="text-xs text-gray-500">Quick prep: 8-20 min</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Cart({ items, onClose, onRemove, onCheckout }) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white rounded-t-2xl md:rounded-2xl w-full md:w-96 max-h-[80vh] overflow-auto p-4 shadow-2xl">
        <h2 className="text-xl font-bold">Your Cart ({items.length})</h2>
        <div className="mt-3 space-y-3">
          {items.length === 0 && <div className="text-gray-500">Cart is empty — add something tasty!</div>}
          {items.map((it) => (
            <div key={it.id} className="flex items-center justify-between gap-2 bg-gray-50 p-2 rounded">
              <div className="flex items-center gap-3">
                <img src={it.img} alt={it.name} className="w-12 h-12 object-cover rounded" />
                <div>
                  <div className="font-medium">{it.name}</div>
                  <div className="text-xs text-gray-500">₹{it.price} x {it.qty}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => onRemove(it.id)} className="px-2 py-1 text-sm rounded bg-red-100">Remove</button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="text-lg font-semibold">Total: ₹{total}</div>
          <div className="flex gap-2">
            <button onClick={onClose} className="px-3 py-2 rounded-md bg-gray-100">Continue</button>
            <button onClick={onCheckout} className="px-3 py-2 rounded-md bg-indigo-600 text-white">Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  useInjectCSS();

  const [activeCat, setActiveCat] = useState('All');
  const [search, setSearch] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [sortKey, setSortKey] = useState('popular');

  const filtered = useMemo(() => {
    let list = MENU.slice();
    if (activeCat !== 'All') list = list.filter((l) => l.category === activeCat);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((l) => l.name.toLowerCase().includes(q) || l.desc.toLowerCase().includes(q));
    }

    if (sortKey === 'low') list.sort((a, b) => a.price - b.price);
    if (sortKey === 'high') list.sort((a, b) => b.price - a.price);
    if (sortKey === 'popular') list.sort((a, b) => a.id - b.id);
    return list;
  }, [activeCat, search, sortKey]);

  function addToCart(item) {
    setCart((prev) => {
      const found = prev.find((p) => p.id === item.id);
      if (found) return prev.map((p) => p.id === item.id ? { ...p, qty: p.qty + 1 } : p);
      return [{ ...item, qty: 1 }, ...prev];
    });
    setCartOpen(true);
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((p) => p.id !== id));
  }

  function checkout() {
    alert('Checkout simulated — total: ₹' + cart.reduce((s, i) => s + i.price * i.qty, 0));
    setCart([]);
    setCartOpen(false);
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <header className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-indigo-600 shadow-lg flex items-center justify-center text-white font-bold transform hover:rotate-12 transition">KR</div>
          <div>
            <h1 className="font-extrabold text-2xl">Krishna Restaurant</h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <select value={sortKey} onChange={(e) => setSortKey(e.target.value)} className="px-3 py-2 rounded-md bg-white shadow-sm text-sm">
            <option value="popular">Recommended</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
          <button onClick={() => setCartOpen(true)} className="px-3 py-2 rounded-md bg-indigo-600 text-white">Cart ({cart.reduce((s,i)=>s+i.qty,0)})</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto mt-6">
        <section className="bg-white/30 rounded-2xl p-4 md:p-6 shadow-sm backdrop-blur-sm">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">Our Menu</h2>
              <p className="text-sm text-gray-500">Explore curated dishes.</p>
            </div>
            <div className="w-full md:w-2/3">
              <FilterBar categories={CATEGORIES} active={activeCat} onChange={setActiveCat} search={search} setSearch={setSearch} />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((item) => (
              <div key={item.id} className="animate-[fadeIn_300ms_ease]">
                <MenuItem item={item} onAdd={addToCart} />
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-gray-600">Showing {filtered.length} of {MENU.length} items</div>
          </div>
        </section>

        <section className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-white/50 shadow pulse-glow">
              <h3 className="font-semibold">Chef's Special</h3>
              <p className="text-sm text-gray-600">Daily rotating dishes with premium ingredients. Try the Truffle Pasta tonight!</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/50 shadow">
              <h3 className="font-semibold">Vegan Friendly</h3>
              <p className="text-sm text-gray-600">Many options available — filter 'Salads' or search 'Avocado'.</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/50 shadow">
              <h3 className="font-semibold">Fast Delivery</h3>
              <p className="text-sm text-gray-600">Prep times shown are estimates for pickup or dine-in.</p>
            </div>
          </div>
        </section>

      </main>

      {cartOpen && <Cart items={cart} onClose={() => setCartOpen(false)} onRemove={removeFromCart} onCheckout={checkout} />}

      <footer className="max-w-7xl mx-auto mt-8 text-center text-sm text-gray-500">© {new Date().getFullYear()} Krishna Restaurant — built with React & Tailwind</footer>
    </div>
  );
}
