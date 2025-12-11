'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { addKostListing, type State } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full font-bold">
      {pending ? 'Submitting...' : 'Create Listing'}
    </Button>
  );
}

export function PostListingForm({ userId }: { userId: string }) {
  const initialState: State = { message: null, errors: {} };
  const addKostListingWithUserId = addKostListing.bind(null, userId);
  const [state, dispatch] = useFormState(addKostListingWithUserId, initialState);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (state.message) {
      if (state.errors && Object.keys(state.errors).length > 0) {
        toast({
          variant: 'destructive',
          title: 'Uh oh! Something went wrong.',
          description: state.message,
        });
      } else {
        toast({
            title: 'Success!',
            description: state.message,
        });
        router.push('/');
      }
    }
  }, [state, toast, router]);

  return (
    <form action={dispatch} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" placeholder="e.g., Kost Putra Eksklusif Dekat UB" required />
        {state.errors?.title && (
          <p className="text-sm text-destructive">{state.errors.title[0]}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
            <Label htmlFor="type">Listing Type</Label>
            <Select name="type" required>
                <SelectTrigger id="type">
                    <SelectValue placeholder="Select listing type" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="SEWA_BARU">Sewa Baru</SelectItem>
                    <SelectItem value="OPER_KREDIT">Oper Kredit</SelectItem>
                    <SelectItem value="CARI_PENGGANTI">Cari Pengganti</SelectItem>
                </SelectContent>
            </Select>
            {state.errors?.type && (
                <p className="text-sm text-destructive">{state.errors.type[0]}</p>
            )}
        </div>
        <div className="space-y-2">
            <Label htmlFor="price">Price (IDR)</Label>
            <Input id="price" name="price" type="number" placeholder="e.g., 750000" required />
            {state.errors?.price && (
                <p className="text-sm text-destructive">{state.errors.price[0]}</p>
            )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
            <Label htmlFor="period">Period</Label>
            <Input id="period" name="period" placeholder="e.g., Per Bulan or Sisa 5 Bulan" required />
            {state.errors?.period && (
                <p className="text-sm text-destructive">{state.errors.period[0]}</p>
            )}
        </div>
        <div className="space-y-2">
            <Label htmlFor="area">Area</Label>
            <Input id="area" name="area" placeholder="e.g., Sumbersari, Tlogomas" required />
            {state.errors?.area && (
                <p className="text-sm text-destructive">{state.errors.area[0]}</p>
            )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Full Address</Label>
        <Textarea id="address" name="address" placeholder="e.g., Jl. Sigura-gura Gg. 3 No. 1, Malang" required />
        {state.errors?.address && (
          <p className="text-sm text-destructive">{state.errors.address[0]}</p>
        )}
      </div>

      <SubmitButton />
    </form>
  );
}
