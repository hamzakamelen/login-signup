"use client";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

const data = [
    { name: "Feb", income: 0, expenses: 0 },
    { name: "Mar", income: 0, expenses: 0 },
    { name: "Apr", income: 0, expenses: 0 },
    { name: "May", income: 0, expenses: 0 },
    { name: "Jun", income: 0, expenses: 0 },
    { name: "Jul", income: 0, expenses: 0 },
    { name: "Aug", income: 0, expenses: 0 },
    { name: "Sep", income: 0, expenses: 0 },
    { name: "Oct", income: 0, expenses: 0 },
    { name: "Nov", income: 50, expenses: 300 }, // Small tick up
    { name: "Dec", income: 480, expenses: 0 }, // Peak
    { name: "Jan", income: 0, expenses: 0 },
];

export function ExpensesChart() {
    return (
        <Card className="col-span-3 border-0 shadow-lg shadow-gray-200/40">
            <CardHeader className="flex flex-row items-center justify-between pb-8">
                <div className="space-y-1">
                    <CardTitle className="text-xl font-bold">Financial Overview</CardTitle>
                    <CardDescription>Income vs Expenses over the last 12 months</CardDescription>
                </div>
                <div className="flex items-center space-x-2 bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-sm font-medium">
                    <ArrowUpRight className="h-4 w-4" />
                    <span>+24.5% this month</span>
                </div>
            </CardHeader>
            <CardContent className="px-2 sm:px-6 pb-6">
                <div className="h-[400px] w-full min-h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={data}
                            margin={{
                                top: 20,
                                right: 30,
                                left: 0,
                                bottom: 5,
                            }}
                        >
                            <defs>
                                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                            <XAxis
                                dataKey="name"
                                stroke="#9CA3AF"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                dy={10}
                            />
                            <YAxis
                                stroke="#9CA3AF"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `${value.toFixed(0)}€`}
                                domain={[0, 'auto']}
                            />
                            <Tooltip
                                formatter={(value: number | undefined) => [value !== undefined ? `${value.toFixed(2)} €` : "0,00 €"]}
                                contentStyle={{
                                    borderRadius: '12px',
                                    border: 'none',
                                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                                    padding: '12px 16px'
                                }}
                                itemStyle={{ fontWeight: 600 }}
                            />
                            <Legend
                                verticalAlign="top"
                                height={36}
                                iconType="circle"
                                align="right"
                            />
                            <Area
                                name="Expenses"
                                type="monotone"
                                dataKey="expenses"
                                stroke="#ef4444"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorExpenses)"
                            />
                            <Area
                                name="Income"
                                type="monotone"
                                dataKey="income"
                                stroke="#10b981"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorIncome)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
