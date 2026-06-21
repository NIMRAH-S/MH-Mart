// export interface Product {
//   id: number;
//   name: string;
//   category: string;
//   price: number;
//   image: string;
//   stock: number;
//   unit: string;
// }

// export interface CartItem extends Product {
//   quantity: number;
// }

// export enum PaymentMethod {
//   COD = 'Cash on Delivery',
//   JAZZCASH = 'JazzCash',
//   EASYPAISA = 'Easypaisa'
// }

// export interface OrderDetails {
//   name: string;
//   phone: string;
//   address: string;
//   paymentMethod: PaymentMethod;
// }

// export interface Order {
//   id?: string; // Firebase doc ID
//   customerName: string;
//   phone: string;
//   address: string;
//   paymentMethod: PaymentMethod;
//   items: CartItem[];
//   totalAmount: number;
//   timestamp?: any; // Firestore timestamp
// }


// export type ViewState = 'home' | 'shop' | 'cart' | 'checkout' | 'contact';



// export interface Product {
//   id: number;
//   name: string;
//   category: string;
//   price: number;
//   image: string;
//   stock: number;
//   unit: string;
// }

// export interface CartItem extends Product {
//   quantity: number;
// }

// export enum PaymentMethod {
//   COD = 'Cash on Delivery',
//   JAZZCASH = 'JazzCash',
//   EASYPAISA = 'Easypaisa'
// }

// export interface OrderDetails {
//   name: string;
//   phone: string;
//   address: string;
//   paymentMethod: PaymentMethod;
// }

// export interface Order {
//   id?: string; // Firebase doc ID
//   customerName: string;
//   phone: string;
//   address: string;
//   paymentMethod: PaymentMethod;
//   items: CartItem[];
//   totalAmount: number;
//   timestamp?: any; // Firestore timestamp
// }


// export type ViewState = 'home' | 'shop' | 'cart' | 'checkout' | 'contact';

// export interface UserProfile {
//   uid: string;
//   name: string;
//   email: string;
//   isAdmin: boolean;
//   emailVerified: boolean;
//   createdAt?: any;
// }




// export interface Product {
//   id: number;
//   name: string;
//   category: string;
//   price: number;
//   image: string;
//   stock: number;
//   unit: string;
// }

// export interface CartItem extends Product {
//   quantity: number;
// }

// export enum PaymentMethod {
//   COD = 'Cash on Delivery',
//   JAZZCASH = 'JazzCash',
//   EASYPAISA = 'Easypaisa'
// }

// export interface OrderDetails {
//   name: string;
//   phone: string;
//   address: string;
//   paymentMethod: PaymentMethod;
// }

// export interface Order {
//   id?: string; // Firebase doc ID
//   customerName: string;
//   phone: string;
//   address: string;
//   paymentMethod: PaymentMethod;
//   items: CartItem[];
//   totalAmount: number;
//   timestamp?: any; // Firestore timestamp
// }


// export type ViewState = 'home' | 'shop' | 'cart' | 'checkout' | 'contact';

// export interface UserProfile {
//   uid: string;
//   name: string;
//   email: string;
//   isAdmin: boolean;
//   emailVerified: boolean;
//   createdAt?: any;
// }



// export interface Product {
//   id: number;
//   name: string;
//   category: string;
//   price: number;
//   image: string;
//   stock: number;
//   unit: string;
// }

// export interface CartItem extends Product {
//   quantity: number;
// }

// export enum PaymentMethod {
//   COD = 'Cash on Delivery',
//   JAZZCASH = 'JazzCash',
//   EASYPAISA = 'Easypaisa'
// }

// export interface OrderDetails {
//   name: string;
//   phone: string;
//   address: string;
//   paymentMethod: PaymentMethod;
// }

// export interface Order {
//   id?: string; // Firebase doc ID
//   customerName: string;
//   phone: string;
//   address: string;
//   paymentMethod: PaymentMethod;
//   items: CartItem[];
//   totalAmount: number;
//   timestamp?: any; // Firestore timestamp
// }


// export type ViewState = 'home' | 'shop' | 'cart' | 'checkout' | 'contact' | 'account';

// export interface UserProfile {
//   uid: string;
//   name: string;
//   email: string;
//   isAdmin: boolean;
//   emailVerified: boolean;
//   createdAt?: any;
// }



export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  stock: number;
  unit: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export enum PaymentMethod {
  COD = 'Cash on Delivery',
  JAZZCASH = 'JazzCash',
  EASYPAISA = 'Easypaisa'
}

export interface OrderDetails {
  name: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
}

export type OrderStatus = 'pending' | 'processing' | 'dispatched' | 'delivered' | 'cancelled';

export interface Order {
  id?: string; // Firebase doc ID
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  totalAmount: number;
  timestamp?: any; // Firestore timestamp
  status: OrderStatus;
}


export type ViewState = 'home' | 'shop' | 'cart' | 'checkout' | 'contact' | 'account';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  isAdmin: boolean;
  emailVerified: boolean;
  createdAt?: any;
}