import { StatsCards } from "@/components/dashboard/stats-cards";
import { ExpensesChart } from "@/components/dashboard/expenses-chart";
import { Button } from "@/components/ui/button";
import { Download, Calendar } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
                    <p className="text-muted-foreground">
                        Welcome back, Hamza. Here's an overview of your finances.
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button variant="outline" className="hidden sm:flex">
                        <Calendar className="mr-2 h-4 w-4" />
                        Jan 20, 2026 - Jan 24, 2026
                    </Button>
                    <Button className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-lg shadow-teal-500/20">
                        <Download className="mr-2 h-4 w-4" />
                        Download Report
                    </Button>
                </div>
            </div>

            <StatsCards />
            <ExpensesChart />
        </div>
    );
}
