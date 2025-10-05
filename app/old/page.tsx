"use client";

import Image from "next/image";
import { Card } from "@/components/ui/card";

export default function OldScreenshots() {
  // List of screenshots in public/old/
  const screenshots = [
    "screenshot-1.png",
    // Add more as needed
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8">Original Design</h1>
        <p className="text-gray-600 mb-8">
          Screenshots of the original Dartmouth Housing portal for comparison.
          Drop images into <code className="bg-gray-200 px-2 py-1 rounded">public/old/</code> to display them here.
        </p>

        <div className="space-y-8">
          {screenshots.map((screenshot, index) => (
            <Card key={index} className="p-6">
              <h2 className="text-xl font-semibold mb-4">Screenshot {index + 1}</h2>
              <div className="relative w-full" style={{ minHeight: "400px" }}>
                <Image
                  src={`/old/${screenshot}`}
                  alt={`Screenshot ${index + 1}`}
                  width={1200}
                  height={800}
                  className="rounded-lg shadow-lg"
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
            </Card>
          ))}

          {screenshots.length === 0 && (
            <Card className="p-12 text-center">
              <p className="text-gray-500">
                No screenshots found. Add images to <code className="bg-gray-200 px-2 py-1 rounded">public/old/</code>
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

