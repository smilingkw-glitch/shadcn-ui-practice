import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const images = [
  "https://via.placeholder.com/300",
  "https://via.placeholder.com/300/0000FF",
  "https://via.placeholder.com/300/FF0000",
];

export default function ImageSlideshow() {
  const [index, setIndex] = useState(0);

  return (
    <Card className="max-w-md mx-auto mt-6 text-center">
      <CardContent className="space-y-3 p-4">
        <img src={images[index]} className="mx-auto" />
        <div className="flex justify-center gap-2">
          <Button onClick={() => setIndex((index - 1 + images.length) % images.length)}>
            Previous
          </Button>
          <Button onClick={() => setIndex((index + 1) % images.length)}>
            Next
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
