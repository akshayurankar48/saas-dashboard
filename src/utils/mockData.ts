import { Order, DashboardStats, Activity, Contact, Notification, RevenueData, LocationRevenue, TopSellingProduct } from '../types';

export const users = [
  { id: '1', name: 'Natali Craig', avatar: 'https://i.pravatar.cc/40?img=1' },
  { id: '2', name: 'Kate Morrison', avatar: 'https://i.pravatar.cc/40?img=2' },
  { id: '3', name: 'Drew Cano', avatar: 'https://i.pravatar.cc/40?img=3' },
  { id: '4', name: 'Orlando Diggs', avatar: 'https://i.pravatar.cc/40?img=4' },
  { id: '5', name: 'Andi Lane', avatar: 'https://i.pravatar.cc/40?img=5' },
  { id: '6', name: 'Koray Okumus', avatar: 'https://i.pravatar.cc/40?img=6' },
];

export const orders: Order[] = [
  {
    id: '#CM9801',
    user: users[0],
    project: 'Landing Page',
    address: 'Meadow Lane Oakland',
    date: 'Just now',
    status: 'In Progress'
  },
  {
    id: '#CM9802',
    user: users[1],
    project: 'CRM Admin pages',
    address: 'Larry San Francisco',
    date: 'A minute ago',
    status: 'Complete'
  },
  {
    id: '#CM9803',
    user: users[2],
    project: 'Client Project',
    address: 'Bagwell Avenue Ocala',
    date: '1 hour ago',
    status: 'Pending'
  },
  {
    id: '#CM9804',
    user: users[3],
    project: 'Admin Dashboard',
    address: 'Washburn Baton Rouge',
    date: 'Yesterday',
    status: 'Approved'
  },
  {
    id: '#CM9805',
    user: users[4],
    project: 'App Landing Page',
    address: 'Nest Lane Olivette',
    date: 'Feb 2, 2023',
    status: 'Rejected'
  },
];

export const dashboardStats: DashboardStats = {
  customers: {
    count: 3781,
    growth: 11.01
  },
  orders: {
    count: 1219,
    growth: -0.03
  },
  revenue: {
    amount: 695,
    growth: 15.03
  },
  growthRate: {
    percentage: 30.1,
    growth: 6.08
  }
};

export const activities: Activity[] = [
  {
    id: '1',
    user: users[0],
    action: 'You have a bug that needs...',
    time: 'Just now'
  },
  {
    id: '2',
    user: users[4],
    action: 'Released a new version',
    time: '59 minutes ago'
  },
  {
    id: '3',
    user: users[1],
    action: 'Submitted a bug',
    time: '12 hours ago'
  },
  {
    id: '4',
    user: users[3],
    action: 'Modified A data in Page X',
    time: 'Today, 11:59 AM'
  },
  {
    id: '5',
    user: users[2],
    action: 'Deleted a page in Project X',
    time: 'Feb 2, 2023'
  }
];

export const contacts: Contact[] = users.slice(0, 6);

export const notifications: Notification[] = [
  {
    id: '1',
    title: 'You have a bug that needs...',
    description: 'Just now',
    time: 'Just now'
  },
  {
    id: '2',
    title: 'New user registered',
    description: '59 minutes ago',
    time: '59 minutes ago'
  },
  {
    id: '3',
    title: 'You have a bug that needs...',
    description: '12 hours ago',
    time: '12 hours ago'
  },
  {
    id: '4',
    title: 'Andi Lane subscribed to you',
    description: 'Today, 11:59 AM',
    time: 'Today, 11:59 AM'
  }
];

export const revenueData: RevenueData[] = [
  { month: 'Jan', currentWeek: 15, previousWeek: 10 },
  { month: 'Feb', currentWeek: 25, previousWeek: 15 },
  { month: 'Mar', currentWeek: 20, previousWeek: 25 },
  { month: 'Apr', currentWeek: 30, previousWeek: 20 },
  { month: 'May', currentWeek: 25, previousWeek: 30 },
  { month: 'Jun', currentWeek: 35, previousWeek: 25 },
];

export const projectionData = [
  { month: 'Jan', value: 20 },
  { month: 'Feb', value: 25 },
  { month: 'Mar', value: 30 },
  { month: 'Apr', value: 35 },
  { month: 'May', value: 28 },
  { month: 'Jun', value: 32 },
];

export const locationRevenue: LocationRevenue[] = [
  { location: 'New York', revenue: '72K' },
  { location: 'San Francisco', revenue: '39K' },
  { location: 'Sydney', revenue: '25K' },
  { location: 'Singapore', revenue: '61K' },
];

export const topSellingProducts: TopSellingProduct[] = [
  { name: 'ASOS Ridley High Waist', price: 79.49, quantity: 82, amount: 6518.18 },
  { name: 'Marco Lightweight Shirt', price: 128.50, quantity: 37, amount: 4754.50 },
  { name: 'Half Sleeve Shirt', price: 39.99, quantity: 64, amount: 2559.36 },
  { name: 'Lightweight Jacket', price: 20.00, quantity: 184, amount: 3680.00 },
  { name: 'Marco Shoes', price: 79.49, quantity: 64, amount: 1965.81 },
];

export const totalSalesData = [
  { name: 'Direct', value: 300.56, color: '#3B82F6' },
  { name: 'Affiliate', value: 135.18, color: '#10B981' },
  { name: 'Sponsored', value: 154.02, color: '#8B5CF6' },
  { name: 'E-mail', value: 48.96, color: '#F59E0B' },
];