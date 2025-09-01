import api from "./api";

export const assignBranch = (data) => api.post("/UserBranchAssignment/assign", data);

export const getAssignmentsByUser = (userId) => api.get(`/UserBranchAssignment/user/${userId}`);

export const getAssignmentsByManager = (managerId) => api.get(`/UserBranchAssignment/manager/${managerId}`);
