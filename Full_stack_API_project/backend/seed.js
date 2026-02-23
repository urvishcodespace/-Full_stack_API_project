const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');

dotenv.config();

const products = [
    // NIKE - Men
    {
        name: 'Air Max Pulse',
        brand: 'Nike',
        price: 12999,
        description: 'The Nike Air Max Pulse mixes street style with a rugged look. Its wrapped midsole and vacuum-sealed accents make it look fresh.',
        category: 'Men',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 20,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'],
        rating: 4.5,
        numReviews: 45
    },
    {
        name: 'Air Force 1 \'07',
        brand: 'Nike',
        price: 10999,
        description: 'The radiance lives on with the b-ball original. Crossing hardwood comfort with off-court flair.',
        category: 'Men',
        sizes: ['7', '8', '9', '10', '11', '12'],
        stock: 40,
        images: ['https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800'],
        rating: 4.7,
        numReviews: 1205
    },
    {
        name: 'Dunk Low Retro',
        brand: 'Nike',
        price: 9999,
        description: 'Created for the hardwood but taken to the streets, the Nike Dunk Low Retro returns with crisp overlays.',
        category: 'Casual',
        sizes: ['6', '7', '8', '9', '10'],
        stock: 15,
        images: ['https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=800'],
        rating: 4.3,
        numReviews: 442
    },
    {
        name: 'Nike Vaporfly 3',
        brand: 'Nike',
        price: 22499,
        description: 'Catch them if you can. The Nike Vaporfly 3 is made for the seekers, the racers, the elevated pacers.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 10,
        images: ['https://images.unsplash.com/photo-1605408499391-63b8a61802b1?w=800'],
        rating: 4.9,
        numReviews: 150
    },

    // ADIDAS - Men / Casual
    {
        name: 'Ultraboost Light',
        brand: 'Adidas',
        price: 18999,
        description: 'Experience epic energy with the new Ultraboost Light, our lightest Ultraboost ever.',
        category: 'Men',
        sizes: ['8', '9', '10', '11', '12'],
        stock: 15,
        images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800'],
        rating: 4.8,
        numReviews: 89
    },
    {
        name: 'Samba OG',
        brand: 'Adidas',
        price: 9999,
        description: 'Born on the pitch, the Samba is a timeless icon of street style.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10'],
        stock: 30,
        images: ['https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800'],
        rating: 4.7,
        numReviews: 3200
    },
    {
        name: 'Gazelle Bold',
        brand: 'Adidas',
        price: 11999,
        description: 'Step into the 70s Archive. Three-layer platform for an elevated look.',
        category: 'Women',
        sizes: ['5', '6', '7', '8'],
        stock: 12,
        images: ['https://images.unsplash.com/photo-1589182337358-2cb63099350c?w=800'],
        rating: 4.6,
        numReviews: 120
    },

    // JORDAN
    {
        name: 'Jordan Retro 4',
        brand: 'Jordan',
        price: 21999,
        description: 'The Air Jordan 4 Retro delivers lightweight cushioning with a mesh-and-leather upper for iconic style.',
        category: 'Sports',
        sizes: ['9', '10', '11'],
        stock: 5,
        images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800'],
        rating: 4.9,
        numReviews: 230
    },
    {
        name: 'AJ 1 Lost & Found',
        brand: 'Jordan',
        price: 34999,
        description: 'Takes you back to the beginning of the Jordan era. High-end leather with a vintage distressed finish.',
        category: 'Luxury',
        sizes: ['8', '9', '10', '11'],
        stock: 4,
        images: ['https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=800'],
        rating: 5.0,
        numReviews: 540
    },

    // NEW BALANCE
    {
        name: 'NB 2002R Protection',
        brand: 'New Balance',
        price: 15999,
        description: 'The Protection Pack brings a rugged, layered aesthetic to a 2000s runner icon.',
        category: 'Casual',
        sizes: ['8', '9', '10', '11'],
        stock: 12,
        images: ['https://images.unsplash.com/photo-1539185441755-769473a23570?w=800'],
        rating: 4.8,
        numReviews: 88
    },
    {
        name: 'NB 550 White Grey',
        brand: 'New Balance',
        price: 11999,
        description: 'Reintroducing a basketball legend. The 550 is back for the streets.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10'],
        stock: 25,
        images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800'],
        rating: 4.6,
        numReviews: 210
    },

    // LUXURY
    {
        name: 'Gucci Basket High',
        brand: 'Gucci',
        price: 85999,
        description: 'The Gucci Basket is a high-top sneaker that references basketball shoes from the \'90s.',
        category: 'Luxury',
        sizes: ['7', '8', '9'],
        stock: 2,
        images: ['https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800'],
        rating: 4.9,
        numReviews: 14
    },
    {
        name: 'Balenciaga Track v2',
        brand: 'Balenciaga',
        price: 94999,
        description: 'Complex layered upper with mesh and nylon. High-end engineering for the feet.',
        category: 'Luxury',
        sizes: ['7', '8', '9', '10'],
        stock: 3,
        images: ['https://images.unsplash.com/photo-1512374382149-4332c6f17347?w=800'],
        rating: 4.7,
        numReviews: 31
    },
    {
        name: 'Prada Cloudbust',
        brand: 'Prada',
        price: 82999,
        description: 'Futuristic silhouette with a unique rubber sole. Made in Italy.',
        category: 'Luxury',
        sizes: ['7', '8', '9'],
        stock: 5,
        images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800'],
        rating: 4.8,
        numReviews: 19
    },

    // SPORTS / PERFORMANCE
    {
        name: 'Hoka Clifton 9',
        brand: 'Hoka',
        price: 14999,
        description: 'Maximum cushioning for daily miles. The Clifton 9 provides a smooth, soft ride.',
        category: 'Sports',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 20,
        images: ['https://images.unsplash.com/photo-1628149400202-76ae4c3a1c74?w=800'],
        rating: 4.8,
        numReviews: 340
    },
    {
        name: 'Asics Novablast 4',
        brand: 'Asics',
        price: 13999,
        description: 'Energize your run with a trampoline-inspired outsole and FF Blast foam.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 15,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'],
        rating: 4.7,
        numReviews: 92
    },

    // CASUAL / STREET
    {
        name: 'Vans Old Skool Pro',
        brand: 'Vans',
        price: 6499,
        description: 'The legendary side stripe. Classic skate construction with PopCush cushioning.',
        category: 'Casual',
        sizes: ['6', '7', '8', '9', '10', '11', '12'],
        stock: 50,
        images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800'],
        rating: 4.8,
        numReviews: 1400
    },
    {
        name: 'Chuck Taylor 70s High',
        brand: 'Converse',
        price: 5999,
        description: 'The 1970s Chuck features extra cushioning and thicker canvas.',
        category: 'Casual',
        sizes: ['6', '7', '8', '9', '10', '11'],
        stock: 60,
        images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800'],
        rating: 4.9,
        numReviews: 8900
    },

    // WOMEN SPECIFIC
    {
        name: 'Nike Air Max Bliss',
        brand: 'Nike',
        price: 11499,
        description: 'Elegant design meets high-impact air. Designed specifically for the female foot.',
        category: 'Women',
        sizes: ['5', '6', '7', '8'],
        stock: 25,
        images: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800'],
        rating: 4.5,
        numReviews: 67
    },
    {
        name: 'Adidas Forum Low Bold',
        brand: 'Adidas',
        price: 9499,
        description: 'The basketball icon redesigned with a chunky platform sole for lifestyle wear.',
        category: 'Women',
        sizes: ['5', '6', '7', '8'],
        stock: 20,
        images: ['https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800'],
        rating: 4.6,
        numReviews: 42
    },

    // REEBOK
    {
        name: 'Reebok Club C 85',
        brand: 'Reebok',
        price: 7499,
        description: 'A court classic. Minimalist design with soft leather upper.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 35,
        images: ['https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800'],
        rating: 4.7,
        numReviews: 1100
    },

    // PUMA
    {
        name: 'Puma RS-X Efekt',
        brand: 'Puma',
        price: 10999,
        description: 'The RS-X is back. Featuring a bulky silhouette with future-retro design elements.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10'],
        stock: 18,
        images: ['https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800'],
        rating: 4.5,
        numReviews: 56
    },

    // ADDITIONAL VARIATIONS
    {
        name: 'Yeezy Slide Pure',
        brand: 'Yeezy',
        price: 12999,
        description: 'Injected EVA foam for lightweight durability. The ultimate in comfort.',
        category: 'Casual',
        sizes: ['5', '6', '7', '8', '9', '10', '11', '12'],
        stock: 10,
        images: ['https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=800'],
        rating: 4.2,
        numReviews: 240
    },
    {
        name: 'Off-White x Nike Dunk',
        brand: 'Nike',
        price: 45999,
        description: 'The Virgil Abloh collaboration. Featuring deconstructed elements and zip-tie.',
        category: 'Luxury',
        sizes: ['8', '9', '10'],
        stock: 2,
        images: ['https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800'],
        rating: 5.0,
        numReviews: 89
    },
    {
        name: 'Rick Owens Ramones',
        brand: 'Rick Owens',
        price: 72999,
        description: 'The iconic high-top canvas sneaker from the master of dark avant-garde.',
        category: 'Luxury',
        sizes: ['7', '8', '9', '10'],
        stock: 3,
        images: ['https://images.unsplash.com/photo-1512374382149-4332c6f17347?w=800'],
        rating: 4.9,
        numReviews: 45
    },
    {
        name: 'Salomon XT-6',
        brand: 'Salomon',
        price: 16999,
        description: 'A trail running icon trusted by world-class athletes. Now a street staple.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 15,
        images: ['https://images.unsplash.com/photo-1628149400202-76ae4c3a1c74?w=800'],
        rating: 4.8,
        numReviews: 120
    },
    {
        name: 'Air Max Plus TN',
        brand: 'Nike',
        price: 14999,
        description: 'Tuned Air technology. Aggressive design inspired by palm trees.',
        category: 'Men',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 25,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'],
        rating: 4.7,
        numReviews: 670
    },
    {
        name: 'Sacai x Nike LDWaffle',
        brand: 'Nike',
        price: 38999,
        description: 'Double tongue, double swoosh, double laces. A layered masterpiece.',
        category: 'Luxury',
        sizes: ['8', '9', '10'],
        stock: 2,
        images: ['https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=800'],
        rating: 4.9,
        numReviews: 56
    },
    {
        name: 'New Balance 1906R',
        brand: 'New Balance',
        price: 14499,
        description: 'N-ergy outsole for shock absorption. Tech-inspired aesthetic.',
        category: 'Casual',
        sizes: ['8', '9', '10', '11'],
        stock: 14,
        images: ['https://images.unsplash.com/photo-1539185441755-769473a23570?w=800'],
        rating: 4.7,
        numReviews: 34
    },
    {
        name: 'Yeezy Boost 700 V1',
        brand: 'Yeezy',
        price: 28999,
        description: 'The Wave Runner. The shoe that defined the dad shoe trend.',
        category: 'Luxury',
        sizes: ['8', '9', '10'],
        stock: 3,
        images: ['https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=800'],
        rating: 4.9,
        numReviews: 420
    },
    {
        name: 'Saucony Triumph 21',
        brand: 'Saucony',
        price: 12999,
        description: 'Premium cushioning for those who want a plush feel every step.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 10,
        images: ['https://images.unsplash.com/photo-1628149400202-76ae4c3a1c74?w=800'],
        rating: 4.8,
        numReviews: 28
    },
    {
        name: 'Asics Gel-Lyte III',
        brand: 'Asics',
        price: 9999,
        description: 'Split tongue comfort. A classic runner silhouette from the 90s.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10'],
        stock: 20,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'],
        rating: 4.6,
        numReviews: 145
    },
    {
        name: 'Mizuno Wave Rider 27',
        brand: 'Mizuno',
        price: 11999,
        description: 'Propulsive energy for a smooth forward motion.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 8,
        images: ['https://images.unsplash.com/photo-1628149400202-76ae4c3a1c74?w=800'],
        rating: 4.7,
        numReviews: 12
    },
    {
        name: 'Dr. Martens 1461',
        brand: 'Dr. Martens',
        price: 13999,
        description: 'Iconic 3-eye shoe. Polished smooth leather with yellow stitching.',
        category: 'Casual',
        sizes: ['6', '7', '8', '9', '10', '11'],
        stock: 12,
        images: ['https://images.unsplash.com/photo-1512374382149-4332c6f17347?w=800'],
        rating: 4.5,
        numReviews: 890
    },
    {
        name: 'Alexander McQueen Oversized',
        brand: 'Alexander McQueen',
        price: 42999,
        description: 'Smooth white leather sneaker with a chunky rubber sole. Signature logo.',
        category: 'Luxury',
        sizes: ['5', '6', '7', '8', '9', '10', '11'],
        stock: 5,
        images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800'],
        rating: 4.7,
        numReviews: 230
    },
    {
        name: 'Nike Air Max Scorpion',
        brand: 'Nike',
        price: 21999,
        description: 'Engineered for the future. The most Air ever in a Nike shoe.',
        category: 'Men',
        sizes: ['8', '9', '10', '11'],
        stock: 6,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'],
        rating: 4.4,
        numReviews: 18
    },
    {
        name: 'Adidas Terrex Free Hiker',
        brand: 'Adidas',
        price: 17999,
        description: 'Boost cushioning for long-range comfort in the great outdoors.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 9,
        images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800'],
        rating: 4.8,
        numReviews: 72
    },
    {
        name: 'Jordan 1 High Royal',
        brand: 'Jordan',
        price: 18999,
        description: 'A touch of royalty. High-end materials in a classic colorway.',
        category: 'Men',
        sizes: ['8', '9', '10', '11'],
        stock: 10,
        images: ['https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=800'],
        rating: 4.9,
        numReviews: 120
    },
    {
        name: 'Vans Sk8-Hi MTE',
        brand: 'Vans',
        price: 8999,
        description: 'Weather-resistant construction for the coldest months.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 22,
        images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800'],
        rating: 4.6,
        numReviews: 88
    },
    {
        name: 'Puma Suede Classic',
        brand: 'Puma',
        price: 6499,
        description: 'The OG street shoe. Timeless suede with contrast formstrip.',
        category: 'Casual',
        sizes: ['6', '7', '8', '9', '10', '11'],
        stock: 40,
        images: ['https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800'],
        rating: 4.7,
        numReviews: 2310
    },
    {
        name: 'New Balance 990v6',
        brand: 'New Balance',
        price: 19999,
        description: 'Made in the USA. The ultimate in comfort and craftsmanship.',
        category: 'Men',
        sizes: ['8', '9', '10', '11'],
        stock: 6,
        images: ['https://images.unsplash.com/photo-1539185441755-769473a23570?w=800'],
        rating: 4.9,
        numReviews: 54
    },
    {
        name: 'Adidas Gazelle Indoor',
        brand: 'Adidas',
        price: 9999,
        description: 'Vibrant colors with a translucent gum rubber outsole.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10'],
        stock: 15,
        images: ['https://images.unsplash.com/photo-1589182337358-2cb63099350c?w=800'],
        rating: 4.7,
        numReviews: 67
    },
    {
        name: 'On Cloudsurfer',
        brand: 'On Running',
        price: 14999,
        description: 'Computer-optimized cushioning for an effortless ride.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 12,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'],
        rating: 4.8,
        numReviews: 29
    },
    {
        name: 'Nike Pegasus Turbo',
        brand: 'Nike',
        price: 13999,
        description: 'Sustainable speed. Made with recycled scrap material from our elite racers.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 10,
        images: ['https://images.unsplash.com/photo-1605408499391-63b8a61802b1?w=800'],
        rating: 4.5,
        numReviews: 31
    },
    {
        name: 'Converse One Star',
        brand: 'Converse',
        price: 5499,
        description: 'A low-cut classic with a single star on the side panels.',
        category: 'Casual',
        sizes: ['6', '7', '8', '9', '10', '11'],
        stock: 25,
        images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800'],
        rating: 4.7,
        numReviews: 432
    },
    // Additional Nike Products
    {
        name: 'Nike Blazer Mid \'77',
        brand: 'Nike',
        price: 8999,
        description: 'The Nike Blazer Mid \'77 delivers a classic look with modern comfort.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 30,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'],
        rating: 4.6,
        numReviews: 890
    },
    {
        name: 'Nike React Infinity Run',
        brand: 'Nike',
        price: 15999,
        description: 'Designed to help reduce injury and keep you running.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 18,
        images: ['https://images.unsplash.com/photo-1605408499391-63b8a61802b1?w=800'],
        rating: 4.7,
        numReviews: 234
    },
    {
        name: 'Nike Cortez Classic',
        brand: 'Nike',
        price: 7999,
        description: 'The shoe that started it all. A timeless classic.',
        category: 'Casual',
        sizes: ['6', '7', '8', '9', '10', '11'],
        stock: 45,
        images: ['https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=800'],
        rating: 4.8,
        numReviews: 1200
    },
    {
        name: 'Nike ZoomX Vaporfly Next%',
        brand: 'Nike',
        price: 24999,
        description: 'Built for speed. The ultimate racing shoe for elite runners.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 8,
        images: ['https://images.unsplash.com/photo-1605408499391-63b8a61802b1?w=800'],
        rating: 4.9,
        numReviews: 156
    },
    {
        name: 'Nike SB Dunk Low',
        brand: 'Nike',
        price: 11999,
        description: 'Skateboarding heritage meets street style.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 22,
        images: ['https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=800'],
        rating: 4.7,
        numReviews: 567
    },
    // Additional Adidas Products
    {
        name: 'Adidas Stan Smith',
        brand: 'Adidas',
        price: 7999,
        description: 'The original tennis shoe. Clean, simple, timeless.',
        category: 'Casual',
        sizes: ['6', '7', '8', '9', '10', '11', '12'],
        stock: 60,
        images: ['https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800'],
        rating: 4.8,
        numReviews: 3400
    },
    {
        name: 'Adidas NMD R1',
        brand: 'Adidas',
        price: 13999,
        description: 'Boost cushioning meets modern street style.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 28,
        images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800'],
        rating: 4.6,
        numReviews: 890
    },
    {
        name: 'Adidas Superstar',
        brand: 'Adidas',
        price: 8999,
        description: 'The shell toe that started a movement.',
        category: 'Casual',
        sizes: ['6', '7', '8', '9', '10', '11', '12'],
        stock: 50,
        images: ['https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800'],
        rating: 4.7,
        numReviews: 2100
    },
    {
        name: 'Adidas Yeezy Boost 350 V2',
        brand: 'Yeezy',
        price: 24999,
        description: 'The most comfortable shoe in the world. Primeknit upper with Boost midsole.',
        category: 'Luxury',
        sizes: ['8', '9', '10', '11'],
        stock: 5,
        images: ['https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=800'],
        rating: 4.9,
        numReviews: 1200
    },
    {
        name: 'Adidas Originals Forum',
        brand: 'Adidas',
        price: 10999,
        description: 'Basketball heritage meets modern lifestyle.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 32,
        images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800'],
        rating: 4.5,
        numReviews: 456
    },
    // Additional Jordan Products
    {
        name: 'Jordan 1 Low',
        brand: 'Jordan',
        price: 9999,
        description: 'The low-top version of the iconic Air Jordan 1.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 35,
        images: ['https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=800'],
        rating: 4.7,
        numReviews: 678
    },
    {
        name: 'Jordan 3 Retro',
        brand: 'Jordan',
        price: 19999,
        description: 'The first Air Jordan designed by Tinker Hatfield.',
        category: 'Men',
        sizes: ['8', '9', '10', '11'],
        stock: 12,
        images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800'],
        rating: 4.8,
        numReviews: 345
    },
    {
        name: 'Jordan 11 Concord',
        brand: 'Jordan',
        price: 22999,
        description: 'The shoe that defined an era. Patent leather perfection.',
        category: 'Men',
        sizes: ['8', '9', '10', '11'],
        stock: 8,
        images: ['https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=800'],
        rating: 4.9,
        numReviews: 567
    },
    {
        name: 'Jordan 5 Retro',
        brand: 'Jordan',
        price: 18999,
        description: 'Inspired by World War II fighter planes.',
        category: 'Men',
        sizes: ['8', '9', '10', '11'],
        stock: 10,
        images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800'],
        rating: 4.7,
        numReviews: 234
    },
    // Additional New Balance Products
    {
        name: 'New Balance 327',
        brand: 'New Balance',
        price: 9999,
        description: 'Retro runner with a modern twist.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 40,
        images: ['https://images.unsplash.com/photo-1539185441755-769473a23570?w=800'],
        rating: 4.6,
        numReviews: 567
    },
    {
        name: 'New Balance 574',
        brand: 'New Balance',
        price: 8999,
        description: 'The classic that never goes out of style.',
        category: 'Casual',
        sizes: ['6', '7', '8', '9', '10', '11'],
        stock: 55,
        images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800'],
        rating: 4.7,
        numReviews: 1200
    },
    {
        name: 'New Balance 993',
        brand: 'New Balance',
        price: 17999,
        description: 'Made in USA. Premium craftsmanship and comfort.',
        category: 'Men',
        sizes: ['8', '9', '10', '11'],
        stock: 15,
        images: ['https://images.unsplash.com/photo-1539185441755-769473a23570?w=800'],
        rating: 4.8,
        numReviews: 234
    },
    {
        name: 'New Balance 1080v13',
        brand: 'New Balance',
        price: 15999,
        description: 'Maximum cushioning for long-distance comfort.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 20,
        images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800'],
        rating: 4.7,
        numReviews: 89
    },
    // Additional Vans Products
    {
        name: 'Vans Authentic',
        brand: 'Vans',
        price: 4999,
        description: 'The original Vans. Simple, classic, timeless.',
        category: 'Casual',
        sizes: ['6', '7', '8', '9', '10', '11', '12'],
        stock: 70,
        images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800'],
        rating: 4.8,
        numReviews: 2300
    },
    {
        name: 'Vans Era',
        brand: 'Vans',
        price: 5499,
        description: 'The Era introduced padded collars for better fit and comfort.',
        category: 'Casual',
        sizes: ['6', '7', '8', '9', '10', '11'],
        stock: 55,
        images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800'],
        rating: 4.7,
        numReviews: 1500
    },
    {
        name: 'Vans Slip-On',
        brand: 'Vans',
        price: 5999,
        description: 'Easy on, easy off. The ultimate convenience shoe.',
        category: 'Casual',
        sizes: ['6', '7', '8', '9', '10', '11'],
        stock: 60,
        images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800'],
        rating: 4.6,
        numReviews: 1800
    },
    // Additional Converse Products
    {
        name: 'Converse Chuck Taylor All Star',
        brand: 'Converse',
        price: 4999,
        description: 'The original basketball shoe. Now a cultural icon.',
        category: 'Casual',
        sizes: ['6', '7', '8', '9', '10', '11', '12'],
        stock: 80,
        images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800'],
        rating: 4.8,
        numReviews: 5600
    },
    {
        name: 'Converse Run Star Motion',
        brand: 'Converse',
        price: 8999,
        description: 'Platform sole meets classic Chuck design.',
        category: 'Women',
        sizes: ['5', '6', '7', '8'],
        stock: 30,
        images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800'],
        rating: 4.6,
        numReviews: 234
    },
    // Additional Puma Products
    {
        name: 'Puma Speedcat',
        brand: 'Puma',
        price: 7999,
        description: 'Racing-inspired design for the streets.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 35,
        images: ['https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800'],
        rating: 4.5,
        numReviews: 456
    },
    {
        name: 'Puma Future Z',
        brand: 'Puma',
        price: 12999,
        description: 'Adaptive compression band for dynamic fit.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 18,
        images: ['https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800'],
        rating: 4.7,
        numReviews: 123
    },
    {
        name: 'Puma Thunder',
        brand: 'Puma',
        price: 11999,
        description: 'Chunky retro runner with modern comfort.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10'],
        stock: 25,
        images: ['https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800'],
        rating: 4.6,
        numReviews: 345
    },
    // Additional Reebok Products
    {
        name: 'Reebok Classic Leather',
        brand: 'Reebok',
        price: 6999,
        description: 'The original fitness shoe. Now a lifestyle staple.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 45,
        images: ['https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800'],
        rating: 4.7,
        numReviews: 890
    },
    {
        name: 'Reebok Pump Omni Zone',
        brand: 'Reebok',
        price: 12999,
        description: 'The original Pump technology. Custom fit at your fingertips.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 12,
        images: ['https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800'],
        rating: 4.8,
        numReviews: 156
    },
    {
        name: 'Reebok Nano X3',
        brand: 'Reebok',
        price: 13999,
        description: 'Built for CrossFit. Maximum stability and support.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 20,
        images: ['https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800'],
        rating: 4.6,
        numReviews: 234
    },
    // Additional Asics Products
    {
        name: 'Asics Gel-Kayano 30',
        brand: 'Asics',
        price: 16999,
        description: 'Maximum stability for overpronators. 30 years of innovation.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 15,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'],
        rating: 4.8,
        numReviews: 567
    },
    {
        name: 'Asics Gel-Nimbus 25',
        brand: 'Asics',
        price: 14999,
        description: 'Premium cushioning for neutral runners.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 18,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'],
        rating: 4.7,
        numReviews: 345
    },
    {
        name: 'Asics Gel-Lyte V',
        brand: 'Asics',
        price: 10999,
        description: 'Split tongue design. A 90s classic reimagined.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10'],
        stock: 28,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'],
        rating: 4.6,
        numReviews: 456
    },
    // Additional Luxury Products
    {
        name: 'Dior B30',
        brand: 'Dior',
        price: 99999,
        description: 'High-end luxury sneaker with technical mesh and leather.',
        category: 'Luxury',
        sizes: ['7', '8', '9', '10'],
        stock: 2,
        images: ['https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800'],
        rating: 4.9,
        numReviews: 45
    },
    {
        name: 'Louis Vuitton Trainer',
        brand: 'Louis Vuitton',
        price: 89999,
        description: 'Monogram canvas with premium leather accents.',
        category: 'Luxury',
        sizes: ['7', '8', '9', '10'],
        stock: 3,
        images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800'],
        rating: 4.8,
        numReviews: 32
    },
    {
        name: 'Common Projects Achilles',
        brand: 'Common Projects',
        price: 44999,
        description: 'Minimalist Italian craftsmanship. The perfect white sneaker.',
        category: 'Luxury',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 8,
        images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800'],
        rating: 4.9,
        numReviews: 234
    },
    {
        name: 'Golden Goose Superstar',
        brand: 'Golden Goose',
        price: 54999,
        description: 'Hand-distressed Italian leather. Each pair is unique.',
        category: 'Luxury',
        sizes: ['7', '8', '9', '10'],
        stock: 4,
        images: ['https://images.unsplash.com/photo-1512374382149-4332c6f17347?w=800'],
        rating: 4.7,
        numReviews: 89
    },
    // Additional Sports Products
    {
        name: 'Brooks Ghost 15',
        brand: 'Brooks',
        price: 12999,
        description: 'Smooth ride with DNA Loft cushioning.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 22,
        images: ['https://images.unsplash.com/photo-1628149400202-76ae4c3a1c74?w=800'],
        rating: 4.7,
        numReviews: 456
    },
    {
        name: 'Under Armour HOVR Phantom',
        brand: 'Under Armour',
        price: 11999,
        description: 'Energy return technology for a responsive feel.',
        category: 'Sports',
        sizes: ['8', '9', '10', '11'],
        stock: 16,
        images: ['https://images.unsplash.com/photo-1628149400202-76ae4c3a1c74?w=800'],
        rating: 4.6,
        numReviews: 234
    },
    {
        name: 'Skechers Max Cushioning Elite',
        brand: 'Skechers',
        price: 9999,
        description: 'Maximum comfort for all-day wear.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 30,
        images: ['https://images.unsplash.com/photo-1628149400202-76ae4c3a1c74?w=800'],
        rating: 4.5,
        numReviews: 567
    },
    // Additional Women Products
    {
        name: 'Nike Air Max 270',
        brand: 'Nike',
        price: 12499,
        description: 'The biggest Air unit in Nike history. Bold style for women.',
        category: 'Women',
        sizes: ['5', '6', '7', '8'],
        stock: 28,
        images: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800'],
        rating: 4.6,
        numReviews: 345
    },
    {
        name: 'Adidas Ultraboost 22',
        brand: 'Adidas',
        price: 17999,
        description: 'Engineered specifically for the female foot.',
        category: 'Women',
        sizes: ['5', '6', '7', '8'],
        stock: 20,
        images: ['https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800'],
        rating: 4.7,
        numReviews: 234
    },
    {
        name: 'New Balance 327 Women',
        brand: 'New Balance',
        price: 9499,
        description: 'Retro runner in women\'s sizing with vibrant colorways.',
        category: 'Women',
        sizes: ['5', '6', '7', '8'],
        stock: 35,
        images: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800'],
        rating: 4.6,
        numReviews: 189
    },
    {
        name: 'Vans Old Skool Women',
        brand: 'Vans',
        price: 5999,
        description: 'The classic side stripe in women\'s sizes.',
        category: 'Women',
        sizes: ['5', '6', '7', '8'],
        stock: 50,
        images: ['https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800'],
        rating: 4.7,
        numReviews: 456
    },
    // More Nike Variations
    {
        name: 'Nike Air Max 90',
        brand: 'Nike',
        price: 11999,
        description: 'The icon that started it all. Visible Air technology.',
        category: 'Men',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 40,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'],
        rating: 4.8,
        numReviews: 2100
    },
    {
        name: 'Nike Air Max 97',
        brand: 'Nike',
        price: 14999,
        description: 'Inspired by Japanese bullet trains. Full-length Air unit.',
        category: 'Men',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 25,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'],
        rating: 4.7,
        numReviews: 890
    },
    {
        name: 'Nike Air Presto',
        brand: 'Nike',
        price: 9999,
        description: 'Sock-like fit with Tuned Air cushioning.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 35,
        images: ['https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=800'],
        rating: 4.6,
        numReviews: 567
    },
    {
        name: 'Nike Air Max 1',
        brand: 'Nike',
        price: 10999,
        description: 'The original Air Max. Designed by Tinker Hatfield.',
        category: 'Men',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 30,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'],
        rating: 4.8,
        numReviews: 1200
    },
    // More Adidas Variations
    {
        name: 'Adidas ZX 8000',
        brand: 'Adidas',
        price: 11999,
        description: 'Retro runner with modern Boost technology.',
        category: 'Casual',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 28,
        images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800'],
        rating: 4.6,
        numReviews: 345
    },
    {
        name: 'Adidas Yeezy Foam Runner',
        brand: 'Yeezy',
        price: 14999,
        description: 'Algae-based foam. The future of footwear.',
        category: 'Luxury',
        sizes: ['7', '8', '9', '10', '11'],
        stock: 6,
        images: ['https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=800'],
        rating: 4.5,
        numReviews: 234
    },
    {
        name: 'Adidas Yeezy 500',
        brand: 'Yeezy',
        price: 19999,
        description: 'Chunky dad shoe aesthetic with AdiPRENE cushioning.',
        category: 'Luxury',
        sizes: ['8', '9', '10', '11'],
        stock: 4,
        images: ['https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=800'],
        rating: 4.7,
        numReviews: 189
    }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        await Product.deleteMany();
        await User.deleteMany();

        await Product.insertMany(products);

        await User.create({
            name: 'Admin User',
            email: 'admin@stepstyle.com',
            password: 'password123',
            role: 'admin'
        });

        console.log(`Data Seeded Successfully with ${products.length} Products!`);
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedData();
