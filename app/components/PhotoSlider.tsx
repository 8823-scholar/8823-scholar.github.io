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
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const isScrollingRef = useRef(false);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      // スクロール中のフラグをクリア
      clearTimeout(scrollTimeout);
      
      // スクロールが止まってから処理を実行
      scrollTimeout = setTimeout(() => {
        if (isScrollingRef.current) return;
        
        const scrollWidth = scrollContainer.scrollWidth / 2; // 半分が1セット
        const scrollLeft = scrollContainer.scrollLeft;
        const containerWidth = scrollContainer.clientWidth;

        // 右端付近に到達したら最初に戻る
        if (scrollLeft + containerWidth >= scrollWidth * 2 - 10) {
          isScrollingRef.current = true;
          scrollContainer.scrollTo({
            left: scrollLeft - scrollWidth,
            behavior: "instant" as ScrollBehavior
          });
          setTimeout(() => {
            isScrollingRef.current = false;
          }, 50);
        }
        // 左端付近に到達したら最後に移動
        else if (scrollLeft <= 10) {
          isScrollingRef.current = true;
          scrollContainer.scrollTo({
            left: scrollLeft + scrollWidth,
            behavior: "instant" as ScrollBehavior
          });
          setTimeout(() => {
            isScrollingRef.current = false;
          }, 50);
        }
      }, 150);
    };

    scrollContainer.addEventListener("scroll", handleScroll);
    
    // 初期位置を最初のセットの中央に設定
    const scrollWidth = scrollContainer.scrollWidth / 2;
    scrollContainer.scrollLeft = scrollWidth / 2;

    return () => {
      scrollContainer.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  // 画像を2回繰り返して無限スクロールを実現
  const duplicatedImages = [...images, ...images];

  return (
    <>
      <div className="w-full overflow-hidden bg-[#f8f9fa] pb-8">
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-scroll scrollbar-hide px-4"
          style={{ 
            WebkitOverflowScrolling: "touch"
          }}
        >
          {duplicatedImages.map((image, index) => (
            <div
              key={`${image.filename}-${index}`}
              className="flex-shrink-0 relative cursor-pointer hover:opacity-90 transition-opacity"
              style={{ width: "300px", height: "200px" }}
              onClick={() => setSelectedImage(image.path)}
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

      {/* 画像拡大モーダル */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-[90vw] max-h-[90vh] w-full h-full">
            <Image
              src={selectedImage}
              alt="Enlarged photo"
              fill
              className="object-contain"
              sizes="90vw"
              quality={90}
            />
          </div>
          <button
            className="absolute top-4 right-4 text-white text-4xl hover:opacity-70 transition-opacity"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>
        </div>
      )}

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}
