"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export type AnimeFormValues = {
  id?: number;
  title: string;
  year?: number | null;
  genre?: string | null;
  rating?: number | null;
  synopsis?: string | null;
  coverUrl?: string | null;
};

export default function AnimeFormClient({ initial, mode = "create" }: { initial?: Partial<AnimeFormValues>, mode?: "create" | "edit" }) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [year, setYear] = useState(initial?.year?.toString() ?? "");
  const [genre, setGenre] = useState(initial?.genre ?? "");
  const [rating, setRating] = useState(initial?.rating?.toString() ?? "");
  const [coverUrl, setCoverUrl] = useState(initial?.coverUrl ?? "");
  const [synopsis, setSynopsis] = useState(initial?.synopsis ?? "");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  async function submitHandler(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload = {
      id: initial?.id,
      title,
      year: year ? Number(year) : null,
      genre,
      rating: rating ? Number(rating) : 0,
      synopsis,
      coverUrl,
    };

    const method = mode === "create" ? "POST" : "PUT";
    const res = await fetch("/api/anime", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setSaving(false);
    if (res.ok) {
      if (mode === "create") router.push("/anime");
      else router.back();
    } else {
      alert("Gagal menyimpan, coba lagi.");
    }
  }

  return (
    <form onSubmit={submitHandler}>
      <input className="form-control mb-2" placeholder="Judul" value={title} onChange={(e)=>setTitle(e.target.value)} required />
      <div className="row">
        <div className="col"><input className="form-control mb-2" placeholder="Tahun" value={year} onChange={(e)=>setYear(e.target.value)} /></div>
        <div className="col"><input className="form-control mb-2" placeholder="Rating (0-10)" value={rating} onChange={(e)=>setRating(e.target.value)} /></div>
      </div>
      <input className="form-control mb-2" placeholder="Genre" value={genre} onChange={(e)=>setGenre(e.target.value)} />
      <input className="form-control mb-2" placeholder="Cover URL" value={coverUrl} onChange={(e)=>setCoverUrl(e.target.value)} />
      <textarea className="form-control mb-2" placeholder="Sinopsis" rows={5} value={synopsis} onChange={(e)=>setSynopsis(e.target.value)} />
      <div className="d-flex gap-2">
        <button className="btn btn-success" type="submit" disabled={saving}>{saving ? "Menyimpan..." : (mode === "create" ? "Simpan" : "Simpan Perubahan")}</button>
      </div>
    </form>
  );
}