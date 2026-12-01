import { useEffect, useState } from "react";
import { Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function RecentPhotos({ files }: { files: File[] }) {
  const [photos, setPhotos] = useState<{ file: File; url: string }[]>([]);
  const [error, setError] = useState("");
  useEffect(() => {
    const next = files.map((file) => ({ file, url: URL.createObjectURL(file) }));
    setPhotos(next);
    setError("");
    return () => next.forEach((photo) => URL.revokeObjectURL(photo.url));
  }, [files]);

  const save = async (file: File, url: string) => {
    setError("");
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file] });
      } else {
        const link = document.createElement("a");
        link.href = url;
        link.download = file.name;
        link.click();
      }
    } catch (cause) {
      if (cause instanceof Error && cause.name === "AbortError") return;
      setError("Could not save the photo. Open it and use your phone’s save option.");
    }
  };

  if (!photos.length) return null;
  return (
    <section className="mt-4 border-t border-border pt-4" aria-label="Recent photos">
      <h3 className="text-sm font-semibold">Latest submitted photos</h3>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map(({ file, url }, index) => (
          <div key={url} className="min-w-0">
            <a href={url} target="_blank" rel="noreferrer" aria-label={`Open page ${index + 1}`}>
              <img src={url} alt={`Submitted page ${index + 1}`} className="aspect-[3/4] w-full rounded-md border border-border bg-muted object-contain" />
            </a>
            <p className="mt-1 text-xs text-muted-foreground">Page {index + 1}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              <Button size="sm" variant="outline" onClick={() => { void save(file, url); }}>
                <Share2 className="h-3 w-3" /> Save / share
              </Button>
              <Button size="icon" variant="ghost" asChild>
                <a href={url} download={file.name} aria-label={`Download page ${index + 1}`} title="Download original photo"><Download className="h-4 w-4" /></a>
              </Button>
            </div>
          </div>
        ))}
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
    </section>
  );
}