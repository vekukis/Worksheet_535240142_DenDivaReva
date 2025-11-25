import { prisma } from "@/lib/prisma";
import AnimeCard from "@/components/AnimeCard";
import Link from "next/link";

export default async function AnimeList() {
  const animes = await prisma.anime.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Koleksi Anime</h2>
        <Link href="/anime/add" className="btn btn-primary">Tambah Anime</Link>
      </div>

      <div className="row">
        {animes.length === 0 && (
          <div className="col-12">
            <div className="alert alert-info">Belum ada anime. <Link href="/anime/add">Tambah sekarang</Link></div>
          </div>
        )}
        {animes.map((a) => (
          <div className="col-md-4 mb-3" key={a.id}>
            <AnimeCard anime={a} />
          </div>
        ))}
      </div>
    </div>
  );
}
