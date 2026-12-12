import {useState} from 'react';
import {Building2} from 'lucide-react';

interface HospitalImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function HospitalImage({
  src,
  alt,
  caption,
  className = '',
  imgClassName = '',
  priority = false,
}: HospitalImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`overflow-hidden ${className}`}>
      {hasError ? (
        <div
          className="flex h-full min-h-[240px] w-full flex-col items-center justify-center bg-slate-100 p-6 text-center text-slate-600"
          role="img"
          aria-label={alt}
        >
          <Building2 className="mb-3 h-10 w-10 text-[#0F3557]/60" aria-hidden="true" />
          <p className="text-sm font-medium text-slate-700">Theolad Hospital — Bariga, Lagos</p>
          <p className="mt-1 text-xs text-slate-500">Hospital image unavailable in this view</p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
      {caption && (
        <figcaption className="border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
