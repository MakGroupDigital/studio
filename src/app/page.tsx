
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

export default function WelcomePage() {
  const [progress, setProgress] = useState(0);
  const router = useRouter();

  useEffect(() => {
    // Start the progress animation
    const timer1 = setTimeout(() => setProgress(20), 100);
    const timer2 = setTimeout(() => setProgress(80), 500);
    const timer3 = setTimeout(() => setProgress(100), 1500);

    // Redirect after a delay
    const redirectTimer = setTimeout(() => {
      router.push('/home');
    }, 2500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(redirectTimer);
    };
  }, [router]);

  return (
    <div className={cn(
        "flex h-screen flex-col items-center justify-center p-8",
        "bg-primary text-primary-foreground"
    )}>
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <h1 className="text-6xl font-bold tracking-tight text-white font-headline">
          Zua-Car
        </h1>
      </div>

      <div className="w-full max-w-xs">
         <Progress value={progress} className="h-2 bg-primary-foreground/20" indicatorClassName="bg-accent" />
      </div>
    </div>
  );
}
