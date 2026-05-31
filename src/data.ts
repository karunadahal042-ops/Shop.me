import { Product, Region, FestivalEvent, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Premium Taichin Chiura (Beaten Rice)',
    nepaliName: 'प्रिमियम ताइचीन चिउरा',
    category: 'groceries',
    price: 140,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1627485264133-7221379f8fa5?auto=format&fit=crop&q=80&w=600', // flat rice/grains appearance
    origin: 'Bhaktapur (Khowpa)',
    description: 'Crispy, pure, and nutritious beaten rice made from high-quality Taichin paddy. Prefect for afternoon snacks with tea, bhatmas, or curry.',
    nepaliDescription: 'परम्परागत रुपमा तयार पारिएको स्वादिष्ट र कुरकुरा ताइचीन चिउरा। चिया, भटमास, वा तरकारीसँग खाजाको रुपमा खान उत्कृष्ट।',
    isSpecialDeals: true,
    stock: 250,
    unit: 'kg',
    tags: ['Traditional Snacks', 'Organic', 'Daily Essentials']
  },
  {
    id: 'p2',
    name: 'Pure Hilly Cow Ghee',
    nepaliName: 'पहाडी गाईको शुद्ध घिउ',
    category: 'groceries',
    price: 1250,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1589733901241-5e53429a145e?auto=format&fit=crop&q=80&w=600', // rich golden butter oil jars
    origin: 'Dhankuta',
    description: '100% natural and pure cow ghee prepared using traditional Bilona churning methods. Highly aromatic, nutritious, and essential for religious rituals and daily Dal-Bhat.',
    nepaliDescription: 'ढकुटाको पहाडी भेगमा परम्परागत विलोना विधिबाट मथेर तयार पारिएको वासनादार र शुद्ध पोषिलो गाईको घिउ।',
    isSpecialDeals: true,
    stock: 45,
    unit: 'liter',
    tags: ['Premium', 'Pure Veg', 'Healthy Fats']
  },
  {
    id: 'p3',
    name: 'Mustang Black Simi (Beans)',
    nepaliName: 'मुस्ताङको कालो सिमी',
    category: 'groceries',
    price: 340,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=600', // organic dried beans
    origin: 'Mustang (Jomsom)',
    description: 'Organic high-altitude black beans harvested in the mountain shadow of Mustang. Extremely rich in fiber and proteins, cooks into a divine, rich soup.',
    nepaliDescription: 'मुस्ताङको हिमाली हावापानीमा अर्गानिक रुपमा उब्जाएको पोषिलो कालो सिमी। यसको बाक्लो र स्वादिलो कडा झोल नेपालभर प्रख्यात छ।',
    stock: 120,
    unit: 'kg',
    tags: ['Himalayan Organic', 'Superfood', 'Local Beans']
  },
  {
    id: 'p4',
    name: 'National Goldstar Running Shoes (Classic Navy)',
    nepaliName: 'गोल्डस्टार रनिंग जुत्ता (क्लासिक)',
    category: 'clothing',
    price: 1150,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600', // red/blue sports sneaker
    origin: 'Hulas Shoes Factory, Biratnagar',
    description: 'The legendary "Made in Nepal" national running and hiking sneakers. Extremely durable, comfortable, affordable, and beloved by all generations for general daily wear.',
    nepaliDescription: 'नेपाली उत्पादनको सान - मजबुत, लचिलो र नेपालभरि सबैको मन जित्न सफल गोल्डस्टार जुत्ता। दैनिक हिँडडुल र दौडिनका लागि अत्यन्त आरामदायी।',
    isSpecialDeals: true,
    stock: 90,
    unit: 'pair',
    tags: ['Made in Nepal', 'Iconic', 'Durable Leather/Canvas']
  },
  {
    id: 'p5',
    name: 'Authentic Palpali Dhaka Topi',
    nepaliName: 'पाल्पाली सक्कली ढाका टोपी',
    category: 'clothing',
    price: 450,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=600', // traditional fabric/cap or close representation
    origin: 'Palpa, Tansen',
    description: 'Handwoven traditional geometric Nepalese cap made by local women weavers in Palpa. Symbolizes national pride, worn on daily bases and special festivals.',
    nepaliDescription: 'पाल्पाको परम्परागत हाते तानबाट बुनिएको बुट्टेदार सक्कली ढाका टोपी। नेपाली संस्कृतिको पहिचान र राष्ट्रिय गौरवको प्रतीक।',
    stock: 60,
    unit: 'piece',
    tags: ['Culture', 'Handwoven', 'Traditional Craft']
  },
  {
    id: 'p6',
    name: 'Genuine Salyan Timur Spice (Sichuan Pepper)',
    nepaliName: 'सल्यानी टिमुर मसला (१०% छानेको)',
    category: 'groceries',
    price: 180,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=600', // dark textured peppercorns
    origin: 'Salyan Wild Forests',
    description: 'Scented, wild-harvested Nepalese Sichuan pepper (Timmur). Features a sharp citation and delightful numbing sensation, key for local Chutneys and Aloo Dum.',
    nepaliDescription: 'कडा स्वाद र औषधिय गुणयुक्त जङ्गली टिमुर। अचार, चटनी, तरकारी तथा मासुका परिकारलाई स्वादिष्ट बनाउन नभई नहुने मसला।',
    stock: 140,
    unit: 'pack',
    tags: ['Spicy Buzz', 'Organic Wild', 'Hill-Fresh']
  },
  {
    id: 'p7',
    name: 'Traditional Kasa Ko Thali Set (Bronze Dinner Set)',
    nepaliName: 'परम्परागत काँसको थाल सेट',
    category: 'kitchenware',
    price: 3200,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=600', // antique bronze dish elements
    origin: 'Patan Metal Craft, Lalitpur',
    description: 'An premium handmade pure bronze (Kasa) tableware plate, two bowls, and a spoon. Eating Dal-Bhat on this traditional dinnerware is believed to improve digestion and metabolism.',
    nepaliDescription: 'पाटनका कालीगढद्वारा हातले पिटेर बनाएको शुद्ध काँसको भारी थाल, कचौरा र चम्चाको सेट। यसमा भोजन गर्दा स्वास्थ्य राम्रो हुने विश्वास छ।',
    stock: 25,
    unit: 'piece',
    tags: ['Metalware', 'Lalitpur Arts', 'Lifetime Quality']
  },
  {
    id: 'p8',
    name: 'Handwoven Bamboo Nanglo (Sifting Tray)',
    nepaliName: 'बाँसको हस्तनिर्मित चोयाको नाङ्लो',
    category: 'kitchenware',
    price: 250,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&q=80&w=600', // bamboo wicker baskets close representation
    origin: 'Sindhupalchok Rural Bamboo Alliance',
    description: 'A classic flat, circular hand-braided bamboo sifting tray essential in every Nepali household to separate husk (bhush) and stones from rice, grains, and spices.',
    nepaliDescription: 'नेपाली भान्सामा नभई नहुने सुइरो/चोयाको बलियो नाङ्लो। अन्न, चामल र दाल निफन्न तथा घाममा सुकाउन प्रयोग गरिने उपयोगी साधन।',
    stock: 75,
    unit: 'piece',
    tags: ['Household', 'Durable Bamboo', 'Village Made']
  },
  {
    id: 'p9',
    name: 'Heavy Duty Cast Iron Karahi (Cooking Wok)',
    nepaliName: 'बलियो फलामे कराइ (मासु र सेल पकाउने)',
    category: 'kitchenware',
    price: 950,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=600', // cast iron skillet/pan
    origin: 'Birgunj Foundry',
    description: 'Heavy, non-toxic cast-iron wok (Karahi) for deep frying Nepali Sel Roti, boiling milk, and preparing standard mutton curry. Retains uniform heat and enriches iron content.',
    nepaliDescription: 'तातो शक्ति धेरै थेग्ने शुद्ध फलामको बाक्लो कराइ। सेलरोटी तार्न, खीर पकाउन र स्वादिलो लोकल खसीको मासु भुट्न नेपाली भान्साको उत्तम साथी।',
    stock: 40,
    unit: 'piece',
    tags: ['Ironware', 'Heavy Duty', 'Ancestral Kitchen']
  },
  {
    id: 'p10',
    name: 'Fresh Sayapatri (Marigold) Garland Bundle',
    nepaliName: 'ताजा सयपत्री फूलको माला (५ वटाको मुठो)',
    category: 'festivals_puja',
    price: 350,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1601955364440-23b0ed8b2a3a?auto=format&fit=crop&q=80&w=600', // bright orange marigold flowers
    origin: 'Ichangkunarayan Flower Farms, Kathmandu',
    description: 'Vibrant, hand-threaded fresh golden-orange marigold (Sayapatri) garlands. Essential for Tihar home decoration, welcoming guests, and ritual pujas.',
    nepaliDescription: 'इचङ्गुनारायणको ताजा बोटबाट टिपिएका फूलहरुबाट गाँसिएका सुगन्धित सयपत्री माला। तिहार, विवाह तथा शुभ-कार्यमा स्वागत र सजावटका लागि अति उत्तम।',
    stock: 200,
    unit: 'pack',
    tags: ['Holiday Special', 'Freshly Harvested', 'Aromatic']
  },
  {
    id: 'p11',
    name: 'Tibetan Herbal Cord Incense (Dhoop Bundles)',
    nepaliName: 'तिब्बती बाटेको सुगन्धित धूप (लोक्ता)',
    category: 'festivals_puja',
    price: 120,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=600', // bundle of natural incense ropes
    origin: 'Boudha Tibetan Craft, Kathmandu',
    description: 'Pure, organic cord incense with Himalayan herbs safe-enwrapped in hand-pressed Nepali Lokta paper. Gives a calming, holy sanctuary aroma during prayer.',
    nepaliDescription: 'बौद्धमा तयार पारिएको जडिबुटीयुक्त असली बाटेको धुप। लोक्ता नेपाली हाते कागजमा बेरेर बनाइएको पर्यावरण मैत्री पवित्र वासना।',
    stock: 180,
    unit: 'pack',
    tags: ['Calming Prayer', 'Local Lokta Paper', 'Aromatherapeutic']
  },
  {
    id: 'p12',
    name: 'Panchapatra Pooja Thali Set (Brass)',
    nepaliName: 'पूजा थाली र पञ्चपात्र सेट (तामा/पित्तल)',
    category: 'festivals_puja',
    price: 1450,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1561571994-3c61c554181a?auto=format&fit=crop&q=80&w=600', // prayer metal setup
    origin: 'Tansen Brass Cluster, Palpa',
    description: 'Classic Nepalese prayer set including a brass pooja plate, water-vessel cup (panchapatra), spoon (achamani), small bell, and cotton wick ghee-lamp (diyo).',
    nepaliDescription: 'विभिन्न चाडबाड तथा दैनिक पूजाआजामा चाहिने थाली, पञ्चपात्र, आचमनी, घण्टी र दियो सहितको आकर्षक पित्तलको पूजा सेट।',
    stock: 35,
    unit: 'pair',
    tags: ['Crafted Devotion', 'Spiritual Gear', 'Brassware']
  },
  {
    id: 'p13',
    name: 'Premium Shilajit Mineral Paste',
    nepaliName: 'हिमाली शुद्ध शिलाजीत पेस्ट (२० ग्राम)',
    category: 'herbs_ayurveda',
    price: 1350,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&q=80&w=600', // organic jar herbal item
    origin: 'Himalayan Cliffs, Mustang',
    description: 'Authentic mountain tar mineral pitch scraped from holy high cliffs. Recognized internationally as an Adaptogen, it boosts immunity, vitality, physical power, and stamina.',
    nepaliDescription: 'मुस्ताङका उच्च चट्टानबाट संकलन गरिएको शुद्ध कालो अमूल्य मलभस्म जडीबुटी। तातो दुध वा पानीसँग सेवन गर्दा रोग प्रतिरोधात्मक क्षमता तथा अभूतपूर्व उर्जा प्रदान गर्दछ।',
    stock: 50,
    unit: 'pack',
    tags: ['Raw Power', 'Himalayan Secret', 'Traditional Medicine']
  },
  {
    id: 'p14',
    name: 'NTC Prepaid GSM Rs. 500 Top-up Recharge Voucher',
    nepaliName: 'नेपाल टेलिकम रीचार्ज कार्ड (रू. ५००)',
    category: 'tech_utilities',
    price: 500,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1563013544-824ae1d704d3?auto=format&fit=crop&q=80&w=600', // security voucher placeholder digital illustration
    origin: 'Nepal Telecom Corporation Office',
    description: 'Instant prepaid talk-time and mobile data scratch card. Pin-code is digitally delivered to your profile screen and phone instantly after successful checkout.',
    nepaliDescription: 'नेपाल टेलिकम प्रिपेड मोबाइल रीचार्ज गर्नका लागि रू. ५०० को कार्ड। बिल भुक्तानी हुने बित्तिकै पिन कोर्ड स्क्रिनमा देखिने र मोबाइलमा मेसेज जानेछ।',
    stock: 999,
    unit: 'piece',
    tags: ['No Shipping Cargo', 'Instant Digital Pin', 'Communication']
  },
  {
    id: 'p15',
    name: 'Ncell Prepaid GSM Rs. 500 Top-Up Voucher',
    nepaliName: 'एनसेल रीचार्ज कार्ड (रू. ५००)',
    category: 'tech_utilities',
    price: 500,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1598257006458-087169a1f08d?auto=format&fit=crop&q=80&w=600', // cellular utility
    origin: 'Ncell Axiata Office',
    description: 'Instant prepaid Ncell cellular talk-time scratch voucher. Pin-code is instantly generated and displayed on user dashboard screen.',
    nepaliDescription: 'एनसेल प्रिपेड मोबाइल रीचार्ज गर्नका लागि रू. ५०० को भौचर। भुक्तानी पश्चात पिन कोड तत्काल उपलब्ध गराइनेछ।',
    stock: 999,
    unit: 'piece',
    tags: ['No Shipping Cargo', 'Instant Digital Pin', 'Ncell Axiata']
  },
  {
    id: 'p16',
    name: 'Rechargeable LED Emergency Light (6 Hours backup)',
    nepaliName: 'रिचार्जेबल एलईडी आपतकालीन बत्ती',
    category: 'tech_utilities',
    price: 1450,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=600', // table lamp or light
    origin: 'Importers Guild, Kathmandu',
    description: 'Super bright solar-charge ready LED lamp with hanging clip hooks. An absolute live saver during sudden village line cuts and night studies.',
    nepaliDescription: 'विद्युत कटौतीको समयमा बाल्न मिल्ने रिचार्जेबल एलईडी बत्ती। एकपटक पूर्ण रूपमा चार्ज गरेपछि ५ देखि ६ घण्टासम्म चम्किलो उज्यालो दिन्छ।',
    stock: 80,
    unit: 'piece',
    tags: ['Home Helpers', 'Solar Friendly', 'Energy Saver']
  },
  {
    id: 'p17',
    name: 'Himalayan Organic Tulsi-Green Tea',
    nepaliName: 'हिमाली प्राङ्गारिक तुलसी हरित चिया ',
    category: 'herbs_ayurveda',
    price: 195,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600', // organic tea steeping cup
    origin: 'Ilam Tea Garden Estates',
    description: 'Refreshing, antioxidant-rich green tea blended with organic wild holy basil (Tulsi) leaves grown in the alpine mist of eastern hill slopes.',
    nepaliDescription: 'इलामको राष्ट्रिय चिया बगानका कलिला पत्ता र औषधिय गुणयुक्त वन तुलसी मिलाएर बनाइएको ताजा एन्टीअक्सिडेन्ट चिया। मानसिक तनाव कम गर्छ।',
    stock: 155,
    unit: 'pack',
    tags: ['Immunity Brew', 'Organic Ilam', 'Calm Wellness']
  },
  {
    id: 'p18',
    name: 'Nepali Traditional Kurtha Suruwal (Cotton Blend)',
    nepaliName: 'नेपाली सुती बुट्टेदार कुर्था सुरुवाल सेट',
    category: 'clothing',
    price: 1850,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600', // textile fabric colors representing ethnic wear
    origin: 'Koteshwor Handloom Hub, Kathmandu',
    description: 'Beautifully embroidered regular-wear cotton-blend Kurtha Suruwal with lightweight Chiffon Dupatta shawl. Popular choice for girls and ladies in Nepal for comfortable daily and festive wear.',
    nepaliDescription: 'दैनिक तथा चाडबाडमा लगाउन मिल्ने अत्यन्त नरम र आरामदायी सुतीको बुट्टेदार कुर्था सुरुवाल र पछ्यौरी सेट। नेपाली महिलाहरूको प्रिय दैनिक पहिरन।',
    stock: 30,
    unit: 'piece',
    tags: ['Comfort Craft', 'Ethnic Wear', 'Lightweight Elegant']
  }
];

