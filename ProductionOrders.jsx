// import React, { useEffect, useState } from "react";
// import {
//   getProductionOrders,
//   createProductionOrder,
//   updateProductionOrder,
//   deleteProductionOrder,
// } from "./api";
// import ProductionOrderForm from "./ProductionOrderForm";
// import "./productionOrders.css";

// export default function ProductionOrders() {
//   const [orders, setOrders] = useState([]);
//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("");
//   const [page, setPage] = useState(1);
//   const [editingOrder, setEditingOrder] = useState(null);
//   const [showForm, setShowForm] = useState(false);

//   useEffect(() => { fetchOrders(); }, []);

//   const fetchOrders = async () => {
//     try {
//       const res = await getProductionOrders();
//       setOrders(res.data);
//     } catch (err) { alert("Failed to load orders"); }
//   };

//   const handleSubmitForm = async (form) => {
//     try {
//       if (editingOrder) {
//         const res = await updateProductionOrder(editingOrder.productionOrderId, form);
//         setOrders((prev) => prev.map((o) => o.productionOrderId === editingOrder.productionOrderId ? res.data : o));
//       } else {
//         const res = await createProductionOrder(form);
//         const newOrder = res.data;
//         alert(`New Order Created: ${newOrder.manufacturingOrder}`);
//         setOrders((prev) => [newOrder, ...prev]);
//       }
//       setShowForm(false);
//       setEditingOrder(null);
//     } catch (err) {
//       alert("Save failed: " + (err.response?.data?.message || err.message));
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this order?")) return;
//     await deleteProductionOrder(id);
//     setOrders((prev) => prev.filter((o) => o.productionOrderId !== id));
//   };

//   const rowsPerPage = 5;
//   const filtered = orders.filter(
//     (o) =>
//       (o.orderName?.toLowerCase().includes(search.toLowerCase()) ||
//         o.productName?.toLowerCase().includes(search.toLowerCase())) &&
//       (statusFilter ? o.status === statusFilter : true)
//   );
//   const totalPages = Math.ceil(filtered.length / rowsPerPage) || 1;
//   const current = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

//   return (
//     <div className="orders-container">
//       <h2 className="page-header">Production Orders</h2>

//       <div className="orders-header">
//         <input type="text" placeholder="Search by name or product" value={search} onChange={(e) => setSearch(e.target.value)} />
//         {/* <input type="text" placeholder="Search name" value={search} onChange={(e) => setSearch(e.target.value)} /> */}
//         <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
//           <option value="">All Status</option>
//           <option value="pending">Pending</option>
//           <option value="scheduled">Scheduled</option>
//           <option value="completed">Completed</option>
//           <option value="materials_missing">Materials Missing</option>
//         </select>
//         <button className="btn-add" onClick={() => setShowForm(true)}>+ Add Production Order</button>
//       </div>

//       {showForm && (
//         <ProductionOrderForm
//           initialData={editingOrder || {}}
//           onCancel={() => { setShowForm(false); setEditingOrder(null); }}
//           onSubmit={handleSubmitForm}
//         />
//       )}

//       <table className="orders-table">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Order Name</th>
//             <th>Product</th>
//             <th>Color</th>
//             <th>Size</th>
//             <th>Status</th>
//             <th>Manufacturing Order</th>
//             <th>Materials</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {current.map((o) => (
//             <tr key={o.productionOrderId}>
//               <td>{o.productionOrderId}</td>
//               <td>{o.orderName}</td>
//               <td>{o.productName}</td>
//               <td>{o.color}</td>
//               <td>{o.size}</td>
//               <td className={o.status === "materials_missing" ? "highlight-missing" : ""}>
//                 {o.status}
//               </td>
//               <td>{o.manufacturingOrder}</td>
//               <td>{o.materialsSummary ? o.materialsSummary : "-"}</td>
//               <td>
//                 <button className="btn-icon btn-edit" onClick={() => { setEditingOrder(o); setShowForm(true); }}>✏️</button>
//                 <button className="btn-icon btn-delete" onClick={() => handleDelete(o.productionOrderId)}>🗑️</button>
//               </td>
//             </tr>
//           ))}
//           {current.length === 0 && (
//             <tr><td colSpan="9">No records found</td></tr>
//           )}
//         </tbody>
//       </table>

//       <div className="pagination">
//         {Array.from({ length: totalPages }, (_, i) => (
//           <button key={i} className={`pagination-btn ${page === i + 1 ? "active" : ""}`} onClick={() => setPage(i + 1)}>{i + 1}</button>
//         ))}
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import {
  getProductionOrders,
  createProductionOrder,
  updateProductionOrder,
  deleteProductionOrder,
} from "./api";
import ProductionOrderForm from "./ProductionOrderForm";
import "./productionOrders.css";

