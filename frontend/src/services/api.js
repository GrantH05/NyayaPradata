import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});


// =======================
// AUTH
// =======================

export const loginUser = (data) =>
  api.post("/login", data);

export const createUser = (data) =>
  api.post("/create-user", data);


// =======================
// USERS
// =======================

export const getUsers = () =>
  api.get("/users");


// =======================
// CASES
// =======================

export const getCases = () =>
  api.get("/cases");


// =======================
// DIRECTIVES
// =======================

export const getAllDirectives = () =>
  api.get("/directives");

export const getUserDirectives = (id) =>
  api.get(`/user-directives/${id}`);

export const updateDirective = (
  id,
  status
) =>
  api.put(`/directive/${id}`, {
    status,
  });


// =======================
// FILE UPLOAD
// =======================

export const uploadPDF = (
  formData
) =>
  api.post(
    "/upload",
    formData,
    {
      headers: {
        "Content-Type":
        "multipart/form-data",
      },
    }
  );


export default api;
