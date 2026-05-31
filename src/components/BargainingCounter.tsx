import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trophy, HelpCircle, CornerDownRight, ThumbsUp, RefreshCw, Laugh, Check, Copy } from 'lucide-react';

interface Riddle {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  code: string;
  discountMessage: string;
}

const RIDDLES: Riddle[] = [
  {
    question: "Which high-altitude Mustang bean is iconic in Nepali Dal-Bhat cuisine for its thick dark broth?",
    options: ["Mustang Black Simi", "Bhatmas", "Chana", "Keera"],
    correctIndex: 0,
    explanation: "Correct! Mustang Black Simi is harvested at high heights and cooks into a thick, highly nutritious black soup.",
    code: "MUSTANG12",
    discountMessage: "12% OFF on anything from Mustang!"
  },
  {
    question: "Where in Nepal was Gautama Buddha born, the light of Asia?",
    options: ["Kathmandu Valley", "Pokhara Lake Valley", "Lumbini Garden", "Janakpur Temple"],
    correctIndex: 2,
    explanation: "Correct! Gautama Buddha was born in Lumbini, Nepal in 623 BCE, which is a UNESCO World Heritage site.",
    code: "LUMBINI10",
    discountMessage: "10% OFF Storewide in honor of peace!"
  },
  {
    question: "What is the legendary, inexpensive, extremely durable national shoe brand of Nepal?",
    options: ["Goldstar", "Magic Shoes", "Cosmo Trek", "Shikhar Shoes"],
    correctIndex: 0,
    explanation: "Correct! Goldstar shoes are the ultimate national running and hiking sneakers of Nepal, loved by trek carriers and school boys alike.",
    code: "GOLDSTAR15",
    discountMessage: "15% OFF Goldstar running footwear!"
  },
  {
    question: "What is the beautiful multi-colored national bird of Nepal, called 'Danphe' in Nepali?",
    options: ["Peacock (Mayur)", "Himalayan Monal (Danphe)", "Spiny Babbler (Kande Bhyakur)", "House Crow (Kag)"],
    correctIndex: 1,
    explanation: "Correct! The Himalayan Monal (Danphe) is the proud national bird of Nepal, famous for its glowing nine-colored plumage.",
    code: "DANPHE10",
    discountMessage: "10% OFF on all local groceries and herbs!"
  }
];

interface BargainingCounterProps {
  onUnlockCode: (code: string, discountPercent: number) => void;
  language: 'en' | 'np';
}

