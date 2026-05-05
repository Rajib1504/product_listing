import api from "./api";

const productService = {
  async getProducts(page = 1, limit = 10) {
    // GET /public/randomproducts?page=1&limit=10
    // Returns: { statusCode, data: { page, limit, totalPages, totalItems, data: [...] } }
    const { data } = await api.get(
      `/public/randomproducts?page=${page}&limit=${limit}`,
    );
    return data;
  },
};

export default productService;
