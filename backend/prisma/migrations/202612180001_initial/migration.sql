-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "Artist" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(160) NOT NULL,
    "photo" TEXT,
    "country" VARCHAR(80) NOT NULL,
    "biography" TEXT NOT NULL,
    "startedYear" INTEGER NOT NULL,

    CONSTRAINT "Artist_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Label" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(160) NOT NULL,
    "logo" TEXT,
    "country" VARCHAR(80) NOT NULL,
    "foundedYear" INTEGER NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "Label_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Vinyl" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(160) NOT NULL,
    "cover" TEXT,
    "year" INTEGER NOT NULL,
    "genre" VARCHAR(80) NOT NULL,
    "description" TEXT NOT NULL,
    "trackCount" INTEGER NOT NULL,
    "duration" INTEGER NOT NULL,
    "vinylColor" VARCHAR(7) NOT NULL DEFAULT '#202020',
    "artistId" INTEGER NOT NULL,
    "labelId" INTEGER NOT NULL,

    CONSTRAINT "Vinyl_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Label_name_key" ON "Label"("name");

-- CreateIndex
CREATE INDEX "Vinyl_artistId_idx" ON "Vinyl"("artistId");

-- CreateIndex
CREATE INDEX "Vinyl_labelId_idx" ON "Vinyl"("labelId");

-- AddForeignKey
ALTER TABLE "Vinyl" ADD CONSTRAINT "Vinyl_artistId_fkey" FOREIGN KEY ("artistId") REFERENCES "Artist"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Vinyl" ADD CONSTRAINT "Vinyl_labelId_fkey" FOREIGN KEY ("labelId") REFERENCES "Label"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
