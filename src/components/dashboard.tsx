import { Compass } from 'lucide-react';
import { DataUpload } from '@/components/data-upload';
import { InteractiveMap } from '@/components/interactive-map';
import { TurnoutStatistics } from '@/components/turnout-statistics';
import { EngagementCharts } from '@/components/engagement-charts';
import { TrendAnalysis } from '@/components/trend-analysis';

export function Dashboard() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <header className="sticky top-0 z-10 flex items-center h-16 px-4 border-b bg-background/95 backdrop-blur-sm md:px-6">
        <div className="flex items-center gap-3">
          <Compass className="w-7 h-7 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight text-foreground font-headline">
            Electoral Compass
          </h1>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
          <div className="row-span-2 md:col-span-2 xl:col-span-3">
            <InteractiveMap />
          </div>
          <div className="md:col-span-1 xl:col-span-1">
            <DataUpload />
          </div>
          <div className="md:col-span-1 xl:col-span-1">
            <TurnoutStatistics />
          </div>
          <div className="md:col-span-2 xl:col-span-2">
            <EngagementCharts />
          </div>
          <div className="md:col-span-2 xl:col-span-2">
            <TrendAnalysis />
          </div>
        </div>
      </main>
    </div>
  );
}
