import { Sprout } from "lucide-react";
import type { ImgHTMLAttributes } from "react";
import { useEffect, useState } from "react";
import { useDataSaver } from "@/contexts/DataSaverContext";
import { cn } from "@/lib/utils";

interface DataSaverImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

export default function DataSaverImage({
  src,
  alt,
  className,
  ...imageProps
}: DataSaverImageProps) {
  const { enabled } = useDataSaver();
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [src]);

  if (enabled || imageFailed) {
    return (
      <div
        role="img"
        aria-label={
          imageFailed ? `Image unavailable: ${alt}` : alt || "Image hidden by data saver"
        }
        aria-hidden={alt ? undefined : true}
        className={cn(
          "flex items-center justify-center bg-accent text-primary",
          className
        )}
      >
        <Sprout aria-hidden="true" className="h-10 w-10 opacity-60" />
      </div>
    );
  }

  return (
    <img
      {...imageProps}
      src={src}
      alt={alt}
      className={className}
      onError={(event) => {
        imageProps.onError?.(event);
        setImageFailed(true);
      }}
    />
  );
}
