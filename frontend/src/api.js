import axios from "axios";

const URL = "http://localhost:8080/students";

export const getStudents = () => axios.get(URL);
export const addStudent = (data) => axios.post(URL, data);
export const updateStudent = (id, data) => axios.put(`${URL}/${id}`, data);
export const deleteStudent = (id) => axios.delete(`${URL}/${id}`);