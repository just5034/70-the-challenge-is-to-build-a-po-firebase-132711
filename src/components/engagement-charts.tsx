"use client"

import { Pie, PieChart, Cell, ResponsiveContainer } from "recharts"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltipContent, ChartLegend, ChartLegendContent, type ChartConfig } from "@/components/ui/chart"

const turnoutData = [
  { group: "18-29", turnout: 48 },
  { group: "30-49", turnout: 61 },
  { group: "50-64", turnout: 72 },
  { group: "65+", turnout: 78 },
];

const turnoutChartConfig = {
  turnout: {
    label: "Turnout %",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

const registrationData = [
  { status: "Registered", value: 85, fill: "hsl(var(--primary))" },
  { status: "Unregistered", value: 15, fill: "hsl(var(--primary) / 0.3)" },
];

const registrationChartConfig = {
  value: {
    label: "Voters",
  },
  Registered: {
    label: "Registered",
    color: "hsl(var(--primary))",
  },
  Unregistered: {
    label: "Unregistered",
    color: "hsl(var(--primary) / 0.3)",
  },
} satisfies ChartConfig


export function EngagementCharts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Voter Engagement Metrics</CardTitle>
        <CardDescription>Key statistics on voter participation.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-lg font-semibold mb-2">Turnout by Age Group</h3>
          <ChartContainer config={turnoutChartConfig} className="h-[250px] w-full">
            <BarChart data={turnoutData} accessibilityLayer>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="group" tickLine={false} tickMargin={10} axisLine={false} fontSize={12} />
              <YAxis tickLine={false} axisLine={false} fontSize={12} />
              <ChartTooltipContent cursor={false} />
              <Bar dataKey="turnout" fill="var(--color-turnout)" radius={4} />
            </BarChart>
          </ChartContainer>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-2">Voter Registration Status</h3>
          <ChartContainer config={registrationChartConfig} className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <ChartTooltipContent contentStyle={{fontSize: "12px"}}/>
                <Pie data={registrationData} dataKey="value" nameKey="status" innerRadius={60} strokeWidth={5}>
                    {registrationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                </Pie>
                <ChartLegend content={<ChartLegendContent nameKey="status" />} />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
