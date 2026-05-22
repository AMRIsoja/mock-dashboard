import {
  DollarSign,
  Users,
  ShoppingCart,
} from "lucide-react"

export const statsData = [
  {
    title: "Revenue",
    value: "$24,500",
    change: "+12%",
    icon: DollarSign,
  },
  {
    title: "Users",
    value: "1,240",
    change: "+8%",
    icon: Users,
  },
  {
    title: "Orders",
    value: "320",
    change: "+5%",
    icon: ShoppingCart,
  },
]

export const chartData = [
  { name: "Jan", revenue: 4000 },
  { name: "Feb", revenue: 3000 },
  { name: "Mar", revenue: 5000 },
  { name: "Apr", revenue: 4780 },
  { name: "May", revenue: 5890 },
  { name: "Jun", revenue: 6390 },
  { name: "Jul", revenue: 7490 },
]

export const tableData = [
  {
    id: 1,
    customer: "John Doe",
    email: "john@example.com",
    status: "Active",
    amount: "$250",
  },
  {
    id: 2,
    customer: "Sarah Smith",
    email: "sarah@example.com",
    status: "Pending",
    amount: "$180",
  },
  {
    id: 3,
    customer: "Michael Johnson",
    email: "michael@example.com",
    status: "Inactive",
    amount: "$120",
  },
  {
    id: 4,
    customer: "Emily Brown",
    email: "emily@example.com",
    status: "Active",
    amount: "$420",
  },
  {
    id: 5,
    customer: "David Wilson",
    email: "david@example.com",
    status: "Pending",
    amount: "$310",
  },
]
