
'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Home, Heart, MessageCircle, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/home', icon: Home, label: 'Accueil' },
  { href: '/favorites', icon: Heart, label: 'Favoris' },
  { href: '/messages', icon: MessageCircle, label: 'Messages' },
  { href: '/profile', icon: User, label: 'Profil' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <footer className="fixed bottom-0 left-0 right-0 h-[76px] bg-card border-t shadow-[0_-4px_12px_rgba(0,0,0,0.05)] md:hidden">
      <div className="flex h-full items-center justify-around">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link href={item.href} key={item.label} passHref>
              <div
                className={cn(
                  'flex flex-col items-center justify-center gap-1 w-16 transition-colors',
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                )}
              >
                <Icon className={cn("h-6 w-6", isActive && 'fill-current')} />
                <span className={cn('text-xs', isActive ? 'font-bold' : 'font-normal')}>{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </footer>
  );
}
