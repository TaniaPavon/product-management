import axios from "axios";
import type { Product } from "../types/Product";


const API_URL = "https:// 693e4364f55f1be79304adb5693e4364f55f1be79304adb5.mockapi.io/";
export const getProducts = async (): Promise<Product[]> => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const createProduct = async (product: Product): Promise<Product> => {
  const res = await axios.post(API_URL, product);
  return res.data;
};

export const updateProduct = async (
  id: string,
  product: Product
): Promise<Product> => {
  const res = await axios.put(`${API_URL}/${id}`, product);
  return res.data;
};

export const deleteProduct = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};
