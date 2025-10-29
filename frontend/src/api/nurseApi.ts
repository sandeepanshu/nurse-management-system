import axios from "axios";

const BASE_URL = "http://localhost:5000/api/nurses";

export const getNurses = async () =>
  (await axios.get(`${BASE_URL}/getNurses`)).data;

export const addNurse = async (payload: any) =>
  (await axios.post(`${BASE_URL}/addNurse`, payload)).data;

export const updateNurse = async (id: number, payload: any) =>
  (await axios.put(`${BASE_URL}/${id}`, payload)).data;

export const deleteNurse = async (id: number) =>
  (await axios.delete(`${BASE_URL}/${id}`)).data;
