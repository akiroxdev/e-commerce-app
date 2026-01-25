import { ClipboardListIcon, HomeIcon, ShoppingBagIcon, UsersIcon } from "lucide-react";

interface NavItem {
    name: string;
    path: string;
    icon: any;
    attributes: string;
}

export const navItems : NavItem[] = [
    {name: "Dashboard", path: "/dashboard", icon: HomeIcon, attributes: "size-5"},
    {name: "Products", path: "/dashboard/products", icon: ShoppingBagIcon, attributes: "size-5"},
    {name: "Orders", path: "/dashboard/orders", icon: ClipboardListIcon, attributes: "size-5"},
    {name: "Customers", path: "/dashboard/customers", icon: UsersIcon, attributes: "size-5"},
]