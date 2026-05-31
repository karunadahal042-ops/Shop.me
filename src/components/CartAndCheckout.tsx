import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, X, Trash2, Plus, Minus, Tag, AlertCircle, MapPin, 
  CreditCard, Truck, Check, Sparkles, CheckCircle2, Ticket,
  ChevronLeft, ChevronRight
} from 'lucide-react';
import { REGIONS } from '../data';
import { CartItem, Region, Order, Product } from '../types';

interface CartAndCheckoutProps {
  cart: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQty: (pId: string, delta: number) => void;
  onRemoveItem: (pId: string) => void;
  onClearCart: () => void;
  onOrderProcessed: (order: Order) => void;
  language: 'en' | 'np';
  activePromoCode: string | null;
  activeDiscountPercent: number;
  onApplyPromoCode: (code: string, percent: number) => void;
}

export default function CartAndCheckout({
  cart,
  isOpen,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOrderProcessed,
  language,
  activePromoCode,
  activeDiscountPercent,
  onApplyPromoCode
}: CartAndCheckoutProps) {
  // Checkout Wizards
  const [step, setStep] = useState<'cart' | 'shipping' | 'payment' | 'success'>('cart');
  
  // Form Inputs
  const [selectedRegionId, setSelectedRegionId] = useState<string>(REGIONS[0].id);
  const [selectedDistrict, setSelectedDistrict] = useState<string>(REGIONS[0].districts[0]);
  const [addressDetails, setAddressDetails] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'esewa' | 'khalti' | 'cod'>('cod');
  
  // Wallet login simulation states
  const [walletId, setWalletId] = useState<string>('');
  const [walletPin, setWalletPin] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Coupon input state
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);
  
  // New order summary state
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  // Selected regional details
  const region = REGIONS.find(r => r.id === selectedRegionId) || REGIONS[0];
  
  // Subtotal math
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  
  // Promo code discounts
  const discountAmount = Math.round(subtotal * (activeDiscountPercent / 100));
  
  // Delivery charges
  const shippingFee = subtotal > 0 ? region.shippingFee : 0;
  
  // Total Cost
  const totalCost = subtotal - discountAmount + shippingFee;

  const handleApplyCoupon = (e: FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    const code = couponInput.trim().toUpperCase();

    if (code === 'MUSTANG12') {
      onApplyPromoCode('MUSTANG12', 12);
    } else if (code === 'GOLDSTAR15') {
      onApplyPromoCode('GOLDSTAR15', 15);
    } else if (code === 'LUMBINI10') {
      onApplyPromoCode('LUMBINI10', 10);
    } else if (code === 'DANPHE10') {
      onApplyPromoCode('DANPHE10', 10);
    } else if (code === 'SAHU12') {
      onApplyPromoCode('SAHU12', 12);
    } else {
      setCouponError(language === 'en' ? 'Sahu says: "No such code exists in my registry!"' : 'अवैध कुपन! कृपया सही कुपन कोर्ड प्रविष्ट गर्नुहोस्।');
    }
  };

  const handleRegionChange = (rId: string) => {
    setSelectedRegionId(rId);
    const reg = REGIONS.find(r => r.id === rId);
    if (reg && reg.districts.length > 0) {
      setSelectedDistrict(reg.districts[0]);
    }
  };

  const validateShippingForm = () => {
    if (!addressDetails.trim()) return false;
    // Basic Nepal phone validation (starts with 9, length 10)
    const normalizedPhone = phoneNumber.trim();
    if (normalizedPhone.length !== 10 || !normalizedPhone.startsWith('9')) return false;
    return true;
  };

  const validateWalletForm = () => {
    if (paymentMethod === 'cod') return true;
    if (walletId.trim().length < 10) return false;
    if (walletPin.trim().length < 4) return false;
    return true;
  };

  const handlePlaceOrder = () => {
    setIsProcessing(true);

    setTimeout(() => {
      const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
      
      // Calculate estimated delivery based on regional details
      const today = new Date();
      let daysToAdd = 1;
      if (region.id === 'r2') daysToAdd = 2;
      if (region.id === 'r3') daysToAdd = 3;
      if (region.id === 'r4') daysToAdd = 6;
      today.setDate(today.getDate() + daysToAdd);
      const estDate = today.toLocaleDateString('ne-NP', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

      const newOrder: Order = {
        id: orderId,
        date: new Date().toISOString(),
        items: cart.map(item => ({
          productId: item.product.id,
          productName: item.product.name,
          productNepaliName: item.product.nepaliName,
          quantity: item.quantity,
          price: item.product.price,
          image: item.product.image
        })),
        totalPrice: totalCost,
        shippingFee: shippingFee,
        discount: discountAmount,
        region: region.name,
        district: selectedDistrict,
        addressDetails: addressDetails,
        paymentMethod: paymentMethod,
        phoneNumber: phoneNumber,
        status: 'ordered',
        estimatedDeliveryDate: estDate
      };

      // Set Order success
      setPlacedOrder(newOrder);
      onOrderProcessed(newOrder);
      setIsProcessing(false);
      setStep('success');
      onClearCart();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-end z-[100]" id="cart-drawer-overlay">
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="bg-white w-full max-w-lg h-full flex flex-col justify-between shadow-2xl relative"
        id="cart-drawer-container"
      >
        {/* Draw Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-amber-500" />
            <h3 className="font-sans font-bold text-base md:text-lg">
              {language === 'en' ? 'Shopping Bag & Checkout' : 'मेरो किनमेल थैलो / झोला'}
            </h3>
          </div>
          <button 
            onClick={onClose}
            id="close-cart-btn"
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wizard Progress Steps (If not in success screen) */}
        {step !== 'success' && (
          <div className="bg-slate-50 border-b border-slate-200 p-3 flex justify-around text-xs font-semibold text-slate-500 font-sans select-none shrink-0 fallback-steps">
            <button 
              disabled={step === 'cart'}
              onClick={() => setStep('cart')}
              className={`flex items-center gap-1.5 pb-1 ${step === 'cart' ? 'text-amber-600 border-b-2 border-amber-600' : 'hover:text-slate-900 pointer-events-auto'}`}
            >
              1. {language === 'en' ? 'Review Bag' : 'झोला रूपरेखा'}
            </button>
            <button 
              disabled={step === 'shipping' || cart.length === 0}
              onClick={() => setStep('shipping')}
              className={`flex items-center gap-1.5 pb-1 ${step === 'shipping' ? 'text-amber-600 border-b-2 border-amber-600' : 'hover:text-slate-900 disabled:opacity-50'}`}
            >
              2. {language === 'en' ? 'Delivery' : 'ठेगाना विवरण'}
            </button>
            <button 
              disabled={step === 'payment' || step === 'cart' || !validateShippingForm()}
              onClick={() => setStep('payment')}
              className={`flex items-center gap-1.5 pb-1 ${step === 'payment' ? 'text-amber-600 border-b-2 border-amber-600' : 'hover:text-slate-900 disabled:opacity-50'}`}
            >
              3. {language === 'en' ? 'Payment' : 'भुक्तानी'}
            </button>
          </div>
        )}

        {/* Core Wizard Body (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-4 md:p-5 min-h-0">
          
          {step === 'cart' && (
            <div className="space-y-4 h-full flex flex-col justify-between">
              {/* Product Checklist */}
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                  <div className="p-4 bg-slate-100 rounded-full text-slate-400">
                    <ShoppingBag className="w-10 h-10" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-slate-700 text-sm md:text-base">
                      {language === 'en' ? 'Your shopping bag is completely empty!' : 'तपाईँको झोला खाली छ !'}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                      {language === 'en' 
                        ? 'Explore products and tap "Add to Bag" or chat with Sathi AI to populate authentic Nepali utilities!'
                        : 'अर्गानिक सामानहरू अन्वेषण गर्नुहोस् र "झोलामा थप्नुहोस्" बटनमा ट्याप गर्नुहोस्।'}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 flex-1 overflow-y-auto">
                  {cart.map((item) => (
                    <div 
                      key={item.product.id} 
                      className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-150 transition-all hover:bg-slate-100/50"
                      id={`cart-item-${item.product.id}`}
                    >
                      <img 
                        src={item.product.image} 
                        alt={item.product.name} 
                        className="w-12 h-12 rounded-lg object-cover bg-slate-200 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-sans font-bold text-xs md:text-sm text-slate-900 truncate">
                          {language === 'en' ? item.product.name : item.product.nepaliName}
                        </h4>
                        <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                          <span>Rs. {item.product.price} / {item.product.unit}</span>
                          <span>•</span>
                          <span className="font-mono text-slate-400 text-[10px] bg-slate-200/50 px-1 py-0.2 rounded font-semibold text-slate-600">
                            {item.product.origin}
                          </span>
                        </div>
                      </div>

                      {/* Add/Sub controls */}
                      <div className="flex items-center gap-2 border border-slate-200 bg-white rounded-lg p-1">
                        <button
                          onClick={() => onUpdateQty(item.product.id, -1)}
                          id={`qty-minus-${item.product.id}`}
                          className="text-slate-500 hover:text-slate-900 hover:bg-slate-100 p-0.5 rounded transition-transform active:scale-90"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold font-mono px-1 w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQty(item.product.id, 1)}
                          id={`qty-plus-${item.product.id}`}
                          className="text-slate-500 hover:text-slate-900 hover:bg-slate-100 p-0.5 rounded transition-transform active:scale-90"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Trash action */}
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        id={`cart-trash-${item.product.id}`}
                        className="text-slate-400 hover:text-red-600 p-1 rounded-lg transition-colors cursor-pointer"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Coupon Bar & Checkout Launch (Only if items exist) */}
              {cart.length > 0 && (
                <div className="pt-4 border-t border-slate-200 space-y-4">
                  {/* Coupon Display or Input */}
                  {activePromoCode ? (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Ticket className="w-5 h-5 text-emerald-600" />
                        <div>
                          <p className="text-xs font-mono font-bold uppercase text-emerald-800">
                            SAVED WITH: {activePromoCode} (-{activeDiscountPercent}%)
                          </p>
                          <p className="text-[10px] text-emerald-600 font-medium">
                            {language === 'en' ? 'Instant Sahu Bargain Discount Applied!' : 'लागू गरिएको छ !'}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-emerald-800 font-mono">
                        -Rs. {discountAmount}
                      </span>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="flex gap-2" id="coupon-app-form">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder={language === 'en' ? "PROMO CODE / BARGAIN CODE" : "कुपन कोड हाल्नुहोस्"}
                        id="promo-code-input"
                        className="flex-1 px-3 py-2 bg-slate-55 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none uppercase font-mono tracking-wider"
                      />
                      <button 
                        type="submit"
                        id="apply-coupon-btn"
                        className="px-4 py-2 bg-slate-700 hover:bg-slate-800 text-white font-sans text-xs font-bold rounded-xl transition-transform active:scale-95 flex items-center gap-1 shrink-0"
                      >
                        <Tag className="w-3.5 h-3.5" />
                        {language === 'en' ? 'Apply' : 'प्रयोग गर्ने'}
                      </button>
                    </form>
                  )}

                  {couponError && (
                    <p className="text-xs text-red-600 flex items-center gap-1 font-sans">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {couponError}
                    </p>
                  )}

                  {/* Summary math block */}
                  <div className="space-y-2 text-xs text-slate-600 font-sans border-t border-slate-100 pt-3">
                    <div className="flex justify-between">
                      <span>{language === 'en' ? 'Items Subtotal' : 'सामानहरूको कुल रकम'}</span>
                      <span className="font-mono font-medium">Rs. {subtotal}</span>
                    </div>
                    {activePromoCode && (
                      <div className="flex justify-between text-emerald-600 font-medium">
                        <span>{language === 'en' ? 'Bargained Discount' : 'मोलमोलाइ छुट'}</span>
                        <span className="font-mono">-Rs. {discountAmount}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-slate-400">
                      <span>{language === 'en' ? 'Shipping / Logistics' : 'ढुवानी दस्तुर'}</span>
                      <span>{language === 'en' ? 'Calculated next' : 'अर्को चरणमा गणना हुनेछ'}</span>
                    </div>
                    <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-dashed border-slate-200">
                      <span>{language === 'en' ? 'Estimated Total' : 'अनुमानित कुल रकम'}</span>
                      <span className="font-mono text-amber-700">Rs. {subtotal - discountAmount}</span>
                    </div>
                  </div>

                  {/* Flow Buttons */}
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={onClose}
                      id="back-to-shop-btn"
                      className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-sans font-bold text-xs md:text-sm rounded-xl transition-all duration-150 active:scale-97 text-center flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      {language === 'en' ? 'Back to Shop' : 'पसलमा फर्कनुहोस्'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep('shipping')}
                      id="goto-shipping-btn"
                      className="flex-1 py-3 bg-amber-600 hover:bg-amber-700 hover:shadow-md text-white font-sans text-xs md:text-sm font-bold uppercase tracking-wide rounded-xl transition-all duration-200 cursor-pointer text-center flex items-center justify-center gap-1.5 active:scale-98 shadow-sm"
                    >
                      {language === 'en' ? 'Continue' : 'जारी राख्नुहोस्'} 
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 'shipping' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-amber-600" />
                  {language === 'en' ? 'Delivery Destination in Nepal' : 'नेपाल भित्र ढुवानी स्थान'}
                </h4>

                {/* Region Grid Selector */}
                <div className="grid grid-cols-2 gap-2.5">
                  {REGIONS.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => handleRegionChange(r.id)}
                      id={`region-select-btn-${r.id}`}
                      className={`p-3 text-left rounded-xl border transition-all duration-150 ${
                        selectedRegionId === r.id
                          ? 'border-amber-600 bg-amber-50/70 ring-1 ring-amber-600'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <h5 className="font-sans font-bold text-xs text-slate-800">{r.name}</h5>
                      <span className="text-[10px] font-mono text-amber-700 font-bold block mt-1.5">
                        Rs. {r.shippingFee} Fee
                      </span>
                      <span className="text-[9px] text-slate-400 block mt-0.5 truncate">
                        {r.deliveryEstimate}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* District dropdown depending on Region Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-600">
                    {language === 'en' ? 'Select Logistics District' : 'जिल्ला चयन गर्नुहोस'}
                  </label>
                  <select
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    id="district-dropdown"
                    className="px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs md:text-sm focus:outline-none"
                  >
                    {region.districts.map((dist, idx) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-600">
                    {language === 'en' ? 'Contact Phone (starts 9...)' : 'सम्पर्क फोन नम्बर'}
                  </label>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="98XXXXXXXX"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                    id="customer-tel-input"
                    className="px-3 py-2 border border-slate-200 rounded-xl text-xs md:text-sm focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5 pt-1">
                <label className="text-xs font-semibold text-slate-600">
                  {language === 'en' ? 'Detailed Delivery Address (Tol / Ward / Landmarks)' : 'विस्तृत गृह ठेगाना (टोल / वडा / घर नं)'}
                </label>
                <textarea
                  rows={2}
                  placeholder={language === 'en' ? "e.g. Kalimati Fruit Bazaar turn, Ward No. 13, Kathmandu" : "उदा: कोटेश्वर चोकबाट २०० मिटर भित्र, वडा नं ३२"}
                  value={addressDetails}
                  onChange={(e) => setAddressDetails(e.target.value)}
                  id="customer-address-input"
                  className="px-3 py-2 border border-slate-200 rounded-xl text-xs md:text-sm focus:outline-none resize-none font-sans"
                />
              </div>

              {/* Logistics Description Info */}
              <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl flex items-start gap-2 text-xs text-slate-500">
                <div className="p-1 px-1.5 bg-slate-200 rounded text-amber-700 font-bold font-mono">
                  INFO
                </div>
                <p className="leading-snug mt-0.5">
                  <strong>{region.name} Logistics:</strong> {region.description} Custom road transit parameters are applied securely.
                </p>
              </div>

              {/* Shipping totals */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 space-y-2 text-xs font-sans">
                <div className="flex justify-between text-slate-600">
                  <span>{language === 'en' ? 'Subtotal' : 'रकम'}</span>
                  <span className="font-mono">Rs. {subtotal - discountAmount}</span>
                </div>
                <div className="flex justify-between text-amber-700">
                  <span>{language === 'en' ? 'Regional Cargo Shipping Fee' : 'ढुवानी शुल्क'}</span>
                  <span className="font-mono">+Rs. {shippingFee}</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-slate-950 pt-2 border-t border-dashed border-slate-200">
                  <span>{language === 'en' ? 'Final Payable' : 'कुल भुक्तानी गर्नुपर्ने'}</span>
                  <span className="font-mono">Rs. {totalCost}</span>
                </div>
              </div>

              {/* Flow Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  id="back-to-cart-btn"
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-sans font-bold text-xs rounded-xl active:scale-97 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  {language === 'en' ? 'Back' : 'पछाडि'}
                </button>
                <button
                  type="button"
                  disabled={!validateShippingForm()}
                  onClick={() => setStep('payment')}
                  id="goto-payment-btn"
                  className={`flex-1 py-2.5 font-sans font-bold text-xs uppercase tracking-wide rounded-xl shadow-sm text-center flex items-center justify-center gap-1.5 ${
                    validateShippingForm()
                      ? 'bg-amber-600 hover:bg-amber-700 text-white cursor-pointer active:scale-97'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {language === 'en' ? 'Continue' : 'जारी राख्नुहोस्'}
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {step === 'payment' && (
            <div className="space-y-4">
              <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-amber-600" />
                {language === 'en' ? 'Wallee / Digital & Cash Payments' : 'भुक्तानी प्रणली सुरक्षित गेटवे'}
              </h4>

              {/* Payment Tabs */}
              <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1 rounded-xl select-none text-center">
                <button
                  onClick={() => setPaymentMethod('esewa')}
                  id="select-esewa-btn"
                  className={`py-2 text-xs font-bold rounded-lg transition-all duration-200 flex flex-col items-center gap-1 ${
                    paymentMethod === 'esewa'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 bg-white/50 hover:bg-white'
                  }`}
                >
                  <span className="text-xs">🌳</span>
                  eSewa
                </button>
                <button
                  onClick={() => setPaymentMethod('khalti')}
                  id="select-khalti-btn"
                  className={`py-2 text-xs font-bold rounded-lg transition-all duration-200 flex flex-col items-center gap-1 ${
                    paymentMethod === 'khalti'
                      ? 'bg-purple-700 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 bg-white/50 hover:bg-white'
                  }`}
                >
                  <span className="text-xs">🟣</span>
                  Khalti
                </button>
                <button
                  onClick={() => setPaymentMethod('cod')}
                  id="select-cod-btn"
                  className={`py-2 text-xs font-bold rounded-lg transition-all duration-200 flex flex-col items-center gap-1 ${
                    paymentMethod === 'cod'
                      ? 'bg-amber-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 bg-white/50 hover:bg-white'
                  }`}
                >
                  <span className="text-xs">🚚</span>
                  {language === 'en' ? 'Cash / COD' : 'COD'}
                </button>
              </div>

              {/* Wallet credentials placeholder if not COD */}
              {paymentMethod !== 'cod' && (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base">🔐</span>
                    <h5 className="font-sans font-bold text-xs text-slate-800">
                      {paymentMethod === 'esewa' ? 'eSewa login simulation' : 'Khalti login simulation'}
                    </h5>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] text-slate-500 font-semibold uppercase">
                        {language === 'en' ? 'E-Wallet Mobile ID' : 'ई-सेवा आई०डी नम्बर '}
                      </label>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="98XXXXXXXX"
                        value={walletId}
                        onChange={(e) => setWalletId(e.target.value.replace(/\D/g, ''))}
                        id="wallet-id-input"
                        className="px-3 py-1.5 border border-slate-200 bg-white rounded-lg text-xs focus:outline-none font-mono"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] text-slate-500 font-semibold uppercase">
                        {language === 'en' ? '4-Digit Pay PIN' : '४-अङ्कको गोप्य पिन'}
                      </label>
                      <input
                        type="password"
                        maxLength={4}
                        placeholder="••••"
                        value={walletPin}
                        onChange={(e) => setWalletPin(e.target.value.replace(/\D/g, ''))}
                        id="wallet-pin-input"
                        className="px-3 py-1.5 border border-slate-200 bg-white rounded-lg text-xs focus:outline-none font-mono"
                      />
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-400 text-center italic mt-1 leading-none">
                    Security Disclaimer: This is a safe sandboxed payment simulation inside AI Studio. No real funds are deducted.
                  </p>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className="p-4 bg-amber-50/50 border border-amber-200/50 rounded-2xl flex gap-3 text-xs leading-relaxed text-slate-600">
                  <span className="text-2xl">🤝</span>
                  <div>
                    <h5 className="font-sans font-bold text-amber-900 mb-0.5">
                      {language === 'en' ? 'Cash on Delivery (Namaste-Deal)' : 'हात-हातमा सामान प्राप्त भएपछि पैसा बुझाउनुहोस'}
                    </h5>
                    <p className="text-[11px] leading-snug">
                      {language === 'en' 
                        ? 'Pay Rs. ' + totalCost + ' at your doorstep to our Pathao motor rider or local highway cargo driver when your items safely arrive.' 
                        : 'ढोकामा सामान पुर्याइदा हातमा रकम बुझाउनुहोस्। कुनै अग्रिम भुक्तानी आवश्यक पर्दैन।'}
                    </p>
                  </div>
                </div>
              )}

              {/* Total pay bill */}
              <div className="bg-slate-900 text-white p-4 rounded-xl border border-slate-800 space-y-1.5 font-sans">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>{language === 'en' ? 'Delivery addressing' : 'डेलिभरी ठेगाना'}</span>
                  <span>{selectedDistrict}, {region.name}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-300 border-b border-slate-800 pb-2 mb-1">
                  <span>{language === 'en' ? 'Payment handler' : 'भुक्तानी प्रणाली'}</span>
                  <span className="uppercase font-bold">{paymentMethod}</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold items-end">
                  <span>{language === 'en' ? 'Total Payable Billing' : 'कुल भुक्तानी गर्नुपर्ने रकम'}</span>
                  <span className="font-mono text-base text-amber-400">Rs. {totalCost}</span>
                </div>
              </div>

              {/* Form trigger buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => setStep('shipping')}
                  id="back-to-shipping-btn"
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-sans font-bold text-xs rounded-xl active:scale-97 flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  {language === 'en' ? 'Back' : 'पछाडि'}
                </button>
                <button
                  type="button"
                  disabled={isProcessing || !validateWalletForm()}
                  onClick={handlePlaceOrder}
                  id="final-pay-btn"
                  className={`flex-1 py-2.5 font-sans font-bold text-xs uppercase tracking-wide rounded-xl shadow-md text-center flex items-center justify-center gap-1.5 ${
                    validateWalletForm() && !isProcessing
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer active:scale-97'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {isProcessing ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
                      {language === 'en' ? 'Syncing...' : 'मिल्दै छ...'}
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      {language === 'en' ? 'Submit Order' : 'अर्डर पूरा गर्नुहोस'}
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Success Splash Dashboard (When order finishes) */}
        {step === 'success' && placedOrder && (
          <div className="flex-1 overflow-y-auto p-5 md:p-6 text-center flex flex-col justify-center space-y-5" id="checkout-success-pane">
            <div className="w-16 h-16 bg-emerald-50 rounded-full border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8 animate-bounce animate-duration-1000" />
            </div>

            <div className="space-y-1">
              <h4 className="font-sans font-extrabold text-lg md:text-xl text-slate-900 leading-tight">
                {language === 'en' ? 'Dhanyabaad! Order Confirmed!' : 'धन्यवाद! अर्डर सफल भयो!'}
              </h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                {language === 'en' 
                  ? 'Your transaction was simulated securely. The request has been assigned to our central Kalimati dispatch station!'
                  : 'तपाईको अर्डर आईडी सुरक्षित दर्ता भएको छ। सामान छिट्टै हबबाट प्रस्थान गर्नेछ।'}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-150 p-4 rounded-2xl text-left text-xs font-sans space-y-2.5 max-w-sm mx-auto">
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-400 font-mono text-[10px]">ORDER ID:</span>
                <span className="font-mono font-bold text-slate-800">{placedOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{language === 'en' ? 'Assigned Courier:' : 'स्थानिय ढुवानी माध्यम:'}</span>
                <span className="font-semibold text-slate-800">{region.name} Transit</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-505">{language === 'en' ? 'Estimated Reach:' : 'अनुमानित डेलिभरी मिति:'}</span>
                <span className="font-semibold text-amber-700">{placedOrder.estimatedDeliveryDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{language === 'en' ? 'Delivery Destination:' : 'वितरण ठेगाना:'}</span>
                <span className="font-semibold text-slate-800 text-right max-w-[170px] truncate">{placedOrder.addressDetails}</span>
              </div>
              <div className="flex justify-between border-t border-dashed border-slate-200 pt-2 text-sm font-extrabold text-slate-900">
                <span>{language === 'en' ? 'Total Billing:' : 'कुल बुक्तानी:'}</span>
                <span className="font-mono text-emerald-600">Rs. {placedOrder.totalPrice}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  onClose();
                  setStep('cart');
                  setPlacedOrder(null);
                }}
                id="success-close-btn"
                className="px-6 py-2 bg-slate-900 border border-slate-800 text-white text-xs font-bold uppercase rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {language === 'en' ? 'Continue Browsing Shop' : 'किनमेल जारी राख्नुहोस्'}
              </button>
            </div>
          </div>
        )}

      </motion.div>
    </div>
  );
}
