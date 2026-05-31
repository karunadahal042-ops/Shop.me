import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, ArrowRight, Sparkles, Check, CheckCircle2, ChevronRight, ListCollapse } from 'lucide-react';
import { FESTIVALS_PLANNERS } from '../data';
import { Product, FestivalEvent } from '../types';

interface FestivalPlannerProps {
  products: Product[];
  language: 'en' | 'np';
  onAddBundleToCart: (items: { productId: string; quantity: number }[]) => void;
}

export default function FestivalPlanner({ products, language, onAddBundleToCart }: FestivalPlannerProps) {
  const [activeTab, setActiveTab] = useState<string>(FESTIVALS_PLANNERS[0].id);
  const [addedAnimation, setAddedAnimation] = useState<string | null>(null);

  const activeEvent = FESTIVALS_PLANNERS.find(e => e.id === activeTab) || FESTIVALS_PLANNERS[0];

  // Calculate prices
  const itemsWithDetails = activeEvent.items.map(item => {
    const product = products.find(p => p.id === item.productId);
    return {
      product,
      quantity: item.quantity,
    };
  }).filter(item => item.product !== undefined) as { product: Product; quantity: number }[];

  const totalPrice = itemsWithDetails.reduce((acc, curr) => acc + (curr.product.price * curr.quantity), 0);
  // Give a 15% discount for buying the bundle
  const bundleDiscount = Math.round(totalPrice * 0.15);
  const discountedPrice = totalPrice - bundleDiscount;

  const handleAddBundle = () => {
    onAddBundleToCart(activeEvent.items);
    
    // Trigger animation
    setAddedAnimation(activeTab);
    setTimeout(() => {
      setAddedAnimation(null);
    }, 2500);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 shadow-sm" id="festival-planner-section">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
        <div>
          <span className="bg-red-50 text-red-700 text-xs px-2.5 py-1 rounded-full font-bold font-mono uppercase tracking-wider mb-2 inline-block">
            {language === 'en' ? 'Bhoj & Puja Prep' : 'विशेष चाडपर्व र भोज'}
          </span>
          <h3 className="font-sans font-bold text-slate-900 text-lg md:text-xl">
            {language === 'en' ? 'Nepali Life Event Planner' : 'नेपाली चाडपर्व र दैनिक प्याकेज'}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {language === 'en' 
              ? 'One-click bundle packages containing every single ingredient is prepared for our traditional festivals & diets!' 
              : 'हाम्रा परम्परागत चाडपर्वहरू र दैनिक भोजनलाई मध्यनजर गरी आवस्यक सामग्रीहरूको मुख्य सेट तयार पारिएको छ।'}
          </p>
        </div>

        {/* Tab Switchers */}
        <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl">
          {FESTIVALS_PLANNERS.map((e) => (
            <button
              key={e.id}
              onClick={() => setActiveTab(e.id)}
              id={`festival-tab-${e.id}`}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
                activeTab === e.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {language === 'en' ? e.name.split(' & ')[0] : e.nepaliName.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Feature Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Event Banner & Details (Left col) */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-slate-50 p-4 rounded-xl border border-slate-100 relative overflow-hidden min-h-[220px]">
          {/* Decorative Background Image Overlay */}
          <div className="absolute inset-0 z-0 opacity-10">
            <img 
              src={activeEvent.bannerImage} 
              alt="Decoration" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="relative z-10">
            <h4 className="text-slate-900 font-sans font-extrabold text-base md:text-lg tracking-tight mb-2">
              {language === 'en' ? activeEvent.name : activeEvent.nepaliName}
            </h4>
            <p className="text-slate-600 text-xs md:text-sm font-serif leading-relaxed">
              {language === 'en' ? activeEvent.description : activeEvent.nepaliDescription}
            </p>
          </div>

          <div className="mt-6 relative z-10">
            {/* Combo Savings Box */}
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-emerald-800 font-mono font-bold block uppercase leading-none mb-1">
                  {language === 'en' ? 'Bundle Combo Savings' : 'प्याकेजमा विशेष बचत'}
                </span>
                <span className="text-xs text-slate-500 line-through">
                  Rs. {totalPrice}
                </span>
                <span className="text-slate-800 font-extrabold text-base ml-2">
                  Rs. {discountedPrice}
                </span>
              </div>
              <div className="bg-emerald-600 text-white px-2 py-1 rounded text-xs font-mono font-bold">
                -{language === 'en' ? '15% Off' : '१५% छुट'}
              </div>
            </div>
          </div>
        </div>

        {/* Included Items Checklist (Right col) */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest block mb-3">
              {language === 'en' ? 'What\'s Included in this Pack:' : 'प्याकेज भित्र समेटिएका सामानहरू:'}
            </span>

            <div className="space-y-2.5 max-h-[190px] overflow-y-auto pr-1">
              {itemsWithDetails.map((item, idx) => (
                <div 
                  key={item.product.id || idx} 
                  className="flex items-center gap-3 bg-slate-50 hover:bg-slate-100/75 p-2 rounded-xl transition-all duration-150 border border-slate-100"
                >
                  <img 
                    src={item.product.image} 
                    alt={item.product.name} 
                    className="w-10 h-10 object-cover rounded-lg bg-slate-200 flex-shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <h5 className="text-xs md:text-sm font-sans font-bold text-slate-800 truncate">
                      {language === 'en' ? item.product.name : item.product.nepaliName}
                    </h5>
                    <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-500">
                      <span className="font-mono bg-slate-200 px-1 py-0.2 rounded font-semibold text-slate-700">
                        Qty: {item.quantity} {item.product.unit}
                      </span>
                      <span>•</span>
                      <span className="font-sans font-medium text-amber-700">
                        Rs. {item.product.price} / {item.product.unit}
                      </span>
                    </div>
                  </div>

                  <div className="text-right text-xs font-bold font-mono text-slate-700 pr-2">
                    Rs. {item.product.price * item.quantity}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action to Buy Bundle */}
          <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <div className="hidden sm:block">
              <span className="text-[10px] text-slate-400 font-mono block uppercase">
                {language === 'en' ? 'Quick Checkout Import' : 'झोलामा थप्नुहोस्'}
              </span>
              <p className="text-xs font-bold text-slate-700 font-sans">
                {itemsWithDetails.length} {language === 'en' ? 'distinct essentials' : 'विभिन्न सामानहरू'}
              </p>
            </div>

            <button
              onClick={handleAddBundle}
              disabled={addedAnimation !== null}
              id="buy-bundle-btn"
              className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-sans text-xs md:text-sm font-bold uppercase tracking-wider shadow-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                addedAnimation === activeTab
                  ? 'bg-emerald-600 text-white cursor-default'
                  : 'bg-slate-900 border border-slate-800 text-white hover:bg-slate-800 cursor-pointer active:scale-95'
              }`}
            >
              {addedAnimation === activeTab ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-100 animate-bounce" />
                  {language === 'en' ? 'Bundle Added Successfully!' : 'प्याकेज थपियो !'}
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  {language === 'en' ? 'Import All to Shopping Bag' : 'सम्पूर्ण प्याकेज एक-क्लिकमा थप्नुहोस्'}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
