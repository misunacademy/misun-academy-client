export default function AdminCourseContentLoading() {
    return (
        <div className="container mx-auto space-y-6 p-6 animate-pulse">
            <div className="flex flex-col gap-4 rounded-xl border border-border p-5 lg:flex-row lg:items-end lg:justify-between">
                <div className="space-y-2">
                    <div className="h-8 w-56 bg-muted rounded" />
                    <div className="h-4 w-80 bg-muted rounded" />
                </div>
                <div className="h-10 w-full bg-muted rounded lg:w-[360px]" />
            </div>
            <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="rounded-lg border border-border p-4 space-y-3">
                        <div className="h-5 w-64 bg-muted rounded" />
                        <div className="h-4 w-96 bg-muted rounded" />
                    </div>
                ))}
            </div>
        </div>
    );
}
