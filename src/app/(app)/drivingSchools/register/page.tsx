
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

export default function RegisterDrivingSchoolPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const schoolName = searchParams.get('school') || 'Auto-école';
  const { toast } = useToast();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    toast({
        title: "Inscription en cours",
        description: `Votre demande d'inscription pour ${schoolName} a bien été envoyée.`,
    });
    router.push('/drivingSchools');
  };

  return (
    <div className="min-h-screen bg-muted">
       <header className="bg-background p-4 flex items-center gap-4 shadow-sm sticky top-0 z-10">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-xl font-bold truncate">Inscription chez {schoolName}</h1>
      </header>
      <main className="p-4">
        <Card className="max-w-2xl mx-auto shadow-md">
            <CardHeader>
                <CardTitle>Formulaire d'inscription</CardTitle>
                <CardDescription>Remplissez vos informations pour commencer votre formation.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="fullName">Nom complet</Label>
                        <Input id="fullName" placeholder="Ex: Jean Dupont" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phoneNumber">Numéro de téléphone</Label>
                        <Input id="phoneNumber" type="tel" placeholder="Ex: 0812345678" required />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="package">Type de forfait</Label>
                        <Select required>
                            <SelectTrigger id="package">
                                <SelectValue placeholder="Choisissez un forfait" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="permis-b">Permis de conduire (Catégorie B)</SelectItem>
                                <SelectItem value="recyclage">Recyclage / Perfectionnement</SelectItem>
                                <SelectItem value="moto-a">Permis Moto (Catégorie A)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <Button className="w-full" type="submit">Confirmer l'inscription</Button>
                </form>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
