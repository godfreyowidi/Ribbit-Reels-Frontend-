import api from "./api";

export const getAllBranches = () => api.get("/branches");
export const getBranchById = (id) => api.get(`/branches/${id}`);
export const createBranch = (data) => api.post("/branches", data);
export const updateBranch = (id, data) => api.put(`/branches/${id}`, data);
export const deleteBranch = (id) => api.delete(`/branches/${id}`);
