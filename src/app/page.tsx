
'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { content } from '@/lib/content';

export default function WelcomePage() {
  const router = useRouter();
  const logoImage = PlaceHolderImages.find(p => p.id === 'app-logo');
  const pageContent = content.fr.hero;

  const handleGoClick = () => {
    router.push('/login');
  };

  return (
    <div className={cn(
      "flex h-screen flex-col bg-primary text-primary-foreground",
    )}>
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
                className="relative bg-muted p-2 rounded-full flex items-center cursor-pointer"
                onClick={handleGoClick}
            >
                <Button className="rounded-full z-10" size="lg">Go</Button>
                <div className="absolute left-20 right-2 flex justify-around items-center">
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
