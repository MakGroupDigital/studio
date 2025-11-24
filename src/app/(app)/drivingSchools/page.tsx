
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const drivingSchools = [
  { id: 'ecole-conduite-pro', name: 'Conduite Pro', description: 'Formation complète et rapide au permis de conduire.', logoId: 'logo-driving-school-1' },
  { id: 'ecole-securite-plus', name: 'Sécurité Plus', description: 'Apprenez à conduire en toute sécurité avec nos moniteurs expérimentés.', logoId: 'logo-driving-school-2' },
  { id: 'ecole-as-du-volant', name: 'As du Volant', description: 'Des cours de perfectionnement pour les conducteurs de tous niveaux.', logoId: 'logo-driving-school-3' },
];

export default function DrivingSchoolsPage() {
  return (
    <div className="min-h-screen bg-muted">
      <header className="bg-background p-4 flex items-center gap-4 shadow-sm sticky top-0 z-10">
        <Link href="/home" passHref>
            <Button variant="ghost" size="icon">
                <ArrowLeft className="h-6 w-6" />
            </Button>
        </Link>
        <h1 className="text-xl font-bold">Auto-écoles</h1>
      </header>
      <main className="p-4 space-y-4">
        <p className="text-sm text-muted-foreground">Trouvez l'auto-école partenaire idéale pour votre formation à la conduite.</p>
        
        <div className="space-y-4">
            {drivingSchools.map((school) => {
                const schoolLogo = PlaceHolderImages.find(p => p.id === school.logoId);
                return (
                    <Card key={school.id} className="shadow-md">
                        <CardContent className="p-4 flex items-center gap-4">
                           {schoolLogo && (
                                <div className="p-2 bg-muted rounded-lg">
                                    <Image
                                        src={schoolLogo.imageUrl}
                                        alt={`${school.name} Logo`}
                                        width={60}
                                        height={60}
                                        className="rounded-md object-contain"
                                        data-ai-hint={schoolLogo.imageHint}
                                    />
                                </div>
                            )}
                            <div className="flex-grow">
                                <h3 className="font-bold text-lg">{school.name}</h3>
                                <p className="text-sm text-muted-foreground">{school.description}</p>
                            </div>
                            <Link href={`/drivingSchools/register?school=${encodeURIComponent(school.name)}`} passHref>
                                <Button>S'inscrire</Button>
                            </Link>
                        </CardContent>
                    </Card>
                )
            })}
        </div>
      </main>
    </div>
  );
}
