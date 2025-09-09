import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Maximize } from "lucide-react";

export function InteractiveMap() {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardTitle>Voter Turnout Map</CardTitle>
          <CardDescription>Geographic patterns of voter engagement.</CardDescription>
        </div>
        <Button variant="ghost" size="icon" className="flex-shrink-0">
          <Maximize className="w-5 h-5" />
          <span className="sr-only">Fullscreen</span>
        </Button>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <div className="relative flex-grow rounded-lg overflow-hidden border">
          <Image
            src="https://picsum.photos/1200/800"
            alt="Map of voter turnout"
            fill
            className="object-cover"
            data-ai-hint="political map"
          />
          <div className="absolute bottom-4 left-4 bg-card/80 backdrop-blur-sm p-4 rounded-lg shadow-lg space-y-2 border">
            <h4 className="font-semibold text-sm text-card-foreground">Legend: Voter Turnout</h4>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm bg-primary/30"></div>
              <span className="text-xs text-card-foreground">Low</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm bg-primary/60"></div>
              <span className="text-xs text-card-foreground">Medium</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm bg-primary"></div>
              <span className="text-xs text-card-foreground">High</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="turnout-slider">Turnout Threshold</Label>
            <Slider id="turnout-slider" defaultValue={[50]} max={100} step={1} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="data-layer">Data Layer</Label>
            <Select>
              <SelectTrigger id="data-layer" className="w-full">
                <SelectValue placeholder="Voter Turnout" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="turnout">Voter Turnout</SelectItem>
                <SelectItem value="registration">Voter Registration</SelectItem>
                <SelectItem value="demographics">Demographics</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
