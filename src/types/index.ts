export interface User {
  id: string;
  name: string;
  avatar: string;
  email?: string;
}

export interface Order {
  id: string;
  user: User;
  project: string;
  address: string;
  date: string;
  status: 'In Progress' | 'Complete' | 'Pending' | 'Approved' | 'Rejected';
}

export interface DashboardStats {
  customers: {
    count: number;
    growth: number;
  };
  orders: {
    count: number;
    growth: number;
  };
  revenue: {
    amount: number;
    growth: number;
  };
  growthRate: {
    percentage: number;
    growth: number;
  };
}

export interface Activity {
  id: string;
  user: User;
  action: string;
  time: string;
}

export interface Contact {
  id: string;
  name: string;
  avatar: string;
}

export interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  icon?: string;
  read?: boolean;
}

export interface RevenueData {
  month: string;
  currentWeek: number;
  previousWeek: number;
}

export interface LocationRevenue {
  location: string;
  revenue: string;
}

export interface TopSellingProduct {
  name: string;
  price: number;
  quantity: number;
  amount: number;
}

export type ThemeMode = 'light' | 'dark';