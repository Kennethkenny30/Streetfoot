"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockRevenueData } from "@/lib/mock-data/admin-data"
import { Line } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js"

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

export function RevenueChart() {
  const data = {
    labels: mockRevenueData.map((d) => d.month),
    datasets: [
      {
        label: "Revenus (FCFA)",
        data: mockRevenueData.map((d) => d.revenue),
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        fill: true,
        tension: 0.4,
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
      tooltip: {
        callbacks: {
          label: (context: any) => `${(context.parsed.y / 1000000).toFixed(2)}M FCFA`,
        },
      },
    },
    scales: {
      y: {
        ticks: {
          callback: (value: any) => `${(value / 1000000).toFixed(1)}M`,
        },
      },
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Évolution des revenus</CardTitle>
        <CardDescription>Revenus mensuels des 6 derniers mois</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <Line data={data} options={options} />
        </div>
      </CardContent>
    </Card>
  )
}
