// import React, { useEffect, useState } from "react";
// import { getBOMByProduct, getInventoryByComponent } from "./api";
// import "./productionOrdersForm.css";

// const productToLine = {
//   Shirt: "Assembly Line 1",
//   "T-Shirt": "Assembly Line 1",
//   Pants: "Assembly Line 2",
//   Jeans: "Assembly Line 2",
//   Shorts: "Assembly Line 2",
//   Jacket: "Assembly Line 3",
//   Kurta: "Assembly Line 4",
//   Sweater: "Assembly Line 4",
// };

// export default function ProductionOrderForm({ initialData = {}, onCancel, onSubmit }) {
//   const [form, setForm] = useState({
//     orderName: "", workCenter: "", productName: "", color: "",
//     unitPrice: "", plannedStart: "", actualStart: "", manufacturingOrder: "",
//     status: "pending", size: "", quantity: "", discount: ""
//   });
//   const [errors, setErrors] = useState({});
//   const [bomItems, setBomItems] = useState([]);
//   const [showBomDialog, setShowBomDialog] = useState(false);
//   const [availabilityCheckedItems, setAvailabilityCheckedItems] = useState([]);

//   useEffect(() => {
//     if (initialData) setForm((prev) => ({ ...prev, ...initialData }));
//   }, [initialData]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     let updated = { ...form, [name]: value };
//     if (name === "productName") updated.workCenter = productToLine[value] || "";
//     setForm(updated);
//     if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
//   };

//   const handleSubmit = async (e) => {
//     e?.preventDefault?.();

//     const newErrors = {};
//     const requiredFields = ["orderName","productName","color","unitPrice","plannedStart","actualStart","size","quantity"];
//     requiredFields.forEach((field) => { if (!form[field]) newErrors[field] = "This field is required."; });
//     if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }

//     try {
//       const bomRes = await getBOMByProduct(form.productName);
//       const bomData = bomRes.data || [];
//       setBomItems(bomData);

//       const qty = Number(form.quantity) || 0;
//       const multiplied = bomData.map(item => ({
//         ...item,
//         totalQuantity: (Number(item.quantity) || 0) * qty
//       }));

//       const checked = [];
//       for (const item of multiplied) {
//         try {
//           const invRes = await getInventoryByComponent(item.componentName);
//           const inv = invRes.data || { availableQty: 0, componentName: item.componentName, unit: item.unit };
//           const available = Number(inv.availableQty || 0);
//           const required = Number(item.totalQuantity || 0);
//           const shortage = Math.max(0, required - available);
//           checked.push({
//             componentName: item.componentName,
//             required,
//             available,
//             shortage,
//             unit: item.unit
//           });
//         } catch (err) {
//           checked.push({
//             componentName: item.componentName,
//             required: item.totalQuantity,
//             available: 0,
//             shortage: item.totalQuantity,
//             unit: item.unit
//           });
//         }
//       }

//       setAvailabilityCheckedItems(checked);
//       setShowBomDialog(true);
//     } catch (err) {
//       // No BOM found or error — proceed to confirm save
//       confirmSave();
//     }
//   };

//   const confirmSave = () => {
//     const formToSave = { ...form };
//     if (!formToSave.manufacturingOrder) {
//       formToSave.manufacturingOrder = `MO-${Date.now()}`;
//     }
//     setShowBomDialog(false);
//     onSubmit(formToSave);
//   };

//   const cancelBomDialog = () => setShowBomDialog(false);

//   return (
//     <div className="overlay">
//       <div className="modal-box">
//         <h2>{initialData?.productionOrderId ? "Edit Production Order" : "Add Production Order"}</h2>

//         <form onSubmit={handleSubmit} className="form-grid">
//           <div>
//             <label>Order Name <span className="required">*</span></label>
//             <input name="orderName" value={form.orderName} onChange={handleChange} style={errors.orderName ? { border: "1px solid red" } : {}}/>
//             {errors.orderName && <div className="error-text">{errors.orderName}</div>}
//           </div>

