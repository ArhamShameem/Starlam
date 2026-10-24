"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, PRODUCTS } from "@/data/products";

interface AppContextType {
  // Sample Cart
  sampleItems: Product[];
  addSample: (product: Product) => void;
  removeSample: (productId: string) => void;
  clearSamples: () => void;
  isSampleDrawerOpen: boolean;
  setIsSampleDrawerOpen: (open: boolean) => void;

  // Quote Modal
  isQuoteModalOpen: boolean;
  setIsQuoteModalOpen: (open: boolean) => void;
  selectedQuoteProduct: Product | null;
  openQuoteModal: (product?: Product | null) => void;

  // Reference / Share Requirement Modal
  isReferenceModalOpen: boolean;
  setIsReferenceModalOpen: (open: boolean) => void;

  // Quick View Modal
  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [sampleItemIds, setSampleItemIds] = useState<string[]>([]);
  const [isSampleDrawerOpen, setIsSampleDrawerOpen] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedQuoteProduct, setSelectedQuoteProduct] = useState<Product | null>(null);
  const [isReferenceModalOpen, setIsReferenceModalOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Load sample items from localStorage if available
  useEffect(() => {
    try {
      const saved = localStorage.getItem("starlam_sample_cart");
      if (saved) {
        setSampleItemIds(JSON.parse(saved));
      }
    } catch {
      // fallback
    }
  }, []);

  const saveSamples = (ids: string[]) => {
    setSampleItemIds(ids);
    try {
      localStorage.setItem("starlam_sample_cart", JSON.stringify(ids));
    } catch {
      // fallback
    }
  };

  const addSample = (product: Product) => {
    if (!sampleItemIds.includes(product.id)) {
      const updated = [...sampleItemIds, product.id];
      saveSamples(updated);
      setIsSampleDrawerOpen(true);
    } else {
      setIsSampleDrawerOpen(true);
    }
  };

  const removeSample = (productId: string) => {
    const updated = sampleItemIds.filter((id) => id !== productId);
    saveSamples(updated);
  };

  const clearSamples = () => {
    saveSamples([]);
  };

  const openQuoteModal = (product: Product | null = null) => {
    setSelectedQuoteProduct(product);
    setIsQuoteModalOpen(true);
  };

  const openQuickView = (product: Product) => {
    setQuickViewProduct(product);
  };

  const closeQuickView = () => {
    setQuickViewProduct(null);
  };

  const sampleItems = sampleItemIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean) as Product[];

  return (
    <AppContext.Provider
      value={{
        sampleItems,
        addSample,
        removeSample,
        clearSamples,
        isSampleDrawerOpen,
        setIsSampleDrawerOpen,
        isQuoteModalOpen,
        setIsQuoteModalOpen,
        selectedQuoteProduct,
        openQuoteModal,
        isReferenceModalOpen,
        setIsReferenceModalOpen,
        quickViewProduct,
        openQuickView,
        closeQuickView,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
