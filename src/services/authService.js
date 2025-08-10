import api from "./api";

export const login = (data) => api.post("/auth/login", data);

export const register = (data) => api.post("/auth/register", data);

export const register_admin = (data) => api.post("/auth/register-admin", data)

export const googleLogin = (idToken) => {
  return api.post("/auth/google-login", { IdToken: idToken });
};

