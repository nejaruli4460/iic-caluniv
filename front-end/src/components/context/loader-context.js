"use client";

import { createContext, useContext, useState } from "react";

const LoaderContext = createContext();

export function LoaderProvider({ children }) {
  const [loading, setLoading] = useState(false);

  // helper (optional but clean)
  const startLoading = () => {
    setLoading(true);
  };

  const stopLoading = () => {
    setLoading(false);
  };

  return (
    <LoaderContext.Provider
      value={{ loading, setLoading, startLoading, stopLoading }}
    >
      {children}

      {/* ðŸ”¹ FULL PAGE LOADER */}
      {loading && <FullPageLoader />}
    </LoaderContext.Provider>
  );
}

export function useLoader() {
  return useContext(LoaderContext);
}

function FullPageLoader() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="h-14 w-14 animate-spin rounded-full border-4 border-white border-t-transparent" />
    </div>
  );
}
