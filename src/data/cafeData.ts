export const PLACEHOLDER = '[PLACEHOLDER]';

export const CAFE = {
  name: 'Buji Cafe',
  tagline: 'A cosy corner of Bandra — slow coffee, warm people, sea breeze.',
  addressLine: 'Shop 3, Chapel Lane, off Hill Road, Bandra West, Mumbai 400050',
  addressPlaceholder: true as const, // TODO: replace with the exact full address
  mapQuery: 'Bandra West, Mumbai', // used for the embedded map + directions until the exact address is confirmed
  phone: '91XXXXXXXXXX', // TODO: replace with the real phone/WhatsApp number
  email: 'hello@bujicafe.in', // TODO: replace with the real email
  instagram: 'https://instagram.com/bujicafe', // TODO: replace with the real handle
  instagramHandle: '@bujicafe',
  parking: 'Street parking on Chapel Lane; paid lot at Hill Road (2 min walk).',
  nearestStation: 'Bandra Station (West) — about 10 minutes by cab or a 20 minute walk.',
};

export const HOURS: { day: string; open: number | null; close: number | null; label: string }[] = [
  { day: 'Monday', open: 8.5, close: 23, label: '8:30 am – 11:00 pm' },
  { day: 'Tuesday', open: 8.5, close: 23, label: '8:30 am – 11:00 pm' },
  { day: 'Wednesday', open: 8.5, close: 23, label: '8:30 am – 11:00 pm' },
  { day: 'Thursday', open: 8.5, close: 23, label: '8:30 am – 11:00 pm' },
  { day: 'Friday', open: 8.5, close: 23.5, label: '8:30 am – 11:30 pm' },
  { day: 'Saturday', open: 8, close: 23.5, label: '8:00 am – 11:30 pm' },
  { day: 'Sunday', open: 8, close: 23, label: '8:00 am – 11:00 pm' },
];

export type MenuItem = {
  name: string;
  price: number;
  desc: string;
  veg: boolean;
  special?: boolean;
};

export type MenuCategory = {
  id: 'coffee' | 'drinks' | 'food' | 'desserts';
  label: string;
  emoji: string;
  note: string;
  items: MenuItem[];
};