//           <div>
//             <label>Work Center</label>
//             <input name="workCenter" value={form.workCenter} readOnly />
//           </div>

//           <div>
//             <label>Product <span className="required">*</span></label>
//             <select name="productName" value={form.productName} onChange={handleChange} style={errors.productName ? { border: "1px solid red" } : {}}>
//               <option value="">-- Select Product --</option>
//               <option>Shirt</option>
//               <option>T-Shirt</option>
//               <option>Pants</option>
//               <option>Jeans</option>
//               <option>Shorts</option>
//               <option>Jacket</option>
//               <option>Kurta</option>
//               <option>Sweater</option>
//             </select>
//             {errors.productName && <div className="error-text">{errors.productName}</div>}
//           </div>

//           <div>
//             <label>Color <span className="required">*</span></label>
//             <select name="color" value={form.color} onChange={handleChange} style={errors.color ? { border: "1px solid red" } : {}}>
//               <option value="">-- Select Color --</option>
//               <option>Red</option><option>Blue</option><option>Green</option>
//               <option>Black</option><option>White</option><option>Yellow</option>
//               <option>Gray</option><option>Brown</option>
//             </select>
//             {errors.color && <div className="error-text">{errors.color}</div>}
//           </div>

//           <div>
//             <label>Size <span className="required">*</span></label>
//             <select name="size" value={form.size} onChange={handleChange} style={errors.size ? { border: "1px solid red" } : {}}>
//               <option value="">-- Select Size --</option>
//               <option>S</option><option>M</option><option>L</option><option>XL</option><option>XXL</option>
//             </select>
//             {errors.size && <div className="error-text">{errors.size}</div>}
//           </div>

//           <div>
//             <label>Status</label>
//             <select name="status" value={form.status} onChange={handleChange}>
//               <option value="pending">Pending</option>
//               <option value="scheduled">Scheduled</option>
//               <option value="completed">Completed</option>
//             </select>
//           </div>

//           <div className="form-section">
//             <h3>Scheduling</h3>
//             <div>
//               <label>Planned Start <span className="required">*</span></label>
//               <input type="date" name="plannedStart" value={form.plannedStart} onChange={handleChange} style={errors.plannedStart ? { border: "1px solid red" } : {}} />
//               {errors.plannedStart && <div className="error-text">{errors.plannedStart}</div>}
//             </div>
//             <div>
//               <label>Actual Start <span className="required">*</span></label>
//               <input type="date" name="actualStart" value={form.actualStart} onChange={handleChange} style={errors.actualStart ? { border: "1px solid red" } : {}} />
//               {errors.actualStart && <div className="error-text">{errors.actualStart}</div>}
//             </div>
//           </div>

//           <div className="form-section">
//             <h3>Costing</h3>
//             <div>
//               <label>Unit Price <span className="required">*</span></label>
//               <input type="number" step="0.01" name="unitPrice" value={form.unitPrice} onChange={handleChange} style={errors.unitPrice ? { border: "1px solid red" } : {}} />
//               {errors.unitPrice && <div className="error-text">{errors.unitPrice}</div>}
//             </div>
//             <div>
//               <label>Quantity <span className="required">*</span></label>
//               <input type="number" name="quantity" value={form.quantity} onChange={handleChange} style={errors.quantity ? { border: "1px solid red" } : {}} />
//               {errors.quantity && <div className="error-text">{errors.quantity}</div>}
//             </div>
//             <div>
//               <label>Discount (%)</label>
//               <input type="number" step="0.01" name="discount" value={form.discount} onChange={handleChange} />
//             </div>
//           </div>
//         </form>

//         <div className="button-group">
//           <button type="button" className="btn-save" onClick={handleSubmit}>Save</button>
//           <button type="button" className="btn-discard" onClick={onCancel}>Cancel</button>
//         </div>

//         {showBomDialog && (
//           <div className="modal-overlay" role="dialog" aria-modal="true">
//             <div className="modal-content">
//               <h3>Confirm Bill of Materials</h3>
//               <p>Please confirm required components and availability for this order.</p>

