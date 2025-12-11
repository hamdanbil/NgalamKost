import Image from 'next/image';
import { MapPin, Tag } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';
import type { Kost } from '@/lib/types';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface KostCardProps {
  kost: Kost;
  defaultImage?: ImagePlaceholder;
}

const typeInfo: Record<
  Kost['type'],
  { label: string; badgeClass: string; text?: string }
> = {
  OPER_KREDIT: {
    label: 'OPER KREDIT',
    badgeClass: 'bg-destructive text-destructive-foreground hover:bg-destructive/80',
    text: 'HEMAT BANYAK',
  },
  SEWA_BARU: {
    label: 'SEWA BARU',
    badgeClass: 'bg-blue-500 text-white hover:bg-blue-500/80',
  },
  CARI_PENGGANTI: {
    label: 'CARI PENGGANTI',
    badgeClass: 'bg-yellow-500 text-white hover:bg-yellow-500/80',
  },
};

export function KostCard({ kost, defaultImage }: KostCardProps) {
  const { title, type, price, period, area, image_id } = kost;
  const image_data = PlaceHolderImages.find((img) => img.id === image_id) || defaultImage;
  const info = typeInfo[type];

  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl">
      <CardHeader className="relative p-0">
        <div className="aspect-[3/2] w-full">
            {image_data && (
                <Image
                    src={image_data.imageUrl}
                    alt={title}
                    fill
                    className="object-cover"
                    data-ai-hint={image_data.imageHint}
                />
            )}
        </div>
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          <Badge className={`${info.badgeClass} text-xs font-bold`}>
            {info.label}
            {info.text && <span className="ml-1 hidden sm:inline">- {info.text}</span>}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col p-4">
        <h3 className="mb-2 flex-grow font-headline text-lg font-semibold leading-tight">
          {title}
        </h3>
        <div className="mt-auto space-y-3 text-sm">
          <p className="text-2xl font-bold text-primary">{formatPrice(price)}</p>
          <div className="flex items-center text-muted-foreground">
            <Tag className="mr-2 h-4 w-4" />
            <span>{period}</span>
          </div>
          <div className="flex items-center text-muted-foreground">
            <MapPin className="mr-2 h-4 w-4" />
            <span>{area}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
