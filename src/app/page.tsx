
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export default function SplashScreen() {
  const router = useRouter();
  const logoImage = PlaceHolderImages.find(p => p.id === 'app-logo');

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/login');
    }, 3000); // Redirect after 3 seconds

    return () => clearTimeout(timer); // Cleanup timer on component unmount
  }, [router]);

  return (
    <div className={cn(
      "flex h-screen flex-col items-center justify-center bg-primary text-primary-foreground",
    )}>
      <div className="flex flex-col items-center gap-8">
        {logoImage && (
          <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-white/50 shadow-lg animate-pulse">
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
        <div className="flex items-center gap-4 text-white">
          <Loader2 className="w-8 h-8 animate-spin" />
          <p className="text-lg font-semibold">Chargement...</p>
        </div>
      </div>
    </div>
  );
}
