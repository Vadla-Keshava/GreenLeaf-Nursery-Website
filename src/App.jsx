import React, { useMemo, useState } from 'react';

const plants = [
  { id: 1, name: 'Monstera Deliciosa', category: 'Indoor', price: 599, tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=900&q=85', description: 'A statement plant with beautiful split leaves.' },
  { id: 2, name: 'Snake Plant', category: 'Indoor', price: 349, tag: 'Easy care', image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=900&q=85', description: 'Hardy, elegant and perfect for beginners.' },
  { id: 3, name: 'Peace Lily', category: 'Flowering', price: 449, tag: 'Popular', image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=900&q=85', description: 'Graceful white blooms and lush green foliage.' },
  { id: 4, name: 'Golden Pothos', category: 'Hanging', price: 299, tag: 'Low light', image: 'https://images.unsplash.com/photo-1616690248254-2c5b3c5f2f1c?auto=format&fit=crop&w=900&q=85', description: 'Trailing vines that bring life to any corner.' },
  { id: 5, name: 'Areca Palm', category: 'Outdoor', price: 799, tag: 'Airy feel', image: 'https://images.unsplash.com/photo-1597055181300-a8e1e2e8b4f2?auto=format&fit=crop&w=900&q=85', description: 'A tropical touch for bright spaces and patios.' },
  { id: 6, name: 'Jade Succulent', category: 'Succulents', price: 249, tag: 'Mini plant', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=85', description: 'A compact succulent that is easy to love.' }
];

const categories = ['All', 'Indoor', 'Outdoor', 'Flowering', 'Hanging', 'Succulents'];

function App() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const visiblePlants = useMemo(() => plants.filter(p =>
    (category === 'All' || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  ), [category, search]);

  const addToCart = (plant) => {
    setCart(current => {
      const found = current.find(item => item.id === plant.id);
      return found
        ? current.map(item => item.id === plant.id ? { ...item, qty: item.qty + 1 } : item)
        : [...current, { ...plant, qty: 1 }];
    });
  };

  const changeQty = (id, amount) => setCart(current =>
    current.map(item => item.id === id ? { ...item, qty: item.qty + amount } : item).filter(item => item.qty > 0)
  );

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="site-shell">
      <div className="announcement">🌱 A little green goes a long way — free delivery on orders above ₹999</div>
      <header className="header">
        <a className="brand" href="#"><span className="brand-icon">❧</span><span>green<span>leaf</span><small>PLANT NURSERY</small></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#shop" onClick={() => setMenuOpen(false)}>Shop Plants</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <button className="cart-button" onClick={() => setCartOpen(true)}>♧ <span>Cart</span><b>{count}</b></button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">GROW A HAPPIER HOME</p>
            <h1>Bring home a little <em>nature.</em></h1>
            <p className="hero-text">Thoughtfully picked plants, lovely pots and everything you need to make your space feel alive.</p>
            <div className="hero-actions"><a className="primary-btn" href="#shop">Explore plants <span>↗</span></a><a className="text-link" href="#about">Discover our story →</a></div>
            <div className="hero-note"><span className="avatar-stack">🌿 🌱 🍃</span><span><strong>10,000+</strong><br/>happy plant parents</span></div>
          </div>
          <div className="hero-image-wrap">
            <img src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1300&q=90" alt="Sunlit indoor plants in a cozy home" />
            <div className="floating-card"><span>✦</span><div><strong>Plants that make you smile</strong><small>Picked with care, delivered with love.</small></div></div>
          </div>
          <div className="hero-plant">✳</div>
        </section>

        <section className="benefits">
          <div><span>🚚</span><p><strong>Safe delivery</strong><small>Carefully packed plants</small></p></div>
          <div><span>🌱</span><p><strong>Healthy plants</strong><small>Handpicked with love</small></p></div>
          <div><span>💚</span><p><strong>Plant care help</strong><small>We're here to guide you</small></p></div>
          <div><span>♻️</span><p><strong>Earth-friendly</strong><small>Thoughtful packaging</small></p></div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div><p className="eyebrow">FIND YOUR GREEN</p><h2>Plants for every <em>space.</em></h2><p className="muted">From tiny desk buddies to leafy statement plants.</p></div>
            <div className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search plants..." /></div>
          </div>
          <div className="category-row">{categories.map(item => <button key={item} className={category === item ? 'category active' : 'category'} onClick={() => setCategory(item)}>{item}</button>)}</div>
          <div className="product-grid">
            {visiblePlants.map(plant => <article className="product-card" key={plant.id}>
              <div className="product-image"><img src={plant.image} alt={plant.name} /><span className="tag">{plant.tag}</span><button className="quick-add" onClick={() => addToCart(plant)} aria-label={`Add ${plant.name} to cart`}>+</button></div>
              <div className="product-info"><div><span className="product-category">{plant.category}</span><h3>{plant.name}</h3><p>{plant.description}</p></div><div className="product-bottom"><strong>₹{plant.price}</strong><button onClick={() => addToCart(plant)}>Add to cart <span>＋</span></button></div></div>
            </article>)}
          </div>
          {visiblePlants.length === 0 && <div className="empty-state">No plants found. Try another search or category.</div>}
        </section>

        <section className="story-section" id="about">
          <div className="story-image"><img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1100&q=85" alt="Gardener caring for plants" /></div>
          <div className="story-copy"><p className="eyebrow">ROOTED IN CARE</p><h2>Good things grow with a little <em>care.</em></h2><p>We believe plants make everyday spaces calmer, brighter and more beautiful. That's why every plant at GreenLeaf is selected with care and packed to arrive happy at your doorstep.</p><a className="primary-btn" href="#shop">Find your plant <span>↗</span></a></div>
        </section>

        <section className="newsletter" id="contact"><div><p className="eyebrow">LET'S STAY IN TOUCH</p><h2>A greener inbox. 🌿</h2><p>Plant care tips, new arrivals and a little inspiration.</p></div><form onSubmit={e => { e.preventDefault(); alert('Thanks for subscribing to GreenLeaf!'); e.target.reset(); }}><input type="email" placeholder="Your email address" required /><button type="submit">Subscribe ↗</button></form></section>
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#"><span className="brand-icon">❧</span><span>green<span>leaf</span><small>PLANT NURSERY</small></span></a><p>Growing happy homes, one plant at a time.</p><span>© 2026 GreenLeaf Nursery</span></footer>

      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={e => e.stopPropagation()}><div className="drawer-heading"><div><p className="eyebrow">YOUR GREEN PICKS</p><h2>Your cart ({count})</h2></div><button className="close-btn" onClick={() => setCartOpen(false)}>×</button></div>
        {cart.length === 0 ? <div className="cart-empty"><span>🪴</span><h3>Your cart is looking leafy-empty.</h3><p>Add a plant you love to get started.</p><button className="primary-btn" onClick={() => setCartOpen(false)}>Explore plants</button></div> :
          <><div className="cart-items">{cart.map(item => <div className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-info"><strong>{item.name}</strong><span>₹{item.price}</span><div className="qty"><button onClick={() => changeQty(item.id, -1)}>−</button><span>{item.qty}</span><button onClick={() => changeQty(item.id, 1)}>+</button></div></div></div>)}</div><div className="cart-total"><div><span>Subtotal</span><strong>₹{total}</strong></div><small>Delivery charges calculated at checkout.</small><button onClick={() => alert('Checkout demo — connect a payment gateway to accept orders.')}>Continue to checkout →</button></div></>}
      </aside></div>}
    </div>
  );
}

export default App;