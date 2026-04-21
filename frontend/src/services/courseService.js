import API from "./api";

// Create course (Admin)
export const createCourse = (data) => API.post("/courses", data);

// Get all courses
export const getCourses = () => API.get("/courses");