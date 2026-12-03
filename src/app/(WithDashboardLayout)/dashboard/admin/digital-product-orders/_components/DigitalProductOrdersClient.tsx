'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import {
    Search,
    CheckCircle2,
    Clock,
    XCircle,
    DollarSign,
    IndianRupee,
    ShoppingCart,
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    Download,
    Loader2,
} from 'lucide-react';
import DashboardPageContainer from '@/components/layout/DashboardPageContainer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
    DigitalProductOrder,
    useGetAdminDigitalOrdersQuery,
    useGetAdminDigitalOrdersStatsQuery,
} from '@/redux/api/digitalProductApi';
import { DigitalOrderReviewDialog } from './DigitalOrderReviewDialog';

const PAGE_SIZE = 10;

export function DigitalProductOrdersClient() {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('');
    const [reviewOrder, setReviewOrder] = useState<DigitalProductOrder | null>(null);
    const [page, setPage] = useState(1);
    const [isExporting, setIsExporting] = useState(false);

    const { data: statsData } = useGetAdminDigitalOrdersStatsQuery();
    const { data, isLoading, refetch } = useGetAdminDigitalOrdersQuery({
        search: search || undefined,
        status: statusFilter || undefined,
        page,
        limit: PAGE_SIZE,
    });

    const stats = statsData?.data;
    const orders = data?.data ?? [];
    const total = data?.meta?.total ?? 0;
    const totalPages = Math.max(1, data?.meta?.totalPage ?? 1);
    const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
    const rangeEnd = Math.min(page * PAGE_SIZE, total);

    const handleSearchChange = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    const handleStatusChange = (value: string) => {
        setStatusFilter(value);
        setPage(1);
    };

    const handleExport = async () => {
        setIsExporting(true);
        try {
            const baseUrl = process.env.NEXT_PUBLIC_BASE_API_URL || '/api/v1';
            const params = new URLSearchParams();
            if (search) params.set('search', search);
            if (statusFilter) params.set('status', statusFilter);

            const queryString = params.toString();
            const exportUrl = `${baseUrl}/digital-products/admin/orders/export${queryString ? `?${queryString}` : ''}`;

            const response = await fetch(exportUrl, {
                credentials: 'include',
            });
            if (!response.ok) {
                throw new Error('Failed to export orders');
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `digital-orders-${new Date().toISOString().slice(0, 10)}.csv`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
            toast.success('Customer orders exported to CSV');
        } catch (err) {
            toast.error(err instanceof Error ? err.message : 'Failed to export orders');
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <DashboardPageContainer
            heading={
                <h1 className="flex items-center gap-2 text-2xl font-bold text-gray-900">
                    <ShoppingCart className="h-6 w-6 text-amber-500" />
                    Digital Product Orders & Payment Verification
                </h1>
            }
            subheading="Review orders, verify Indian students' PhonePe manual transactions, and track automated SSLCommerz payments."
            buttons={
                <Button
                    variant="outline"
                    onClick={handleExport}
                    disabled={isExporting || isLoading || total === 0}
                    className="flex items-center gap-2 border-gray-300 bg-white font-semibold text-gray-800 hover:bg-gray-50 shadow-sm"
                >
                    {isExporting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                        <Download className="h-4 w-4" />
                    )}
                    {isExporting ? 'Exporting...' : 'Export Customers CSV'}
                </Button>
            }
            content={
                <div className="space-y-6">
                    {/* Stats Cards */}
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <Card className="bg-white border-gray-200 shadow-sm">
                            <CardHeader className="pb-2">
                                <div className="flex items-center justify-between">
                                    <CardDescription className="text-xs font-bold text-gray-700">Total Revenue (BDT - BD)</CardDescription>
                                    <DollarSign className="h-5 w-5 text-emerald-700" />
                                </div>
                                <CardTitle className="text-2xl font-bold text-gray-900">
                                    ৳{(stats?.totalRevenueBDT || 0).toLocaleString()}
                                </CardTitle>
                                <p className="text-[11px] text-gray-600 font-medium">SSLCommerz Gateway</p>
                            </CardHeader>
                        </Card>

                        <Card className="bg-white border-gray-200 shadow-sm">
                            <CardHeader className="pb-2">
                                <div className="flex items-center justify-between">
                                    <CardDescription className="text-xs font-bold text-gray-700">Total Revenue (INR - India)</CardDescription>
                                    <IndianRupee className="h-5 w-5 text-purple-700" />
                                </div>
                                <CardTitle className="text-2xl font-bold text-gray-900">
                                    ₹{(stats?.totalRevenueINR || 0).toLocaleString()}
                                </CardTitle>
                                <p className="text-[11px] text-gray-600 font-medium">PhonePe Manual UPI</p>
                            </CardHeader>
                        </Card>

                        <Card className="bg-white border-gray-200 shadow-sm">
                            <CardHeader className="pb-2">
                                <div className="flex items-center justify-between">
                                    <CardDescription className="text-xs font-bold text-gray-700">Pending Review (PhonePe)</CardDescription>
                                    <AlertCircle className="h-5 w-5 text-amber-600" />
                                </div>
                                <CardTitle className="text-2xl font-bold text-amber-800">
                                    {stats?.pendingManualOrders || 0}
                                </CardTitle>
                                <p className="text-[11px] text-gray-600 font-medium">Requires verification & approval</p>
                            </CardHeader>
                        </Card>

                        <Card className="bg-white border-gray-200 shadow-sm">
                            <CardHeader className="pb-2">
                                <div className="flex items-center justify-between">
                                    <CardDescription className="text-xs font-bold text-gray-700">Completed Orders</CardDescription>
                                    <CheckCircle2 className="h-5 w-5 text-blue-700" />
                                </div>
                                <CardTitle className="text-2xl font-bold text-gray-900">
                                    {stats?.paidOrders || 0} / {stats?.totalOrders || 0}
                                </CardTitle>
                                <p className="text-[11px] text-gray-600 font-medium">Successful orders with access</p>
                            </CardHeader>
                        </Card>
                    </div>

                    {/* Filter Tabs & Search */}
                    <Card className="bg-white border-gray-200 shadow-sm">
                        <CardContent className="p-4">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex flex-wrap gap-2">
                                    {[
                                        { label: 'All Orders', value: '' },
                                        { label: 'Pending Verification', value: 'pending' },
                                        { label: 'Paid', value: 'paid' },
                                        { label: 'Rejected', value: 'rejected' },
                                    ].map((tab) => (
                                        <Button
                                            key={tab.value}
                                            variant={statusFilter === tab.value ? 'default' : 'outline'}
                                            size="sm"
                                            onClick={() => handleStatusChange(tab.value)}
                                            className={`text-xs ${
                                                statusFilter === tab.value
                                                    ? 'bg-[#ffd60a] font-bold text-black hover:bg-[#ffd60a]/90 shadow-sm'
                                                    : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                            }`}
                                        >
                                            {tab.label}
                                        </Button>
                                    ))}
                                </div>

                                <div className="relative w-full sm:w-72">
                                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                    <Input
                                        value={search}
                                        onChange={(e) => handleSearchChange(e.target.value)}
                                        placeholder="Search order #, name, email, phone, TrxID..."
                                        className="bg-gray-50/50 border-gray-200 pl-9 text-xs text-gray-900 placeholder:text-gray-400 focus:bg-white"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Orders Table */}
                    <Card className="bg-white border-gray-200 shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-700">
                                <thead className="border-b border-gray-200 bg-gray-100 text-xs font-bold uppercase text-gray-800">
                                    <tr>
                                        <th className="px-6 py-4">Order & Date</th>
                                        <th className="px-6 py-4">Customer</th>
                                        <th className="px-6 py-4">Product</th>
                                        <th className="px-6 py-4">Payment</th>
                                        <th className="px-6 py-4">Amount</th>
                                        <th className="px-6 py-4">TrxID / Sender</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {isLoading ? (
                                        <tr>
                                            <td colSpan={8} className="px-6 py-12 text-center text-gray-600 font-semibold">
                                                Loading orders...
                                            </td>
                                        </tr>
                                    ) : orders.length === 0 ? (
                                        <tr>
                                            <td colSpan={8} className="px-6 py-12 text-center text-gray-600 font-semibold">
                                                No digital product orders found.
                                            </td>
                                        </tr>
                                    ) : (
                                        orders.map((o) => {
                                            const isPending = o.status === 'pending';
                                            const isPaid = o.status === 'paid';

                                            return (
                                                <tr key={o._id} className="transition hover:bg-gray-50/80">
                                                    <td className="px-6 py-4">
                                                        <div className="font-mono text-xs font-bold text-gray-900">
                                                            {o.orderNumber}
                                                        </div>
                                                        <div className="text-[11px] text-gray-600 mt-0.5 font-medium">
                                                            {new Date(o.createdAt).toLocaleString('en-US', {
                                                                month: 'short',
                                                                day: 'numeric',
                                                                year: 'numeric',
                                                                hour: '2-digit',
                                                                minute: '2-digit',
                                                            })}
                                                        </div>
                                                    </td>

                                                    <td className="px-6 py-4">
                                                        <div className="font-bold text-gray-900 text-sm">
                                                            {o.customer?.name}
                                                        </div>
                                                        <div className="text-xs text-gray-700 font-mono">
                                                            {o.customer?.email}
                                                        </div>
                                                        <div className="text-xs text-gray-600 font-mono">
                                                            {o.customer?.phone}
                                                        </div>
                                                        {o.customer?.country && (
                                                            <div className="text-[11px] text-gray-500 mt-0.5">
                                                                {o.customer.country}
                                                            </div>
                                                        )}
                                                    </td>

                                                    <td className="px-6 py-4">
                                                        <div className="text-xs font-bold text-gray-900 max-w-[180px] truncate">
                                                            {o.productSnapshot?.title || o.product?.title}
                                                        </div>
                                                        <span className="text-[10px] uppercase font-bold text-gray-600">
                                                            {o.productSnapshot?.software || o.product?.software}
                                                        </span>
                                                    </td>

                                                    <td className="px-6 py-4">
                                                        {o.paymentMethod === 'PhonePe_Manual' ? (
                                                            <Badge
                                                                variant="outline"
                                                                className="border-amber-300 bg-amber-50 text-amber-900 text-[11px] font-bold"
                                                            >
                                                                PhonePe (India 🇮🇳)
                                                            </Badge>
                                                        ) : o.paymentMethod === 'Perk' ? (
                                                            <Badge
                                                                variant="outline"
                                                                className="border-violet-300 bg-violet-50 text-violet-900 text-[11px] font-bold"
                                                            >
                                                                Enrollment Perk (Free)
                                                            </Badge>
                                                        ) : o.paymentMethod === 'Free' ? (
                                                            <Badge
                                                                variant="outline"
                                                                className="border-emerald-300 bg-emerald-50 text-emerald-900 text-[11px] font-bold"
                                                            >
                                                                Free Download
                                                            </Badge>
                                                        ) : (
                                                            <Badge
                                                                variant="outline"
                                                                className="border-blue-300 bg-blue-50 text-blue-900 text-[11px] font-bold"
                                                            >
                                                                SSLCommerz (Online)
                                                            </Badge>
                                                        )}
                                                    </td>

                                                    <td className="px-6 py-4 font-mono font-bold text-gray-900 text-sm">
                                                        {o.currency === 'INR' ? `₹${o.amount}` : `৳${o.amount}`}
                                                    </td>

                                                    <td className="px-6 py-4">
                                                        <div className="font-mono text-xs font-bold text-gray-900">
                                                            {o.transactionId}
                                                        </div>
                                                        {o.senderNumber && (
                                                            <div className="text-[11px] text-gray-600 font-mono font-medium">
                                                                Sender: {o.senderNumber}
                                                            </div>
                                                        )}
                                                    </td>

                                                    <td className="px-6 py-4">
                                                        <span
                                                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                                                                isPaid
                                                                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                                                                    : isPending
                                                                      ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                                                      : 'bg-red-100 text-red-900 border border-red-300'
                                                            }`}
                                                        >
                                                            {isPaid ? (
                                                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                                                            ) : isPending ? (
                                                                <Clock className="h-3.5 w-3.5 text-amber-700" />
                                                            ) : (
                                                                <XCircle className="h-3.5 w-3.5 text-red-700" />
                                                            )}
                                                            {isPaid ? 'Paid' : isPending ? 'Pending' : 'Rejected'}
                                                        </span>
                                                    </td>

                                                    <td className="px-6 py-4 text-right">
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() => setReviewOrder(o)}
                                                            className={`text-xs ${
                                                                isPending
                                                                    ? 'bg-[#ffd60a] text-black font-bold hover:bg-[#ffd60a]/90 border-transparent shadow-sm'
                                                                    : 'border-gray-300 bg-white font-bold text-gray-800 hover:bg-gray-100 shadow-sm'
                                                            }`}
                                                        >
                                                            {isPending ? 'Review & Verify' : 'View Details'}
                                                        </Button>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Server-side pagination */}
                        <div className="flex flex-col gap-2 border-t border-gray-200 bg-gray-50/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-xs font-medium text-gray-600">
                                {total === 0
                                    ? 'No orders to show'
                                    : `Showing ${rangeStart}–${rangeEnd} of ${total} order${total === 1 ? '' : 's'}`}
                            </p>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                                    disabled={page <= 1 || isLoading}
                                    className="h-8 gap-1 border-gray-300 text-xs"
                                >
                                    <ChevronLeft className="h-3.5 w-3.5" /> Previous
                                </Button>
                                <span className="min-w-[90px] text-center text-xs font-semibold text-gray-700">
                                    Page {page} of {totalPages}
                                </span>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                                    disabled={page >= totalPages || isLoading}
                                    className="h-8 gap-1 border-gray-300 text-xs"
                                >
                                    Next <ChevronRight className="h-3.5 w-3.5" />
                                </Button>
                            </div>
                        </div>
                    </Card>

                    {/* Review Dialog */}
                    <DigitalOrderReviewDialog
                        open={Boolean(reviewOrder)}
                        onClose={() => {
                            setReviewOrder(null);
                            refetch();
                        }}
                        order={reviewOrder}
                    />
                </div>
            }
        />
    );
}
