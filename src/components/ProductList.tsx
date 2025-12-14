import { useEffect, useState } from "react";
import type { Product } from "../types/Product";
import { deleteProduct, getProducts } from "../services/productService";
import { toast } from "react-toastify";
import ProductForm from "./ProductForm";

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [productEdit, setProductEdit] = useState<Product | null>(null);

  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id?: string) => {
    if (!id) return;

    try {
      await deleteProduct(id);
      toast.success("Producto eliminado correctamente");
      loadProducts();
    } catch {
      toast.error("Error al eliminar el producto");
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4">
      <ProductForm productEdit={productEdit} onSuccess={loadProducts} />

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-2xl shadow-lg overflow-hidden">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-3 text-left">Nombre</th>
              <th className="p-3 text-left">Precio</th>
              <th className="p-3 text-left">Categoría</th>
              <th className="p-3 text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 && (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-500">
                  No hay productos registrados
                </td>
              </tr>
            )}

            {products.map((p) => (
              <tr key={p.id} className="border-t hover:bg-gray-50 transition">
                <td className="p-3">{p.nombre}</td>
                <td className="p-3 font-semibold text-green-600">${p.precio}</td>
                <td className="p-3">{p.categoria}</td>
                <td className="p-3 flex justify-center gap-2">
                  <button
                    className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded-lg transition"
                    onClick={() => setProductEdit(p)}
                  >
                    Editar
                  </button>
                  <button
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
                    onClick={() => handleDelete(p.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductList;
