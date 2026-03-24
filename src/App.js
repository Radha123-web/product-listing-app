import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Product from "./components/product";

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route element={<Product />} path="/product" />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
