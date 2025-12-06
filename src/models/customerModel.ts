export interface CustomerModel {
  _id?: string;
  phone: string;
  name: string;
  loyalty?: string;
  totalSpent?: number;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
  updatedBy?: string;
}

export interface CustomerDetailModel {
  _id: string;
  phone: string;
  name: string;
  loyalty: string;
  totalSpent: number;
  status: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  updatedBy: string;
  transactions: Transaction[];
}

export interface Transaction {
  _id: string;
  id: string;
  customer: Customer;
  services: Service[];
  priceBeforePromotion: number;
  price: number;
  createdBy: CreatedBy;
  status: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface Customer {
  _id: string;
  phone: string;
  name: string;
  loyalty: string;
  totalSpent: number;
  status: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface Service {
  _id: string;
  name: string;
  price: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  quantity: number;
  userId?: string;
}

export interface CreatedBy {
  _id: string;
  phone: string;
  password: string;
  name: string;
  __v: number;
}
