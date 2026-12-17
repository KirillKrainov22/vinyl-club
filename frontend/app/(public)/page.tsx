import { Catalog } from "@/components/public/Catalog";
import { getVinyls } from "@/lib/public/api";

export const dynamic = "force-dynamic";

export default async function CatalogPage() {
  const vinyls = await getVinyls();
  return <Catalog vinyls={vinyls} />;
}
