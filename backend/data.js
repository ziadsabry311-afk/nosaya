const partners = [
  {
    name: 'Smash House Grill',
    category: 'restaurants',
    tag: 'Burgers & Fries',
    rating: 4.9,
    deliveryTime: '20–30 min',
    deliveryFee: 15,
    description:
      'Hand-smashed aged beef patties seared on a blazing flat-top grill, served on toasted brioche buns with house pickles and crispy skin-on fries.',
    address: '14 Fawzy Moaz St, Smouha, Alexandria',
    img: 'images/watermarked_img_5563143827673391890.jpg',
    items: [
      {
        name: 'Double Smash Cheddar Burger',
        desc: 'Brioche bun, aged cheddar, house sauce & crispy fries',
        price: 245,
        img: 'images/watermarked_img_5563143827673391890.jpg'
      },
      {
        name: 'Truffle Mushroom Melt',
        desc: 'Caramelized onions, Swiss cheese & garlic aioli',
        price: 270,
        img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Crispy Chicken Nashville',
        desc: 'Spicy glazed chicken breast, coleslaw & pickles',
        price: 215,
        img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Loaded Cheese Fries',
        desc: 'Crispy fries topped with warm cheddar sauce & beef bacon bits',
        price: 110,
        img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  {
    name: 'FreshMart Groceries',
    category: 'groceries',
    tag: 'Supermarket',
    rating: 4.8,
    deliveryTime: '15–25 min',
    deliveryFee: 10,
    description:
      'Neighborhood express supermarket stocking farm-fresh produce, artisan bakery loaves, dairy staples, and everyday pantry essentials.',
    address: '82 El Horreya Rd, Rushdy, Alexandria',
    img: 'images/watermarked_img_12092682456555022923.jpg',
    items: [
      {
        name: 'Organic Produce & Bread Bundle',
        desc: 'Sourdough loaf, vine tomatoes, greens & fresh fruit',
        price: 320,
        img: 'images/watermarked_img_12092682456555022923.jpg'
      },
      {
        name: 'Breakfast Dairy Pack',
        desc: 'Free-range eggs, fresh milk & artisan butter',
        price: 185,
        img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Fresh Juice & Fruit Box',
        desc: 'Cold-pressed orange juice with seasonal strawberries & bananas',
        price: 210,
        img: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Artisan Cheese & Olive Tray',
        desc: 'Aged gouda, feta, kalamata olives & crackers',
        price: 295,
        img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  {
    name: 'Napoli Wood-Fired',
    category: 'pizza',
    tag: 'Italian Pizza',
    rating: 4.9,
    deliveryTime: '25–35 min',
    deliveryFee: 20,
    description:
      'Authentic Neapolitan sourdough pizzas fermented for 48 hours and baked in a 450°C oak-fired brick oven with San Marzano tomatoes.',
    address: '5 Syria St, Roushdy, Alexandria',
    img: 'images/watermarked_img_13286372136986940647.jpg',
    items: [
      {
        name: 'Classic Margherita DOC',
        desc: 'San Marzano tomatoes, fior di latte & fresh basil',
        price: 230,
        img: 'images/watermarked_img_13286372136986940647.jpg'
      },
      {
        name: 'Pepperoni Hot Honey',
        desc: 'Crispy beef pepperoni, mozzarella & chili honey',
        price: 275,
        img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Quattro Formaggi Bianca',
        desc: 'Mozzarella, gorgonzola, parmesan & smoked provolone',
        price: 290,
        img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Tiramisu Cup',
        desc: 'Espresso-soaked ladyfingers with mascarpone cream',
        price: 130,
        img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  {
    name: 'Kyoto Slate Sushi',
    category: 'sushi',
    tag: 'Japanese',
    rating: 4.7,
    deliveryTime: '30–40 min',
    deliveryFee: 25,
    description:
      'Modern Japanese kitchen crafting precision nigiri, signature maki rolls, and warm ramen bowls using daily-delivered fresh seafood.',
    address: '219 Corniche Rd, Stanley, Alexandria',
    img: 'images/watermarked_img_15854756210919395023.jpg',
    items: [
      {
        name: 'Salmon & California Combo (12 pcs)',
        desc: '4 salmon nigiri, 8 California maki, ginger & wasabi',
        price: 390,
        img: 'images/watermarked_img_15854756210919395023.jpg'
      },
      {
        name: 'Crispy Spicy Tuna Roll',
        desc: '8 pcs with sesame, avocado & spicy mayo',
        price: 260,
        img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Shrimp Tempura Uramaki',
        desc: '8 pcs crispy shrimp, avocado, teriyaki glaze & tobiko',
        price: 310,
        img: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Spicy Miso Ramen',
        desc: 'Rich miso broth, noodles, soft egg, corn & scallions',
        price: 285,
        img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  {
    name: 'Roast & Crumb Bakery',
    category: 'coffee',
    tag: 'Coffee & Pastry',
    rating: 4.9,
    deliveryTime: '15–20 min',
    deliveryFee: 0,
    description:
      'Small-batch specialty coffee roastery paired with French-butter laminated croissants, danishes, and warm morning loaves.',
    address: '31 Kafr Abdou St, Alexandria',
    img: 'images/watermarked_img_8572603571648149714.jpg',
    items: [
      {
        name: 'Flat White & Butter Croissant',
        desc: 'Double-shot specialty espresso with warm flaky croissant',
        price: 145,
        img: 'images/watermarked_img_8572603571648149714.jpg'
      },
      {
        name: 'Iced Spanish Latte',
        desc: 'Rich espresso over cold milk and condensed cream',
        price: 115,
        img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Pistachio Pain au Chocolat',
        desc: 'Crispy pastry filled with dark chocolate & roasted pistachio cream',
        price: 135,
        img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'San Sebastian Cheesecake',
        desc: 'Caramelized Basque cheesecake slice with warm chocolate sauce',
        price: 175,
        img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  {
    name: 'نصاية Feast Hub',
    category: 'restaurants',
    tag: 'Group Meals',
    rating: 4.8,
    deliveryTime: '25–35 min',
    deliveryFee: 0,
    description:
      'Curated sharing boxes and family combos uniting Alexandria’s favorite burgers, pizzas, and sides in one fast delivery.',
    address: '102 Victor Emmanuel Sq, Smouha, Alexandria',
    img: 'images/watermarked_img_590108393723704665.jpg',
    items: [
      {
        name: 'Weekend Sharing Box',
        desc: '2 smash burgers, 1 margherita pizza & fresh sides',
        price: 620,
        img: 'images/watermarked_img_590108393723704665.jpg'
      },
      {
        name: 'Family Pizza & Salad Deal',
        desc: '2 artisan pizzas with garden salad & drinks',
        price: 495,
        img: 'images/watermarked_img_13286372136986940647.jpg'
      },
      {
        name: 'Party Wings & Tenders Bucket',
        desc: '20 pcs crispy chicken tenders & buffalo wings with 4 dips',
        price: 440,
        img: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  {
    name: 'Bahary Grill & Seafood',
    category: 'restaurants',
    tag: 'Egyptian Grill',
    rating: 4.8,
    deliveryTime: '30–40 min',
    deliveryFee: 18,
    description:
      'Charcoal-grilled Mediterranean seafood and classic Alexandrian mixed grill platters served with tahini, baladi bread, and sayadeya rice.',
    address: '18 El Geish Rd, Bahary, Alexandria',
    img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
    items: [
      {
        name: 'Alexandrian Mixed Grill Platter',
        desc: 'Kofta, shish tawook, charcoal kebab, rice & tahini',
        price: 380,
        img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Grilled Sea Bass Meal',
        desc: 'Whole herb-marinated sea bass with sayadeya rice & salad',
        price: 420,
        img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Crispy Fried Calamari & Shrimp',
        desc: 'Golden seafood basket with tartar sauce & lemon wedges',
        price: 350,
        img: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  {
    name: 'Green Basket Market',
    category: 'groceries',
    tag: 'Organic & Pantry',
    rating: 4.7,
    deliveryTime: '20–30 min',
    deliveryFee: 0,
    description:
      'Eco-conscious grocery store delivering hydroponic greens, imported cheeses, nuts, and zero-preservative snacks.',
    address: '45 Abdel Salam Aref, Zizinia, Alexandria',
    img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
    items: [
      {
        name: 'Mediterranean Mezze Box',
        desc: 'Hummus, baba ghanoush, labneh, olives & pita chips',
        price: 240,
        img: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Weekly Veggie & Herb Crate',
        desc: '3 kg assorted seasonal vegetables & fresh kitchen herbs',
        price: 265,
        img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Roasted Nuts & Honey Jar',
        desc: 'Almonds, cashews, pistachios & mountain wildflower honey',
        price: 310,
        img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  {
    name: 'Roma Slice & Pasta',
    category: 'pizza',
    tag: 'Roman Pizza',
    rating: 4.6,
    deliveryTime: '25–35 min',
    deliveryFee: 15,
    description:
      'Crispy rectangular Roman-style pizza al taglio alongside slow-simmered fresh pasta dishes and garlic knots.',
    address: '77 Fouad St, Attarin, Alexandria',
    img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=80',
    items: [
      {
        name: 'Penne Arrabbiata & Garlic Knots',
        desc: 'Spicy San Marzano chili sauce with parmesan & 4 garlic knots',
        price: 195,
        img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'BBQ Chicken Roman Slice Box',
        desc: 'Crispy Roman crust with smoked chicken, red onion & mozzarella',
        price: 255,
        img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Fettuccine Alfredo Chicken',
        desc: 'Creamy parmesan sauce, grilled chicken breast & herbs',
        price: 240,
        img: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  {
    name: 'Seoul & Tokyo Express',
    category: 'sushi',
    tag: 'Asian Bowls',
    rating: 4.8,
    deliveryTime: '25–35 min',
    deliveryFee: 20,
    description:
      'Fast-casual Asian kitchen specializing in poke bowls, crispy Korean fried chicken bao, and spicy miso ramen.',
    address: '12 Abd El Hamid El Abbady, Gleem, Alexandria',
    img: 'images/food_poke_bowl.jpg',
    items: [
      {
        name: 'Salmon Poke Bowl',
        desc: 'Sushi rice, marinated salmon, edamame, avocado & sesame',
        price: 340,
        img: 'images/food_poke_bowl.jpg'
      },
      {
        name: 'Korean Crispy Chicken Bao (2 pcs)',
        desc: 'Steamed fluffy bao buns, gochujang glaze & pickled slaw',
        price: 215,
        img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Beef Teriyaki Bento Box',
        desc: 'Glazed beef strips, steamed rice, spring rolls & edamame',
        price: 325,
        img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  {
    name: 'Stanley Brew & Waffle',
    category: 'coffee',
    tag: 'Specialty Coffee',
    rating: 4.7,
    deliveryTime: '15–25 min',
    deliveryFee: 12,
    description:
      'Seafront espresso bar crafting cold brews, matcha lattes, and Belgian Liege waffles topped with fresh berries.',
    address: '3 Corniche Rd, Stanley Bay, Alexandria',
    img: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=600&q=80',
    items: [
      {
        name: 'Belgian Berry Waffle',
        desc: 'Pearl-sugar waffle with whipped mascarpone & strawberries',
        price: 165,
        img: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Iced Matcha Oat Latte',
        desc: 'Ceremonial grade matcha whisked over chilled oat milk',
        price: 140,
        img: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Lotus Biscoff Pancakes',
        desc: 'Fluffy 3-stack pancakes with warm Lotus spread & banana',
        price: 185,
        img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  {
    name: 'Koshary & Falafel El Corniche',
    category: 'restaurants',
    tag: 'Local Favorites',
    rating: 4.9,
    deliveryTime: '15–20 min',
    deliveryFee: 5,
    description:
      'Beloved Alexandria comfort food spot serving crispy taameya wraps, classic koshary bowls, and hot lentil soup.',
    address: '28 Saad Zaghloul Sq, Raml Station, Alexandria',
    img: 'images/food_koshary.jpg',
    items: [
      {
        name: 'Royal Koshary Bowl',
        desc: 'Rice, lentils, pasta, chickpeas, crispy onions & spicy dakka',
        price: 75,
        img: 'images/food_koshary.jpg'
      },
      {
        name: 'Alexandrian Breakfast Box',
        desc: 'Foul, stuffed taameya, fries, tahini & fresh baladi bread',
        price: 120,
        img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Sausage & Liver Hawawshi',
        desc: 'Crispy baked baladi bread stuffed with spiced Alexandrian filling',
        price: 95,
        img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80'
      }
    ]
  }
];

const orders = [
  {
    orderCode: '#TG-4829',
    customerName: 'Omar Hassan',
    phone: '01012345678',
    deliveryAddress: '22 Fawzy Moaz St, Smouha, Alexandria',
    items: [
      {
        name: 'Double Smash Cheddar Burger',
        storeName: 'Smash House Grill',
        price: 245,
        qty: 2
      }
    ],
    subtotal: 490,
    deliveryFee: 20,
    discount: 49,
    total: 461,
    promoCode: 'TALAB10',
    notes: 'Extra crispy fries, ring the bell on arrival.',
    status: 'Rider on the Way'
  },
  {
    orderCode: '#TG-3190',
    customerName: 'Salma El-Sayed',
    phone: '01198765432',
    deliveryAddress: '9 Syria St, Roushdy, Alexandria',
    items: [
      {
        name: 'Classic Margherita DOC',
        storeName: 'Napoli Wood-Fired',
        price: 230,
        qty: 1
      },
      {
        name: 'Flat White & Butter Croissant',
        storeName: 'Roast & Crumb Bakery',
        price: 145,
        qty: 1
      }
    ],
    subtotal: 375,
    deliveryFee: 20,
    discount: 0,
    total: 395,
    promoCode: '',
    notes: 'Leave with building security if no answer.',
    status: 'Delivered'
  }
];

module.exports = { partners, orders };
