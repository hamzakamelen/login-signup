"use client";

import { Card, CardContent } from "@/components/ui/card";
import { FileText, Receipt, CreditCard, AlertCircle, CheckCircle2 } from "lucide-react";

const statsData = [
    {
        title: "Open Invoices",
        count: 0,
        amount: "0,00 €",
        icon: FileText,
        subItem: {
            title: "Overdue",
            count: 1,
            amount: "47,60 €",
            alert: true,
        },
    },
    {
        title: "Unpaid Receipts",
        count: 0,
        amount: "0,00 €",
        icon: Receipt,
        subItem: {
            title: "Overdue",
            count: 0,
            amount: "0,00 €",
        },
    },
    {
        title: "Unpaid Credits",
        count: 0,
        amount: "0,00 €",
        icon: CreditCard,
        subItem: {
            title: "Overdue",
            count: 0,
            amount: "0,00 €",
        },
    },
];

export function StatsCards() {
    return (
        <div className="grid gap-4 md:grid-cols-3">
            {statsData.map((item, index) => (
                <Card key={index} className="border border-border/60 shadow-sm hover:border-border hover:shadow-md transition-all duration-200">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between space-x-4">
                            <h3 className="text-sm font-medium text-muted-foreground">{item.title}</h3>
                            <item.icon className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="mt-2">
                            <div className="text-2xl font-bold text-foreground">{item.amount}</div>
                        </div>
                        <div className="mt-4 flex items-center text-xs">
                            {item.subItem.alert ? (
                                <div className="flex items-center text-red-600 font-medium">
                                    <AlertCircle className="mr-1 h-3 w-3" />
                                    {item.subItem.count} {item.subItem.title}
                                </div>
                            ) : (
                                <div className="flex items-center text-muted-foreground/60">
                                    <CheckCircle2 className="mr-1 h-3 w-3" />
                                    No overdue items
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
