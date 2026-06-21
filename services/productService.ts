import { db } from "../firebase-config";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
  getDocs,
} from "firebase/firestore";
import { Product } from "../types";

const productsCollection = collection(db, "products");

export type ProductInput = Omit<Product, "id">;

export const subscribeProducts = (callback: (products: Product[]) => void) => {
  const q = query(productsCollection, orderBy("name", "asc"));
  return onSnapshot(q, (snapshot) => {
    const products: Product[] = snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...(docSnap.data() as Omit<Product, "id">),
    }));
    callback(products);
  });
};

export const createProduct = async (data: ProductInput) => {
  await addDoc(productsCollection, data);
};

export const updateProduct = async (productId: string, data: Partial<ProductInput>) => {
  const productRef = doc(db, "products", productId);
  await updateDoc(productRef, data);
};

export const deleteProduct = async (productId: string) => {
  const productRef = doc(db, "products", productId);
  await deleteDoc(productRef);
};

export const seedProducts = async (products: ProductInput[]) => {
  const snapshot = await getDocs(productsCollection);
  if (!snapshot.empty) return false;

  for (const product of products) {
    await addDoc(productsCollection, product);
  }
  return true;
};