export const REGIONS: Region[] = [
  {
    id: 'r1',
    name: 'Kathmandu Valley',
    districts: ['Kathmandu', 'Lalitpur', 'Bhaktapur'],
    shippingFee: 80,
    deliveryEstimate: 'Within 24 Hours / Same-Day',
    description: 'Superfast delivery via Pathao Riders & cargo vans. Guaranteed next-day doorstep delivery!'
  },
  {
    id: 'r2',
    name: 'Western Hills & Valleys',
    districts: ['Kaski (Pokhara)', 'Syangja', 'Baglung', 'Tanahun (Damauli)', 'Gorkha'],
    shippingFee: 150,
    deliveryEstimate: '1-2 Days',
    description: 'Dispatched through Micro Bus Cargo and regional courier hubs. Quick drop-off points at major bazaars.'
  },
  {
    id: 'r3',
    name: 'Terai Plains (Lowlands)',
    districts: ['Chitwan (Narayangarh)', 'Morang (Biratnagar)', 'Rupandehi (Butwal)', 'Jhapa', 'Dhanusha (Janakpur)'],
    shippingFee: 180,
    deliveryEstimate: '2-3 Days',
    description: 'Transported over national highways in robust cargo containers. Safely packed for the humid/warm climate.'
  },
  {
    id: 'r4',
    name: 'High Himalayan & Difficult Terrains',
    districts: ['Mustang (Jomsom)', 'Solukhumbu (Namche)', 'Manang', 'Humla', 'Dolpa'],
    shippingFee: 350,
    deliveryEstimate: '4-7 Days',
    description: 'Sent via 4WD Offroad mountain Jeeps and local porters/mule trails. Delivery depends strictly on mountain pass weather!'
  }
];

