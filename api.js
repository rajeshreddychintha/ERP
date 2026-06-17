// import axios from "axios";

// const API_URL = "http://localhost:8080/api/production_orders";
// const BOM_URL = "http://localhost:8080/api/bom";
// const INVENTORY_URL = "http://localhost:8080/api/inventory";

// export const getProductionOrders = () => axios.get(API_URL);
// export const createProductionOrder = (order) => axios.post(API_URL, order);
// export const updateProductionOrder = (id, order) => axios.put(`${API_URL}/${id}`, order);
// export const deleteProductionOrder = (id) => axios.delete(`${API_URL}/${id}`);

// // BOM
// export const getBOMByProduct = (productName) => axios.get(`${BOM_URL}/${encodeURIComponent(productName)}`);

// // Inventory
// export const getInventoryByComponent = (componentName) => axios.get(`${INVENTORY_URL}/${encodeURIComponent(componentName)}`);
// export const createOrUpdateInventory = (inventory) => axios.post(`${INVENTORY_URL}`, inventory);

import axios from "axios";

// const API_URL = "http://localhost:8080/api/production_orders";
const API_URL = "http://localhost:8080/api/production_order";
const BOM_URL = "http://localhost:8080/api/bom";
const INVENTORY_URL = "http://localhost:8080/api/inventory";

export const getProductionOrders = () => axios.get(API_URL);
export const createProductionOrder = (order) => axios.post(API_URL, order);
export const updateProductionOrder = (id, order) => axios.put(`${API_URL}/${id}`, order);
export const deleteProductionOrder = (id) => axios.delete(`${API_URL}/${id}`);

// BOM
export const getBOMByProduct = (productName) => axios.get(`${BOM_URL}/${encodeURIComponent(productName)}`);

// Inventory
export const getInventoryByComponent = (componentName) => axios.get(`${INVENTORY_URL}/${encodeURIComponent(componentName)}`);
export const createOrUpdateInventory = (inventory) => axios.post(`${INVENTORY_URL}`, inventory);
