"use client"

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { day: "Day 1", revenue: 42000 },
  { day: "Day 2", revenue: 38000 },
  { day: "Day 3", revenue: 45000 },
  { day: "Day 4", revenue: 52000 },
  { day: "Day 5", revenue: 48000 },
  { day: "Day 6", revenue: 55000 },
  { day: "Day 7", revenue: 51000 },
  { day: "Day 8", revenue: 58000 },
  { day: "Day 9", revenue: 54000 },
  { day: "Day 10", revenue: 62000 },
  { day: "Day 11", revenue: 59000 },
  { day: "Day 12", revenue: 65000 },
  { day: "Day 13", revenue: 61000 },
  { day: "Day 14", revenue: 68000 },
  { day: "Day 15", revenue: 72000 },
  { day: "Day 16", revenue: 69000 },
  { day: "Day 17", revenue: 75000 },
  { day: "Day 18", revenue: 71000 },
  { day: "Day 19", revenue: 78000 },
  { day: "Day 20", revenue: 82000 },
  { day: "Day 21", revenue: 79000 },
  { day: "Day 22", revenue: 85000 },
  { day: "Day 23", revenue: 88000 },
  { day: "Day 24", revenue: 84000 },
  { day: "Day 25", revenue: 91000 },
  { day: "Day 26", revenue: 87000 },
  { day: "Day 27", revenue: 94000 },
  { day: "Day 28", revenue: 90000 },
  { day: "Day 29", revenue: 96000 },
  { day: "Day 30", revenue: 98000 },
]

export function SalesTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <XAxis
          dataKey="day"
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => value.replace("Day ", "")}
        />
        <YAxis
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value / 1000}k`}
        />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <div className="rounded-lg border bg-background p-3 shadow-md">
                  <p className="text-sm font-medium">{payload[0].payload.day}</p>
                  <p className="text-sm text-muted-foreground">{payload[0].value?.toLocaleString()} ₸</p>
                </div>
              )
            }
            return null
          }}
        />
        <Line type="monotone" dataKey="revenue" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  )
}
