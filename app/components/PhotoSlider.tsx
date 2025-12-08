"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface PersonalImage {
  filename: string;
  path: string;
  dateTaken: string;
}

interface PhotoSliderProps {
  images: PersonalImage[];
}

export default function PhotoSlider({ images }: PhotoSliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || isPaused) return;

    let animationFrameId: number;
    let scrollPosition = 0;
    const scrollSpeed = 0.5; // ピクセル/フレーム

    const animate = () => {
      if (scrollContainer) {
        scrollPosition += scrollSpeed;
        
        // スクロール位置が半分を超えたらリセット（無限ループ）
        if (scrollPosition >= scrollContainer.scrollWidth / 2) {
          scrollPosition = 0;
        }
        
        scrollContainer.scrollLeft = scrollPosition;
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPaused]);

  // 画像を2回繰り返して無限スクロールを実現
  const duplicatedImages = [...images, ...images];

  return (
    <div className="w-full overflow-hidden bg-[#f8f9fa] py-8">
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        style={{ scrollBehavior: "auto" }}
      >
        {duplicatedImages.map((image, index) => (
          <div
            key={`${image.filename}-${index}`}
            className="flex-shrink-0 relative"
            style={{ width: "300px", height: "200px" }}
          >
            <Image
              src={image.path}
              alt={`Personal photo ${index + 1}`}
              fill
              className="object-cover rounded-lg"
              sizes="300px"
              quality={75}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
