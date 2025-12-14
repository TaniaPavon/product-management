import { useEffect, useState } from "react";
import type { Product } from "../types/Product";
import { createProduct, updateProduct } from "../services/productService";
import { toast } from "react-toastify";

interface Props {
  productEdit?: Product | null;
  onSuccess: () => void;
}

const ProductForm = ({ productEdit, onSuccess }: Props) => {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState<number>(0);
  const [categoria, setCategoria] = useState("");

  useEffect(() => {
    if (productEdit) {
      setNombre(productEdit.nombre);
      setPrecio(productEdit.precio);
      setCategoria(productEdit.categoria);
    }
  }, [productEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nombre || !categoria || precio <= 0) {
      toast.error("Todos los campos son obligatorios");
      return;
    }

    try {
      if (productEdit?.id) {
        await updateProduct(productEdit.id, { nombre, precio, categoria });
        toast.success("Producto actualizado");
      } else {
        await createProduct({ nombre, precio, categoria });
        toast.success("Producto creado");
      }

      setNombre("");
      setPrecio(0);
      setCategoria("");
      onSuccess();
    } catch {
      toast.error("Error al guardar el producto");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-lg mb-8 border border-gray-200"
    >
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">
        {productEdit ? "Editar Producto" : "Nuevo Producto"}
      </h2>

      <div className="mb-4">
        <label className="block text-sm font-semibold mb-1">Nombre</label>
        <input
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Nombre del producto"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold mb-1">Precio</label>
        <input
          type="number"
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(Number(e.target.value))}
        />
      </div>

      <div className="mb-6">
        <label className="block text-sm font-semibold mb-1">Categoría</label>
        <input
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Categoría"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
      >
        {productEdit ? "Actualizar Producto" : "Guardar Producto"}
      </button>
    </form>
  );
};

export default ProductForm;
