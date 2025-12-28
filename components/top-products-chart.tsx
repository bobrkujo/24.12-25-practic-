"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { product: "Phone Case", sales: 142 },
  { product: "Headphones", sales: 98 },
  { product: "Smart Watch", sales: 76 },
  { product: "Backpack", sales: 65 },
  { product: "Keyboard", sales: 51 },
]

export function TopProductsChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="vertical">
        <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis
          type="category"
          dataKey="product"
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          width={100}
        />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <div className="rounded-lg border bg-background p-3 shadow-md">
                  <p className="text-sm font-medium">{payload[0].payload.product}</p>
                  <p className="text-sm text-muted-foreground">{payload[0].value} sales</p>
                </div>
              )
            }
            return null
          }}
        />
        <Bar dataKey="sales" fill="hsl(var(--chart-2))" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
