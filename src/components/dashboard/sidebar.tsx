"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    FileText,
    CreditCard,
    Receipt,
    Landmark,
    Database,
    Users,
    Briefcase,
    Truck,
    Package,
    Wrench,
    Library,
    ChevronDown,
} from "lucide-react";
import { useState } from "react";

const sidebarItems = [
    {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Settlements",
        href: "/dashboard/settlements",
        icon: FileText,
        chevron: true,
    },
    {
        title: "Pending Items",
        href: "/dashboard/pending",
        icon: Database,
    },
    {
        title: "Invoices",
        href: "/dashboard/invoices",
        icon: FileText,
    },
    {
        title: "Credits",
        href: "/dashboard/credits",
        icon: Receipt,
    },
    {
        title: "Receipts",
        href: "/dashboard/receipts",
        icon: FileText,
    },
    {
        title: "Bank",
        href: "/dashboard/bank",
        icon: Landmark,
    },
];

const stammdatenItems = [
    { title: "Customers", href: "/dashboard/customers" },
    { title: "Employees", href: "/dashboard/employees" },
    { title: "Subcontractors", href: "/dashboard/subcontractors" },
    { title: "Suppliers", href: "/dashboard/suppliers" },
    { title: "Services", href: "/dashboard/services" },
    { title: "Materials", href: "/dashboard/materials" },
];

export function Sidebar({ isCollapsed, toggleSidebar }: { isCollapsed?: boolean; toggleSidebar?: () => void }) {
    const pathname = usePathname();
    const [stammdatenOpen, setStammdatenOpen] = useState(true);

    return (
        <div className={cn(
            "border-r border-border/40 bg-card text-card-foreground flex flex-col h-screen fixed left-0 top-0 z-20 shadow-xl shadow-gray-200/20 transition-all duration-300 ease-in-out",
            isCollapsed ? "w-20" : "w-64"
        )}>
            {/* Header / Logo Component */}
            <div className={cn(
                "h-16 flex items-center border-b border-border/40 bg-gradient-to-r from-teal-50/50 to-transparent transition-all duration-300",
                isCollapsed ? "justify-center px-0" : "px-6"
            )}>
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-md shadow-teal-500/20 flex-shrink-0 cursor-pointer" onClick={toggleSidebar}>
                    <Library className="h-5 w-5 text-white" />
                </div>
                {!isCollapsed && (
                    <span className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-teal-700 to-emerald-700 ml-3 whitespace-nowrap overflow-hidden">
                        Accounting
                    </span>
                )}
            </div>

            {/* Navigation Items */}
            <div className="flex-1 overflow-y-auto py-6 px-3 custom-scrollbar overflow-x-hidden">
                {!isCollapsed && (
                    <div className="mb-2 px-4 text-xs font-semibold text-muted-foreground/60 uppercase tracking-wider animate-in fade-in duration-300">
                        Menu
                    </div>
                )}

                <nav className="space-y-1">
                    {sidebarItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                title={isCollapsed ? item.title : undefined}
                                className={cn(
                                    "group flex items-center px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-200",
                                    isActive
                                        ? "bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-md shadow-teal-500/25"
                                        : "text-muted-foreground hover:bg-teal-50 hover:text-teal-700",
                                    isCollapsed ? "justify-center px-2" : "hover:translate-x-1"
                                )}
                            >
                                <item.icon className={cn(
                                    "h-5 w-5 flex-shrink-0 transition-colors",
                                    isActive ? "text-white" : "text-muted-foreground/70 group-hover:text-teal-600",
                                    !isCollapsed && "mr-3"
                                )} />
                                {!isCollapsed && (
                                    <>
                                        <span className="truncate">{item.title}</span>
                                        {item.chevron && <ChevronDown className={cn("ml-auto h-4 w-4 opacity-50 flex-shrink-0", isActive ? "text-white" : "")} />}
                                    </>
                                )}
                            </Link>
                        );
                    })}

                    <div className={cn("pt-4 mt-4 border-t border-border/40", isCollapsed && "border-t-0 pt-2")}>
                        {!isCollapsed && (
                            <div className="mb-2 px-4 text-xs font-semibold text-muted-foreground/60 uppercase tracking-wider animate-in fade-in duration-300">
                                Data
                            </div>
                        )}

                        <button
                            onClick={() => !isCollapsed ? setStammdatenOpen(!stammdatenOpen) : toggleSidebar?.()}
                            title={isCollapsed ? "Master Data" : undefined}
                            className={cn(
                                "w-full group flex items-center px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 text-muted-foreground hover:bg-teal-50 hover:text-teal-700",
                                isCollapsed ? "justify-center px-2" : "hover:translate-x-1"
                            )}
                        >
                            <Database className="h-5 w-5 flex-shrink-0 text-muted-foreground/70 group-hover:text-teal-600" />
                            {!isCollapsed && (
                                <>
                                    <span className="truncate ml-3">Master Data</span>
                                    <ChevronDown
                                        className={cn(
                                            "ml-auto h-4 w-4 transition-transform flex-shrink-0",
                                            stammdatenOpen ? "transform rotate-180" : ""
                                        )}
                                    />
                                </>
                            )}
                        </button>

                        {/* Submenu - Only show if sidebar is OPEN */}
                        {!isCollapsed && stammdatenOpen && (
                            <div className="ml-4 pl-4 border-l-2 border-border/40 mt-1 space-y-1 animate-in slide-in-from-top-2 duration-200">
                                {stammdatenItems.map((subItem) => {
                                    const isSubActive = pathname === subItem.href;
                                    return (
                                        <Link
                                            key={subItem.href}
                                            href={subItem.href}
                                            className={cn(
                                                "block px-4 py-2 text-sm rounded-lg transition-colors truncate",
                                                isSubActive
                                                    ? "text-teal-700 font-medium bg-teal-50"
                                                    : "text-muted-foreground/80 hover:text-teal-700 hover:bg-teal-50/50"
                                            )}
                                        >
                                            {subItem.title}
                                        </Link>
                                    )
                                })}
                            </div>
                        )}
                    </div>
                </nav>
            </div>

            {/* Toggle Button at Bottom (Optional, but good UX) */}
            <div className="p-4 border-t border-border/40 flex justify-end">
                <button
                    onClick={toggleSidebar}
                    className="p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors w-full flex justify-center"
                >
                    {isCollapsed ? <ChevronDown className="h-4 w-4 -rotate-90" /> : <ChevronDown className="h-4 w-4 rotate-90" />}
                </button>
            </div>
        </div>
    );
}
