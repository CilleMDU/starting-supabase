import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import ProductForm from "../components/ProductForm";

const URL = import.meta.env.VITE_SUPABASE_URL;
const APIKEY = import.meta.env.VITE_SUPABASE_APIKEY;

export default function UpdatePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState();

  useEffect(() => {
    async function fetchProducts() {
      const response = await fetch(`${URL}?id=eq.${id}`, {
        headers: {
          apikey: APIKEY,
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      setProduct(data[0]);
    }
    fetchProducts();
  }, [id]);

  async function handleSubmit(productData) {
    console.log("UpdatePage productData:", productData);
    await fetch(`${URL}/?id=eq.${id}`, {
      method: "PATCH",
      headers: {
        apikey: APIKEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(productData),
    });
    navigate(`/products/${id}`);
  }

  if (!product) return <p>Loading...</p>;

  return (
    <main className="app">
      <h1 className="page-title">Update Product</h1>
      <ProductForm onSubmit={handleSubmit} productToUpdate={product} />
    </main>
  );
}
