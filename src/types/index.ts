export type Role = 'admin' | 'editor' | 'viewer';
export type UserStatus = 'active' | 'inactive' | 'suspended';
export type OrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled' | 'refunded';
export type Theme = 'light' | 'dark';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  avatar: string;
  joinDate: string;
  lastActive: string;
  ordersCount: number;
  totalSpent: number;
  phone: string;
  location: string;
}

export interface Order {
  id: string;
  customerId: number;
  customerName: string;
  product: string;
  category: string;
  amount: number;
  status: OrderStatus;
  date: string;
  paymentMethod: string;
  items: number;
}

export interface ActivityLog {
  id: number;
  userId: number;
  userName: string;
  action: string;
  target: string;
  createdAt: string;
  ip: string;
}

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
}

export interface StatCard {
  title: string;
  value: string | number;
  change: number;
  changeLabel: string;
  icon: string;
  color: string;
}

export interface ChartData {
  name: string;
  value: number;
  value2?: number;
  value3?: number;
}

export interface AuthState {
  user: {
    id: number;
    name: string;
    email: string;
    role: Role;
    avatar: string;
  } | null;
  isAuthenticated: boolean;
}

export interface TableColumn<T> {
  key: keyof T | string;
  title: string;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
  sortable?: boolean;
  width?: string;
}

export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
}
