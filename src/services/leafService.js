import api from "./api";

export const getLeavesByBranchId = (branchId) =>
  api.get(`/branches/${branchId}/leaves`);

export const createLeaf = (branchId, data) =>
  api.post(`/branches/${branchId}/leaves`, data);
