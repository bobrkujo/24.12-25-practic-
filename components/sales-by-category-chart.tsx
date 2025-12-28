"use client"

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"

const data = [
  { category: "Electronics", value: 45, color: "hsl(var(--chart-1))" },
  { category: "Accessories", value: 30, color: "hsl(var(--chart-2))" },
  { category: "Clothing", value: 15, color: "hsl(var(--chart-3))" },
  { category: "Other", value: 10, color: "hsl(var(--chart-4))" },
]

export function SalesByCategoryChart() {
  return (
    <div className="space-y-6">
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="rounded-lg border bg-background p-3 shadow-md">
                    <p className="text-sm font-medium">{payload[0].payload.category}</p>
                    <p className="text-sm text-muted-foreground">{payload[0].value}%</p>
                  </div>
                )
              }
              return null
            }}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-3">
        {data.map((item) => (
          <div key={item.category} className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: item.color }} />
            <span className="text-sm text-muted-foreground">
              {item.category} — {item.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
