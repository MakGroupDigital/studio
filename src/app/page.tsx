'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ChevronRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function WelcomePage() {
  const [progress, setProgress] = useState(13);
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => setProgress(33), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleGoClick = () => {
    router.push('/home');
  };
  
  const splashImage = PlaceHolderImages.find(p => p.id === 'hero-background') || {
      imageUrl: "https://picsum.photos/seed/zua-car-splash/600/800",
      description: "Yellow sports car",
      imageHint: "yellow car"
  };


  return (
    <div className="flex h-screen flex-col bg-background text-foreground">
      <div className="fixed top-5 left-4 right-4 z-10">
        <Progress value={progress} className="w-full h-1 bg-gray-700" indicatorClassName="bg-white" />
      </div>

      <div className="relative h-3/5 w-full">
        <Image
          src={splashImage.imageUrl}
          alt={splashImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={splashImage.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-between p-8 -mt-16">
        <div>
          <h1 className="text-4xl font-bold text-white font-headline">
            Anytime, anywhere
          </h1>
          <p className="mt-4 max-w-sm text-gray-300">
            Your reliable partner for getting around the city. With our convenient taxi app, you can always reach your destination quickly and comfortably.
          </p>
        </div>

        <div className="flex items-center justify-center">
          <Button 
            size="lg" 
            className="rounded-full w-40 h-16 bg-white text-black hover:bg-gray-200 flex items-center justify-between shadow-lg"
            onClick={handleGoClick}
            style={{ backgroundColor: 'white', color: 'black' }}
          >
            <span className="text-lg font-bold">Go</span>
            <span className="bg-gray-200 rounded-full p-2">
              <ChevronRight className="h-6 w-6 text-gray-500" />
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}
