'use client';

import { useMemo } from 'react';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { useCollection, useFirestore } from '@/firebase';
import { KostCard } from './KostCard';
import { Skeleton } from './ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { AlertCircle } from 'lucide-react';
import type { Kost } from '@/lib/types';
import { useMemoFirebase } from '@/firebase/provider';

function KostListingsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="flex flex-col space-y-3">
          <Skeleton className="h-[175px] w-full rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function KostListings() {
  const firestore = useFirestore();
  const kostsCollectionRef = useMemoFirebase(
    () => (firestore ? collection(firestore, 'kosts') : null),
    [firestore]
  );
  
  const kostsQuery = useMemoFirebase(
    () => (kostsCollectionRef ? query(kostsCollectionRef, orderBy('createdAt', 'desc'), limit(20)) : null),
    [kostsCollectionRef]
  );

  const { data: kosts, isLoading, error } = useCollection<Kost>(kostsQuery);

  if (isLoading) {
    return <KostListingsSkeleton />;
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          Failed to load kost listings. Please try again later.
        </AlertDescription>
      </Alert>
    );
  }

  if (!kosts || kosts.length === 0) {
    return (
      <div className="text-center text-muted-foreground">
        No listings available at the moment.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {kosts.map((kost) => (
        <KostCard key={kost.id} kost={kost} />
      ))}
    </div>
  );
}
