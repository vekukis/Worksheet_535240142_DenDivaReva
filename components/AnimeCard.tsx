"use client";

import Link from "next/link";
import Image from "next/image";

interface Anime {
  id: number;
  title: string;
  genre?: string | null;
  year?: number | null;
  coverUrl?: string | null;
}

export default function AnimeCard({ anime }: { anime: Anime }) {
  return (
    <div className="card h-100 card-hover">
      <Image
        src={anime.coverUrl ?? "/anime-hero.png"}
        alt={anime.title}
        width={500}
        height={700}
        className="card-img-top"
        style={{ height: 220, objectFit: "cover" }}
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{anime.title}</h5>

        <p className="card-text text-muted-small mb-3">
          {anime.genre ?? "—"} • {anime.year ?? "—"}
        </p>

        <div className="mt-auto d-flex justify-content-between">
          <Link href={`/anime/${anime.id}`} className="btn btn-sm btn-outline-primary">
            Detail
          </Link>

          <div>
            <Link href={`/anime/${anime.id}/edit`} className="btn btn-sm btn-warning me-2">
              Edit
            </Link>

            <button
              className="btn btn-sm btn-danger"
              onClick={async () => {
                if (!confirm("Hapus anime ini?")) return;
                const res = await fetch(`/api/anime?id=${anime.id}`, { method: "DELETE" });
                if (res.ok) location.reload();
                else alert("Gagal menghapus");
              }}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
