"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockUserGrowthData } from "@/lib/mock-data/admin-data"
import { Bar } from "react-chartjs-2"
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js"

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export function UserGrowthChart() {
  const data = {
    labels: mockUserGrowthData.map((d) => d.month),
    datasets: [
      {
        label: "Utilisateurs",
        data: mockUserGrowthData.map((d) => d.users),
        backgroundColor: "rgba(34, 197, 94, 0.8)",
        borderRadius: 8,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Croissance des utilisateurs</CardTitle>
        <CardDescription>Nombre d'utilisateurs par mois</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <Bar data={data} options={options} />
        </div>
      </CardContent>
    </Card>
  )
}
