"use client";
import Image from "next/image";

export default function Home() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-10">

          <div className="row g-0 align-items-center container-card shadow-sm card-hover">

            <div className="col-md-4 text-center">
              <Image
                src="/images/Anime.jpg"
                alt="Anime Hero"
                width={300}
                height={300}
                style={{ borderRadius: 10 }}
              />
            </div>

            <div className="col-md-8 p-4">
              <h1 className="display-6 fw-bold">Den Diva Reva Rafliansya</h1>
              <h5 className="white">NIM: 535240142</h5>

              <p className="fs-5">
                <strong>Topik Project:</strong> Anime Collector - Sebuah Web app
                untuk mengelola koleksi Anime Pribadi.
              </p>

              <p className="text-muted-soft">
                Fitur yang dibuat mencakup: Tambah/Edit/Hapus Koleksi Anime, Page
                Detail Per-anime, dynamic routing, integrasi public API (Jikan),
                custom 404, Desain memakai Bootstrap.
              </p>

              <div className="mt-3 d-flex gap-2">
                <a className="btn btn-primary" href="/anime">Lihat Koleksi</a>
                <a className="btn btn-orange" href="/anime/add">Tambah Anime</a>
                <a className="btn btn-orange" href="/explore">Explore API</a>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