//               <table className="modal-table">
//                 <thead>
//                   <tr>
//                     <th>Component</th>
//                     <th>Required</th>
//                     <th>Available</th>
//                     <th>Shortage</th>
//                     <th>Unit</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {availabilityCheckedItems.map((it) => (
//                     <tr key={it.componentName} style={ it.shortage > 0 ? { background: "#fff1f0" } : {} }>
//                       <td>{it.componentName}</td>
//                       <td>{it.required}</td>
//                       <td>{it.available}</td>
//                       <td>{it.shortage > 0 ? it.shortage : "-"}</td>
//                       <td>{it.unit || "-"}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>

//               <div className="modal-buttons">
//                 <button className="btn-discard" onClick={cancelBomDialog}>Cancel</button>
//                 <button className="btn-save" onClick={confirmSave}>Confirm & Save</button>
//               </div>
//             </div>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import { getBOMByProduct, getInventoryByComponent } from "./api";
import "./productionOrdersForm.css";

const productToLine = {
  Shirt: "Assembly Line 1",
  "T-Shirt": "Assembly Line 1",
  Pants: "Assembly Line 2",
  Jeans: "Assembly Line 2",
  Shorts: "Assembly Line 2",
  Jacket: "Assembly Line 3",
  Kurta: "Assembly Line 4",
  Sweater: "Assembly Line 4",
};

