import api from "./api";

export const assignBranch = (data) => api.post("/assignments", data);
export const getAssignmentsByUser = (userId) =>
  api.get(`/assignments/user/${userId}`);
export const getAssignmentsByManager = (managerId) =>
  api.get(`/assignments/manager/${managerId}`);
