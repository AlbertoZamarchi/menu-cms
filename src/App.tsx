import { Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout } from './components/admin-layout';
import { CategoryPage } from './pages/categories/category-page';
import { ProductPage } from './pages/products/product-page';
import { SpotPage } from './pages/spots/spot-page';
import { Toaster } from 'sonner';

function App() {

    return (
        <>
            {/* Rotas do CMS */}
            <Routes>

                <Route path="/" element={<AdminLayout />}>

                    <Route
                        index
                        element={<Navigate to="/categories" replace />}
                    />

                    <Route
                        path="categories"
                        element={<CategoryPage />}
                    />

                    <Route
                        path="products"
                        element={<ProductPage />}
                    />

                    <Route
                        path="spots"
                        element={<SpotPage />}
                    />

                    <Route
                        path="guest-checks"
                        element={<h1 className="text-2xl font-bold">Comandas</h1>}
                    />

                    <Route
                        path="kanban"
                        element={<h1 className="text-2xl font-bold">Kanban de pedidos</h1>}
                    />

                </Route>

                <Route
                    path="*"
                    element={<Navigate to="/categories" replace />}
                />

            </Routes>

            <Toaster position="top-right" richColors />
        </>
    );
}

export default App;