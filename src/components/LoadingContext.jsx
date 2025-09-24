import React, { createContext, useContext, useState, useCallback } from 'react';

const LoadingContext = createContext({ loading: false, setLoading: () => {} });

export function useLoading() {
  return useContext(LoadingContext);
}

export function LoadingProvider({ children }) {
  const [loading, setLoading] = useState(false);

  // Optionally, debounce or queue loading state for smoother UX
  const setLoadingSafe = useCallback((val) => setLoading(val), []);

  return (
    <LoadingContext.Provider value={{ loading, setLoading: setLoadingSafe }}>
      {children}
    </LoadingContext.Provider>
  );
}
