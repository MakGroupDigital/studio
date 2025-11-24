
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function SalesDashboardPage() {
  return (
    <div className="min-h-screen bg-muted">
      <header className="bg-background p-4 flex items-center gap-4 shadow-sm">
        <Link href="/home" passHref>
            <Button variant="ghost" size="icon">
                <ArrowLeft className="h-6 w-6" />
            </Button>
        </Link>
        <h1 className="text-xl font-bold">Tableau de Bord des Ventes</h1>
      </header>
      <main className="p-4">
        <p>Gérez vos véhicules en vente ici. Vous pouvez en ajouter, les modifier ou les supprimer.</p>
        {/* Le contenu du tableau de bord sera ajouté ici */}
      </main>
    </div>
  );
}
