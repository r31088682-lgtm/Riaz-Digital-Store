import { Product, Review } from './types';

export const products: Product[] = [
  {
    id: 'p_1',
    title: 'Advanced System Design Masterclass',
    description: 'A comprehensive 10-hour video course on designing scalable, distributed, and highly available systems. Includes real-world architecture teardowns.',
    price: 3999.00,
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000',
    rating: 4.9,
    reviewCount: 342,
    features: ['10+ Hours of Video', 'Architecture Diagrams', 'Interview Cheat Sheets', 'Lifetime Access']
  },
  {
    id: 'p_2',
    title: 'Mastering React Patterns (eBook)',
    description: 'Elevate your React engineering skills with this in-depth guide on advanced component patterns, state management secrets, and performance optimization techniques.',
    price: 1499.00,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000',
    rating: 4.8,
    reviewCount: 215,
    features: ['300+ Pages', 'Code Examples Repository', 'Audiobook Included', 'PDF & EPUB Formats']
  },
  {
    id: 'p_3',
    title: 'The Ultimate Student Notion OS',
    description: 'Organize your academic life. A complete Notion workspace designed specifically for students to track lectures, assignments, exam prep, and daily habits.',
    price: 799.00,
    image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=1000',
    rating: 4.7,
    reviewCount: 89,
    features: ['Course Tracker', 'Spaced Repetition Flashcards', 'Grade Calculator', 'Mobile Optimized']
  },
  {
    id: 'p_4',
    title: 'AI Prompt Engineering for Devs',
    description: 'Learn how to leverage LLMs to 10x your coding productivity. Includes recorded workshops, extensive prompt libraries, and AI integration blueprints.',
    price: 2499.00,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000',
    rating: 4.9,
    reviewCount: 156,
    features: ['3 Recorded Workshops', 'Prompt Library (100+)', 'API Implementation Guide', 'Private Discord']
  },
  {
    id: 'p_5',
    title: 'Freelance Developer Handbook',
    description: 'Everything you need to go from zero to a 6-figure freelance business. Covers pricing strategies, client acquisition, and includes ready-to-use contract templates.',
    price: 1999.00,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000',
    rating: 4.8,
    reviewCount: 420,
    features: ['Business Strategy Guide', 'Proposal Templates', 'Legal Contract Drafts', 'Email Scripts']
  },
  {
    id: 'p_6',
    title: 'Learn UI/UX: The Interactive Guide',
    description: 'Stop guessing and start designing. A curated handbook and interactive workbook teaching the core principles of typography, color theory, and layout composition.',
    price: 2999.00,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1000',
    rating: 4.9,
    reviewCount: 228,
    features: ['Interactive Figma File', 'Typography & Color Guides', 'Component Examples', 'UX Laws Cheat Sheet']
  }
];

export const initialReviews: Review[] = [
  {
    id: 'r_1',
    productId: 'p_1',
    author: 'Sarah Jenkins',
    rating: 5,
    comment: 'Absolutely phenomenal course. System design finally clicked for me, and the architecture teardowns are incredibly valuable for interviews.',
    date: '2023-11-12'
  },
  {
    id: 'r_2',
    productId: 'p_1',
    author: 'Marcus Chen',
    rating: 4,
    comment: 'Great quality and depth. I just wish there was a bit more content on event-driven architecture, but still highly recommended.',
    date: '2023-10-28'
  },
  {
    id: 'r_3',
    productId: 'p_2',
    author: 'Elena Rodriguez',
    rating: 5,
    comment: 'The clearest explanation of advanced hooks and render optimization I have ever read. A must-buy for any mid-level dev.',
    date: '2024-01-05'
  },
  {
    id: 'r_4',
    productId: 'p_5',
    author: 'James Wilson',
    rating: 5,
    comment: 'The contract templates alone are worth the price. Saved me hundreds on lawyer fees and helped me land my first $5k client!',
    date: '2024-02-15'
  },
  {
    id: 'r_5',
    productId: 'p_3',
    author: 'Emily Chen',
    rating: 5,
    comment: 'Finally, a Notion template that actually helps me study effectively. The spaced repetition system built-in is pure magic.',
    date: '2024-03-22'
  },
  {
    id: 'r_6',
    productId: 'p_6',
    author: 'Alex Rivera',
    rating: 5,
    comment: 'As a developer who sucked at design, this interactive guide completely changed how I build apps. Everything looks so much better now.',
    date: '2024-04-10'
  }
];
