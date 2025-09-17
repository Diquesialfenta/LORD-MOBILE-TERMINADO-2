export interface AccountData {
  id: string;
  title: string;
  category: string;
  power: string;
  powerValue: number;
  realm: string;
  price: string;
  priceValue: number;
  priceType: "USD" | "MM";
  images: string[];
  isVerified?: boolean;
  isFeatured?: boolean;
  intermediary?: string;
  dateAdded: string;
  description?: string;
  isSold?: boolean;
}

export const allAccounts: AccountData[] = [
  { id: "1", title: "Emperor Account - 2.8B Power - K789 - Full Champion Gear", category: "Emperor", power: "2.8B", powerValue: 2800, realm: "789", price: "3,500", priceValue: 3500, priceType: "USD", images: ["/placeholder.svg"], isVerified: true, isFeatured: true, intermediary: "TrustedGaming", dateAdded: "2024-01-15", description: "Amazing Deal 2.8B Power, Full Champ gear, migration ready." },
  { id: "2", title: "Emperor 3.5B - Championship Ready - Migration Open", category: "Emperor", power: "3.5B", powerValue: 3500, realm: "456", price: "4,200", priceValue: 4200, priceType: "USD", images: ["/placeholder.svg"], isVerified: true, isFeatured: true, intermediary: "EliteTraders", dateAdded: "2024-01-14", description: "Top stats, heroes maxed, perfect rally lead." },
  { id: "3", title: "Emperor 1.9B - Great Investment - Active Guild", category: "Emperor", power: "1.9B", powerValue: 1900, realm: "234", price: "2,800", priceValue: 2800, priceType: "USD", images: ["/placeholder.svg"], isVerified: true, isFeatured: false, intermediary: "SafeGaming", dateAdded: "2024-01-13", description: "Strong account with active guild support.", isSold: true },
  { id: "4", title: "Full Champion - 1.2B Power - Migration Ready - Premium Heroes", category: "Full Champion", power: "1.2B", powerValue: 1200, realm: "456", price: "1,800", priceValue: 1800, priceType: "USD", images: ["/placeholder.svg"], isVerified: true, isFeatured: true, intermediary: "EliteTraders", dateAdded: "2024-01-12", description: "Full champ gear and research completed." },
  { id: "5", title: "Full Champ 980M - All Research Complete", category: "Full Champion", power: "980M", powerValue: 980, realm: "678", price: "1,450", priceValue: 1450, priceType: "USD", images: ["/placeholder.svg"], isVerified: true, isFeatured: false, intermediary: "QuickSale", dateAdded: "2024-01-11", description: "Balanced stats and strong gear." },
  { id: "6", title: "Champion Ready - 1.1B Power - Perfect Build", category: "Full Champion", power: "1.1B", powerValue: 1100, realm: "890", price: "1,650", priceValue: 1650, priceType: "USD", images: ["/placeholder.svg"], isVerified: false, isFeatured: false, intermediary: "NewTrade", dateAdded: "2024-01-10", description: "Great value champ-ready account." },
  { id: "7", title: "Semi Champ - 850M Power - Great Investment - Active Guild", category: "Semi Champion", power: "850M", powerValue: 850, realm: "234", price: "950", priceValue: 950, priceType: "USD", images: ["/placeholder.svg"], isVerified: true, isFeatured: true, intermediary: "SafeGaming", dateAdded: "2024-01-09", description: "Excellent mid-tier account." },
  { id: "8", title: "Semi Champion 720M - Excellent Value", category: "Semi Champion", power: "720M", powerValue: 720, realm: "345", price: "780", priceValue: 780, priceType: "USD", images: ["/placeholder.svg"], isVerified: true, isFeatured: false, intermediary: "BuildTrade", dateAdded: "2024-01-08", description: "Solid stats and growth potential." },
  { id: "9", title: "Semi Champ 680M - Ready to Grow", category: "Semi Champion", power: "680M", powerValue: 680, realm: "567", price: "720", priceValue: 720, priceType: "USD", images: ["/placeholder.svg"], isVerified: false, isFeatured: false, intermediary: "GrowthGaming", dateAdded: "2024-01-07", description: "Starter champ set and research." },
  { id: "10", title: "Low Might Grower - 120M Power - Perfect for Building", category: "Low Might", power: "120M", powerValue: 120, realm: "567", price: "250", priceValue: 250, priceType: "USD", images: ["/placeholder.svg"], isVerified: false, isFeatured: true, intermediary: "StartGaming", dateAdded: "2024-01-06", description: "Great for growing safely." },
  { id: "11", title: "Starter Special - 85M Power - Clean Build", category: "Low Might", power: "85M", powerValue: 85, realm: "123", price: "180", priceValue: 180, priceType: "USD", images: ["/placeholder.svg"], isVerified: false, isFeatured: false, intermediary: "FreshStart", dateAdded: "2024-01-05", description: "Clean and ready to evolve.", isSold: true },
  { id: "12", title: "Beginner Account - 45M Power - Great Start", category: "Low Might", power: "45M", powerValue: 45, realm: "789", price: "120", priceValue: 120, priceType: "USD", images: ["/placeholder.svg"], isVerified: true, isFeatured: false, intermediary: "BeginnerHelp", dateAdded: "2024-01-04", description: "Perfect for new players.", isSold: true },
];

export function getAccountById(id: string) {
  return allAccounts.find((a) => a.id === id);
}
