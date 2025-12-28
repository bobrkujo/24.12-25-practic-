"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface Order {
  id: string
  customer: string
  amount: number
  status: "completed" | "processing" | "pending"
  date: string
}

const orders: Order[] = [
  { id: "#1234", customer: "Alex Johnson", amount: 45600, status: "completed", date: "2024-12-28" },
  { id: "#1235", customer: "Sarah Williams", amount: 32400, status: "processing", date: "2024-12-28" },
  { id: "#1236", customer: "Mike Brown", amount: 21800, status: "completed", date: "2024-12-27" },
  { id: "#1237", customer: "Emma Davis", amount: 67200, status: "pending", date: "2024-12-27" },
  { id: "#1238", customer: "John Smith", amount: 18900, status: "completed", date: "2024-12-26" },
]

type SortField = "amount" | "date"
type SortOrder = "asc" | "desc"

export function RecentOrdersTable() {
  const [sortField, setSortField] = useState<SortField | null>(null)
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc")

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortOrder("desc")
    }
  }

  const sortedOrders = [...orders].sort((a, b) => {
    if (!sortField) return 0

    if (sortField === "amount") {
      return sortOrder === "asc" ? a.amount - b.amount : b.amount - a.amount
    }

    if (sortField === "date") {
      return sortOrder === "asc"
        ? new Date(a.date).getTime() - new Date(b.date).getTime()
        : new Date(b.date).getTime() - new Date(a.date).getTime()
    }

    return 0
  })

  const getStatusVariant = (status: Order["status"]) => {
    switch (status) {
      case "completed":
        return "default"
      case "processing":
        return "secondary"
      case "pending":
        return "outline"
    }
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Order ID</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>
            <button
              onClick={() => handleSort("amount")}
              className={cn(
                "flex items-center gap-1 font-medium transition-colors hover:text-foreground",
                sortField === "amount" && "text-foreground",
              )}
            >
              Amount
              <ArrowUpDown className="h-4 w-4" />
            </button>
          </TableHead>
          <TableHead>Status</TableHead>
          <TableHead>
            <button
              onClick={() => handleSort("date")}
              className={cn(
                "flex items-center gap-1 font-medium transition-colors hover:text-foreground",
                sortField === "date" && "text-foreground",
              )}
            >
              Date
              <ArrowUpDown className="h-4 w-4" />
            </button>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sortedOrders.map((order) => (
          <TableRow key={order.id}>
            <TableCell className="font-medium">{order.id}</TableCell>
            <TableCell>{order.customer}</TableCell>
            <TableCell>{order.amount.toLocaleString()} ₸</TableCell>
            <TableCell>
              <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
            </TableCell>
            <TableCell className="text-muted-foreground">{order.date}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