export const FESTIVALS_PLANNERS: FestivalEvent[] = [
  {
    id: 'fe1',
    name: 'Tihar Sel-Roti & Feast Builder',
    nepaliName: 'तिहार सेलरोटी पूजा र कोसेली प्याक',
    description: 'Tihar is around the corner! Get all authentic ingredients to fry delicious crispy Sel Rotis, worship goddess Laxmi, and prepare beautiful puja garlands in one click.',
    nepaliDescription: 'तिहारको उपलक्ष्यमा घरैमा मखमली र सयपत्री रङ्गका साथै रसिलो र कुरकुरा सेलरोटी बनाउन आवश्यक मुख्य सामग्रीहरूको प्याकेज।',
    bannerImage: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=1200', // beautiful indian/festive sweets and lights
    items: [
      { productId: 'p2', quantity: 1 }, // Local Ghee (1L)
      { productId: 'p1', quantity: 2 }, // Taichin Chiura (2kg)
      { productId: 'p10', quantity: 2 }, // Sayapatri Garlands (2 packs = 10 garlands)
      { productId: 'p11', quantity: 1 }  // Rope incense (1 pack)
    ]
  },
  {
    id: 'fe2',
    name: 'Daily Nepalese Dal-Bhat-Tarkari Diet',
    nepaliName: 'नेपाली दैनिक दाल-भात-तर्कारी खुराक',
    description: '"Dal Bhat Power, 24 Hour!" Stock up on daily staples: pure cow ghee to top on your steaming hot rice, premium beaten rice for afternoon lunch snack, and authentic timber for spicy tomato pickles.',
    nepaliDescription: '२४ घण्टा तागत दिने दाल भात पावर प्याक! भान्सामा दैनिक आवश्यक पर्ने चिउरा, गाईको घीउ, हिमाली कालो सिमी र मसालेदार स्वाद थप्ने टिमुरको सम्पूर्ण सेट।',
    bannerImage: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=1200', // organic grocery pile
    items: [
      { productId: 'p1', quantity: 3 }, // Beaten rice (3kg)
      { productId: 'p2', quantity: 1 }, // Cow Ghee (1L)
      { productId: 'p3', quantity: 2 }, // Mustang Simi (2kg)
      { productId: 'p6', quantity: 2 }  // Salyan Timur (2 packs)
    ]
  },
  {
    id: 'fe3',
    name: 'Dashain Greetings & Worship Kit',
    nepaliName: 'दशैं जमरा पूजा तथा विशेष आर्शिवाद किट',
    description: 'Prepare your home shrine (Pooja ghar) for Durga Puja. This pack includes the bronze brassware, pure incense, traditional Palpali Dhaka Topi to wear during receiving elders blessings (Tika), and fresh garlands.',
    nepaliDescription: 'विजयादशमीको पावन अवसरमा देवी भगवतीको पूजा गर्न र मान्यजनबाट टिका ग्रहण गर्दा लगाउन गौरवशाली राष्ट्रिय ढाका टोपी र पूजा थाली सेट।',
    bannerImage: 'https://images.unsplash.com/photo-1609137144813-911855e966ae?auto=format&fit=crop&q=80&w=1200', // puja brass lights or flowers
    items: [
      { productId: 'p5', quantity: 1 }, // Dhaka Topi (1 piece)
      { productId: 'p11', quantity: 2 }, // Lokta incense rope (2 packs)
      { productId: 'p12', quantity: 1 }, // Brass Pooja Set (1 piece)
      { productId: 'p10', quantity: 1 }  // Marigold Garland (1 pack = 5 wot)
    ]
  }
];

