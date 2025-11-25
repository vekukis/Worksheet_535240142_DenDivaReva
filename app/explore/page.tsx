import Image from "next/image";

interface Anime {
  mal_id: number;
  title: string;
  type: string;
  score: number;
  images: {
    jpg: {
      image_url: string;
    };
  };
}

async function fetchTopAnime(page: number): Promise<Anime[]> {
  try {
    const res = await fetch(
      `https://api.jikan.moe/v4/top/anime?page=${page}&limit=20`,
      { next: { revalidate: 60 } }
    );

    if (!res.ok) {
      console.error("API Error:", res.status);
      return [];
    }

    const json = await res.json();
    console.log("JSON API:", json);

    return Array.isArray(json.data) ? json.data : [];
  } catch (e) {
    console.error("API crash:", e);
    return [];
  }
}

export default async function Explore({
  searchParams,
}: {
  searchParams?: { page?: string };
}) {
  const page = Number(searchParams?.page) || 1;
  const list = await fetchTopAnime(page);

  return (
    <div className="container py-4">
      <h2 className="mb-3">Top Anime Ratings - Page {page} (JIKAN) </h2>

      <div className="row">
        {list.length === 0 && (
          <p className="text-danger">Gagal memuat data.</p>
        )}

        {list.map((a) => (
          <div key={a.mal_id} className="col-md-3 mb-3">
            <div className="card h-100 shadow-sm">
              <Image
                src={a.images?.jpg?.image_url || "/fallback.png"}
                alt={a.title || "No Title"}
                width={500}
                height={700}
                className="card-img-top"
                style={{ height: 220, objectFit: "cover" }}
              />

              <div className="card-body">
                <h6 className="card-title">{a.title || "Unknown"}</h6>
                <p className="card-text small text-muted">
                  {a.type || "-"} • ⭐ {a.score ?? "-"}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination-container mt-4">
        <a
          href={`/explore?page=${page > 1 ? page - 1 : 1}`}
          className={page === 1 ? "disabled" : ""}
        >
          ← Back
        </a>

        <a href={`/explore?page=${page + 1}`}>Next →</a>
      </div>
    </div>
  );
}
