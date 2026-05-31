import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, ShoppingBag, Search, Compass, BookOpen, Gift } from 'lucide-react';
import { Product } from '../types';

interface Message {
  id: string;
  sender: 'user' | 'sathi';
  text: string;
  nepaliText?: string;
  recipePack?: {
    title: string;
    items: { productId: string; quantity: number }[];
    description: string;
  };
  suggestedProducts?: string[]; // array of productIds
}

interface SathiBotProps {
  products: Product[];
  language: 'en' | 'np';
  onAddProductById: (id: string, quantity: number) => void;
  onAddMultipleProducts: (items: { productId: string; quantity: number }[]) => void;
}

export default function SathiBot({ products, language, onAddProductById, onAddMultipleProducts }: SathiBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'sathi',
      text: "Namaste! 🙏 I am Sathi, your local Nepali Shopping Assistant. I can help search for daily life staples in Nepal, suggest traditional culinary recipes, or find festive gifts for your family. What are you preparing for today?",
      nepaliText: "नमस्ते! 🙏 म साथी, तपाईँको स्थानीय नेपाली शपिङ सहयोगी। म तपाईँलाई दैनिक खाद्यान्न खोज्न, परम्परागत नेपाली परिकारको जानकारी दिन वा चाडपर्वको कोसेली छान्न मद्दत गर्न सक्छु। आज के को तयारी गर्दै हुनुहुन्छ?"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, isTyping]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: text
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate Sathi response based on keywords
    setTimeout(() => {
      const lowerText = text.toLowerCase();
      let sathiResponse: Partial<Message> = {};

      if (lowerText.includes('sel roti') || lowerText.includes('selroti') || lowerText.includes('tihar')) {
        sathiResponse = {
          text: "Excellent choice! To cook crispy and authentic Nepali Sel Roti, you need premium rice flour, pure butter ghee, sugar, and cardamoms. For serving, some delicious Taichin Chiura is highly recommended during Bhai-Tika!\n\nHere is a list of premium ingredients from our shop:",
          nepaliText: "उत्कृष्ट रोजाई! घरमै रसिलो र स्वादिष्ट सेलरोटी बनाउन शुद्ध गाईको घिउ, ताइचीन चिउरा र धूप ओच्छ्याएर गरिने पूजा सामग्री हुनुपर्छ। यहाँ आवश्यक सरसामानहरू उपलब्ध छन्:",
          recipePack: {
            title: "Tihar Sel Roti Special Pack",
            description: "Includes pure Hill Cow Ghee, Bhaktapur Taichin Chiura, and floral Sayapatri garlands.",
            items: [
              { productId: 'p2', quantity: 1 }, // Local Ghee
              { productId: 'p1', quantity: 2 }, // Chiura (2 kg)
              { productId: 'p10', quantity: 1 }  // Garland
            ]
          }
        };
      } else if (lowerText.includes('shoe') || lowerText.includes('goldstar') || lowerText.includes('run')) {
        sathiResponse = {
          text: "Ah, looking for sneakers? Our national pride, Goldstar Running Shoes, are renowned across Nepal for being ultra-durable, highly flexible, and very affordable. Perfect for daily walking or hiking the hills of Shivapuri or Pokhara!",
          nepaliText: "नेपाली उत्पादनको सान, गोल्डस्टार जुत्ता! निकै बलियो, आरामदायी र सस्तो भएकाले यो पहाड उक्लिन वा दैनिक हिँडडुलका लागि सबैभन्दा उत्तम विकल्प हो।",
          suggestedProducts: ['p4']
        };
      } else if (lowerText.includes('gift') || lowerText.includes('parents') || lowerText.includes('family') || lowerText.includes('dashain')) {
        sathiResponse = {
          text: "For respect and blessings, gifting a handwoven Palpali Dhaka Topi to your elders is deeply traditional. Additionally, a beautiful brass Pooja Thali set or a comfortable elegant Kurtha Suruwal make wonderful additions to Dashain or wedding gifts!",
          nepaliText: "दशैं तथा विशेष साइतमा मान्यजनका लागि बुट्टेदार पाल्पाली ढाका टोपी, आचमनी सहितको पित्तलको पूजा सेट वा सुतीको बुट्टेदार सुरुवाल कुर्था सबैभन्दा उत्तम र आदरपूर्ण उपहार हुन्:",
          recipePack: {
            title: "Traditional Elder's Blessing Gift Bundle",
            description: "Includes Palpali Dhaka Topi, Brass Pooja Set, and traditional cotton Kurtha Set.",
            items: [
              { productId: 'p5', quantity: 1 }, // Dhaka Topi
              { productId: 'p12', quantity: 1 }, // brass set
              { productId: 'p18', quantity: 1 }  // Kurtha Set
            ]
          }
        };
      } else if (lowerText.includes('groceries') || lowerText.includes('food') || lowerText.includes('ghee') || lowerText.includes('mustang')) {
        sathiResponse = {
          text: "Our groceries catalog contains pure essentials imported from organic hubs like Dhankuta and Mustang. I highly recommend cooking Mustang Black Simi soup using Timur spices. It increases immunity and keeps the body warm!",
          nepaliText: "हाम्रो खाद्यान्नमा धनकुटा र मुस्ताङ जस्ता अर्गानिक भण्डारबाट आयातित शुद्ध सामानहरू छन्। मुस्ताङको सिमी र सल्यानी टिमुर पकाउँदा अत्यधिक मिठो र पोषिलो हुन्छ।",
          suggestedProducts: ['p2', 'p3', 'p6']
        };
      } else if (lowerText.includes('wellness') || lowerText.includes('health') || lowerText.includes('shilajit') || lowerText.includes('ayurveda')) {
        sathiResponse = {
          text: "For dynamic stamina and daily health, there is nothing like Mustang Shilajit Mineral Paste and organic Tulsi-Green tea from Ilam. This duo cleanses free radicals and enhances physical endurance.",
          nepaliText: "दैनिक स्फूर्ति र बलियो शरीरका लागि मुस्ताङको सक्कली शिलाजीत पेस्ट र इलाम बगानको ताजा तुलसी चिया सेवन गर्नुउत्तम औषधीय ओखती हो।",
          suggestedProducts: ['p13', 'p17']
        };
      } else {
        sathiResponse = {
          text: "I hear you! In daily Nepal life, nothing is more important than eating fresh Dal-Bhat and having robust supplies. I suggest browsing our best sellers: Taichin Chiura, Pure ghee for flavor, or rechargeable emergency lamps for reliable light!",
          nepaliText: "दैनिक नेपाली जीवनमा नभई नहुने ताइचीन चिउरा, शुद्ध घ्यु र लोडसेडिङ वा अचानक लाइन जाँदा चाहिने रिचार्जेबल आपतकालीन बत्ती हाम्रो पसलमा बढी रुचाइएका उत्पादन हुन्।",
          suggestedProducts: ['p1', 'p2', 'p16']
        };
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          sender: 'sathi',
          text: sathiResponse.text || "Namaste! How may I help you?",
          nepaliText: sathiResponse.nepaliText,
          recipePack: sathiResponse.recipePack,
          suggestedProducts: sathiResponse.suggestedProducts
        }
      ]);
      setIsTyping(false);
    }, 1000);
  };

  const handleApplyRecipePack = (items: { productId: string; quantity: number }[]) => {
    onAddMultipleProducts(items);
  };

  return (
    <>
      {/* Absolute floating launcher icon with gold sheen */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        id="sathi-floating-button"
        className="fixed bottom-[1.5rem] right-[1.5rem] bg-gradient-to-tr from-amber-600 via-red-600 to-amber-600 text-white p-3.5 rounded-full shadow-2xl z-50 cursor-pointer flex items-center gap-2 border-2 border-white ring-4 ring-amber-500/10"
      >
        <span className="text-xl">👨🏽‍💼</span>
        <span className="text-xs font-bold leading-none select-none tracking-wider font-sans uppercase">Sathi AI</span>
        <div className="absolute -top-1 -left-1 w-3 h-3 bg-green-500 rounded-full border border-white animate-pulse"></div>
      </motion.button>

      {/* Slide-out Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed bottom-20 right-4 sm:right-6 md:right-8 w-[calc(100vw-2rem)] sm:w-[380px] h-[500px] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50"
            id="sathi-chat-window"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-red-700 to-amber-700 text-white p-4 flex items-center justify-between border-b border-red-800">
              <div className="flex items-center gap-3">
                <span className="text-3xl" role="img" aria-label="Sathi Helper">👨🏽‍💼</span>
                <div>
                  <h4 className="font-sans font-bold text-sm leading-none flex items-center gap-1.5 text-white">
                    Sathi (साथी)
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse animate-duration-1000" />
                  </h4>
                  <p className="text-[10px] text-amber-200 mt-0.5 font-medium">
                    {language === 'en' ? 'Nepal Shopping Companion' : 'तपाईँको नेपाली शपिङ गाइड'}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                id="close-sathi-btn"
                className="text-white hover:text-amber-200 p-1 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-55/40" id="sathi-messages-container">
              {messages.map((msg) => {
                const isSathi = msg.sender === 'sathi';
                return (
                  <div 
                    key={msg.id} 
                    className={`flex items-start gap-2 max-w-[85%] ${
                      isSathi ? 'self-start mr-auto' : 'self-end ml-auto flex-row-reverse'
                    }`}
                  >
                    {isSathi && (
                      <span className="text-xl bg-amber-50 p-1.5 rounded-full border border-amber-100 shrink-0 select-none">👨🏽‍💼</span>
                    )}
                    
                    <div className="flex flex-col gap-1.5">
                      {/* Bubble content */}
                      <div className={`p-3 rounded-2xl text-xs sm:text-sm shadow-sm font-sans ${
                        isSathi 
                          ? 'bg-amber-50 text-slate-800 rounded-tl-none border border-amber-100/70' 
                          : 'bg-slate-900 text-white rounded-tr-none'
                      }`}>
                        <p className="whitespace-pre-line leading-relaxed">
                          {language === 'en' ? msg.text : (msg.nepaliText || msg.text)}
                        </p>
                      </div>

                      {/* Display recipe package inside bubble if present */}
                      {isSathi && msg.recipePack && (
                        <div className="bg-white border border-amber-200 rounded-xl p-3 shadow-xs mt-1.5">
                          <h5 className="font-sans font-extrabold text-[12px] text-amber-950 mb-1 flex items-center gap-1">
                            <Compass className="w-3.5 h-3.5 text-amber-700" />
                            {msg.recipePack.title}
                          </h5>
                          <p className="text-[10px] text-slate-500 mb-2 leading-snug">
                            {msg.recipePack.description}
                          </p>
                          <button
                            onClick={() => handleApplyRecipePack(msg.recipePack!.items)}
                            id="import-recipe-to-cart-btn"
                            className="w-full py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-[10px] font-bold uppercase transition-transform active:scale-95 duration-100 flex items-center justify-center gap-1"
                          >
                            <ShoppingBag className="w-3 h-3" />
                            {language === 'en' ? 'Add All Pack to Bag' : 'सम्पूर्ण प्याक थप्नुहोस'}
                          </button>
                        </div>
                      )}

                      {/* Display suggested products if present */}
                      {isSathi && msg.suggestedProducts && (
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {msg.suggestedProducts.map(pId => {
                            const prod = products.find(p => p.id === pId);
                            if (!prod) return null;
                            return (
                              <button
                                key={pId}
                                onClick={() => onAddProductById(pId, 1)}
                                id={`sathi-suggest-prod-${pId}`}
                                className="px-2 py-1 bg-white hover:bg-amber-50 border border-slate-200 rounded-lg text-[11px] font-medium flex items-center gap-1.5 text-slate-700 hover:text-amber-800 transition-all text-left shadow-2xs cursor-pointer active:scale-95 duration-100"
                              >
                                <img src={prod.image} className="w-5 h-5 rounded object-cover" />
                                <span className="truncate max-w-[100px]">
                                  {language === 'en' ? prod.name : prod.nepaliName}
                                </span>
                                <span className="font-bold text-amber-700 text-[10px]">Rs.{prod.price}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-center gap-2 max-w-[85%] self-start pb-2">
                  <span className="text-xl bg-amber-50 p-1.5 rounded-full border border-amber-100 shrink-0 select-none animate-pulse">👨🏽‍💼</span>
                  <div className="bg-slate-100 px-3 py-2.5 rounded-2xl rounded-tl-none border border-slate-200/50 flex gap-1">
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce animate-delay-[200ms]"></span>
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce animate-delay-[400ms]"></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Helper Prompts */}
            <div className="px-3 py-2 bg-slate-50 border-t border-slate-100 flex gap-1.5 overflow-x-auto select-none no-scrollbar shrink-0">
              <button
                onClick={() => handleSendMessage(language === 'en' ? "How to cook crispy Sel Roti?" : "सेलरोटी कसरी बनाउने ?")}
                id="quick-prompt-sel-roti"
                className="px-2.5 py-1.5 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-full text-[10px] font-medium flex items-center gap-1 shrink-0 cursor-pointer active:scale-95"
              >
                <BookOpen className="w-3 h-3 text-red-600" />
                🍩 {language === 'en' ? 'Sel Roti' : 'सेलरोटी'}
              </button>
              <button
                onClick={() => handleSendMessage(language === 'en' ? "Gift ideas for parents or elders!" : "आमा बुबालाई दिने उपहार")}
                id="quick-prompt-gifts"
                className="px-2.5 py-1.5 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-full text-[10px] font-medium flex items-center gap-1 shrink-0 cursor-pointer active:scale-95"
              >
                <Gift className="w-3 h-3 text-amber-600" />
                🎁 {language === 'en' ? 'Elders Gift' : 'कोसेली'}
              </button>
              <button
                onClick={() => handleSendMessage(language === 'en' ? "Recommendation for wellness and immunity?" : "स्वास्थ्य र उर्जा बढाउने बुस्टर ")}
                id="quick-prompt-health"
                className="px-2.5 py-1.5 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-full text-[10px] font-medium flex items-center gap-1 shrink-0 cursor-pointer active:scale-95"
              >
                <Sparkles className="w-3 h-3 text-emerald-600" />
                ⛰️ {language === 'en' ? 'Ayurveda' : 'जडिबुटी'}
              </button>
              <button
                onClick={() => handleSendMessage(language === 'en' ? "Is Goldstar Shoes durable?" : "गोल्डस्टार जुत्ता बलियो छ ?")}
                id="quick-prompt-shoes"
                className="px-2.5 py-1.5 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-full text-[10px] font-medium flex items-center gap-1 shrink-0 cursor-pointer active:scale-95"
              >
                <Search className="w-3 h-3 text-blue-600" />
                👟 {language === 'en' ? 'Goldstar' : 'गोल्डस्टार'}
              </button>
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-3 border-t border-slate-200 flex gap-2 items-center bg-white shrink-0"
              id="sathi-chat-form"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={language === 'en' ? "Ask Sathi... (e.g. Tihar, Goldstar, Shilajit)" : "साथीलाई सोध्नुहोस्..."}
                id="sathi-chat-input"
                className="flex-1 px-3 py-2 bg-slate-55 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                id="send-chat-btn"
                className={`p-2 rounded-xl text-white transition-all ${
                  inputValue.trim() 
                    ? 'bg-amber-600 hover:bg-amber-700 cursor-pointer active:scale-95' 
                    : 'bg-slate-200 text-slate-400 cursor-default'
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
