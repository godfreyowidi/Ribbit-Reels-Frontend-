import api from "./api";

// get a leaf by id
export const getLeafById = async (leafId) => { const res = await api.get(`/leaf/${leafId}`); return res.data; };

// create a manual (uploaded video) leaf
export const createManualLeaf = (branchId, leafData) => api.post(`/leaf/${branchId}/manual`, leafData, { headers: { "Content-Type": "multipart/form-data" },});

// create a YT-based leaf
export const createYouTubeLeaf = (branchId, videoId) => api.post(`/leaf/${branchId}/youtube`, { videoId });

// search YT
export const searchYouTube = async (query, maxResults = 5) => {
  if (!query.trim()) return [];
  const res = await api.get(`/youtube/search`, {
    params: { query, maxResults },
  });
  return res.data.videos;
};
