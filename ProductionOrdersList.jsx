import React from "react";

export default function ProductionOrdersList({ orders = [], onEdit, onDelete }) {
  return (
    <table className="orders-table" style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Order Name</th>
          <th>Work Center</th>
          <th>Product</th>
          <th>Color</th>
          <th>Unit Price</th>
          <th>Planned Start</th>
          <th>Planned End</th>
          <th>Actual Start</th>
          <th>Actual End</th>
          <th>Manufacturing Order</th>
          <th>Status</th>
          <th>Size</th>
          <th>Quantity</th>
          <th>Discount</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((o) => (
          <tr key={o.productionOrderId}>
            <td>{o.productionOrderId}</td>
            <td>{o.orderName}</td>
            <td>{o.workCenter}</td>
            <td>{o.productName}</td>
            <td>{o.color}</td>
            <td>{o.unitPrice}</td>
            <td>{o.plannedStart ? o.plannedStart.replace("T", " ") : ""}</td>
            <td>{o.plannedEnd ? o.plannedEnd.replace("T", " ") : ""}</td>
            <td>{o.actualStart ? o.actualStart.replace("T", " ") : ""}</td>
            <td>{o.actualEnd ? o.actualEnd.replace("T", " ") : ""}</td>
            <td>{o.manufacturingOrder}</td>
            <td>{o.status}</td>
            <td>{o.size}</td>
            <td>{o.quantity}</td>
            <td>{o.discount}</td>
            <td>
              <button onClick={() => onEdit(o)}>Edit</button>
              <button onClick={() => onDelete(o.productionOrderId)}>Delete</button>
            </td>
          </tr>
        ))}
        {orders.length === 0 && (
          <tr>
            <td colSpan="16" style={{ textAlign: "center" }}>No orders found.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
