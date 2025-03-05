import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import OrdersTable from "./components/OrdersTable";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Restaurant Orders</h1>
        <OrdersTable />
      </div>
    </QueryClientProvider>
  );
}

export default App;
// import React, { useState, useMemo } from "react";
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import { Table, Button, Select } from "antd";
// // import axios from "axios";
// import ordersData from "./data";

// const fetchOrders = async () => {
//   return ordersData;
// };

// const updateOrderStatus = async (orderId) => {
//   const order = ordersData.find((o) => o.id === orderId);
//   if (order) {
//     order.status = "Completed";
//   }
// };

// const OrdersTable = () => {
//   const queryClient = useQueryClient();
//   const { data: orders = [], isLoading } = useQuery({
//     queryKey: ["orders"],
//     queryFn: fetchOrders,
//   });

//   const mutation = useMutation({
//     mutationFn: updateOrderStatus,
//     onSuccess: () => {
//       queryClient.invalidateQueries(["orders"]);
//     },
//   });

//   const [filterStatus, setFilterStatus] = useState("All");
//   const [sortKey, setSortKey] = useState("date");

//   const filteredOrders = useMemo(() => {
//     let filtered = orders;
//     if (filterStatus !== "All") {
//       filtered = orders.filter((order) => order.status === filterStatus);
//     }
//     return filtered.sort((a, b) => (sortKey === "price" ? b.totalPrice - a.totalPrice : new Date(b.timestamp) - new Date(a.timestamp)));
//   }, [orders, filterStatus, sortKey]);

//   const columns = [
//     { title: "Order ID", dataIndex: "id", key: "id" },
//     { title: "Customer Name", dataIndex: "customer", key: "customer" },
//     { title: "Items Ordered", dataIndex: "items", key: "items", render: (items) => items.join(", ") },
//     { title: "Total Price", dataIndex: "totalPrice", key: "totalPrice" },
//     { title: "Status", dataIndex: "status", key: "status" },
//     { title: "Order Timestamp", dataIndex: "timestamp", key: "timestamp" },
//     {
//       title: "Action",
//       key: "action",
//       render: (_, record) =>
//         record.status === "Pending" ? (
//           <Button type="primary" onClick={() => mutation.mutate(record.id)}>
//             Complete Order
//           </Button>
//         ) : (
//           "Completed"
//         ),
//     },
//   ];

//   return (
//     <div className="p-4">
//       <div className="flex gap-4 mb-4">
//         <Select value={filterStatus} onChange={setFilterStatus} options={[{ label: "All", value: "All" }, { label: "Pending", value: "Pending" }, { label: "Completed", value: "Completed" }]} />
//         <Select value={sortKey} onChange={setSortKey} options={[{ label: "Date", value: "date" }, { label: "Total Price", value: "price" }]} />
//       </div>
//       <Table dataSource={filteredOrders} columns={columns} rowKey="id" loading={isLoading} />
//     </div>
//   );
// };

// export default React.memo(OrdersTable);

