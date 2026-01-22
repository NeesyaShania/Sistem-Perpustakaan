import api from "./api";

export const getBuku = () => api.get("/buku");
export const createBuku = (data) => api.post("/buku", data);
export const updateBuku = (id, data) => api.put("/buku/{id}", data);
export const deleteBuku = (id) => api.delete("/buku/{id}");