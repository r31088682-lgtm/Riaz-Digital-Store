import React, { createContext, useContext, useState, useEffect } from 'react';
import { collection, onSnapshot, doc, setDoc, deleteDoc, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { Product } from '../types';
import { products as initialProducts } from '../data';

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'rating' | 'reviewCount'>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Seed initial products if Firetore is empty (only checking once on mount)
    const seedIfEmpty = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'products'));
        if (querySnapshot.empty) {
          // Add initial products
          for (const prod of initialProducts) {
             const docRef = doc(db, 'products', prod.id);
             await setDoc(docRef, prod);
          }
        }
      } catch (err) {
        console.error('Error seeding products:', err);
      }
    };

    seedIfEmpty();

    const unsubscribe = onSnapshot(collection(db, 'products'), (snapshot) => {
      const prods: Product[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        prods.push({
          id: docSnap.id,
          title: data.title,
          description: data.description,
          price: data.price,
          image: data.image,
          rating: data.rating,
          reviewCount: data.reviewCount,
          features: data.features || [],
        } as Product);
      });
      // Sort to show newest first for any dynamically added products
      // (a bit hacky since we use timestamps in ID currently)
      prods.sort((a, b) => b.id.localeCompare(a.id));
      setProducts(prods);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching products:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const addProduct = async (newProductData: Omit<Product, 'id' | 'rating' | 'reviewCount'>) => {
    const id = `p_${Date.now()}`;
    const newProduct: Product = {
      ...newProductData,
      id,
      rating: 0,
      reviewCount: 0
    };
    try {
      await setDoc(doc(db, 'products', id), newProduct);
    } catch (err) {
      console.error('Error adding product:', err);
      throw err;
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'products', id));
    } catch (err) {
      console.error('Error deleting product:', err);
      throw err;
    }
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, deleteProduct }}>
      {!loading && children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}
