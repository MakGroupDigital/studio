
'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { content } from '@/lib/content';
import { useState, useRef, MouseEvent, TouchEvent } from 'react';

export default function WelcomePage() {
  const router = useRouter();
  const logoImage = PlaceHolderImages.find(p => p.id === 'app-logo');
  const pageContent = content.fr.hero;

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [offsetX, setOffsetX] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    setStartX(clientX);
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging || !containerRef.current || !buttonRef.current) return;

    const containerWidth = containerRef.current.offsetWidth;
    const buttonWidth = buttonRef.current.offsetWidth;
    const maxOffset = containerWidth - buttonWidth - 16; // 16px padding
    let newOffsetX = clientX - startX;

    if (newOffsetX < 0) newOffsetX = 0;
    if (newOffsetX > maxOffset) newOffsetX = maxOffset;

    setOffsetX(newOffsetX);
  };

  const handleDragEnd = () => {
    if (!isDragging || !containerRef.current || !buttonRef.current) return;

    const containerWidth = containerRef.current.offsetWidth;
    const buttonWidth = buttonRef.current.offsetWidth;
    const threshold = (containerWidth - buttonWidth) * 0.8;

    if (offsetX > threshold) {
      router.push('/login');
    } else {
      setOffsetX(0);
    }
    setIsDragging(false);
  };

  // Mouse Events
  const onMouseDown = (e: MouseEvent<HTMLButtonElement>) => handleDragStart(e.clientX);
  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => handleDragMove(e.clientX);
  const onMouseUp = () => handleDragEnd();
  const onMouseLeave = () => handleDragEnd();

  // Touch Events
  const onTouchStart = (e: TouchEvent<HTMLButtonElement>) => handleDragStart(e.touches[0].clientX);
  const onTouchMove = (e: TouchEvent<HTMLDivElement>) => handleDragMove(e.touches[0].clientX);
  const onTouchEnd = () => handleDragEnd();


  return (
    <div className={cn(
      "flex h-screen flex-col bg-primary text-primary-foreground",
    )}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseLeave}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Top progress indicator */}
      <div className="px-6 pt-16">
        <div className="flex items-center gap-2">
          <div className="h-1 w-8 rounded-full bg-white"></div>
          <div className="h-1 w-8 rounded-full bg-white/30"></div>
          <div className="h-1 w-8 rounded-full bg-white/30"></div>
        </div>
      </div>

      {/* Image container */}
      <div className="relative flex-1 flex items-center justify-center -mt-16">
          {logoImage && (
            <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg">
                 <Image
                    src={logoImage.imageUrl}
                    alt={logoImage.description}
                    fill
                    className="object-cover"
                    priority
                    data-ai-hint={logoImage.imageHint}
                />
            </div>
          )}
      </div>

      {/* Text and Button container */}
      <div className="bg-card text-card-foreground p-8 rounded-t-[40px] flex-shrink-0">
        <div className="max-w-md mx-auto text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground font-headline mb-4">
                {pageContent.title}
            </h1>
            <p className="text-muted-foreground mb-10">
                {pageContent.subtitle}
            </p>

            <div
                ref={containerRef}
                className="relative bg-muted p-2 rounded-full flex items-center cursor-pointer"
            >
                <Button
                    ref={buttonRef}
                    className="rounded-full z-10 select-none"
                    size="lg"
                    style={{ transform: `translateX(${offsetX}px)` }}
                    onMouseDown={onMouseDown}
                    onTouchStart={onTouchStart}
                >
                    Go
                </Button>
                <div
                    className="absolute left-20 right-2 flex justify-around items-center transition-opacity duration-300"
                    style={{ opacity: offsetX > 20 ? 0 : 1 }}
                >
                    {[...Array(6)].map((_, i) => (
                        <ChevronRight key={i} className="h-5 w-5 text-muted-foreground/50" />
                    ))}
                </div>
            </div>
        </div>
      </div>

    </div>
  );
}
