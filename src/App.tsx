
import { Navigate, Route, Routes } from 'react-router-dom';

import { AdminLayout } from './components/admin-layout';

import { CategoryPage } from './pages/categories/category-page';
import { ProductPage } from './pages/products/product-page';
import { SpotPage } from './pages/spots/spot-page';
import { GuestCheckPage } from './pages/guest-checks/guest-check-page';
import { KanbanPage } from './pages/kanban/kanban-page';

import { Toaster } from 'sonner';

function App() {

    return (
        <>
            {/* Rotas do painel administrativo */}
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
                        element={<GuestCheckPage />}
                    />

                    <Route
                        path="kanban"
                        element={<KanbanPage />}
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
