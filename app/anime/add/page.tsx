import dynamic from "next/dynamic";
const AnimeFormClient = dynamic(() => import("@/components/AnimeFormClient"), { ssr: false });

export default function AddAnimePage() {
  return (
    <div className="container py-4">
      <h2>Tambah Anime</h2>
      <div className="row">
        <div className="col-md-8">
          <AnimeFormClient mode="create" />
        </div>
      </div>
    </div>
  );
}
