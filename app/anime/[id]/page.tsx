import { prisma } from "@/lib/prisma"; 
import Link from "next/link";
import Image from "next/image";

type Props = { params: { id: string } };

export default async function AnimeDetail({ params }: Props) {
  const id = Number(params.id);
  const anime = await prisma.anime.findUnique({ where: { id } });
  if (!anime) return <div className="container py-4">Anime tidak ditemukan.</div>;

  const safeCover =
    anime.coverUrl?.startsWith("http") || anime.coverUrl?.startsWith("/")
      ? anime.coverUrl!
      : "/anime-hero.png";

  return (
    <div className="container py-4">
      <div className="row g-3">
        <div className="col-md-4">
          <Image
            src={safeCover}
            alt={anime.title}
            width={500}
            height={700}
            style={{ width: "100%", borderRadius: 8, height: "auto" }}
          />
        </div>

        <div className="col-md-8">
          <h2>
            {anime.title}{" "}
            <small className="text-muted">({anime.year ?? "—"})</small>
          </h2>

          <p><strong>Genre:</strong> {anime.genre ?? "—"}</p>
          <p><strong>Rating:</strong> {anime.rating ?? "—"}/10</p>
          <p>{anime.synopsis ?? "Tidak ada sinopsis."}</p>

          <div className="mt-3">
            <Link href="/anime" className="btn btn-outline-primary me-2">
              ← Kembali
            </Link>
            <Link href={`/anime/${anime.id}/edit`} className="btn btn-warning">
              Edit
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
