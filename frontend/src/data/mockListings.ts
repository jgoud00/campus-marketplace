import { Listing } from '../types/listing';

export const INITIAL_MOCK_LISTINGS: Listing[] = [
  {
    id: 'camp-101',
    title: 'Casio FX-991EX ClassWiz Scientific Calculator',
    description: 'Perfect condition Casio FX-991EX ClassWiz calculator. Essential for engineering and science math courses. All functions working, pristine solar panel and battery. Comes with original protective slide-on hard case.',
    price: 850,
    category: 'Calculators',
    condition: 'Like New',
    listingType: 'Sell',
    status: 'Active',
    images: [
      'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1611125832047-1d7ad1e8e48f?auto=format&fit=crop&q=80&w=800'
    ],
    location: 'Engineering Block B - Quad',
    postedDate: '2026-08-10',
    seller: {
      id: 'usr-1',
      name: 'Aarav Sharma',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      campus: 'Main Campus',
      department: 'Mechanical Eng.',
      year: '3rd Year',
      rating: 4.9,
      responseRate: 'Under 10 mins',
      joinedDate: 'Aug 2024'
    },
    views: 142,
    contactPreference: 'WhatsApp & Call'
  },
  {
    id: 'camp-102',
    title: 'Higher Engineering Mathematics - B.S. Grewal (44th Ed)',
    description: 'Standard textbook required for M1, M2, and M3 modules. Zero pen highlights or dog-eared pages. Binding is very strong and neat. Great resource for semester exams and GATE preparation.',
    price: 450,
    category: 'Books',
    condition: 'Good',
    listingType: 'Sell',
    status: 'Active',
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800'
    ],
    location: 'Central Library Lawn',
    postedDate: '2026-08-11',
    seller: {
      id: 'usr-2',
      name: 'Priya Patel',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
      campus: 'North Campus',
      department: 'Electrical Eng.',
      year: '4th Year',
      rating: 4.8,
      responseRate: 'Within 30 mins',
      joinedDate: 'Sep 2023'
    },
    views: 98,
    contactPreference: 'In-app Chat'
  },
  {
    id: 'camp-103',
    title: 'Hero Sprint 21-Speed Gear Bicycle with Front Suspension',
    description: 'Sturdy Campus Gear Bicycle in smooth riding condition. Front suspension for smooth rides across campus speed bumps. Dual disc brakes, brand new rear tire fitted last month. Includes combination wire lock and bell.',
    price: 3200,
    category: 'Cycles',
    condition: 'Good',
    listingType: 'Sell',
    status: 'Active',
    images: [
      'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&q=80&w=800'
    ],
    location: 'Hostel 7 Bicycle Bay',
    postedDate: '2026-08-08',
    seller: {
      id: 'usr-3',
      name: 'Rohan Verma',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
      campus: 'Main Campus',
      department: 'Computer Science',
      year: '2nd Year',
      rating: 5.0,
      responseRate: 'Instant',
      joinedDate: 'Jan 2025'
    },
    views: 310,
    contactPreference: 'Phone Call'
  },
  {
    id: 'camp-104',
    title: 'Complete Arduino Uno R3 Starter Electronics Learning Kit',
    description: 'Includes Arduino Uno micro-controller, breadboards, jumper wires, sensors (ultrasonic, PIR, DHT11, soil moisture), LCD screen, 9V battery adapter, servos, and step motors. Perfect for IoT, Robotics, and Hardware lab mini-projects.',
    price: 1100,
    category: 'Electronics',
    condition: 'Like New',
    listingType: 'Sell',
    status: 'Active',
    images: [
      'https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&q=80&w=800'
    ],
    location: 'Innovation & Robotics Lab',
    postedDate: '2026-08-12',
    seller: {
      id: 'usr-4',
      name: 'Ananya Roy',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
      campus: 'South Campus',
      department: 'Electronics & Comm.',
      year: '3rd Year',
      rating: 4.7,
      responseRate: 'Under 1 hr',
      joinedDate: 'Oct 2024'
    },
    views: 185,
    contactPreference: 'WhatsApp'
  },
  {
    id: 'camp-105',
    title: 'Handwritten DSA & DBMS Semester Exam Handwritten Notes Bundle',
    description: 'Neatly organized spiral-bound lecture notes covering Data Structures, Algorithms, SQL, Normalization, and Operating Systems. Contains solved previous year questions, diagrams, and quick revision mind-maps.',
    price: 0,
    category: 'Notes',
    condition: 'Good',
    listingType: 'Free',
    status: 'Active',
    images: [
      'https://images.unsplash.com/photo-1584697964409-3a364d9f7831?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800'
    ],
    location: 'CS Department Canteen',
    postedDate: '2026-08-12',
    seller: {
      id: 'usr-5',
      name: 'Karan Mehta',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
      campus: 'Main Campus',
      department: 'Information Tech',
      year: 'Alumni (2026)',
      rating: 5.0,
      responseRate: 'Under 15 mins',
      joinedDate: 'Aug 2023'
    },
    views: 240,
    contactPreference: 'In-app Chat'
  },
  {
    id: 'camp-106',
    title: 'Ergonomic Wooden Hostel Study Desk with Book Rack',
    description: 'Compact wooden study desk with built-in storage shelf for textbooks and stationery. Sturdy metal frame legs. Fits comfortably in standard hostel rooms or shared apartments.',
    price: 1800,
    category: 'Furniture',
    condition: 'Good',
    listingType: 'Sell',
    status: 'Active',
    images: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?auto=format&fit=crop&q=80&w=800'
    ],
    location: 'Hostel 3 - Room 112',
    postedDate: '2026-08-07',
    seller: {
      id: 'usr-6',
      name: 'Siddharth Nair',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
      campus: 'Main Campus',
      department: 'Civil Eng.',
      year: '4th Year',
      rating: 4.9,
      responseRate: 'Under 1 hr',
      joinedDate: 'Jul 2024'
    },
    views: 128,
    contactPreference: 'Phone Call'
  },
  {
    id: 'camp-107',
    title: 'Foldable Aluminum Laptop Stand + Wireless Mouse',
    description: 'Adjustable ergonomic laptop stand with 6 height levels. Light weight aluminum alloy, keeps laptop cool. Bonus: Logitech B170 Wireless mouse with USB nano receiver included.',
    price: 650,
    category: 'Accessories',
    condition: 'Like New',
    listingType: 'Sell',
    status: 'Active',
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1616353071855-2c045c545c6e?auto=format&fit=crop&q=80&w=800'
    ],
    location: 'Student Activity Center (SAC)',
    postedDate: '2026-08-09',
    seller: {
      id: 'usr-7',
      name: 'Neha Gupta',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      campus: 'North Campus',
      department: 'Biotech',
      year: '2nd Year',
      rating: 4.8,
      responseRate: 'Under 20 mins',
      joinedDate: 'Nov 2024'
    },
    views: 165,
    contactPreference: 'WhatsApp'
  },
  {
    id: 'camp-108',
    title: 'Sony WH-CH520 Wireless Bluetooth Over-Ear Headphones',
    description: '50-hour battery life, active fast charging, crisp audio clarity for studying in noisy cafeterias or libraries. Blue color, barely 3 months old. Will exchange for a mechanical keyboard or sell.',
    price: 2100,
    category: 'Electronics',
    condition: 'Like New',
    listingType: 'Exchange',
    status: 'Active',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&q=80&w=800'
    ],
    location: 'PG Hostel Block A',
    postedDate: '2026-08-11',
    seller: {
      id: 'usr-8',
      name: 'Vikram Joshi',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200',
      campus: 'Main Campus',
      department: 'MBA',
      year: '1st Year',
      rating: 4.9,
      responseRate: 'Under 10 mins',
      joinedDate: 'Dec 2024'
    },
    views: 215,
    contactPreference: 'In-app Chat'
  },
  {
    id: 'camp-109',
    title: '100% Cotton Pure White Lab Coat (Size L) & Safety Goggles',
    description: 'Clean, sanitized white lab coat mandatory for Chemistry, Biotech, and Physics practicals. Free clear anti-fog safety eye goggles included. No ink stains or rips.',
    price: 350,
    category: 'Other',
    condition: 'Good',
    listingType: 'Sell',
    status: 'Active',
    images: [
      'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800'
    ],
    location: 'Chemistry Dept Laboratory',
    postedDate: '2026-08-06',
    seller: {
      id: 'usr-9',
      name: 'Sneha Rao',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
      campus: 'South Campus',
      department: 'Chemistry',
      year: '3rd Year',
      rating: 4.6,
      responseRate: 'Within 2 hrs',
      joinedDate: 'Sep 2024'
    },
    views: 89,
    contactPreference: 'Phone Call'
  },
  {
    id: 'camp-110',
    title: 'Designing Data-Intensive Applications by Martin Kleppmann',
    description: 'Must-read software architecture book for system design interviews and backend development. Hardcover print edition in crisp condition with clean margin space.',
    price: 750,
    category: 'Books',
    condition: 'Like New',
    listingType: 'Sell',
    status: 'Active',
    images: [
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800'
    ],
    location: 'Main Hostel Complex Gate',
    postedDate: '2026-08-05',
    seller: {
      id: 'usr-10',
      name: 'Aditya Kapoor',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200',
      campus: 'Main Campus',
      department: 'Computer Science',
      year: '4th Year',
      rating: 5.0,
      responseRate: 'Under 15 mins',
      joinedDate: 'Aug 2023'
    },
    views: 340,
    contactPreference: 'WhatsApp'
  },
  {
    id: 'camp-111',
    title: 'Compact 45L Hostel Room Mini Fridge (Singer)',
    description: 'Low power consumption mini refrigerator. Cools beverages, snacks, medicines, and milk efficiently. Super quiet compressor suitable for room sleeping.',
    price: 4500,
    category: 'Furniture',
    condition: 'Good',
    listingType: 'Sell',
    status: 'Active',
    images: [
      'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&q=80&w=800'
    ],
    location: 'Hostel 12 - Room 304',
    postedDate: '2026-08-04',
    seller: {
      id: 'usr-11',
      name: 'Tushar Saxena',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
      campus: 'Main Campus',
      department: 'Chemical Eng.',
      year: '4th Year',
      rating: 4.8,
      responseRate: 'Under 1 hr',
      joinedDate: 'Sep 2023'
    },
    views: 410,
    contactPreference: 'Phone Call'
  },
  {
    id: 'camp-112',
    title: 'Boat Stone 350 10W Portable Speaker (Blue)',
    description: 'IPX7 water resistant wireless speaker with deep punchy bass and 12-hour battery playback. Great for hostel study sessions or sports field music.',
    price: 900,
    category: 'Accessories',
    condition: 'Good',
    listingType: 'Sell',
    status: 'Active',
    images: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=800'
    ],
    location: 'Sports Complex Gate',
    postedDate: '2026-08-03',
    seller: {
      id: 'usr-12',
      name: 'Divya Sen',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      campus: 'North Campus',
      department: 'Architecture',
      year: '2nd Year',
      rating: 4.7,
      responseRate: 'Under 30 mins',
      joinedDate: 'Jan 2025'
    },
    views: 152,
    contactPreference: 'WhatsApp'
  }
];
