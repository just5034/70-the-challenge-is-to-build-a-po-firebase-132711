"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadCloud, FileCheck2 } from "lucide-react";
import { useState } from "react";

export function DataUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLoadSampleData = () => {
    setLoading(true);
    // Simulate loading sample data
    setTimeout(() => {
      setFile(new File(["sample data"], "sample-election-data.csv", { type: "text/csv" }));
      setLoading(false);
    }, 1500);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Data</CardTitle>
        <CardDescription>Upload a CSV or GeoJSON file. All processing is done in your browser.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-center w-full">
          <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer border-border bg-card hover:bg-accent/10 transition-colors">
            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
              {file ? (
                <>
                  <FileCheck2 className="w-10 h-10 mb-3 text-green-500" />
                  <p className="mb-2 text-sm text-foreground"><span className="font-semibold">{file.name}</span> loaded</p>
                </>
              ) : (
                <>
                  <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-muted-foreground">CSV or GeoJSON</p>
                </>
              )}
            </div>
            <input id="dropzone-file" type="file" className="hidden" accept=".csv,.geojson" onChange={(e) => setFile(e.target.files?.[0] || null)} />
          </label>
        </div>
        <div className="relative">
            <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                Or
                </span>
            </div>
        </div>
        <Button onClick={handleLoadSampleData} disabled={loading} className="w-full">
          {loading ? "Loading..." : "Load Sample Data"}
        </Button>
      </CardContent>
    </Card>
  );
}
