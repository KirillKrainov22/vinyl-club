import { notFound } from "next/navigation";
import { VinylPlayer } from "@/components/public/VinylPlayer";
import { getVinyl } from "@/lib/public/api";

export const dynamic = "force-dynamic";

export default async function VinylPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id) || Number(id) > 2147483647) notFound();
  const vinyl = await getVinyl(Number(id));
  if (!vinyl) notFound();
  return (
    <section className="record-page">
      <VinylPlayer vinyl={vinyl} />
    </section>
  );
}
