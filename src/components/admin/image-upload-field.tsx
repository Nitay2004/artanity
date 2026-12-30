"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ImagePlus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { uploadAdminImage } from "@/lib/actions/admin-upload";

type ImageUploadFieldProps = {
  images: string[];
  onChange: (next: string[]) => void;
  maxCount?: number;
  hint?: string;
};

export function ImageUploadField({
  images,
  onChange,
  maxCount = 10,
  hint,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isMultiple = maxCount > 1;

  async function handleFilesSelected(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []);
    event.target.value = "";

    if (selected.length === 0 || isUploading) return;

    const remaining = isMultiple ? maxCount - images.length : 1;
    if (remaining <= 0) {
      setError(`You can add at most ${maxCount} ${maxCount === 1 ? "image" : "images"}.`);
      return;
    }

    const filesToUpload = selected.slice(0, remaining);
    const skipped = isMultiple ? selected.length - filesToUpload.length : 0;

    setIsUploading(true);
    setError(null);

    const uploadedUrls: string[] = [];
    const failures: string[] = [];

    for (const file of filesToUpload) {
      try {
        const formData = new FormData();
        formData.append("file", file);
        const result = await uploadAdminImage(formData);
        if (result.url) {
          uploadedUrls.push(result.url);
        } else {
          failures.push(`${file.name}: ${result.error ?? "upload failed"}`);
        }
      } catch {
        failures.push(`${file.name}: session expired — please log in again.`);
      }
    }

    if (uploadedUrls.length > 0) {
      onChange([...images, ...uploadedUrls]);
    }

    const messages: string[] = [];
    if (skipped > 0) {
      messages.push(`${skipped} extra ${skipped === 1 ? "file was" : "files were"} skipped (max ${maxCount}).`);
    }
    if (failures.length > 0) {
      messages.push(failures.join(" · "));
    }
    setError(messages.length > 0 ? messages.join(" ") : null);
    setIsUploading(false);
  }

  function removeImage(index: number) {
    if (isUploading) return;
    onChange(images.filter((_, i) => i !== index));
  }

  function makeCover(index: number) {
    if (isUploading || index === 0) return;
    const next = [...images];
    const [picked] = next.splice(index, 1);
    next.unshift(picked);
    onChange(next);
  }

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        multiple={isMultiple}
        className="hidden"
        onChange={handleFilesSelected}
      />

      {images.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {images.map((src, index) => (
            <div
              key={`${src}-${index}`}
              className="group relative overflow-hidden rounded-lg border border-border bg-secondary"
            >
              <div className="relative aspect-square">
                <Image
                  src={src}
                  alt={`Uploaded image ${index + 1}`}
                  fill
                  unoptimized
                  sizes="200px"
                  className="object-cover"
                />
              </div>

              {index === 0 ? (
                <span className="absolute left-2 top-2 rounded bg-brown px-2 py-0.5 text-[11px] text-[#f7f4ee]">
                  {isMultiple ? "Cover" : "Selected"}
                </span>
              ) : null}

              <div className="flex items-center justify-between gap-1 border-t border-border bg-[#fdfbf7] px-2 py-1.5">
                {isMultiple && index !== 0 ? (
                  <button
                    type="button"
                    disabled={isUploading}
                    onClick={() => makeCover(index)}
                    className="inline-flex items-center gap-1 text-[11px] text-brown hover:underline disabled:opacity-50"
                  >
                    <ArrowLeft className="size-3" />
                    Make cover
                  </button>
                ) : (
                  <span className="text-[11px] text-muted-foreground">
                    {isMultiple ? "Main photo" : "Image"}
                  </span>
                )}

                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => removeImage(index)}
                  aria-label="Remove image"
                  className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-destructive disabled:opacity-50"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isUploading || (isMultiple && images.length >= maxCount)}
          onClick={() => inputRef.current?.click()}
          className="border-brown/30 bg-[#fdfbf7] text-brown hover:bg-brown-tint/40"
        >
          <ImagePlus className="size-4" />
          {isUploading
            ? "Uploading..."
            : isMultiple && images.length >= maxCount
              ? `Maximum ${maxCount} photos added`
              : images.length > 0
                ? isMultiple
                  ? "Upload more photos"
                  : "Replace image"
                : "Choose image from device"}
        </Button>

        <p className="text-xs text-muted-foreground">
          JPG, PNG, WebP or AVIF · max 8 MB per file
        </p>
      </div>

      {isMultiple ? (
        <p className="text-xs text-muted-foreground">
          {hint ??
            `The first photo is the cover shown on store cards. Upload up to ${maxCount} photos.`}
        </p>
      ) : hint ? (
        <p className="text-xs text-muted-foreground">{hint}</p>
      ) : null}

      {error ? (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
          {error}
        </div>
      ) : null}
    </div>
  );
}
