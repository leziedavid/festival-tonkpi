"use client";

import { Icon } from "@iconify/react";
import Image from "next/image";
import { useState } from "react";
import type { Video } from "@/types";
import { cn } from "@/lib/utils";

function posterOf(video: Video): string | undefined {
  if (video.poster) return video.poster.src;
  if (video.provider === "youtube") return `https://i.ytimg.com/vi/${video.source}/hqdefault.jpg`;
  return undefined;
}

function embedUrl(video: Video): string {
  if (video.provider === "youtube") return `https://www.youtube-nocookie.com/embed/${video.source}?autoplay=1&rel=0`;
  return `https://player.vimeo.com/video/${video.source}?autoplay=1`;
}

/** Lecteur « façade » : l'iframe n'est chargée qu'au clic (performance et vie privée). */
function VideoPlayer({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const poster = posterOf(video);

  if (playing) {
    return video.provider === "file" ? (
      <video src={video.source} controls autoPlay className="absolute inset-0 h-full w-full bg-black" />
    ) : (
      <iframe
        src={embedUrl(video)}
        title={video.title}
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        className="absolute inset-0 h-full w-full"
      />
    );
  }

  return (
    <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Lire la vidéo : ${video.title}`}>
      {poster && <Image src={poster} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-premium group-hover:scale-105" />}
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-kola-950/80 via-kola-950/20 to-transparent" />
      <span aria-hidden className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-none bg-ocre-400 text-kola-900 shadow-glow transition-transform group-hover:scale-110">
        <Icon icon="solar:play-bold" className="ml-1 size-7" />
      </span>
    </button>
  );
}

export interface VideoGalleryProps {
  videos: Video[];
  className?: string;
}

/** Grille de vidéos : la première en grand, les suivantes en vignettes. */
export function VideoGallery({ videos, className }: VideoGalleryProps) {
  if (videos.length === 0) return null;
  return (
    <ul className={cn("grid gap-4 md:grid-cols-2", className)}>
      {videos.map((video, i) => (
        <li key={video.id} className={cn(i === 0 && videos.length > 2 && "md:col-span-2")}>
          <figure>
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-kola-900">
              <VideoPlayer video={video} />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4">
              <span className="font-display text-lg">{video.title}</span>
              {video.durationLabel && <span className="text-sm text-muted-foreground">{video.durationLabel}</span>}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
