import React, { useEffect, useState } from "react";

export default function OrderList() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Dummy Data
    const dummyOrders = [
      {
        name: "Charishma",
        orderId: "ORD12345",
        orderDate: "2025-01-12",
        amount: "₹450",
      },
      {
        name: "Ananya",
        orderId: "ORD67890",
        orderDate: "2025-01-18",
        amount: "₹820",
      },
      {
        name: "Suresh",
        orderId: "ORD88991",
        orderDate: "2025-01-21",
        amount: "₹1200",
      },
    ];

    setOrders(dummyOrders);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-gray-100 p-10">
      <div className="bg-white shadow-2xl rounded-2xl p-8 border border-gray-200">

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-black">Order List</h1>
        </div>

        <div className="rounded-xl border border-gray-300 overflow-visible">
          {orders.length === 0 ? (
            <p className="p-5 text-gray-600 text-lg">No orders found.</p>
          ) : (
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-black text-white">
                <tr>
                  <th className="py-3 px-4 border-r border-gray-600">S.No</th>
                  <th className="py-3 px-4 border-r border-gray-600">Name</th>
                  <th className="py-3 px-4 border-r border-gray-600">Order ID</th>
                  <th className="py-3 px-4 border-r border-gray-600">Order Date</th>
                  <th className="py-3 px-4">Amount</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-gray-100" : "bg-white"}>
                    <td className="py-3 px-4 border-r border-gray-300">{index + 1}</td>
                    <td className="py-3 px-4 border-r border-gray-300">{order.name}</td>
                    <td className="py-3 px-4 border-r border-gray-300">{order.orderId}</td>
                    <td className="py-3 px-4 border-r border-gray-300">{order.orderDate}</td>
                    <td className="py-3 px-4">{order.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
