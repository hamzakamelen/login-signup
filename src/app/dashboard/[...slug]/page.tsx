import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Plus, ChevronRight, FileX } from "lucide-react";
import Link from "next/link";

export default async function DashboardSubPage({ params }: { params: Promise<{ slug: string[] }> }) {
    const { slug } = await params;

    if (!slug || slug.length === 0) {
        return notFound();
    }

    const lastSegment = slug[slug.length - 1];

    // Capitalize and clean up for Title
    const title = lastSegment
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

    // Singular form for button (naive approach)
    const singularTitle = title.endsWith('s') ? title.slice(0, -1) : title;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Breadcrumb & Header */}
            <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
                <div className="space-y-1">
                    <div className="flex items-center text-sm text-muted-foreground/80 mb-2">
                        <Link href="/dashboard" className="hover:text-teal-600 transition-colors">Dashboard</Link>
                        <ChevronRight className="h-4 w-4 mx-1" />
                        <span className="font-medium text-foreground">{title}</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">{title}</h1>
                    <p className="text-muted-foreground">
                        Manage your {title.toLowerCase()} and view details.
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button variant="outline">
                        Export
                    </Button>
                    <Button className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-lg shadow-teal-500/20">
                        <Plus className="mr-2 h-4 w-4" />
                        Create {singularTitle}
                    </Button>
                </div>
            </div>

            {/* Empty State Content */}
            <div className="min-h-[500px] flex flex-col items-center justify-center border border-border/40 rounded-2xl bg-card shadow-sm">
                <div className="relative mb-6">
                    <div className="absolute inset-0 bg-teal-100 rounded-full blur-xl opacity-50"></div>
                    <div className="relative h-20 w-20 bg-gradient-to-br from-teal-50 to-emerald-50 rounded-full flex items-center justify-center ring-1 ring-border/50">
                        <FileX className="h-10 w-10 text-teal-600/50" />
                    </div>
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-2">
                    No {title.toLowerCase()} found
                </h3>
                <p className="text-muted-foreground max-w-sm text-center mb-8">
                    You haven't created any {title.toLowerCase()} yet. Start by adding a new {singularTitle.toLowerCase()} to get started.
                </p>

                <Button className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-lg shadow-teal-500/20 px-8">
                    <Plus className="mr-2 h-4 w-4" />
                    Create {singularTitle}
                </Button>
            </div>
        </div>
    );
}
