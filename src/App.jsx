import { Route, Routes } from "react-router";
import Layout from "./components/Layout.jsx";
import Cadastro from "./pages/Cadastro.jsx";
import Vagas from "./pages/Vagas.jsx";

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<Vagas />} />
                <Route path="cadastro" element={<Cadastro />} />
            </Route>
        </Routes>
    );
}

export default App;
