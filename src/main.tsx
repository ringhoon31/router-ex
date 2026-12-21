import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App"; // ✅ ① 확장자 빼기
import { BrowserRouter } from "react-router";
import { CartProvider } from "./contexts/CartContext";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <CartProvider>
      <App />
    </CartProvider>

  </BrowserRouter>
);