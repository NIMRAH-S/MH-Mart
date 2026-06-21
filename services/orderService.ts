// // services/orderService.ts
// import { db } from "../firebase-config";
// import { collection, addDoc, query, orderBy, onSnapshot, Timestamp } from "firebase/firestore";

// // Orders collection reference
// const ordersCollection = collection(db, "orders");

// // Function to submit order
// export const submitOrder = async (order: any) => {
//   try {
//     await addDoc(ordersCollection, {
//       ...order,
//       timestamp: Timestamp.fromDate(new Date()), // Firestore timestamp
//     });
//     console.log("Order submitted successfully!");
//   } catch (error) {
//     console.error("Error submitting order:", error);
//   }
// };

// // Optional: subscribe to orders for admin panel
// export const subscribeOrders = (callback: (orders: any[]) => void) => {
//   const q = query(ordersCollection, orderBy("timestamp", "desc"));
//   return onSnapshot(q, (snapshot) => {
//     const orders: any[] = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
//     callback(orders);
//   });
// };



// services/orderService.ts
import { db } from "../firebase-config";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  Timestamp,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { OrderStatus } from "../types";

// Orders collection reference
const ordersCollection = collection(db, "orders");

// Function to submit order
export const submitOrder = async (order: any) => {
  try {
    await addDoc(ordersCollection, {
      ...order,
      status: "pending" as OrderStatus, // every new order starts as pending
      timestamp: Timestamp.fromDate(new Date()), // Firestore timestamp
    });
    console.log("Order submitted successfully!");
  } catch (error) {
    console.error("Error submitting order:", error);
  }
};

// Optional: subscribe to orders for admin panel
export const subscribeOrders = (callback: (orders: any[]) => void) => {
  const q = query(ordersCollection, orderBy("timestamp", "desc"));
  return onSnapshot(q, (snapshot) => {
    const orders: any[] = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(orders);
  });
};

// Admin: update an order's status (pending/processing/dispatched/delivered/cancelled)
export const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
  try {
    const orderRef = doc(db, "orders", orderId);
    await updateDoc(orderRef, { status });
  } catch (error) {
    console.error("Error updating order status:", error);
    throw error;
  }
};

// Admin: permanently delete an order
export const deleteOrder = async (orderId: string) => {
  try {
    const orderRef = doc(db, "orders", orderId);
    await deleteDoc(orderRef);
  } catch (error) {
    console.error("Error deleting order:", error);
    throw error;
  }
};