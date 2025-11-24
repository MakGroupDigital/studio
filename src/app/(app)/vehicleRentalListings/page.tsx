

import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function VehicleRentalPage() {
  return (
    <div className="min-h-screen bg-muted">
      <header className="bg-background p-4 flex items-center gap-4 shadow-sm">
        <Link href="/home" passHref>
            <Button variant="ghost" size="icon">
                <ArrowLeft className="h-6 w-6" />
            </Button>
        </Link>
        <h1 className="text-xl font-bold">Véhicules de Location</h1>
      </header>
      <main className="p-4">
        <p>Liste des véhicules disponibles à la location.</p>
        {/* Le contenu de la liste des locations sera ajouté ici */}
      </main>
    </div>
  );
}
