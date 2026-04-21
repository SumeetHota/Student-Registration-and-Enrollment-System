import API from "./api";

// Bulk enroll
export const enrollAll = () =>
  API.post("/enrollments/bulk");

// Get enrollments
export const getEnrollments = () => API.get("/enrollments");

// Drop course
export const dropCourse = (id) =>
  API.delete(`/enrollments/${id}`);