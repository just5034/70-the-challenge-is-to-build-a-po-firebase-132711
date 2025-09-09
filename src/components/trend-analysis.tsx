"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

const trendData = [
  { year: "2012", turnout: 58.6 },
  { year: "2016", turnout: 60.1 },
  { year: "2020", turnout: 66.8 },
  { year: "2024", turnout: 64.2 },
];

const trendChartConfig = {
  turnout: {
    label: "Turnout %",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig

export function TrendAnalysis() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Turnout Trends Over Time</CardTitle>
        <CardDescription>Voter turnout in presidential elections.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={trendChartConfig} className="h-[300px] w-full">
          <LineChart
            data={trendData}
            margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
            accessibilityLayer
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="year"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={12}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={12}
              tickFormatter={(value) => `${value}%`}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Line
              type="monotone"
              dataKey="turnout"
              stroke="var(--color-turnout)"
              strokeWidth={2}
              dot={{
                fill: "var(--color-turnout)",
              }}
              activeDot={{
                r: 6,
              }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
