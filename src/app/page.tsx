import { Navbar } from '@/components/Navbar';
import { SearchIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { KOST_DATA } from '@/lib/data';
import { KostCard } from '@/components/KostCard';
import { getKostListings } from './actions';
import type { Kost } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

async function Search() {
  return (
    <div className="mx-auto mt-8 flex w-full max-w-2xl items-center space-x-2 rounded-full bg-card p-2 shadow-lg">
      <Input
        type="search"
        placeholder="Masukkan nama kost, area, atau alamat..."
        className="flex-grow border-none bg-transparent text-base focus-visible:ring-0 focus-visible:ring-offset-0"
      />
      <Button
        type="submit"
        size="lg"
        className="rounded-full bg-accent font-bold text-accent-foreground hover:bg-accent/90"
      >
        <SearchIcon className="mr-2 h-5 w-5" />
        Cari
      </Button>
    </div>
  );
}

export default async function Home() {
  const firestoreListings = await getKostListings();
  
  const allListings: Kost[] = [...KOST_DATA, ...firestoreListings];

  const uniqueListings = Array.from(new Map(allListings.map(item => [item.id, item])).values());
  
  const defaultImage = PlaceHolderImages.find(img => img.id === 'default-listing');

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="w-full bg-background py-16 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                Cari Kost & Oper Kredit Murah di Malang
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Platform #1 untuk menemukan kos-kosan, oper kredit, dan kontrakan di area Malang Raya.
              </p>
              <Search />
            </div>
          </div>
        </section>
        <section id="listings" className="w-full bg-secondary/50 py-12 md:py-24 lg:py-20">
          <div className="container px-4 md:px-6">
            <h2 className="mb-8 text-center font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              Listing Terbaru
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {uniqueListings.map((kost) => (
                <KostCard key={kost.id} kost={kost} defaultImage={defaultImage} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="flex items-center justify-center p-6">
        <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} NgalamKost. All rights reserved.</p>
      </footer>
    </div>
  );
}
