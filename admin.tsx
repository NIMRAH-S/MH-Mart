import React, { useEffect, useState } from "react";
import { subscribeOrders } from "./services/orderService";
import { Order } from "./types";

const Admin: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeOrders(setOrders);
    return () => unsubscribe();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">MH Mart Orders Dashboard</h1>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <table className="min-w-full border border-gray-200 rounded-lg">
          <thead>
            <tr className="bg-green-600 text-white">
              <th className="p-2">Time</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Payment</th>
              <th>Items</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t border-gray-200">
                <td className="p-2">{o.timestamp?.toDate().toLocaleString()}</td>
                <td>{o.customerName}</td>
                <td>{o.phone}</td>
                <td>{o.address}</td>
                <td>{o.paymentMethod}</td>
                <td>{o.items.map(i => `${i.name} x${i.quantity}`).join(", ")}</td>
                <td>Rs. {o.totalAmount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Admin;
