
import { NavLink, Outlet } from 'react-router-dom';
import {
    LayoutGrid,
    Utensils,
    Armchair,
    ClipboardList,
    Kanban,
    ChefHat
} from 'lucide-react';

export function AdminLayout() {

    const menu = [
        { name: 'Categorias', path: '/categories', icon: LayoutGrid },
        { name: 'Produtos', path: '/products', icon: Utensils },
        { name: 'Mesas', path: '/spots', icon: Armchair },
        { name: 'Comandas', path: '/guest-checks', icon: ClipboardList },
        { name: 'Kanban', path: '/kanban', icon: Kanban }
    ];

    return (
        <div className="flex min-h-screen bg-[#F7F5EF]">

            {/* Menu lateral */}
            <aside className="flex w-64 shrink-0 flex-col bg-[#193D2D] text-white">

                <div className="border-b border-white/10 p-6">

                    <ChefHat className="mb-3 size-9 text-orange-400" />

                    <h1 className="text-xl font-bold">
                        MATER BURGUER
                    </h1>

                    <p className="mt-1 text-sm text-white/60">
                        Painel administrativo
                    </p>

                </div>

                <nav className="flex flex-1 flex-col gap-2 p-4">

                    {menu.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm ${
                                    isActive
                                        ? 'bg-orange-500 font-semibold text-white'
                                        : 'text-white/80 hover:bg-white/10'
                                }`
                            }
                        >
                            <item.icon size={20} />

                            {item.name}

                        </NavLink>
                    ))}

                </nav>

                <div className="border-t border-white/10 p-5 text-xs text-white/50">
                    Menu CMS - PRM 2026
                </div>

            </aside>

            {/* Conteúdo das páginas */}
            <main className="min-w-0 flex-1">

                <header className="border-b bg-white px-8 py-5">

                    <h2 className="text-lg font-semibold text-[#193D2D]">
                        Gerenciamento do restaurante
                    </h2>

                </header>

                <div className="p-8">
                    <Outlet />
                </div>

            </main>

        </div>
    );
}