export const MENU: MenuCategory[] = [
  {
    id: 'coffee',
    label: 'Coffee',
    emoji: '☕',
    note: 'Beans roasted in small batches; every cup comes with a complimentary dog-cookie for your pup.',
    items: [
      { name: 'Buji Filter Kaapi', price: 160, desc: 'South Indian filter coffee, frothed the old way in a brass tumbler.', veg: true, special: true },
      { name: 'Bandra Sunrise Cappuccino', price: 220, desc: 'Double shot, silken foam, dusted with cinnamon and jaggery.', veg: true },
      { name: 'Sea Breeze Cold Brew', price: 240, desc: '18-hour slow steep, served over one big cube with orange peel.', veg: true, special: true },
      { name: 'Sage Latte', price: 250, desc: 'House sage syrup, espresso and steamed milk. Tastes like a garden.', veg: true },
      { name: 'Espresso / Cortado', price: 140, desc: 'Short, honest and strong. For people who mean it.', veg: true },
      { name: 'Baileys Mocha (Evenings)', price: 320, desc: 'Espresso, dark chocolate, a cheeky splash of Baileys.', veg: false },
    ],
  },
  {
    id: 'drinks',
    label: 'Drinks',
    emoji: '🍋',
    note: 'Coolers are made with fruit from the Crawford Market run every morning.',
    items: [
      { name: 'Kokum Cooler', price: 180, desc: 'Kokum, black salt, lime and soda. The Konkan in a glass.', veg: true, special: true },
      { name: 'Masala Chaas', price: 120, desc: 'Cumin, curry leaf, coriander, cold curd.', veg: true },
      { name: 'Mango Chilli Lemonade', price: 190, desc: 'Raw mango, birds-eye chilli, mint. Sweet then a gentle kick.', veg: true },
      { name: 'Turmeric Golden Milk', price: 170, desc: 'Warm haldi milk with a pinch of pepper and palm sugar.', veg: true },
      { name: 'Iced Vietnamese Coffee', price: 230, desc: 'Robusta, condensed milk, lots of ice.', veg: true },
      { name: 'Fresh Lime Soda', price: 100, desc: 'Sweet, salted or the classic half-and-half.', veg: true },
    ],
  },
  {
    id: 'food',
    label: 'Food',
    emoji: '🍳',
    note: 'The kitchen is small, so everything is made to order. Worth the wait.',
    items: [
      { name: 'Buji Bun Maska', price: 120, desc: 'Thick-cut Irani bakery bun, cold butter, slow joy.', veg: true, special: true },
      { name: 'Keema Pav', price: 280, desc: 'Slow-cooked mutton keema, buttered pav, lime and onion.', veg: false },
      { name: 'Basil Pesto Sandwich', price: 260, desc: 'House pesto, sun-dried tomato, mozzarella on sourdough.', veg: true },
      { name: 'Chilli Cheese Toast', price: 180, desc: 'Three cheeses, green chilli, oregano. Dangerously good.', veg: true },
      { name: 'Bandra Fish Curry Bowl', price: 340, desc: 'Coastal fish curry with red rice. Limited bowls a day.', veg: false, special: true },
      { name: 'Peri Peri Fries', price: 190, desc: 'Crispy fries, house peri-peri dust, garlic aioli.', veg: true },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    emoji: '🍰',
    note: 'Baked in the back kitchen in tiny batches. When they are gone, they are gone.',
    items: [
      { name: 'Biscoff Cheesecake', price: 260, desc: 'No-bake, Biscoff spread, buttery crumb. Sells out by 6 pm.', veg: true, special: true },
      { name: 'Walnut Brownie', price: 180, desc: 'Fudgy middle, crackly top, warmed on request.', veg: true },
      { name: 'Kokum Panna Cotta', price: 240, desc: 'Silky cream set with kokum. Sweet, sour, dreamy.', veg: true },
      { name: 'Mawa Cake Slice', price: 160, desc: 'Parsi bakery style, cardamom, candied fruit.', veg: true },
      { name: 'Banana Bread', price: 150, desc: 'Toasted with butter if you like. Grandma-approved.', veg: true },
    ],
  },
];

export const MOODS: { mood: string; emoji: string; drink: string; dish: string; note: string }[] = [
  {
    mood: 'Happy',
    emoji: '😊',
    drink: 'Sea Breeze Cold Brew',
    dish: 'Peri Peri Fries',
    note: 'Good moods need crunch and a little buzz. Take a window seat and people-watch.',
  },
  {
    mood: 'Sleepy',
    emoji: '🥱',
    drink: 'Iced Vietnamese Coffee',
    dish: 'Chilli Cheese Toast',
    note: 'Double caffeine, triple cheese. You will be a new person by noon.',
  },
  {
    mood: 'Stressed',
    emoji: '😮‍💨',
    drink: 'Turmeric Golden Milk',
    dish: 'Walnut Brownie',
    note: 'Warm cup in your hands, chocolate in your system. Whatever it is, it can wait 20 minutes.',
  },
  {
    mood: 'Hungry',
    emoji: '🤤',
    drink: 'Bandra Sunrise Cappuccino',
    dish: 'Keema Pav',
    note: 'Do not fight it. Keema pav and a cappuccino is the correct answer.',
  },
  {
    mood: 'Sad',
    emoji: '🥲',
    drink: 'Sage Latte',
    dish: 'Biscoff Cheesecake',
    note: 'Soft, sweet, gentle. Come sit at the corner table — the quiet one under the fairy lights.',
  },
  {
    mood: 'In love',
    emoji: '🥰',
    drink: 'Kokum Cooler',
    dish: 'Buji Bun Maska',
    note: 'Share the bun maska. If you are not sharing it, are you really in love?',
  },
  {
    mood: 'Creative',
    emoji: '🎨',
    drink: 'Espresso / Cortado',
    dish: 'Banana Bread',
    note: 'Sketchbook weather. Grab the big table by the art wall and get to work.',
  },
  {
    mood: 'Nostalgic',
    emoji: '🌅',
    drink: 'Buji Filter Kaapi',
    dish: 'Mawa Cake Slice',
    note: 'Old Bandra in two bites. Ask us about the bungalow next door sometime.',
  },
];

export const EVENTS: {
  title: string;
  when: string;
  desc: string;
  tag: string;
}[] = [
  {
    title: 'Open Mic Night',
    when: 'Every Friday, 8:00 pm',
    desc: 'Poetry, standup, first-timers reading from their notes app. 5-minute slots, sign up at the counter by 7:30 pm.',
    tag: 'Music & Words',
  },
  {
    title: 'Sketch & Sip — Art Evening',
    when: 'Second Sunday of the month, 4:00 pm',
    desc: 'A still-life setup on the long table, free art supplies, zero judgment. Beginners very welcome.',
    tag: 'Workshop',
  },
  {
    title: 'Indie Acoustic Sessions',
    when: 'Last Saturday of the month, 8:30 pm',
    desc: 'One artist, one guitar, no microphones. Free entry, come early for the good cushions.',
    tag: 'Live Music',
  },
  {
    title: 'Ceramics Basics Workshop',
    when: 'Announced on Instagram, 11:00 am',
    desc: 'Hand-build a little cup with a local potter, we glaze and fire it. Keep an eye on our Instagram for dates.',
    tag: 'Workshop',
  },
];