export const SAMPLE_REVIEWS: Record<string, Review[]> = {
  p1: [
    { id: 'r1', userName: 'Sabina Adhikari', rating: 5, comment: 'Hands down the crunchiest Chiura I have ever bought in Kathmandu. Best when eaten with roasted soybeans and warm tea!', nepaliComment: 'काठमाडौंमा पाइने मध्ये एकदमै उत्कृष्ट र कुरकुरा चिउरा रहेछ। भुटेको भटमास र चियासँग अति स्वादिलो!', date: '2026-05-20', avatarSeed: 'Sabina' },
    { id: 'r2', userName: 'Hari Prasad', rating: 4, comment: 'Good quality but slight delayed delivery by 2 hours. Value for money is solid.', nepaliComment: 'क्वालिटी राम्रो छ तर डेलिभरी दुई घण्टा ढिलो भयो। पैसा अनुसारको सन्तुष्टि पाइने।', date: '2026-05-18', avatarSeed: 'Hari' }
  ],
  p2: [
    { id: 'r3', userName: 'Prakash Shrestha', rating: 5, comment: 'Reminds me of my grandmas village in Dhankuta. Super aromatic ghee. Best to put on warm Dal Bhat.', nepaliComment: 'हाम्रो धनकुटाको गाउँमा हजुरआमाले बनाएको घिउ जस्तै सुगन्धित र स्वादिलो। तातो दाल भातमा हालेर खाँदा असाध्यै मीठो भयो!', date: '2026-05-28', avatarSeed: 'Prakash' },
    { id: 'r4', userName: 'Ganga Maya', rating: 5, comment: 'We used this cow ghee during satyanarayan pooja at home. The smell is divine and extremely pure.', nepaliComment: 'घरमा सत्यनारायण भगवानको पूजामा प्रयोग गर्यौं। एकदमै सुगन्धित र चोखो छ। फेरि अर्डर गर्नेछु।', date: '2026-05-22', avatarSeed: 'Ganga' }
  ],
  p3: [
    { id: 'r5', userName: 'Niranjan Lamichhane', rating: 5, comment: 'This Mustang Simi cooks extremely fast and the soup is dark, thick, and delicious. Nothing matches cold Kathmandu winters like cold simi soup!', nepaliComment: 'मुस्ताङको लोकल कालो सिमी चाँडै पाक्दो रहेछ। यसको बाक्लो झोलले जाडो याममा छुट्टै न्यानो स्वाद दिन्छ।', date: '2026-05-25', avatarSeed: 'Niranjan' }
  ],
  p4: [
    { id: 'r6', userName: 'Bipin BK', rating: 5, comment: 'Goldstar is indeed our national treasure. Wore this to hike Shivapuri, comfort was amazing and durable. Super cheap!', nepaliComment: 'गोल्डस्टार साच्चै नेपाली सान हो। शिवपुरी हाइकिङ्ग जाँदा लगाएर गएँ, निकै बलियो र आरामदायी लाग्यो। टिकिरहने जुत्ता।', date: '2026-05-27', avatarSeed: 'Bipin' }
  ],
  p5: [
    { id: 'r7', userName: 'Shyam Thapa', rating: 5, comment: 'Wore it for Tihar Bhai-Tika. Beautiful geometric Dhaka patterns. Made me feel proud to be Nepali!', nepaliComment: 'तिहारको भाइटीकामा लगाएको थिएँ, सबैले प्रशंसा गरे। ढाकाको बुट्टा निकै सफा र सुन्दर छ। नेपाली हुनुमा गर्व लाग्छ।', date: '2026-05-29', avatarSeed: 'Shyam' }
  ]
};
