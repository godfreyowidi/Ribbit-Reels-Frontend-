import api from "./api";

export const getUserProgress = (userId, branchId) =>
  api.get(`/UserLearningProgress`, {
    params: { userId, branchId },
  });

export const updateUserProgress = (data) =>
  api.put("/UserLearningProgress", data);