export default function ProductionOrderForm({ initialData = {}, onCancel, onSubmit }) {
  const [form, setForm] = useState({
    orderName: "", workCenter: "", productName: "", color: "",
    unitPrice: "", plannedStart: "", actualStart: "", manufacturingOrder: "",
    status: "pending", size: "", quantity: "", discount: "",
    createdBy: "", estimatedEndDate: "" ,priorityLevel: "",fabricType: "", patternType: "",
    packagingInstructions: "",specialHandlingNotes: "",

  });
  const [errors, setErrors] = useState({});
  const [bomItems, setBomItems] = useState([]);
  const [showBomDialog, setShowBomDialog] = useState(false);
  const [availabilityCheckedItems, setAvailabilityCheckedItems] = useState([]);

  useEffect(() => {
    if (initialData) setForm((prev) => ({ ...prev, ...initialData }));
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updated = { ...form, [name]: value };
    if (name === "productName") updated.workCenter = productToLine[value] || "";
    setForm(updated);
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault?.();

    const newErrors = {};
    const requiredFields = [
      "orderName","productName","color","unitPrice","plannedStart",
      "actualStart","size","quantity","createdBy","estimatedEndDate","priorityLevel", "fabricType", "patternType"
    ];
    requiredFields.forEach((field) => { if (!form[field]) newErrors[field] = "This field is required."; });
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }

    try {
      const bomRes = await getBOMByProduct(form.productName);
      const bomData = bomRes.data || [];
      setBomItems(bomData);

      const qty = Number(form.quantity) || 0;
      const multiplied = bomData.map(item => ({
        ...item,
        totalQuantity: (Number(item.quantity) || 0) * qty
      }));

      const checked = [];
      for (const item of multiplied) {
        try {
          const invRes = await getInventoryByComponent(item.componentName);
          const inv = invRes.data || { availableQty: 0, componentName: item.componentName, unit: item.unit };
          const available = Number(inv.availableQty || 0);
          const required = Number(item.totalQuantity || 0);
          const shortage = Math.max(0, required - available);
          checked.push({
            componentName: item.componentName,
            required,
            available,
            shortage,
            unit: item.unit
          });
        } catch (err) {
          checked.push({
            componentName: item.componentName,
            required: item.totalQuantity,
            available: 0,
            shortage: item.totalQuantity,
            unit: item.unit
          });
        }
      }

      setAvailabilityCheckedItems(checked);
      setShowBomDialog(true);
    } catch (err) {
      // No BOM found or error — proceed to confirm save
      confirmSave();
    }
  };

  const confirmSave = () => {
    const formToSave = { ...form };
    if (!formToSave.manufacturingOrder) {
      formToSave.manufacturingOrder = `MO-${Date.now()}`;
    }
    setShowBomDialog(false);
    onSubmit(formToSave);
  };

  const cancelBomDialog = () => setShowBomDialog(false);

  return (
    <div className="overlay">
      <div className="modal-box">
        <h2>{initialData?.productionOrderId ? "Edit Production Order" : "Add Production Order"}</h2>

        <form onSubmit={handleSubmit} className="form-grid">
          <div>
            <label>Order Name <span className="required">*</span></label>
            <input name="orderName" value={form.orderName} onChange={handleChange} style={errors.orderName ? { border: "1px solid red" } : {}}/>
            {errors.orderName && <div className="error-text">{errors.orderName}</div>}
          </div>

          <div>
            <label>Work Center</label>
            <input name="workCenter" value={form.workCenter} readOnly />
          </div>

          <div>
            <label>Product <span className="required">*</span></label>
            <select name="productName" value={form.productName} onChange={handleChange} style={errors.productName ? { border: "1px solid red" } : {}}>
              <option value="">-- Select Product --</option>
              <option>Shirt</option>
              <option>T-Shirt</option>
              <option>Pants</option>
              <option>Jeans</option>
              <option>Shorts</option>
              <option>Jacket</option>
              <option>Kurta</option>
              <option>Sweater</option>
            </select>
            {errors.productName && <div className="error-text">{errors.productName}</div>}
          </div>

          <div>
            <label>Color <span className="required">*</span></label>
            <select name="color" value={form.color} onChange={handleChange} style={errors.color ? { border: "1px solid red" } : {}}>
              <option value="">-- Select Color --</option>
              <option>Red</option><option>Blue</option><option>Green</option>
              <option>Black</option><option>White</option><option>Yellow</option>
              <option>Gray</option><option>Brown</option>
            </select>
            {errors.color && <div className="error-text">{errors.color}</div>}
          </div>

          <div>
            <label>Size <span className="required">*</span></label>
            <select name="size" value={form.size} onChange={handleChange} style={errors.size ? { border: "1px solid red" } : {}}>
              <option value="">-- Select Size --</option>
              <option>S</option><option>M</option><option>L</option><option>XL</option><option>XXL</option>
            </select>
            {errors.size && <div className="error-text">{errors.size}</div>}
          </div>

          <div>
            <label>Priority Level <span className="required">*</span></label>
            <select name="priorityLevel" value={form.priorityLevel} onChange={handleChange}
              style={errors.priorityLevel ? { border: "1px solid red" } : {}}>
              <option value="">-- Select Priority --</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
            {errors.priorityLevel && <div className="error-text">{errors.priorityLevel}</div>}
          </div>

          <div>
            <label>Fabric Type <span className="required">*</span></label>
            <select name="fabricType" value={form.fabricType} onChange={handleChange}
              style={errors.fabricType ? { border: "1px solid red" } : {}}>
              <option value="">-- Select Fabric --</option>
              <option>Cotton</option>
              <option>Polyester</option>
              <option>Silk</option>
              <option>Linen</option>
              <option>Denim</option>
            </select>
            {errors.fabricType && <div className="error-text">{errors.fabricType}</div>}
          </div>

          <div>
            <label>Pattern Type <span className="required">*</span></label>
            <select name="patternType" value={form.patternType} onChange={handleChange}
              style={errors.patternType ? { border: "1px solid red" } : {}}>
              <option value="">-- Select Pattern --</option>
              <option>Solid</option>
              <option>Striped</option>
              <option>Printed</option>
              <option>Checked</option>
              <option>Embroidered</option>
            </select>
            {errors.patternType && <div className="error-text">{errors.patternType}</div>}
          </div>

          <div>
            <label>Packaging Instructions</label>
            <select name="packagingInstructions" value={form.packagingInstructions} onChange={handleChange}>
              <option value="">-- Select Packaging --</option>
              <option>Boxed</option>
              <option>Folded</option>
              <option>Rolled</option>
              <option>Hanger</option>
            </select>
          </div>

          <div>
            <label>Special Handling Notes</label>
            <select name="specialHandlingNotes" value={form.specialHandlingNotes} onChange={handleChange}>
              <option value="">-- Select Note --</option>
              <option>Avoid moisture</option>
              <option>Do not compress</option>
              <option>Keep wrinkle-free</option>
              <option>Keep away from direct sunlight</option>
              <option>None</option>

            </select>
          </div>


          <div>
            <label>Status</label>
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="pending">Pending</option>
              <option value="scheduled">Scheduled</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          {/* Scheduling */}
          <div className="form-section">
            <h3>Scheduling</h3>
            <div>
              <label>Planned Start <span className="required">*</span></label>
              <input type="date" name="plannedStart" value={form.plannedStart} onChange={handleChange} style={errors.plannedStart ? { border: "1px solid red" } : {}} />
              {errors.plannedStart && <div className="error-text">{errors.plannedStart}</div>}
            </div>
            <div>
              <label>Actual Start <span className="required">*</span></label>
              <input type="date" name="actualStart" value={form.actualStart} onChange={handleChange} style={errors.actualStart ? { border: "1px solid red" } : {}} />
              {errors.actualStart && <div className="error-text">{errors.actualStart}</div>}
            </div>

            <div>
            <label>EstimatedEndDate <span className="required">*</span></label>
            <input type="date" name="estimatedEndDate" value={form.estimatedEndDate} onChange={handleChange} style={errors.estimatedEndDate ? { border: "1px solid red" } : {}} />
            {errors.estimatedEndDate && <div className="error-text">{errors.estimatedEndDate}</div>}
          </div>

          </div>

          {/* Costing */}
          <div className="form-section">
            <h3>Costing</h3>
            <div>
              <label>Unit Price <span className="required">*</span></label>
              <input type="number" step="0.01" name="unitPrice" value={form.unitPrice} onChange={handleChange} style={errors.unitPrice ? { border: "1px solid red" } : {}} />
              {errors.unitPrice && <div className="error-text">{errors.unitPrice}</div>}
            </div>
            <div>
              <label>Quantity <span className="required">*</span></label>
              <input type="number" name="quantity" value={form.quantity} onChange={handleChange} style={errors.quantity ? { border: "1px solid red" } : {}} />
              {errors.quantity && <div className="error-text">{errors.quantity}</div>}
            </div>
            <div>
              <label>Discount (%)</label>
              <input type="number" step="0.01" name="discount" value={form.discount} onChange={handleChange} />
            </div>
          </div>

          {/* New fields */}
          <div>
            <label>Created By <span className="required">*</span></label>
            <input name="createdBy" value={form.createdBy} onChange={handleChange} style={errors.createdBy ? { border: "1px solid red" } : {}} />
            {errors.createdBy && <div className="error-text">{errors.createdBy}</div>}
          </div>

          

        </form>

        <div className="button-group">
          <button type="button" className="btn-save" onClick={handleSubmit}>Save</button>
          <button type="button" className="btn-discard" onClick={onCancel}>Cancel</button>
        </div>

        {showBomDialog && (
          <div className="modal-overlay" role="dialog" aria-modal="true">
            <div className="modal-content">
              <h3>Confirm Bill of Materials</h3>
              <p>Please confirm required components and availability for this order.</p>

              <table className="modal-table">
                <thead>
                  <tr>
                    <th>Component</th>
                    <th>Required</th>
                    <th>Available</th>
                    <th>Shortage</th>
                    <th>Unit</th>
                  </tr>
                </thead>
                <tbody>
                  {availabilityCheckedItems.map((it) => (
                    <tr key={it.componentName} style={ it.shortage > 0 ? { background: "#fff1f0" } : {} }>
                      <td>{it.componentName}</td>
                      <td>{it.required}</td>
                      <td>{it.available}</td>
                      <td>{it.shortage > 0 ? it.shortage : "-"}</td>
                      <td>{it.unit || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="modal-buttons">
                <button className="btn-discard" onClick={cancelBomDialog}>Cancel</button>
                <button className="btn-save" onClick={confirmSave}>Confirm & Save</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
