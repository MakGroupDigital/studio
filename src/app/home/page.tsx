
'use client';

import { useMemo } from 'react';
import Image from 'next/image';
import { Bell, Heart, Home, Search, Settings, SlidersHorizontal, Star, MessageCircle, HeartPulse, MapPin, ShoppingCart, Tag, Wrench, KeyRound, ShieldCheck, School, Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

const services = [
  { name: 'Achat', icon: ShoppingCart },
  { name: 'Vente', icon: Tag },
  { name: 'Pièces', icon: Wrench },
  { name: 'Location', icon: KeyRound },
  { name: 'Assurance', icon: ShieldCheck },
  { name: 'Auto-école', icon: School },
];

const popularCars = [
  { model: 'Tesla Model 3', price: '25,180', rating: 4.5, imageId: 'car-tesla-model-3' },
  { model: 'Tesla Model X', price: '28,180', rating: 4.8, imageId: 'car-tesla-model-x' },
  { model: 'BMW Series 3', price: '32,500', rating: 4.7, imageId: 'car-bmw-series-3' },
  { model: 'Cadillac Escalade', price: '55,000', rating: 4.9, imageId: 'car-cadillac-escalade' },
];


export default function HomePage() {
  const userAvatar = PlaceHolderImages.find(p => p.id === 'avatar-1');
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

  const getInitials = (firstName?: string, lastName?: string) => {
    if (firstName && lastName) {
      return `${firstName.charAt(0)}${lastName.charAt(0)}`;
    }
    if (firstName) {
        return firstName.substring(0, 2);
    }
    return 'ZU';
  };
  
  if (isUserLoading || isProfileLoading) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-muted">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
    );
  }

  const userDisplayName = userProfile ? `${userProfile.firstName} ${userProfile.lastName}` : 'Utilisateur';
  const userInitials = getInitials(userProfile?.firstName, userProfile?.lastName);

  return (
    <div className="bg-muted min-h-screen font-body text-foreground">
      {/* Top User Info Bar */}
      <div className="p-4">
        <Card className="shadow-md">
          <CardContent className="flex items-center justify-between p-3">
             <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium text-sm">Kinshasa, RDC</span>
             </div>
             {userAvatar && (
                <Avatar className="h-10 w-10">
                    <AvatarImage src={userAvatar.imageUrl} alt="User Avatar" data-ai-hint={userAvatar.imageHint}/>
                    <AvatarFallback>{userInitials}</AvatarFallback>
                </Avatar>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <main className="p-4 pt-0">
        <Card className="w-full rounded-3xl shadow-lg">
          <CardContent className="p-5">
            {/* Welcome Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                {userAvatar && (
                    <Avatar className="h-12 w-12">
                        <AvatarImage src={userAvatar.imageUrl} alt={userDisplayName} data-ai-hint={userAvatar.imageHint}/>
                        <AvatarFallback>{userInitials}</AvatarFallback>
                    </Avatar>
                )}
                <div>
                  <p className="text-xs text-muted-foreground">Bienvenue 👋</p>
                  <p className="font-bold text-lg">{userDisplayName}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Bell className="h-6 w-6" />
              </Button>
            </div>

            {/* Search Bar */}
            <div className="flex items-center gap-3 mb-6">
              <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Que voulez-vous faire aujourd'hui ?" className="pl-12 rounded-full h-12 bg-muted border-none focus-visible:ring-primary" />
              </div>
              <Button size="icon" className="rounded-full h-12 w-12 bg-gray-800 text-white hover:bg-gray-700">
                <SlidersHorizontal className="h-6 w-6" />
              </Button>
            </div>

            {/* Services */}
            <div className="grid grid-cols-3 gap-4 mb-8 text-center">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div key={service.name} className="flex flex-col items-center gap-2">
                    <Button variant="outline" size="icon" className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-800 border-none">
                       <Icon className="h-8 w-8 text-gray-600 dark:text-gray-300" />
                    </Button>
                    <span className="text-xs font-medium">{service.name}</span>
                  </div>
                );
              })}
            </div>


            {/* Popular Cars */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold font-headline">Voitures Populaires</h2>
                <Link href="#" className="text-sm font-medium text-primary hover:underline">
                  Voir tout
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {popularCars.map((car) => {
                  const carImage = PlaceHolderImages.find(p => p.id === car.imageId);
                  return (
                    <Card key={car.model} className="rounded-2xl overflow-hidden group">
                      <CardContent className="p-3">
                        <div className="relative">
                          <Button variant="ghost" size="icon" className="absolute top-2 left-2 h-7 w-7 rounded-full bg-black/30 text-white hover:bg-black/50 hover:text-white">
                            <Heart className="h-4 w-4" />
                          </Button>
                          {carImage && (
                            <Image
                              src={carImage.imageUrl}
                              alt={car.model}
                              width={300}
                              height={200}
                              className="rounded-lg w-full aspect-[4/3] object-cover"
                              data-ai-hint={carImage.imageHint}
                            />
                          )}
                        </div>
                        <div className="pt-3">
                          <h3 className="font-bold text-md truncate">{car.model}</h3>
                          <div className="flex items-center justify-between mt-2">
                             <p className="font-bold text-sm text-primary">${car.price}</p>
                            <div className="flex items-center gap-1 text-sm">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="font-bold">{car.rating}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

       {/* Bottom Navigation */}
      <div className="p-4">
        <Card className="rounded-full shadow-lg">
            <CardContent className="flex items-center justify-around p-2">
                <Button variant="ghost" size="icon" className="rounded-full w-14 h-14 bg-gray-800 text-white">
                    <Home className="h-6 w-6"/>
                </Button>
                 <Button variant="ghost" size="icon" className="rounded-full w-14 h-14 text-muted-foreground">
                    <HeartPulse className="h-6 w-6"/>
                </Button>
                 <Button variant="ghost" size="icon" className="rounded-full w-14 h-14 text-muted-foreground">
                    <MessageCircle className="h-6 w-6"/>
                </Button>
                 <Button variant="ghost" size="icon" className="rounded-full w-14 h-14 text-muted-foreground">
                    <Settings className="h-6 w-6"/>
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

