import axios from 'axios';
const API = 'http://localhost:5000/api/nurses/getNurses';

export const getNurses = async () => (await axios.get(API)).data;
export const addNurse = async (payload:any) => (await axios.post(API, payload)).data;
export const updateNurse = async (id:number, payload:any) => (await axios.put(`${API}/${id}`, payload)).data;
export const deleteNurse = async (id:number) => (await axios.delete(`${API}/${id}`)).data;