export default function BargainingCounter({ onUnlockCode, language }: BargainingCounterProps) {
  const [currentRiddleIndex, setCurrentRiddleIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const riddle = RIDDLES[currentRiddleIndex];

  const handleOptionClick = (index: number) => {
    if (isSubmitted) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    const correct = selectedAnswer === riddle.correctIndex;
    setIsCorrect(correct);
    setIsSubmitted(true);
    if (correct) {
      // 12% is average, let's map code specific discount
      let pct = 10;
      if (riddle.code === "GOLDSTAR15") pct = 15;
      if (riddle.code === "MUSTANG12") pct = 12;
      onUnlockCode(riddle.code, pct);
    }
  };

  const handleNextRiddle = () => {
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setIsCorrect(false);
    setIsCopied(false);
    setCurrentRiddleIndex((prev) => (prev + 1) % RIDDLES.length);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-100/70 rounded-2xl border border-amber-200 p-5 md:p-6 shadow-sm overflow-hidden" id="bargaining-counter-section">
      <div className="flex flex-col md:flex-row gap-5 items-start">
        {/* Sahu Avatar Section */}
        <div className="flex items-center gap-3 md:flex-col md:items-center text-center w-full md:w-36 shrink-0 bg-white/70 p-3 rounded-xl border border-amber-200/50">
          <div className="relative">
            <span className="text-5xl" role="img" aria-label="Shopkeeper">👨🏽‍💼</span>
            <div className="absolute -top-1 -right-1 bg-red-600 text-white font-bold text-[9px] px-1.5 py-0.5 rounded-full shadow-sm origin-bottom rotate-12">
              DHAKA TOPI
            </div>
          </div>
          <div>
            <h4 className="font-sans font-bold text-slate-800 text-sm md:text-base leading-tight">Ramesh Sahu</h4>
            <p className="text-[10px] text-amber-800 font-medium font-mono">
              {language === 'en' ? 'Local Shopkeeper' : 'स्थानीय साहुजी'}
            </p>
          </div>
        </div>

        {/* Riddle & Dialogue Pane */}
        <div className="flex-1 w-full">
          {/* Sahu Speech Bubble */}
          <div className="bg-white border border-amber-200 rounded-2xl p-4 relative shadow-sm">
            <div className="absolute left-6 -top-3 md:top-6 md:-left-3 w-0 h-0 border-8 border-transparent border-b-white md:border-b-transparent md:border-r-white hidden sm:block"></div>
            
            <p className="text-xs text-slate-500 font-mono flex items-center gap-1.5 mb-2">
              <Laugh className="w-3.5 h-3.5 text-amber-600" />
              Sahu Ji says:
            </p>
            
            {!isSubmitted ? (
              <p className="text-slate-800 font-serif italic text-sm leading-relaxed">
                {language === 'en' 
                  ? `"Namaste! In Shop.Me, we value our culture! Answer our daily Nepal riddle correctly, and I will let you bargain for an instant checkout discount code! Tap any option below."`
                  : `"नमस्ते! ग्राहक वर्ग, मेरो पसलमा मोलतोल नै अचूक औषधि हो! यो नेपाल सम्बन्धी हाजिरीजवाफ मिलाउनुस् र १०% देखि १५% सम्मको विशेष छुट कोड उपहार पाउनुस्!"`}
              </p>
            ) : isCorrect ? (
              <p className="text-emerald-800 font-serif italic text-sm leading-relaxed">
                {language === 'en'
                  ? `"Aha! Bagedar buddhi! Exceptional memory. You absolutely nailed it. Here is your bargaining voucher coupon code! Apply it inside your Shopping Cart!"`
                  : `"वाह! कस्तो तिक्ष्ण बुद्धि! ठ्याक्कै मिलाउनुभयो। यो लिनुस् मेरो तर्फबाट विशेष छुट कुपन कोड। यसलाई झोलामा हालेर प्रयोग गर्नुहोला!"`}
              </p>
            ) : (
              <p className="text-red-800 font-serif italic text-sm leading-relaxed">
                {language === 'en'
                  ? `"Ayaa, aghi dherai mitho chiura khaera thakeko jasto chha! Incorrect! But do not worry, try another chance! Keep learning!"`
                  : `"ऐयाया! यो त मिलेन नि हजुर। अलिकति मिहिनेत पुगेन कि? अर्को कोन सोधुँ त? प्रयास जारी राख्नुस्!"`}
              </p>
            )}
          </div>

          {/* Core Quiz Module */}
          <div className="mt-4 bg-white/40 rounded-xl p-4 border border-amber-100">
            <h5 className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-amber-700" />
              {language === 'en' ? 'Nepal Trivia Riddle Challenge' : 'नेपाल हाजिरीजवाफ चुनौती'}
            </h5>
            
            <p className="text-slate-900 font-sans font-semibold text-sm md:text-base mb-4">
              {riddle.question}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {riddle.options.map((option, idx) => {
                let btnStyle = "bg-white hover:bg-amber-100/50 text-slate-700 border-slate-200";
                if (selectedAnswer === idx) {
                  btnStyle = "bg-amber-600 text-white border-amber-600";
                }
                if (isSubmitted) {
                  if (idx === riddle.correctIndex) {
                    btnStyle = "bg-emerald-600 text-white border-emerald-600";
                  } else if (selectedAnswer === idx) {
                    btnStyle = "bg-red-600 text-white border-red-600";
                  } else {
                    btnStyle = "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isSubmitted}
                    onClick={() => handleOptionClick(idx)}
                    id={`riddle-option-${idx}`}
                    className={`text-left px-3 py-2 text-xs md:text-sm rounded-lg border font-medium transition-all duration-200 flex items-center gap-1.5 shadow-sm ${btnStyle}`}
                  >
                    <CornerDownRight className="w-3.5 h-3.5 shrink-0" />
                    {option}
                  </button>
                );
              })}
            </div>

            {/* Actions / Explanation Panel */}
            <div className="mt-4 flex flex-col sm:flex-row gap-3 items-center justify-between">
              <div>
                {!isSubmitted ? (
                  <button
                    onClick={handleSubmit}
                    disabled={selectedAnswer === null}
                    id="submit-riddle-btn"
                    className={`px-4 py-2 font-sans text-xs font-bold uppercase rounded-lg shadow-sm transition-all duration-200 flex items-center gap-1.5 ${
                      selectedAnswer === null
                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white cursor-pointer active:scale-95'
                    }`}
                  >
                    <Trophy className="w-4 h-4" />
                    {language === 'en' ? 'Bargain Now' : 'मोलमोलाई गर्नुहोस'}
                  </button>
                ) : (
                  <button
                    onClick={handleNextRiddle}
                    id="next-riddle-btn"
                    className="px-4 py-2 bg-slate-800 text-white hover:bg-slate-700 transition-colors text-xs font-semibold rounded-lg shadow-sm flex items-center gap-1.5 active:scale-95 duration-150"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    {language === 'en' ? 'Next Riddle Please' : 'अर्को प्रश्न सोध्नुस्'}
                  </button>
                )}
              </div>

              {isSubmitted && (
                <div className="flex-1 sm:text-right text-xs text-slate-600 px-2 italic mt-2 sm:mt-0">
                  {riddle.explanation}
                </div>
              )}
            </div>

            {/* Victory Discount Reveal with Motion */}
            <AnimatePresence>
              {isSubmitted && isCorrect && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="mt-4 bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex flex-col sm:flex-row items-center justify-between gap-3"
                  id="victory-discount-badge"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 bg-emerald-100 rounded-full text-emerald-600">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-emerald-800 font-mono font-bold leading-tight uppercase">
                        {language === 'en' ? 'Bargaining Success!' : 'मोलमोलाइ सफल भयो।'}
                      </p>
                      <p className="text-[11px] text-emerald-600 font-bold font-sans">
                        {riddle.discountMessage}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 w-full sm:w-auto">
                    <div className="bg-white border border-emerald-200 rounded px-2.5 py-1 text-center font-mono font-bold text-xs text-emerald-700 select-all tracking-wider flex-1 sm:flex-none">
                      {riddle.code}
                    </div>
                    <button
                      onClick={() => copyToClipboard(riddle.code)}
                      id="copy-code-btn"
                      className="p-1.5 bg-emerald-600 text-white hover:bg-emerald-700 rounded transition-colors"
                      title="Copy Code"
                    >
                      {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
