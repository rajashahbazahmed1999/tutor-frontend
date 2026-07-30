import API from "./api";

export const getClasses = async () => {
    const response = await API.get("/classes");
    return response.data;
};

export const getStudentClasses = async () => {
    const response = await API.get("/classes/student");
    return response.data;
};

export const createClass = async (classData) => {
    const response = await API.post("/classes", classData);
    return response.data;
};

export const updateClass = async (id, classData) => {
    const response = await API.put(`/classes/${id}`, classData);
    return response.data;
};

export const deleteClass = async (id) => {
    const response = await API.delete(`/classes/${id}`);
    return response.data;
};

export const getTutors = async () => {
    const response = await API.get("/users/tutors");
    return response.data;
};

export const getSubjects = async () => {
    const response = await API.get("/subjects");
    return response.data;
};
