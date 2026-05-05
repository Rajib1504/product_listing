import { useState, useEffect } from "react";
import productService from "../services/productService";

const useProducts = (page = 1, limit = 10) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      setError(null);
      try {
        // result.data = { page, limit, totalPages, totalItems, data: [...products] }
        const result = await productService.getProducts(page, limit);
        const pageData = result.data;
        setProducts(pageData.data || []);
        setTotalPages(pageData.totalPages || 1);
        setTotalItems(pageData.totalItems || 0);
      } catch (err) {
        setError(err?.message || "Failed to fetch products.");
      } finally {
        setLoading(false);
      }
    };

    fetch();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page, limit]);

  return { products, loading, error, totalPages, totalItems };
};

export default useProducts;
