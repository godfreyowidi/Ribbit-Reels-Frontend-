// branchService.js
import api from "./api";

export const getAllBranches = () => api.get("/branch");
export const getBranchById = (id) => api.get(`/branch/${id}`);
export const createBranch = (data) => api.post("/branch", data);
export const updateBranch = (id, data) => api.put(`/branch/${id}`, data);
export const deleteBranch = (id) => api.delete(`/branch/${id}`);
