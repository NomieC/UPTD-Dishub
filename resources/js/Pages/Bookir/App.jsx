import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BookirPage from "./pages/BookirPage";
import DaftarPage from "./pages/DaftarPage";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<BookirPage />} />
                <Route path="/daftar" element={<DaftarPage />} />
            </Routes>
        </Router>
    );
}

export default App;
