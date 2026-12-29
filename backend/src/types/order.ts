export enum PaymentMethod {
  Card = "card",
  Online = "online",
}

export interface IOrder {
  items: string[];
  total: number;
  payment: PaymentMethod;
  email: string;
  phone: string;
  address: string;
}
