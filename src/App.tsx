import ProductList from "./components/ProductList";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200">
      <ToastContainer />
      <h1 className="text-4xl font-bold text-center text-blue-800 py-6">
        Gestión de Productos
      </h1>
      <ProductList />
    </div>
  );
}

export default App;
