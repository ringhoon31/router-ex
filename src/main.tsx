import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App"; // ✅ ① 확장자 빼기
import { BrowserRouter } from "react-router";

createRoot(document.getElementById("root")!).render( // ✅ ② 끝에 !
    <BrowserRouter>
      <App />
    </BrowserRouter>
);