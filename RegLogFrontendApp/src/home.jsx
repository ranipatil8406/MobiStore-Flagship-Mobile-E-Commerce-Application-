import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, logoutUser, fetchProducts, placeOrder, fetchMyOrders } from './api';
import {
  Smartphone,
  LogOut,
  User,
  Mail,
  Phone,
  Hash,
  Star,
  CheckCircle2,
  Search,
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  Check,
  ClipboardList,
  Clock,
  Zap,
  ShieldCheck,
  Truck,
  SlidersHorizontal,
  ChevronRight,
  Info,
  Layers,
  Cpu,
  BatteryCharging,
  Camera,
  Wifi
} from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [loggingOut, setLoggingOut] = useState(false);

  // Ecommerce Catalog State
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  // Phone Specs Modal State
  const [selectedPhone, setSelectedPhone] = useState(null);
  const [selectedColor, setSelectedColor] = useState('Default');
  const [selectedStorage, setSelectedStorage] = useState('256GB');

  // Cart State
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);
  const [placedOrderInfo, setPlacedOrderInfo] = useState(null);

  // Checkout Form Details
  const [shippingForm, setShippingForm] = useState({
    fullName: '',
    address: '',
    city: '',
    zipCode: '',
    phone: '',
    paymentMethod: 'UPI'
  });

  // Orders History State
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [myOrders, setMyOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  // Helper for Indian Rupee Formatting
  const formatINR = (val) => {
    return '₹' + Number(val || 0).toLocaleString('en-IN');
  };

  const categories = [
    'All',
    'Apple iPhone',
    'Samsung Galaxy',
    'Google Pixel',
    'OnePlus',
    'Xiaomi',
    'Mobile Accessories'
  ];

  useEffect(() => {
    fetchUserProfile();
  }, []);

  useEffect(() => {
    loadProducts(selectedCategory, searchTerm);
  }, [selectedCategory]);

  const fetchUserProfile = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getCurrentUser();
      setUser(response.data);
      if (response.data) {
        setShippingForm((prev) => ({
          ...prev,
          fullName: response.data.username || '',
          phone: response.data.phone || ''
        }));
      }
      loadProducts('All', '');
    } catch (err) {
      setError('Your secure session expired. Please log in again.');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } finally {
      setLoading(false);
    }
  };

  const loadProducts = async (cat, search) => {
    setProductsLoading(true);
    try {
      const res = await fetchProducts(cat, search);
      setProducts(res.data || []);
    } catch (err) {
      console.error('Failed to load mobile phones from MySQL:', err);
    } finally {
      setProductsLoading(false);
    }
  };

  const loadMyOrders = async () => {
    setOrdersLoading(true);
    try {
      const res = await fetchMyOrders();
      setMyOrders(res.data || []);
    } catch (err) {
      console.error('Failed to load customer orders:', err);
    } finally {
      setOrdersLoading(false);
    }
  };

  const openOrdersModal = () => {
    setIsOrdersOpen(true);
    loadMyOrders();
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadProducts(selectedCategory, searchTerm);
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logoutUser();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setLoggingOut(false);
      navigate('/login');
    }
  };

  // Cart Operations
  const addToCart = (product, color = 'Default', storage = 'Standard') => {
    const itemKey = `${product.id}-${color}-${storage}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === itemKey ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          ...product,
          cartKey: itemKey,
          selectedColor: color,
          selectedStorage: storage,
          quantity: 1
        }
      ];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.cartKey === cartKey) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const cartTotal = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Sorting
  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === 'price-low') return Number(a.price) - Number(b.price);
    if (sortBy === 'price-high') return Number(b.price) - Number(a.price);
    if (sortBy === 'rating') return Number(b.rating) - Number(a.rating);
    if (sortBy === 'stock') return Number(b.stockQuantity) - Number(a.stockQuantity);
    return a.id - b.id; // default featured
  });

  // Open specs sheet modal
  const openSpecsModal = (phone) => {
    setSelectedPhone(phone);
    setSelectedColor('Titanium Gray');
    setSelectedStorage('256GB');
  };

  // Checkout submission
  const handleProceedToCheckout = () => {
    if (cart.length === 0) return;
    setIsCartOpen(false);
    setIsCheckoutModalOpen(true);
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setCheckingOut(true);

    try {
      const orderPayload = {
        items: cart.map((item) => ({
          productId: item.id,
          productName: item.selectedColor !== 'Default' 
            ? `${item.name} (${item.selectedColor}, ${item.selectedStorage})` 
            : item.name,
          quantity: item.quantity,
          price: Number(item.price)
        }))
      };

      const res = await placeOrder(orderPayload);
      setPlacedOrderInfo(res.data);
      setCart([]);
      setIsCheckoutModalOpen(false);
      loadProducts(selectedCategory, searchTerm); // Refresh stock in catalog
    } catch (err) {
      console.error('Checkout failed:', err);
      alert('Order placement failed: ' + (err.response?.data?.message || err.message));
    } finally {
      setCheckingOut(false);
    }
  };

  if (loading) {
    return (
      <div className="auth-wrapper">
        <div style={{ textAlign: 'center' }}>
          <div className="spinner" style={{ width: 40, height: 40, borderColor: 'rgba(79, 70, 229, 0.2)', borderTopColor: '#4f46e5', margin: '0 auto 16px' }} />
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e293b' }}>Connecting to MobiStore Database...</h2>
          <p style={{ color: '#64748b', fontSize: '0.95rem' }}>Authenticating your session with MySQL backend</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="auth-wrapper">
        <div className="auth-card" style={{ textAlign: 'center' }}>
          <div className="alert alert-error">
            <span>{error}</span>
          </div>
          <p style={{ marginBottom: 20, color: '#64748b' }}>Redirecting to login page...</p>
          <button onClick={() => navigate('/login')} className="btn-primary">
            Sign In to MobiStore
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Navbar */}
      <header className="dashboard-header">
        <div className="navbar">
          {/* Logo */}
          <div className="navbar-brand">
            <div className="brand-icon-wrapper">
              <Smartphone size={22} color="#ffffff" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 900, letterSpacing: '-0.02em', color: '#1e1b4b' }}>
                Mobi<span style={{ color: '#4f46e5' }}>Store</span>
              </span>
              <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Flagship Mobiles (India)
              </span>
            </div>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="nav-search-form">
            <Search size={18} className="nav-search-icon" />
            <input
              type="text"
              placeholder="Search smartphones (iPhone 16, Galaxy S25, OnePlus 13, 256GB)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="nav-search-input"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => { setSearchTerm(''); loadProducts(selectedCategory, ''); }}
                style={{ position: 'absolute', right: 12, top: 11, background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
              >
                <X size={16} />
              </button>
            )}
          </form>

          {/* Navbar Right Actions */}
          <div className="navbar-user">
            {/* Orders Modal Trigger */}
            <button
              onClick={openOrdersModal}
              className="btn-secondary nav-action-btn"
              title="Track your mobile purchases"
            >
              <ClipboardList size={18} />
              <span>Orders</span>
            </button>

            {/* Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="btn-secondary nav-action-btn"
              style={{ position: 'relative' }}
            >
              <ShoppingCart size={18} />
              <span>Cart</span>
              {totalCartCount > 0 && (
                <span className="cart-badge-count">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Authenticated User Badge */}
            <div className="user-badge" title={`Customer #${user?.id} • ${user?.email}`}>
              <div className="avatar-circle">
                {user?.username ? user.username.charAt(0).toUpperCase() : 'U'}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left', lineHeight: 1.2 }}>
                <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{user?.username}</span>
                <span style={{ fontSize: '0.7rem', color: '#64748b' }}>Customer</span>
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="btn-secondary nav-action-btn"
              title="Log out from session"
            >
              <LogOut size={16} />
              <span>{loggingOut ? '...' : 'Logout'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="dashboard-container" style={{ flexGrow: 1 }}>
        {/* Flagship Hero Banner */}
        <section className="mobile-hero">
          <div className="mobile-hero-content">
            <div className="hero-pill-tag">
              <Zap size={14} color="#f59e0b" />
              <span>2026 Flagship Mobile Showcase • In Indian Rupees (INR)</span>
            </div>
            <h1 className="hero-title">
              Power Unleashed. <br />
              <span className="hero-title-highlight">Next-Gen Smartphones</span>
            </h1>
            <p className="hero-subtitle">
              Shop authentic smartphones with Snapdragon 8 Elite, Apple A18 Pro, and Pro-Grade 200MP Cameras. No-Cost EMI from ₹2,499/mo, verified brand warranty & free express delivery across India.
            </p>

            {/* Quick Hero Features */}
            <div className="hero-feature-grid">
              <div className="hero-feat-item">
                <Wifi size={16} color="#38bdf8" />
                <span>5G Ultra Wideband (Airtel / Jio)</span>
              </div>
              <div className="hero-feat-item">
                <Cpu size={16} color="#4ade80" />
                <span>Flagship 3nm Processors</span>
              </div>
              <div className="hero-feat-item">
                <ShieldCheck size={16} color="#fbbf24" />
                <span>1-Year Official India Warranty</span>
              </div>
              <div className="hero-feat-item">
                <Truck size={16} color="#f472b6" />
                <span>Free Express Delivery</span>
              </div>
            </div>
          </div>

          <div className="hero-showcase-badge">
            <div style={{ fontSize: '0.85rem', color: '#94a3b8', fontWeight: 600 }}>Connected Database</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#38bdf8', marginTop: 2 }}>
              MySQL: ecommerce_auth_db
            </div>
            <div style={{ fontSize: '0.75rem', color: '#cbd5e1', marginTop: 4 }}>
              Active User: #{user?.id} ({user?.username}) • Currency: INR (₹)
            </div>
          </div>
        </section>

        {/* Quick User Credentials Bar */}
        <div className="user-info-strip">
          <div className="info-strip-item">
            <User size={16} color="#4f46e5" />
            <div>
              <span className="strip-title">Logged-in User</span>
              <strong className="strip-val">{user?.username}</strong>
            </div>
          </div>
          <div className="info-strip-item">
            <Mail size={16} color="#06b6d4" />
            <div>
              <span className="strip-title">Registered Email</span>
              <strong className="strip-val">{user?.email}</strong>
            </div>
          </div>
          <div className="info-strip-item">
            <Phone size={16} color="#10b981" />
            <div>
              <span className="strip-title">Phone Number</span>
              <strong className="strip-val">{user?.phone || 'Not provided'}</strong>
            </div>
          </div>
          <div className="info-strip-item">
            <Hash size={16} color="#f59e0b" />
            <div>
              <span className="strip-title">Customer ID</span>
              <strong className="strip-val">#{user?.id}</strong>
            </div>
          </div>
        </div>

        {/* Brand Selector Filter Tabs */}
        <div className="brand-selector-section">
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Filter by Brand:
          </span>
          <div className="brand-tabs-scroll">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`brand-pill ${selectedCategory === cat ? 'active' : ''}`}
              >
                {cat === 'All' && '📱 All Mobiles'}
                {cat === 'Apple iPhone' && '🍎 Apple'}
                {cat === 'Samsung Galaxy' && '🌌 Samsung'}
                {cat === 'Google Pixel' && '✨ Google Pixel'}
                {cat === 'OnePlus' && '🔴 OnePlus'}
                {cat === 'Xiaomi' && '⚡ Xiaomi & Flagships'}
                {cat === 'Mobile Accessories' && '🔌 Accessories'}
              </button>
            ))}
          </div>
        </div>

        {/* Catalog Header & Sorting */}
        <div className="catalog-toolbar">
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>
              {selectedCategory === 'All' ? 'Available Smartphones & Gear' : selectedCategory}
            </h2>
            <span style={{ fontSize: '0.85rem', color: '#64748b' }}>
              {sortedProducts.length} devices found in MySQL database • All prices in Indian Rupees (₹)
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', color: '#64748b' }}>
              <SlidersHorizontal size={15} />
              <span>Sort by:</span>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-dropdown"
            >
              <option value="featured">Featured Mobiles</option>
              <option value="price-low">Price: Low to High (₹)</option>
              <option value="price-high">Price: High to Low (₹)</option>
              <option value="rating">Top Customer Rated</option>
              <option value="stock">Highest Stock</option>
            </select>
          </div>
        </div>

        {/* Live Mobile Products Grid */}
        <section>
          {productsLoading ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <div className="spinner" style={{ width: 36, height: 36, borderColor: 'rgba(79, 70, 229, 0.2)', borderTopColor: '#4f46e5', margin: '0 auto 12px' }} />
              <p style={{ color: '#64748b', fontWeight: 600 }}>Loading smartphones from MySQL database...</p>
            </div>
          ) : sortedProducts.length === 0 ? (
            <div className="auth-card" style={{ maxWidth: '100%', textAlign: 'center', padding: 48 }}>
              <Smartphone size={48} style={{ margin: '0 auto 16px', color: '#94a3b8' }} />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e293b' }}>No devices found</h3>
              <p style={{ color: '#64748b', marginTop: 4 }}>Try clearing your search query or choosing another brand category.</p>
              <button
                onClick={() => { setSelectedCategory('All'); setSearchTerm(''); loadProducts('All', ''); }}
                className="btn-primary"
                style={{ width: 'auto', margin: '20px auto 0', padding: '10px 24px' }}
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {sortedProducts.map((phone) => (
                <div key={phone.id} className="phone-card">
                  {/* Image & Badge Wrapper */}
                  <div className="phone-img-box">
                    <img
                      src={phone.imageUrl || 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab'}
                      alt={phone.name}
                      className="phone-img"
                    />
                    <span className="badge-5g">5G UNLOCKED</span>
                    <span className="phone-brand-tag">{phone.category}</span>
                  </div>

                  {/* Phone Info */}
                  <div className="phone-details">
                    <h3 className="phone-title" title={phone.name}>{phone.name}</h3>

                    <p className="phone-desc-clamp">
                      {phone.description}
                    </p>

                    {/* Quick Specs Pills */}
                    <div className="phone-spec-tags">
                      <span className="spec-tag"><Cpu size={11} /> High-End</span>
                      <span className="spec-tag"><Camera size={11} /> Pro Cam</span>
                      <span className="spec-tag"><BatteryCharging size={11} /> Fast Charge</span>
                    </div>

                    {/* Rating & Stock */}
                    <div className="phone-meta-row">
                      <div className="rating-pill">
                        <Star size={13} fill="#f59e0b" color="#f59e0b" />
                        <span>{phone.rating || 4.8}</span>
                      </div>
                      <span className="stock-label">
                        {phone.stockQuantity > 0 ? `In Stock: ${phone.stockQuantity}` : 'Out of Stock'}
                      </span>
                    </div>

                    {/* Price and Action Buttons in Indian Rupees */}
                    <div className="phone-footer-row">
                      <div>
                        <span className="phone-price-label">Price (INR)</span>
                        <div className="phone-price-val">{formatINR(phone.price)}</div>
                      </div>

                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          onClick={() => openSpecsModal(phone)}
                          className="btn-secondary btn-icon-spec"
                          title="View Full Device Specifications"
                        >
                          <Info size={16} />
                        </button>
                        <button
                          onClick={() => addToCart(phone)}
                          className="btn-primary btn-add-cart"
                        >
                          <ShoppingCart size={15} />
                          <span>Add to Cart</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Phone Specification Sheet Modal */}
      {selectedPhone && (
        <div className="modal-backdrop">
          <div className="modal-container spec-modal">
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Smartphone size={22} color="#4f46e5" />
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
                    {selectedPhone.name}
                  </h3>
                  <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    {selectedPhone.category} • Official Device Specifications
                  </span>
                </div>
              </div>
              <button onClick={() => setSelectedPhone(null)} className="btn-close-modal">
                <X size={20} />
              </button>
            </div>

            <div className="modal-body" style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 24 }}>
              {/* Left Column: Image and Variant Choices */}
              <div>
                <img
                  src={selectedPhone.imageUrl}
                  alt={selectedPhone.name}
                  style={{ width: '100%', height: 260, objectFit: 'contain', background: '#f8fafc', borderRadius: 14, padding: 12 }}
                />

                {/* Color Variants */}
                <div style={{ marginTop: 16 }}>
                  <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: 8 }}>
                    Select Color Finish:
                  </label>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {['Natural Titanium', 'Space Black', 'Desert Gold', 'Pure Silver'].map((clr) => (
                      <button
                        key={clr}
                        type="button"
                        onClick={() => setSelectedColor(clr)}
                        className={`variant-btn ${selectedColor === clr ? 'active' : ''}`}
                      >
                        {clr}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Storage Variants */}
                <div style={{ marginTop: 14 }}>
                  <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: 8 }}>
                    Internal Storage:
                  </label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {['128GB', '256GB', '512GB', '1TB'].map((stg) => (
                      <button
                        key={stg}
                        type="button"
                        onClick={() => setSelectedStorage(stg)}
                        className={`variant-btn ${selectedStorage === stg ? 'active' : ''}`}
                      >
                        {stg}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Spec Highlights & Description */}
              <div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a' }}>
                    {formatINR(selectedPhone.price)}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                    <div className="rating-pill">
                      <Star size={13} fill="#f59e0b" color="#f59e0b" />
                      <span>{selectedPhone.rating || 4.8} / 5.0 Rating</span>
                    </div>
                    <span style={{ fontSize: '0.85rem', color: '#10b981', fontWeight: 700 }}>
                      • {selectedPhone.stockQuantity} units available
                    </span>
                  </div>
                </div>

                <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, marginBottom: 20 }}>
                  {selectedPhone.description}
                </p>

                {/* Hardware Specs Grid */}
                <div className="spec-table-grid">
                  <div className="spec-cell">
                    <span className="spec-cell-title"><Cpu size={14} color="#4f46e5" /> Processor</span>
                    <span className="spec-cell-val">Next-Gen Flagship Chipset</span>
                  </div>
                  <div className="spec-cell">
                    <span className="spec-cell-title"><Layers size={14} color="#06b6d4" /> Display</span>
                    <span className="spec-cell-val">120Hz ProMotion / AMOLED</span>
                  </div>
                  <div className="spec-cell">
                    <span className="spec-cell-title"><Camera size={14} color="#f59e0b" /> Camera</span>
                    <span className="spec-cell-val">Ultra-HD Triple/Quad System</span>
                  </div>
                  <div className="spec-cell">
                    <span className="spec-cell-title"><BatteryCharging size={14} color="#10b981" /> Battery</span>
                    <span className="spec-cell-val">All-Day + Fast Charge</span>
                  </div>
                </div>

                <div style={{ marginTop: 24 }}>
                  <button
                    onClick={() => {
                      addToCart(selectedPhone, selectedColor, selectedStorage);
                      setSelectedPhone(null);
                    }}
                    className="btn-primary"
                    style={{ padding: '14px', fontSize: '1rem' }}
                  >
                    <ShoppingCart size={18} />
                    <span>Add to Cart ({selectedColor}, {selectedStorage})</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Shopping Cart Slide-Over Drawer */}
      {isCartOpen && (
        <div className="drawer-backdrop" onClick={() => setIsCartOpen(false)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            {/* Drawer Header */}
            <div className="drawer-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <ShoppingCart size={22} color="#4f46e5" />
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Mobile Cart</h2>
                <span className="cart-badge-count-inline">
                  {totalCartCount}
                </span>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="btn-close-modal">
                <X size={20} />
              </button>
            </div>

            {/* Placed Order Alert Notification */}
            {placedOrderInfo && (
              <div style={{ background: '#ecfdf5', color: '#065f46', padding: '16px 20px', borderBottom: '1px solid #a7f3d0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <Check size={20} color="#10b981" />
                  <strong>Order #{placedOrderInfo.id} Placed Successfully!</strong>
                </div>
                <p style={{ fontSize: '0.85rem' }}>
                  Total: <strong>{formatINR(placedOrderInfo.totalAmount)}</strong>. Stored in MySQL database.
                </p>
              </div>
            )}

            {/* Drawer Body: Cart Items */}
            <div className="drawer-body">
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: '#94a3b8' }}>
                  <Smartphone size={48} style={{ margin: '0 auto 16px', opacity: 0.4 }} />
                  <p style={{ fontSize: '1.1rem', fontWeight: 700, color: '#475569' }}>Your cart is empty</p>
                  <p style={{ fontSize: '0.85rem', marginTop: 4 }}>Browse smartphones and add devices to order.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {cart.map((item) => (
                    <div key={item.cartKey} className="cart-item-row">
                      <img src={item.imageUrl} alt={item.name} className="cart-item-thumb" />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h4 className="cart-item-name">{item.name}</h4>
                        {item.selectedColor !== 'Default' && (
                          <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 2 }}>
                            {item.selectedColor} • {item.selectedStorage}
                          </div>
                        )}
                        <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#4f46e5', marginTop: 4 }}>
                          {formatINR(Number(item.price) * item.quantity)}
                        </div>

                        {/* Quantity Adjusters */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                          <button
                            onClick={() => updateQuantity(item.cartKey, -1)}
                            className="qty-btn"
                          >
                            <Minus size={12} />
                          </button>
                          <span style={{ fontSize: '0.85rem', fontWeight: 800 }}>{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.cartKey, 1)}
                            className="qty-btn"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.cartKey)}
                        className="btn-trash-item"
                        title="Remove device"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Drawer Footer: Subtotal and Checkout Trigger */}
            {cart.length > 0 && (
              <div className="drawer-footer">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.9rem', color: '#64748b' }}>
                  <span>Shipping:</span>
                  <span style={{ color: '#10b981', fontWeight: 700 }}>FREE Express Delivery Across India</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                  <span style={{ fontWeight: 700, fontSize: '1.1rem', color: '#0f172a' }}>Total Amount</span>
                  <span style={{ fontSize: '1.4rem', fontWeight: 900, color: '#4f46e5' }}>
                    {formatINR(cartTotal)}
                  </span>
                </div>
                <button
                  onClick={handleProceedToCheckout}
                  className="btn-primary"
                  style={{ gap: 8, padding: '14px' }}
                >
                  <CreditCard size={18} />
                  <span>Proceed to Mobile Checkout ({formatINR(cartTotal)})</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {isCheckoutModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-container" style={{ maxWidth: 540 }}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CreditCard size={22} color="#4f46e5" />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Confirm Mobile Order (INR)</h3>
              </div>
              <button onClick={() => setIsCheckoutModalOpen(false)} className="btn-close-modal">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handlePlaceOrder}>
              <div className="modal-body" style={{ maxHeight: '75vh', overflowY: 'auto' }}>
                {/* Order Summary Strip */}
                <div style={{ background: '#f8fafc', padding: 14, borderRadius: 12, border: '1px solid #e2e8f0', marginBottom: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem', color: '#334155' }}>
                    <span>Ordering {totalCartCount} item(s):</span>
                    <span style={{ color: '#4f46e5' }}>Total: {formatINR(cartTotal)}</span>
                  </div>
                  <div style={{ marginTop: 8, fontSize: '0.8rem', color: '#64748b' }}>
                    {cart.map((c) => `${c.quantity}x ${c.name}`).join(', ')}
                  </div>
                </div>

                {/* Delivery Form */}
                <div className="form-group">
                  <label className="form-label">Full Name for Dispatch *</label>
                  <input
                    type="text"
                    required
                    className="form-input no-icon"
                    value={shippingForm.fullName}
                    onChange={(e) => setShippingForm({ ...shippingForm, fullName: e.target.value })}
                    placeholder="Recipient's Name"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Shipping Address *</label>
                  <input
                    type="text"
                    required
                    className="form-input no-icon"
                    value={shippingForm.address}
                    onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                    placeholder="House/Flat No., Street, Landmark"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">City *</label>
                    <input
                      type="text"
                      required
                      className="form-input no-icon"
                      value={shippingForm.city}
                      onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                      placeholder="e.g. Mumbai, Bengaluru, Pune"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">PIN Code *</label>
                    <input
                      type="text"
                      required
                      className="form-input no-icon"
                      value={shippingForm.zipCode}
                      onChange={(e) => setShippingForm({ ...shippingForm, zipCode: e.target.value })}
                      placeholder="e.g. 400001 or 560001"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Contact Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    className="form-input no-icon"
                    value={shippingForm.phone}
                    onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                  />
                </div>

                {/* Payment Method */}
                <div className="form-group">
                  <label className="form-label">Select Payment Method (INR)</label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                      { id: 'UPI', title: 'UPI / Instant QR (Google Pay, PhonePe, Paytm)', desc: 'Zero extra fee, instant confirmation' },
                      { id: 'COD', title: 'Cash on Delivery (COD)', desc: 'Pay cash or UPI upon delivery at doorstep' },
                      { id: 'CARD', title: 'Credit / Debit Card / NetBanking', desc: 'Visa, MasterCard, RuPay with 256-bit encryption' }
                    ].map((m) => (
                      <label key={m.id} className="payment-option-card">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={m.id}
                          checked={shippingForm.paymentMethod === m.id}
                          onChange={(e) => setShippingForm({ ...shippingForm, paymentMethod: e.target.value })}
                        />
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0f172a' }}>{m.title}</div>
                          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{m.desc}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  onClick={() => setIsCheckoutModalOpen(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={checkingOut}
                  className="btn-primary"
                  style={{ width: 'auto', padding: '12px 24px' }}
                >
                  {checkingOut ? (
                    <>
                      <div className="spinner" />
                      <span>Writing Order to MySQL...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={18} />
                      <span>Confirm Order ({formatINR(cartTotal)})</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Orders History Slide-Over Modal */}
      {isOrdersOpen && (
        <div className="modal-backdrop">
          <div className="modal-container" style={{ maxWidth: 680 }}>
            {/* Modal Header */}
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <ClipboardList size={22} color="#4f46e5" />
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>My Mobile Orders</h3>
                  <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    Purchases recorded in MySQL database (`orders` & `order_items`) • Amounts in INR (₹)
                  </span>
                </div>
              </div>
              <button onClick={() => setIsOrdersOpen(false)} className="btn-close-modal">
                <X size={20} />
              </button>
            </div>

            {/* Modal Body: Orders List */}
            <div className="modal-body" style={{ maxHeight: '75vh', overflowY: 'auto' }}>
              {ordersLoading ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div className="spinner" style={{ width: 28, height: 28, borderColor: 'rgba(79, 70, 229, 0.2)', borderTopColor: '#4f46e5', margin: '0 auto 12px' }} />
                  <p style={{ color: '#64748b' }}>Fetching customer orders from MySQL...</p>
                </div>
              ) : myOrders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 0', color: '#94a3b8' }}>
                  <Smartphone size={48} style={{ margin: '0 auto 16px', opacity: 0.4 }} />
                  <p style={{ fontSize: '1.1rem', fontWeight: 700, color: '#475569' }}>No orders placed yet</p>
                  <p style={{ fontSize: '0.85rem', marginTop: 4 }}>Any smartphone orders you place will be recorded and tracked here.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {myOrders.map((ord) => (
                    <div key={ord.id} className="order-history-card">
                      <div className="order-history-head">
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '1.05rem' }}>
                              Order #{ord.id}
                            </span>
                            <span className="order-status-badge">
                              {ord.status || 'COMPLETED'}
                            </span>
                          </div>
                          <div style={{ fontSize: '0.8rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                            <Clock size={13} />
                            <span>{ord.createdAt ? new Date(ord.createdAt).toLocaleString('en-IN') : 'Recent'}</span>
                          </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Total Paid</span>
                          <div style={{ fontWeight: 900, color: '#4f46e5', fontSize: '1.25rem' }}>
                            {formatINR(ord.totalAmount)}
                          </div>
                        </div>
                      </div>

                      {/* Items */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
                        {ord.items && ord.items.map((it) => (
                          <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                            <span style={{ color: '#334155' }}>
                              <span style={{ fontWeight: 700, color: '#4f46e5' }}>{it.quantity}x</span> {it.productName}
                            </span>
                            <span style={{ fontWeight: 700, color: '#0f172a' }}>
                              {formatINR(Number(it.price) * it.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="store-footer">
        <div className="store-footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Smartphone size={20} color="#4f46e5" />
            <strong style={{ color: '#1e1b4b' }}>MobiStore India</strong>
            <span style={{ color: '#94a3b8' }}>• All Prices in INR (₹) • MySQL: ecommerce_auth_db</span>
          </div>
          <div style={{ display: 'flex', gap: 16, fontSize: '0.85rem', color: '#64748b' }}>
            <span>Backend: Spring Boot 3.3.4 (Port 8080)</span>
            <span>•</span>
            <span>Frontend: React 19 + Vite</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
