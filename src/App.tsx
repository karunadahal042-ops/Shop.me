import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, Search, Filter, Compass, Sparkles, Heart, Star, MapPin, 
  ChevronRight, Languages, BookOpen, Clock, Phone, AlertCircle, ShoppingCart, Info, Check, CornerDownRight, ThumbsUp, X
} from 'lucide-react';

import { PRODUCTS, SAMPLE_REVIEWS, REGIONS } from './data';
import { Product, CartItem, Order, Review } from './types';

// Importing Custom Child Components
import SathiBot from './components/SathiBot';
import BargainingCounter from './components/BargainingCounter';
import FestivalPlanner from './components/FestivalPlanner';
import CartAndCheckout from './components/CartAndCheckout';
import OrderHistoryView from './components/OrderHistoryView';

export default function App() {
  // Application Language state (en = English, np = Romanized / Nepali Font text)
  const [language, setLanguage] = useState<'en' | 'np'>('en');

  // Persistence local states
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('shopme_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const savedOrders = localStorage.getItem('shopme_orders');
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  // Bargain states
  const [activePromoCode, setActivePromoCode] = useState<string | null>(null);
  const [activeDiscountPercent, setActiveDiscountPercent] = useState<number>(0);

  // Layout UI controls
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Search and browse queries
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedOrigin, setSelectedOrigin] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('popular');
  
  // Tab-switcher for main screen: 'browse' or 'order-tracker'
  const [activeScreen, setActiveScreen] = useState<'browse' | 'tracker'>('browse');

  // Review state simulation
  const [reviewsList, setReviewsList] = useState<Record<string, Review[]>>(SAMPLE_REVIEWS);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [reviewerName, setReviewerName] = useState('');

  // Save changes to localStorage on modifications
  useEffect(() => {
    localStorage.setItem('shopme_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('shopme_orders', JSON.stringify(orders));
  }, [orders]);

  // Cart handler helpers
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(item => item.product.id === product.id);
      if (existingIdx > -1) {
        const nextCart = [...prev];
        nextCart[existingIdx] = {
          ...nextCart[existingIdx],
          quantity: Math.min(nextCart[existingIdx].quantity + quantity, product.stock)
        };
        return nextCart;
      }
      return [...prev, { product, quantity }];
    });
    // Friendly micro-feedback or open cart
    setIsCartOpen(true);
  };

  const handleUpdateQty = (pId: string, delta: number) => {
    setCart((prev) => {
      return prev.map(item => {
        if (item.product.id === pId) {
          const nextQty = item.quantity + delta;
          if (nextQty <= 0) return null;
          return { ...item, quantity: Math.min(nextQty, item.product.stock) };
        }
        return item;
      }).filter((item): item is CartItem => item !== null);
    });
  };

  const handleRemoveItem = (pId: string) => {
    setCart((prev) => prev.filter(item => item.product.id !== pId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleAddMultipleToCart = (items: { productId: string; quantity: number }[]) => {
    setCart((prev) => {
      let nextCart = [...prev];
      items.forEach(item => {
        const product = PRODUCTS.find(p => p.id === item.productId);
        if (!product) return;
        const existingIdx = nextCart.findIndex(cartItem => cartItem.product.id === product.id);
        if (existingIdx > -1) {
          nextCart[existingIdx] = {
            ...nextCart[existingIdx],
            quantity: Math.min(nextCart[existingIdx].quantity + item.quantity, product.stock)
          };
        } else {
          nextCart.push({ product, quantity: item.quantity });
        }
      });
      return nextCart;
    });
    setIsCartOpen(true);
  };

  const handleOrderProcessed = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);

    // Automatically trigger progression milestones in order history for fun!
    // We will advance the mock status every 30-40 seconds
    const oId = newOrder.id;
    setTimeout(() => {
      setOrders(currentOrders => 
        currentOrders.map(o => o.id === oId ? { ...o, status: 'packing' } : o)
      );
    }, 15000); // 15s to packaging status

    setTimeout(() => {
      setOrders(currentOrders => 
        currentOrders.map(o => o.id === oId ? { ...o, status: 'shipping' } : o)
      );
    }, 40000); // 40s to highway shipping status
  };

  const handleClearOrderHistory = () => {
    setOrders([]);
    localStorage.removeItem('shopme_orders');
  };

  const handleAddReview = (e: FormEvent, productId: string) => {
    e.preventDefault();
    if (!reviewerName.trim() || !newReviewComment.trim()) return;

    const newRev: Review = {
      id: Date.now().toString(),
      userName: reviewerName.trim(),
      rating: newReviewRating,
      comment: newReviewComment.trim(),
      nepaliComment: newReviewComment.trim(),
      date: new Date().toISOString().split('T')[0],
      avatarSeed: reviewerName.trim()
    };

    setReviewsList(prev => ({
      ...prev,
      [productId]: [newRev, ...(prev[productId] || [])]
    }));

    setNewReviewComment('');
    setReviewerName('');
    setNewReviewRating(5);
  };

  // Filter & Search computation
  const uniqueOrigins = ['all', ...Array.from(new Set(PRODUCTS.map(p => p.origin.split(' ')[0].replace('(', ''))))];

  const filteredProducts = PRODUCTS.filter(prod => {
    const matchesSearch = 
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.nepaliName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'all' || prod.category === selectedCategory;
    const matchesOrigin = selectedOrigin === 'all' || prod.origin.toLowerCase().includes(selectedOrigin.toLowerCase());

    return matchesSearch && matchesCategory && matchesOrigin;
  });

  // Sort computation
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low-high') return a.price - b.price;
    if (sortBy === 'price-high-low') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    // Default popular sorts
    return b.rating * b.stock - a.rating * a.stock;
  });

  // Promo code bargain trigger from Saahuji
  const handleUnlockCoupon = (code: string, percent: number) => {
    setActivePromoCode(code);
    setActiveDiscountPercent(percent);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans" id="shopme-root-app">
      
      {/* Visual Header / Brand Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs" id="app-header">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo with Nepal Flag themed color accents */}
          <div className="flex items-center gap-3.5 cursor-pointer" onClick={() => { setActiveScreen('browse'); setSelectedCategory('all'); }}>
            <div className="relative w-10 h-10 bg-gradient-to-tr from-[#003893] via-[#DC143C] to-[#DC143C] rounded-xl flex items-center justify-center text-white font-black text-lg shadow-md border-b-2 border-[#003893]">
              S.M
              <div className="absolute -top-1 -right-1 bg-amber-500 rounded-full w-2.5 h-2.5 border border-white"></div>
            </div>
            <div>
              <h1 className="font-sans font-extrabold text-slate-900 text-lg md:text-xl tracking-tight leading-none">
                Shop.Me
              </h1>
              <span className="text-[10px] text-slate-400 font-mono font-medium tracking-wide">
                {language === 'en' ? 'Nepal\'s Daily General Goods' : 'दैनिक नेपाली जीवनको सहयात्री'}
              </span>
            </div>
          </div>

          {/* Search bar inside header */}
          <div className="relative w-full sm:max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'en' ? "Search Ghee, Dhaka Topi, Goldstar..." : "चिउरा, जुत्ता, पूजा सामग्री खोज्नुहोस्..."}
              id="global-search-input"
              className="w-full pl-9 pr-3 py-1.5 md:py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all font-sans"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-xs text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </div>

          {/* Nav Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Screen triggers */}
            <button
              onClick={() => setActiveScreen('browse')}
              id="nav-browse-btn"
              className={`text-xs font-sans font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer uppercase ${
                activeScreen === 'browse'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {language === 'en' ? 'Store' : 'पसल'}
            </button>
            
            <button
              onClick={() => setActiveScreen('tracker')}
              id="nav-tracker-btn"
              className={`text-xs font-sans font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer uppercase flex items-center gap-1.5 ${
                activeScreen === 'tracker'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {language === 'en' ? 'Track Package' : 'अर्डर ट्र्याकर'}
              {orders.length > 0 && (
                <span className="bg-amber-500 text-white px-1.5 py-0.2 rounded-full text-[9px] font-black animate-pulse">
                  {orders.length}
                </span>
              )}
            </button>

            {/* Language toggle element */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'np' : 'en')}
              id="language-toggle-btn"
              className="p-2 border border-slate-200 hover:bg-slate-100 rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer text-slate-600 font-bold"
              title={language === 'en' ? 'Switch to नेपाली' : 'Switch to English'}
            >
              <Languages className="w-4 h-4 text-amber-600" />
              <span className="text-[10px] font-mono select-none uppercase tracking-wide">
                {language === 'en' ? 'NP' : 'EN'}
              </span>
            </button>

            {/* Floating Shopping cart icon with item notifications */}
            <button
              onClick={() => setIsCartOpen(true)}
              id="header-cart-icon-btn"
              className="relative p-2.5 bg-amber-50 hover:bg-amber-100 rounded-xl border border-amber-200 transition-colors cursor-pointer group"
            >
              <ShoppingBag className="w-4 h-4 text-amber-700 font-bold group-hover:scale-110 duration-150 transition-transform" />
              {cart.length > 0 && (
                <div className="absolute -top-1.5 -right-1.5 bg-red-600 text-white font-mono font-black text-[9px] w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce ring-2 ring-white">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </div>
              )}
            </button>
          </div>

        </div>
      </header>

      {/* Hero Announcement banner */}
      <section className="bg-linear-to-r from-slate-900 via-slate-800 to-slate-900 text-white select-none relative overflow-hidden shrink-0" id="hero-banner">
        <div className="absolute inset-0 opacity-15 select-none bg-cover pointer-events-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=1200')" }}></div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-10 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="bg-red-650 bg-red-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono tracking-wider">
                100% Authentic Quality
              </span>
              <span className="text-[10px] text-amber-400 font-mono tracking-wider">• Kathmandu | Pokhara | Mustang</span>
            </div>
            <h2 className="font-sans font-extrabold text-2xl md:text-3xl leading-tight tracking-tight text-white">
              {language === 'en' ? 'Nepalese Daily General Stores Online' : 'दैनिक नेपाली जनजीवनका दाल, तेल देखि जुत्तासम्म!'}
            </h2>
            <p className="text-slate-300 text-xs md:text-sm font-serif leading-relaxed">
              {language === 'en' 
                ? 'Get your cultural needs, local food grains, and reliable home utilities directly from our regional warehouses (Kalimati, Birgunj, Mustang, Palpa) straight to your doorstep.'
                : 'ताइचीन चिउरा, सक्कली पहाडी गाईको घिउ, पाल्पाली ढाका टोपी, र राष्ट्रिय उत्पादन गोल्डस्टार जुत्ता! अब एकै थलोमा उपलब्ध छ।'}
            </p>
          </div>

          {/* Quick Metrics Cards */}
          <div className="flex gap-3 text-center sm:self-end md:self-auto select-none">
            <div className="bg-white/10 backdrop-blur-xs border border-white/10 rounded-xl p-3 md:p-4 min-w-[90px] md:min-w-[110px]">
              <span className="text-xl md:text-2xl font-bold font-mono text-amber-400 block">NPR</span>
              <span className="text-[10px] text-slate-300 font-semibold">{language === 'en' ? 'Local Pricing' : 'नेपाली रुपैयाँ'}</span>
            </div>
            <div className="bg-white/10 backdrop-blur-xs border border-white/10 rounded-xl p-3 md:p-4 min-w-[90px] md:min-w-[110px]">
              <span className="text-xl md:text-2xl font-bold font-mono text-amber-400 block">75+</span>
              <span className="text-[10px] text-slate-300 font-semibold">{language === 'en' ? 'Districts Covered' : 'जिल्ला आपूर्ति'}</span>
            </div>
            <div className="bg-white/10 backdrop-blur-xs border border-white/10 rounded-xl p-3 md:p-4 min-w-[90px] md:min-w-[110px]">
              <span className="text-xl md:text-2xl font-bold font-mono text-amber-400 block">1~Day</span>
              <span className="text-[10px] text-slate-300 font-semibold">{language === 'en' ? 'Express Cargo' : 'द्रुत ढुवानी'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 flex-1 w-full flex flex-col gap-8">
        
        {activeScreen === 'tracker' ? (
          /* Tracker screen */
          <div className="bg-white/50 border border-slate-200/60 p-5 rounded-2.5xl backdrop-blur-xs">
            <button 
              onClick={() => setActiveScreen('browse')}
              className="text-xs font-bold font-sans text-amber-700 hover:text-amber-800 flex items-center gap-1.5 mb-5 uppercase"
            >
              ← {language === 'en' ? 'Return to General Store' : 'सामान लिस्ट तर्फ फर्कनुहोस्'}
            </button>
            <OrderHistoryView 
              orders={orders} 
              language={language} 
              onClearHistory={handleClearOrderHistory} 
            />
          </div>
        ) : (
          /* Store Catalog Browser */
          <>
            {/* Festival Plan & Bhoj Quick Builder */}
            <FestivalPlanner 
              products={PRODUCTS} 
              language={language} 
              onAddBundleToCart={handleAddMultipleToCart} 
            />

            {/* Category Filter Pills Grid */}
            <div className="space-y-4" id="filters-toolbar-container">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 select-none">
                {/* Visual Section Title */}
                <div>
                  <h3 className="font-sans font-extrabold text-slate-900 text-base md:text-lg">
                    {language === 'en' ? 'Explore Local Specialties' : 'नेपाली मौलिक सामानहरू ब्राउज गर्नुहोस्'}
                  </h3>
                  <p className="text-slate-400 text-xs">
                    {language === 'en' ? 'Filter by category origin, price tags, and regional supply lines.' : 'आफ्नो रोजाइको उत्कृष्ट श्रेणी र आयातित क्षेत्र फिल्टर गर्नुहोस्।'}
                  </p>
                </div>

                {/* Multiple filters drop triggers */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-550 border border-slate-200 rounded-xl px-2.5 py-1.5 bg-white">
                    <Filter className="w-3.5 h-3.5 text-slate-400" />
                    <span>{language === 'en' ? 'Origin:' : 'उत्पादन क्षेत्र:'}</span>
                    <select
                      value={selectedOrigin}
                      onChange={(e) => setSelectedOrigin(e.target.value)}
                      id="origin-filter-select"
                      className="bg-transparent focus:outline-none font-bold text-slate-800"
                    >
                      <option value="all">{language === 'en' ? 'All Nepal' : 'सबै ठाउँ'}</option>
                      {uniqueOrigins.filter(o => o !== 'all').map(originName => (
                        <option key={originName} value={originName}>{originName}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-550 border border-slate-200 rounded-xl px-2.5 py-1.5 bg-white">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{language === 'en' ? 'Sort by:' : 'वर्गीकरण:'}</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      id="sort-preference-select"
                      className="bg-transparent focus:outline-none font-bold text-slate-800"
                    >
                      <option value="popular">{language === 'en' ? 'Bestsellers' : 'बढी रुचाइएका'}</option>
                      <option value="price-low-high">{language === 'en' ? 'Price: Low to High' : 'मूल्य: कम देखि धेरै'}</option>
                      <option value="price-high-low">{language === 'en' ? 'Price: High to Low' : 'मूल्य: धेरै देखि कम'}</option>
                      <option value="rating">{language === 'en' ? 'Ratings' : 'मूल्याङ्कन'}</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Responsive Category Badges Row */}
              <div className="flex items-center gap-1.5 overflow-x-auto select-none no-scrollbar py-1">
                {[
                  { id: 'all', en: 'All Items', np: 'सबै सामान' },
                  { id: 'groceries', en: 'Groceries / Khadya', np: 'खाद्यान्न' },
                  { id: 'kitchenware', en: 'Kitchenware / Bhada', np: 'भान्सा सामग्री' },
                  { id: 'clothing', en: 'Lugabhaga / Apparel', np: 'लगाउने कपडा' },
                  { id: 'festivals_puja', en: 'Puja & Holidays', np: 'पूजा तथा चाडपर्व' },
                  { id: 'herbs_ayurveda', en: 'Jadi-buti / Wellness', np: 'अर्गानिक जडिबुटी' },
                  { id: 'tech_utilities', en: 'Utilities & Top-up', np: 'मोबाइल रीचार्ज र बत्ती' }
                ].map((catBadge) => (
                  <button
                    key={catBadge.id}
                    onClick={() => setSelectedCategory(catBadge.id)}
                    id={`cat-badge-${catBadge.id}`}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold font-sans whitespace-nowrap transition-all tracking-wide cursor-pointer flex-shrink-0 active:scale-95 duration-100 ${
                      selectedCategory === catBadge.id
                        ? 'bg-amber-600 text-white shadow-sm'
                        : 'bg-white hover:bg-slate-100 border border-slate-250 text-slate-700'
                    }`}
                  >
                    {language === 'en' ? catBadge.en : catBadge.np}
                  </button>
                ))}
              </div>
            </div>

            {/* Products Interactive Catalog Grid layout (Bento) */}
            {sortedProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 py-16 text-center space-y-4" id="no-products-found">
                <p className="text-4xl">🧑🏽‍💻</p>
                <div>
                  <h4 className="font-sans font-extrabold text-slate-800 text-sm md:text-base">
                    {language === 'en' ? 'No local products match your search/filters!' : 'खोजिएका सामानहरू फेला परेनन् !'}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                    {language === 'en' 
                      ? 'Try shifting original regions, typing general terms, or ask Sathi Assistant to fetch suitable options.'
                      : 'कृपया अर्को शब्द प्रयोग गर्नुहोस् वा साथी एआई च्याटको सहयोग लिनुहोस्।'}
                  </p>
                  <button
                    onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setSelectedOrigin('all'); }}
                    className="mt-4 px-4 py-1.5 bg-slate-900 border border-slate-800 text-white rounded-lg text-xs font-bold"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5" id="products-catalog-grid">
                {sortedProducts.map((prod) => (
                  <div 
                    key={prod.id} 
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition-all duration-200 group flex flex-col justify-between"
                    id={`product-card-${prod.id}`}
                  >
                    {/* Trigger Detail modal via Image Container */}
                    <div 
                      className="relative h-44 xl:h-48 bg-slate-150 overflow-hidden cursor-pointer"
                      onClick={() => setSelectedProduct(prod)}
                    >
                      <img 
                        src={prod.image} 
                        alt={prod.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Regional Origin Badge */}
                      <div className="absolute top-2.5 left-2.5 bg-slate-900/85 text-amber-400 font-mono font-bold text-[9px] px-2 py-0.5 rounded-md flex items-center gap-1 uppercase">
                        <MapPin className="w-2.5 h-2.5 text-red-500" />
                        {prod.origin.split(' ')[0].replace('(', '')}
                      </div>

                      {/* Spark / Hot deal badge */}
                      {prod.isSpecialDeals && (
                        <div className="absolute top-2.5 right-2.5 bg-red-650 bg-red-600 text-white font-bold text-[9px] px-1.5 py-0.5 rounded uppercase font-mono tracking-wider shadow-sm flex items-center gap-0.5 select-none animate-pulse">
                          🔥 Deal
                        </div>
                      )}
                    </div>

                    {/* Meta Body */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div className="cursor-pointer space-y-1" onClick={() => setSelectedProduct(prod)}>
                        {/* Tags line */}
                        <span className="text-[10px] text-slate-400 font-bold tracking-wider uppercase font-mono block">
                          {prod.category.replace('_', ' & ')}
                        </span>

                        <h4 className="font-sans font-extrabold text-xs md:text-sm text-slate-900 group-hover:text-amber-700 transition-colors leading-snug line-clamp-2">
                          {language === 'en' ? prod.name : prod.nepaliName}
                        </h4>

                        {/* Ratings & Stock */}
                        <div className="flex items-center gap-2 pt-0.5">
                          <div className="flex items-center gap-0.5 text-amber-500 text-xs">
                            <Star className="w-3 h-3 fill-amber-500 stroke-none" />
                            <span className="font-bold text-[11px] text-slate-700">{prod.rating}</span>
                          </div>
                          <span className="text-slate-300 text-[10px] select-none">|</span>
                          <span className="text-[10px] text-slate-500 font-semibold">
                            {prod.stock > 0 
                              ? `${prod.stock} ${prod.unit}s left`
                              : 'Out of Stock'}
                          </span>
                        </div>
                      </div>

                      {/* pricing and action triggers */}
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-1 select-none">
                        <div>
                          <span className="text-[10px] text-slate-400 font-mono block uppercase leading-none">Price:</span>
                          <span className="font-mono font-black text-slate-900 text-xs md:text-sm">
                            Rs. {prod.price} <span className="text-[10px] text-slate-500 font-normal">/ {prod.unit}</span>
                          </span>
                        </div>

                        <button
                          onClick={() => handleAddToCart(prod)}
                          id={`add-to-bag-${prod.id}`}
                          className="px-3 py-1.5 bg-slate-900 border border-slate-800 text-white font-sans text-[11px] font-bold uppercase rounded-lg hover:bg-slate-800 transition-transform active:scale-95 cursor-pointer flex items-center gap-1 shadow-sm"
                        >
                          <ShoppingCart className="w-3 h-3" />
                          {language === 'en' ? 'Add' : 'लाग्नुस्'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Gamified Bargaining Center desk */}
            <BargainingCounter 
              onUnlockCode={handleUnlockCoupon} 
              language={language} 
            />
          </>
        )}

      </main>

      {/* Sathi Bot Conversational Floating Assistant */}
      <SathiBot 
        products={PRODUCTS} 
        language={language} 
        onAddProductById={(id, qty) => {
          const matchedItem = PRODUCTS.find(p => p.id === id);
          if (matchedItem) handleAddToCart(matchedItem, qty);
        }}
        onAddMultipleProducts={handleAddMultipleToCart}
      />

      {/* Drawer Overlay for Checkouts */}
      <AnimatePresence>
        {isCartOpen && (
          <CartAndCheckout
            cart={cart}
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onOrderProcessed={handleOrderProcessed}
            language={language}
            activePromoCode={activePromoCode}
            activeDiscountPercent={activeDiscountPercent}
            onApplyPromoCode={handleUnlockCoupon}
          />
        )}
      </AnimatePresence>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 z-[99]" id="product-detail-modal">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white w-full max-w-3xl rounded-2.5xl overflow-hidden shadow-2xl relative border border-slate-100 flex flex-col md:flex-row max-h-[90vh]"
              id="detail-modal-container"
            >
              {/* Close Button top-right */}
              <button
                onClick={() => setSelectedProduct(null)}
                id="close-detail-modal-btn"
                className="absolute top-3.5 right-3.5 bg-slate-900/80 text-white rounded-full p-1.5 hover:bg-slate-900 transition-colors cursor-pointer z-10"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Product Gallery View (Left col) */}
              <div className="w-full md:w-1/2 h-48 md:h-auto relative bg-slate-100 shrink-0 select-none">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Micro branding indicators */}
                <div className="absolute bottom-4 left-4 bg-white/95 px-3 py-1 rounded-lg border border-slate-200 text-[10px] text-slate-700 font-bold flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-red-500" />
                  Origin: {selectedProduct.origin}
                </div>
              </div>

              {/* Product Info & Consumer reviews (Right col) */}
              <div className="w-full md:w-1/2 p-5 md:p-6 overflow-y-auto flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block font-mono">
                    {selectedProduct.category.toUpperCase()} • STAPLES
                  </span>
                  
                  <h3 className="font-sans font-extrabold text-slate-900 text-base md:text-lg tracking-tight mt-1 mb-2">
                    {language === 'en' ? selectedProduct.name : selectedProduct.nepaliName}
                  </h3>

                  {/* Ratings element */}
                  <div className="flex items-center gap-2 mb-3 select-none">
                    <div className="flex text-amber-500">
                      {[1, 2, 3, 4, 5].map((starIdx) => (
                        <Star 
                          key={starIdx} 
                          className={`w-3.5 h-3.5 ${starIdx <= Math.round(selectedProduct.rating) ? 'fill-amber-500 text-amber-500' : 'text-slate-200'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-slate-700 font-mono">
                      {selectedProduct.rating} / 5 Rating
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 font-serif leading-relaxed mb-4">
                    {language === 'en' ? selectedProduct.description : selectedProduct.nepaliDescription}
                  </p>

                  <div className="text-xs space-y-1 font-mono text-slate-500 pb-4 border-b border-slate-100">
                    <p>📦 Delivery Estimate: Kathmandu (24 hrs) | Other Districts (2-4 days)</p>
                    <p>🌾 Packaging: Environment-safe Lokta or Kraft bags</p>
                  </div>

                  {/* Simulated Review block */}
                  <div className="mt-4">
                    <h4 className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-500" />
                      Community Feedback ({reviewsList[selectedProduct.id]?.length || 0})
                    </h4>

                    {/* Review scroll pane */}
                    <div className="space-y-2 max-h-[110px] overflow-y-auto pr-1">
                      {(reviewsList[selectedProduct.id] || []).map((rev) => (
                        <div key={rev.id} className="bg-slate-50 rounded-xl p-2.5 border border-slate-100 text-[11px] leading-relaxed">
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-sans font-bold text-slate-700">{rev.userName}</span>
                            <span className="font-mono text-slate-400 text-[10px]">{rev.date}</span>
                          </div>
                          <p className="text-slate-600 font-sans italic">
                            "{language === 'en' ? rev.comment : rev.nepaliComment}"
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Custom Add Review Form */}
                    <form onSubmit={(e) => handleAddReview(e, selectedProduct.id)} className="mt-3 bg-slate-50 hover:bg-slate-100 p-2.5 rounded-xl border border-slate-150 space-y-2" id="add-review-form">
                      <p className="text-[10px] font-mono font-bold uppercase text-slate-500">Leave a simulated local review:</p>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          required
                          placeholder="Your Name (e.g. Sita Thapa)"
                          value={reviewerName}
                          onChange={(e) => setReviewerName(e.target.value)}
                          id="review-name-input"
                          className="bg-white border border-slate-200 rounded px-2 py-1 text-[10px] focus:outline-none"
                        />
                        <select
                          value={newReviewRating}
                          onChange={(e) => setNewReviewRating(Number(e.target.value))}
                          id="review-rating-select"
                          className="bg-white border border-slate-200 rounded px-1.5 py-1 text-[10px] focus:outline-none font-bold"
                        >
                          <option value={5}>⭐⭐⭐⭐⭐ 5</option>
                          <option value={4}>⭐⭐⭐⭐ 4</option>
                          <option value={3}>⭐⭐⭐ 3</option>
                        </select>
                      </div>
                      <div className="flex gap-1">
                        <input
                          type="text"
                          required
                          placeholder="Feedback (e.g. Pure Ghee indeed!)"
                          value={newReviewComment}
                          onChange={(e) => setNewReviewComment(e.target.value)}
                          id="review-comment-input"
                          className="bg-white border border-slate-200 rounded px-2 py-1 text-[10px] focus:outline-none flex-1"
                        />
                        <button
                          type="submit"
                          id="submit-review-btn"
                          className="p-1 px-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white text-[9px] uppercase font-bold rounded"
                        >
                          Send
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                {/* Buy Block */}
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2.5 bg-slate-50/70 p-3 rounded-b-2xl">
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono block leading-none">BILL PRICE:</span>
                    <span className="font-mono font-extrabold text-slate-905 text-sm md:text-base text-slate-900">
                      Rs. {selectedProduct.price} <span className="text-[10px] text-slate-500 font-normal">/ {selectedProduct.unit}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => {
                        handleAddToCart(selectedProduct);
                        setSelectedProduct(null);
                      }}
                      id="modal-add-to-cart-btn"
                      className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-sans text-xs font-bold uppercase rounded-lg transition-transform active:scale-95 cursor-pointer shadow-xs flex items-center gap-1"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      {language === 'en' ? 'Add To Shopping Bag' : 'झोलामा थप्नुहोस्'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Aesthetic Footer Block */}
      <footer className="bg-slate-900 text-slate-400 select-none text-xs text-center border-t border-slate-800 mt-12 py-8 px-4 font-sans shrink-0" id="app-footer">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-5 text-[11px]">
            <p className="font-semibold text-slate-300">
              {language === 'en' ? 'Shop.Me Daily Essential Utilities' : 'शप.मी - नेपाली मौलिक पसल'}
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-slate-400 font-mono">
              <span>📍 Central Depot: Kalimati Main Bazaar, Kathmandu Valley</span>
              <span>📞 Delivery: +977-1-4XXXXXX</span>
            </div>
          </div>
          
          <div className="space-y-1.5">
            <p className="text-slate-500 text-[10px] leading-relaxed max-w-xl mx-auto">
              Disclaimer: This is a highly polished, fully functional simulated online shopping application celebrating the typical daily utilities, foods, and traditional festivals of Nepal. All actions, orders, reviews, and bargaining discount calculations operate securely via client-side local algorithms. No real financial credit or delivery logistics are dispatched.
            </p>
            <p className="text-[10px] font-mono text-amber-500">
              Made with ❤️ for the wonderful communities of Nepal. Registered support: karunadahal042@gmail.com
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
