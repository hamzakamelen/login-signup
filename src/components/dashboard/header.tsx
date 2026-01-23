"use client";

import { Bell, HelpCircle, Settings, Grid, User, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Header() {
    return (
        <header className="h-16 border-b border-border/40 bg-background/80 backdrop-blur-md px-6 flex items-center justify-between z-10 sticky top-0 transition-all duration-300">

            {/* Search Bar */}
            <div className="flex items-center w-full max-w-sm relative">
                <Search className="h-4 w-4 absolute left-3 text-muted-foreground" />
                <Input
                    placeholder="Search..."
                    className="pl-9 h-9 bg-muted/50 border-none focus-visible:ring-teal-500/50 focus-visible:bg-background transition-all"
                />
            </div>

            <div className="flex items-center space-x-2">
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-teal-600 hover:bg-teal-50 transition-colors">
                    <HelpCircle className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-teal-600 hover:bg-teal-50 transition-colors">
                    <Settings className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-teal-600 hover:bg-teal-50 transition-colors">
                    <Grid className="h-5 w-5" />
                </Button>

                {/* User Profile */}
                <div className="flex items-center gap-3 pl-4 border-l border-border/40 ml-2">
                    <div className="h-9 w-9 rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
                        <span className="text-sm font-semibold">HK</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold text-foreground">Hamza Kamelen</span>
                        <span className="text-xs text-muted-foreground">Admin</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
