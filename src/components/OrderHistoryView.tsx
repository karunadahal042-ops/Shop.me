import { motion } from 'motion/react';
import { Package, Clock, CheckCircle2, ChevronRight, Truck, MapPin, Smartphone } from 'lucide-react';
import { Order } from '../types';

interface OrderHistoryViewProps {
  orders: Order[];
  language: 'en' | 'np';
  onClearHistory: () => void;
}

export default function OrderHistoryView({ orders, language, onClearHistory }: OrderHistoryViewProps) {
  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4" id="order-history-section">
        <div className="p-4 bg-slate-50 rounded-full text-slate-400 w-16 h-16 flex items-center justify-center mx-auto border border-slate-100">
          <Package className="w-8 h-8" />
        </div>
        <div>
          <h4 className="font-sans font-extrabold text-slate-800 text-sm md:text-base">
            {language === 'en' ? 'No recent shopping orders found!' : 'हालसम्म कुनै अर्डर फेला परेन !'}
          </h4>
          <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
            {language === 'en' 
              ? 'Once you complete simulated checkout with Cash on Delivery or digital wallets, your active orders lists will appear here!'
              : 'तपाईँको अर्डर पुष्टि भएपछि, डेलिभरी ट्र्याकिङ र इतिहास यहाँ देखा पर्नेछ।'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6" id="order-history-section">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-sans font-bold text-slate-900 text-base md:text-lg flex items-center gap-2">
            <Package className="w-5 h-5 text-amber-600" />
            {language === 'en' ? 'Simulated Order History & Dispatch Tracker' : 'मेरो अर्डर ट्र्याकिङ तथा इतिहास'}
          </h3>
          <p className="text-xs text-slate-400">
            {language === 'en' ? 'Track live terrain logistics milestones for your parcel packages.' : 'तपाईँको सामन कता आइपुग्यो, ढुवानी ट्र्याकरबाट हेर्नुहोस्।'}
          </p>
        </div>

        <button
          onClick={onClearHistory}
          id="clear-order-history-btn"
          className="text-xs font-semibold font-sans text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100/50 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          {language === 'en' ? 'Clear Logs' : 'इतिहास मेटाउनुहोस्'}
        </button>
      </div>

      <div className="space-y-4">
        {orders.map((order) => {
          // Define progress stages
          const statuses: { label: string; nepaliLabel: string; desc: string; nepaliDesc: string }[] = [
            { 
              label: 'Placed', 
              nepaliLabel: 'अर्डर प्राप्त', 
              desc: 'Enrolled in booking system.', 
              nepaliDesc: 'अर्डर दर्ता भयो।' 
            },
            { 
              label: 'Packing', 
              nepaliLabel: 'प्याकिङ हुदै', 
              desc: 'Securing items at Kalimati depot.', 
              nepaliDesc: 'कालीमाटी हबमा प्याक हुँदैछ।' 
            },
            { 
              label: 'In-Transit', 
              nepaliLabel: 'बाटोमा छ', 
              desc: 'Loaded on Highway Bus/Jeep Cargo.', 
              nepaliDesc: 'माइक्रो बस वा जिप लोड भई हिड्यो।' 
            },
            { 
              label: 'Arrived', 
              nepaliLabel: 'आइपुग्यो', 
              desc: 'Successfully dropped to address.', 
              nepaliDesc: 'ठेगानामा डेलिभरी सफल भयो।' 
            }
          ];

          // Determine current step index based on simulated status logs
          let activeStep = 0;
          if (order.status === 'packing') activeStep = 1;
          if (order.status === 'shipping') activeStep = 2;
          if (order.status === 'delivered') activeStep = 3;

          return (
            <div 
              key={order.id} 
              className="bg-white rounded-2xl border border-slate-200 p-4 md:p-5 shadow-xs hover:shadow-md transition-all duration-200"
              id={`history-order-card-${order.id}`}
            >
              {/* Order Meta Header */}
              <div className="flex flex-col sm:flex-row justify-between gap-3 pb-3 border-b border-slate-100 mb-4 text-xs font-sans">
                <div className="flex flex-wrap gap-2.5 items-center">
                  <span className="font-mono bg-slate-900 text-amber-400 font-extrabold px-2 py-0.5 rounded text-[11px]">
                    {order.id}
                  </span>
                  <span className="text-slate-400 font-medium">
                    {new Date(order.date).toLocaleDateString(language === 'en' ? 'en-US' : 'ne-NP', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <span>•</span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 font-bold border border-amber-200/50 uppercase text-[10px]">
                    {order.paymentMethod}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 self-start sm:self-auto">
                  <span className="text-slate-400 font-medium">{language === 'en' ? 'Total Pay:' : 'कुल पे:'}</span>
                  <span className="font-mono font-bold text-slate-800 text-sm">Rs. {order.totalPrice}</span>
                </div>
              </div>

              {/* Order items inline preview */}
              <div className="flex flex-wrap gap-2.5 mb-5 select-none scroll-x">
                {order.items.map((item, idx) => (
                  <div 
                    key={item.productId || idx}
                    className="flex items-center gap-1.5 bg-slate-50 border border-slate-150 rounded-lg p-1 pr-2 max-w-[190px]"
                  >
                    <img src={item.image} className="w-6 h-6 object-cover rounded bg-slate-200 shrink-0" referrerPolicy="no-referrer" />
                    <div className="truncate text-[10px]">
                      <p className="font-bold text-slate-700 truncate w-24">
                        {language === 'en' ? item.productName : item.productNepaliName}
                      </p>
                      <p className="font-mono text-slate-400 leading-none">Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Advanced Logistics Progress Status Bar */}
              <div className="space-y-4 bg-slate-55/65 p-4 rounded-xl border border-slate-100">
                <div className="flex justify-between items-center text-xs">
                  <p className="font-sans font-bold text-slate-700 flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-amber-600 animate-pulse" />
                    {language === 'en' ? 'Logistics Route Tracking Status:' : 'सामान डेलिभरी ट्र्याकिङ मार्गविवरण:'}
                  </p>
                  <p className="font-sans font-extrabold text-amber-800 uppercase bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full text-[10px]">
                    {language === 'en' ? statuses[activeStep].label : statuses[activeStep].nepaliLabel}
                  </p>
                </div>

                {/* Progress Visual Bar */}
                <div className="relative pt-2 pb-5 px-3">
                  {/* Gray background line */}
                  <div className="absolute top-[18px] left-[15px] right-[15px] h-0.5 bg-slate-200 -z-0"></div>
                  
                  {/* Green active fill line */}
                  <div 
                    className="absolute top-[18px] left-[15px] h-0.5 bg-emerald-500 -z-0 transition-all duration-700"
                    style={{ width: `${(activeStep / (statuses.length - 1)) * 94}%` }}
                  ></div>

                  {/* Progressive Dots */}
                  <div className="flex justify-between relative z-10 select-none">
                    {statuses.map((stepItem, idx) => {
                      const isCompleted = idx <= activeStep;
                      const isCurrent = idx === activeStep;

                      return (
                        <div key={idx} className="flex flex-col items-center w-20 text-center">
                          <div 
                            className={`w-6 h-6 rounded-full flex items-center justify-center border font-mono text-[10px] font-bold transition-all duration-300 ${
                              isCurrent 
                                ? 'bg-amber-600 text-white border-amber-600 scale-110 shadow-sm ring-4 ring-amber-500/15'
                                : isCompleted
                                  ? 'bg-emerald-500 text-white border-emerald-500'
                                  : 'bg-white text-slate-400 border-slate-200'
                            }`}
                          >
                            {isCompleted ? '✓' : idx + 1}
                          </div>

                          <span className={`text-[10px] sm:text-[11px] font-bold mt-2 truncate max-w-[80px] block ${
                            isCurrent ? 'text-amber-800' : isCompleted ? 'text-slate-800' : 'text-slate-400'
                          }`}>
                            {language === 'en' ? stepItem.label : stepItem.nepaliLabel}
                          </span>
                          
                          <span className="text-[9px] text-slate-400 leading-tight mt-0.5 hidden md:block max-w-[70px]">
                            {language === 'en' ? stepItem.desc : stepItem.nepaliDesc}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Shipping Location Info Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-[11px] text-slate-500 font-sans border-t border-slate-150">
                  <div className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <div>
                      <span className="font-semibold text-slate-700 block">
                        {language === 'en' ? 'Drop Location:' : 'वितरण गरिने ठेगाना:'}
                      </span>
                      {order.addressDetails}, {order.district}, {order.region}
                    </div>
                  </div>

                  <div className="flex items-start gap-1.5 justify-start sm:justify-end">
                    <Smartphone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <div>
                      <span className="font-semibold text-slate-700 block text-left sm:text-right">
                        {language === 'en' ? 'Estimated Reach:' : 'पुग्ने अनुमानित मिति:'}
                      </span>
                      <span className="font-sans font-medium text-amber-700 text-left sm:text-right block">
                        {order.estimatedDeliveryDate}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
