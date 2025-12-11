'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { Navbar } from '@/components/Navbar';
import { PostListingForm } from '@/components/PostListingForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function PostListingPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading) {
    return (
      <div className="flex min-h-screen w-full flex-col">
        <Navbar />
        <div className="container mx-auto my-12 max-w-2xl px-4">
          <Skeleton className="h-10 w-1/2" />
          <Skeleton className="mt-2 h-6 w-3/4" />
          <div className="mt-8 space-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    // This will be briefly visible before redirect
    return null;
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar />
      <main className="flex-1 bg-secondary/50 py-12">
        <div className="container mx-auto max-w-2xl px-4">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-3xl">Post a New Listing</CardTitle>
              <CardDescription>
                Fill out the form below to share your kost or oper kredit with the community.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PostListingForm userId={user.uid} />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
