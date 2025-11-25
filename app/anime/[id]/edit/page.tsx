import { prisma } from "@/lib/prisma";
import dynamic from "next/dynamic";

const AnimeFormClient = dynamic(() => import("@/components/AnimeFormClient"), { ssr: false });

type Props = { params: { id: string } };

export default async function EditPage({ params }: Props) {
  const id = Number(params.id);
  const anime = await prisma.anime.findUnique({ where: { id } });
  if (!anime) return <div className="container py-4">Anime tidak ditemukan.</div>;

  const initial = {
    id: anime.id,
    title: anime.title,
    year: anime.year,
    genre: anime.genre,
    rating: anime.rating,
    synopsis: anime.synopsis,
    coverUrl: anime.coverUrl,
  };

  return (
    <div className="container py-4">
      <h2>Edit Anime</h2>
      <div className="row">
        <div className="col-md-8">
          <AnimeFormClient initial={initial} mode="edit" />
        </div>
      </div>
    </div>
  );
}
