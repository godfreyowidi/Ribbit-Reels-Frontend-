import api from "./api";

export const getProgress = async (branchId) => {
  const response = await api.get("/UserLearningProgress", {
    params: { branchId },
  });
  return response.data;
};

export const updateProgress = async (data) => {
  const response = await api.put("/UserLearningProgress", data);
  return response.data;
};

export const getCompletedBranches = async (userId) => {
  const response = await api.get("/UserLearningProgress/completed", {
    params: { userId },
  });
  return response.data;
};
