"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom">
      <div className="container">
        <span className="navbar-brand">Anime Collector</span>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link href="/" className="nav-link">Home</Link></li>
            <li className="nav-item"><Link href="/anime" className="nav-link">Koleksi</Link></li>
            <li className="nav-item"><Link href="/anime/add" className="nav-link">Tambah</Link></li>
            <li className="nav-item"><Link href="/explore" className="nav-link">Explore</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
