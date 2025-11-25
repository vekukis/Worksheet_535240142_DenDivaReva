import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const id = url.searchParams.get("id");
  if (id) {
    const anime = await prisma.anime.findUnique({ where: { id: Number(id) } });
    if (!anime) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(anime);
  }
  const all = await prisma.anime.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(all);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const created = await prisma.anime.create({
    data: {
      title: body.title,
      year: body.year ?? null,
      genre: body.genre ?? null,
      rating: body.rating ?? 0,
      synopsis: body.synopsis ?? null,
      coverUrl: body.coverUrl ?? null,
    },
  });
  return NextResponse.json(created, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  if (!body.id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  const updated = await prisma.anime.update({
    where: { id: Number(body.id) },
    data: {
      title: body.title,
      year: body.year ?? null,
      genre: body.genre ?? null,
      rating: body.rating ?? 0,
      synopsis: body.synopsis ?? null,
      coverUrl: body.coverUrl ?? null,
    },
  });
  return NextResponse.json(updated);
}

export async function DELETE(req: NextRequest) {
  const url = new URL(req.url);
  const id = url.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.anime.delete({ where: { id: Number(id) } });
  return NextResponse.json({ ok: true });
}