export default function ProductionOrders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [editingOrder, setEditingOrder] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    try {
      const res = await getProductionOrders();
      setOrders(res.data);
    } catch (err) { alert("Failed to load orders"); }
  };

  const handleSubmitForm = async (form) => {
    try {
      if (editingOrder) {
        const res = await updateProductionOrder(editingOrder.productionOrderId, form);
        setOrders((prev) => prev.map((o) => o.productionOrderId === editingOrder.productionOrderId ? res.data : o));
      } else {
        const res = await createProductionOrder(form);
        const newOrder = res.data;
        alert(`New Order Created: ${newOrder.manufacturingOrder}`);
        setOrders((prev) => [newOrder, ...prev]);
      }
      setShowForm(false);
      setEditingOrder(null);
    } catch (err) {
      alert("Save failed: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this order?")) return;
    await deleteProductionOrder(id);
    setOrders((prev) => prev.filter((o) => o.productionOrderId !== id));
  };

  const rowsPerPage = 5;
  const filtered = orders.filter(
    (o) =>
      (o.orderName?.toLowerCase().includes(search.toLowerCase()) ||
        o.productName?.toLowerCase().includes(search.toLowerCase())) &&
      (statusFilter ? o.status === statusFilter : true)
  );
  const totalPages = Math.ceil(filtered.length / rowsPerPage) || 1;
  const current = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  return (
    <div className="orders-container">
      <h2 className="page-header">Production Orders</h2>

      <div className="orders-header">
        <input type="text" placeholder="Search by name or product" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="scheduled">Scheduled</option>
          <option value="completed">Completed</option>
          <option value="materials_missing">Materials Missing</option>
        </select>
        <button className="btn-add" onClick={() => setShowForm(true)}>+ Add Production Order</button>
      </div>

      {showForm && (
        <ProductionOrderForm
          initialData={editingOrder || {}}
          onCancel={() => { setShowForm(false); setEditingOrder(null); }}
          onSubmit={handleSubmitForm}
        />
      )}

      <table className="orders-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Order Name</th>
            <th>Product</th>
            <th>Color</th>
            <th>Size</th>
            <th>Status</th>
            <th>Manufacturing Order</th>
            <th>Materials</th>
            <th>Created By</th> {/* new */}
            {/* <th>Estimated Production</th> new */}
            <th>Planned Start</th>
            <th>Actual Start</th>
            <th>Estimated End</th>
            <th>Priority</th>
            <th>Fabric</th>
            <th>Pattern</th>
            <th>Packaging</th>
            <th>Handling Notes</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {current.map((o) => (
            <tr key={o.productionOrderId}>
              <td>{o.productionOrderId}</td>
              <td>{o.orderName}</td>
              <td>{o.productName}</td>
              <td>{o.color}</td>
              <td>{o.size}</td>
              <td className={o.status === "materials_missing" ? "highlight-missing" : ""}>
                {o.status}
              </td>
              <td>{o.manufacturingOrder}</td>
              <td>{o.materialsSummary ? o.materialsSummary : "-"}</td>
              <td>{o.createdBy || "-"}</td>
              {/* <td>{o.estimatedProduction ? (o.estimatedProduction.split('T')[0]) : "-"}</td> */}
              <td>{o.plannedStart || "-"}</td>
              <td>{o.actualStart || "-"}</td>
              <td>{o.estimatedEndDate || "-"}</td>
              <td>{o.priorityLevel || "-"}</td>
              <td>{o.fabricType || "-"}</td>
              <td>{o.patternType || "-"}</td>
              <td>{o.packagingInstructions || "-"}</td>
              <td>{o.specialHandlingNotes || "-"}</td>

              <td>
                <button className="btn-icon btn-edit" onClick={() => { setEditingOrder(o); setShowForm(true); }}>✏️</button>
                <button className="btn-icon btn-delete" onClick={() => handleDelete(o.productionOrderId)}>🗑️</button>
              </td>
            </tr>
          ))}
          {current.length === 0 && (
            <tr><td colSpan="11">No records found</td></tr>
          )}
        </tbody>
      </table>

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button key={i} className={`pagination-btn ${page === i + 1 ? "active" : ""}`} onClick={() => setPage(i + 1)}>{i + 1}</button>
        ))}
      </div>
    </div>
  );
}
