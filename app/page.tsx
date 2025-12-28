"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { KpiCard } from "@/components/kpi-card"
import { SalesTrendChart } from "@/components/sales-trend-chart"
import { TopProductsChart } from "@/components/top-products-chart"
import { SalesByCategoryChart } from "@/components/sales-by-category-chart"
import { RecentOrdersTable } from "@/components/recent-orders-table"

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState("last-30-days")

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-[1600px]">
        {/* Header with Time Range Selector */}
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Dashboard</h1>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last-7-days">Last 7 days</SelectItem>
              <SelectItem value="last-30-days">Last 30 days</SelectItem>
              <SelectItem value="previous-month">Previous month</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* KPI Cards */}
        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <KpiCard title="Total Revenue" value="1 250 000 ₸" change={12.5} trend="up" />
          <KpiCard title="Average Order Value" value="18 500 ₸" change={8.2} trend="up" />
          <KpiCard title="Conversion Rate" value="3.2%" change={-2.1} trend="down" />
          <KpiCard title="New Customers" value="124" change={15.8} trend="up" />
        </div>

        {/* Middle Row: Charts */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-medium">Sales Trend — Last 30 Days</CardTitle>
            </CardHeader>
            <CardContent>
              <SalesTrendChart />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-medium">Top Products</CardTitle>
            </CardHeader>
            <CardContent>
              <TopProductsChart />
            </CardContent>
          </Card>
        </div>

        {/* Bottom Row: Pie Chart and Table */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-medium">Sales by Category</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center pt-6">
              <SalesByCategoryChart />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-medium">Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <RecentOrdersTable />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
