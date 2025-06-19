import { Share2 } from 'lucide-react';
import Link from 'next/link';

interface LogoProps {
  className?: string;
  iconSize?: number;
  textSize?: string;
}

export function Logo({ className, iconSize = 24, textSize = "text-2xl" }: LogoProps) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <Share2 size={iconSize} className="text-primary" />
      <span className={`font-headline font-semibold ${textSize} text-foreground`}>
        Backr
      </span>
    </Link>
  );
}
