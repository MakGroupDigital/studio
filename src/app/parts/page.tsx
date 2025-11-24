
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function PartsPage() {
  return (
    <div className="min-h-screen bg-muted">
      <header className="bg-background p-4 flex items-center gap-4 shadow-sm">
        <Link href="/home" passHref>
            <Button variant="ghost" size="icon">
                <ArrowLeft className="h-6 w-6" />
            </Button>
        </Link>
        <h1 className="text-xl font-bold">Pièces Détachées</h1>
      </header>
      <main className="p-4">
        <p>Liste des pièces auto disponibles.</p>
        {/* Le contenu de la liste des pièces sera ajouté ici */}
      </main>
    </div>
  );
}
