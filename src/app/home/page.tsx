'use client';

import Image from 'next/image';
import { Bell, Heart, Home, Search, Settings, SlidersHorizontal, Star, MessageCircle, HeartPulse, MapPin } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const brands = [
  { name: 'Cadillac', imageId: 'logo-cadillac' },
  { name: 'Tesla', imageId: 'logo-tesla' },
  { name: 'BMW', imageId: 'logo-bmw' },
  { name: 'Mazda', imageId: 'logo-mazda' },
];

const popularCars = [
  { model: 'Tesla Model 3', price: '25,180', rating: 4.5, imageId: 'car-tesla-model-3' },
  { model: 'Tesla Model X', price: '28,180', rating: 4.8, imageId: 'car-tesla-model-x' },
  { model: 'BMW Series 3', price: '32,500', rating: 4.7, imageId: 'car-bmw-series-3' },
  { model: 'Cadillac Escalade', price: '55,000', rating: 4.9, imageId: 'car-cadillac-escalade' },
];


export default function HomePage() {
  const userAvatar = PlaceHolderImages.find(p => p.id === 'avatar-1');
  
  return (
    <div className="bg-muted min-h-screen font-body text-foreground">
      {/* Top User Info Bar */}
      <div className="p-4">
        <Card className="shadow-md">
          <CardContent className="flex items-center justify-between p-3">
             <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium text-sm">Kinshasa, DRC</span>
             </div>
             {userAvatar && (
                <Avatar className="h-10 w-10">
                    <AvatarImage src={userAvatar.imageUrl} alt="User Avatar" data-ai-hint={userAvatar.imageHint}/>
                    <AvatarFallback>SR</AvatarFallback>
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
                        <AvatarImage src={userAvatar.imageUrl} alt="Shahinur Rahman" data-ai-hint={userAvatar.imageHint}/>
                        <AvatarFallback>SR</AvatarFallback>
                    </Avatar>
                )}
                <div>
                  <p className="text-xs text-muted-foreground">Welcome 👋</p>
                  <p className="font-bold text-lg">Shahinur Rahman</p>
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

            {/* Brands */}
            <div className="flex justify-around items-center mb-8">
              {brands.map((brand) => {
                const brandImage = PlaceHolderImages.find(p => p.id === brand.imageId);
                return (
                  <div key={brand.name} className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center">
                      {brandImage && (
                        <Image src={brandImage.imageUrl} alt={brand.name} width={40} height={40} className="filter-brightness-0 filter-invert" data-ai-hint={brandImage.imageHint}/>
                      )}
                    </div>
                    <span className="text-xs font-medium">{brand.name}</span>
                  </div>
                );
              })}
            </div>

            {/* Popular Cars */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold font-headline">Popular Car</h2>
                <Link href="#" className="text-sm font-medium text-primary hover:underline">
                  View All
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
