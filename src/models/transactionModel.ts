export interface TransactionModel {
  _id: string;
  id: string;
  customer: any;
  services: Service[];
  priceBeforePromotion: number;
  price: number;
  createdBy: any;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface Service {
  _id: string;
  name: string;
  price: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  quantity: any;
  userId?: string;
}

export interface AddTransactionModel {
  customerId: string;
  servicesL: AddTransactionSubModel[];
}

export interface AddTransactionSubModel {
  _id: string;
  quantity: number;
  userId?: string;
  price?: number;
}
