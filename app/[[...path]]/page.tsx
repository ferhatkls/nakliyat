import { notFound } from "next/navigation";
import { urls, routes, t, nav, services, intros } from "../../content";
import Site from "../site";
const pages = [...urls, ...routes];
export function generateStaticParams() {
  return pages.map((url) => ({ path: url.split("/").filter(Boolean) }));
}
type Props = { params: Promise<{ path?: string[] }> };
async function index({ params }: Props) {
  const i = pages.indexOf("/" + ((await params).path || []).join("/"));
  if (i < 0) notFound();
  return i;
}
export async function generateMetadata(p: Props) {
  const i = await index(p);
  return {
    title: (nav[i] || services[i - 7][0]) + " | " + t.alt,
    description: intros[i] || services[i - 7][2],
  };
}
export default async function Page(p: Props) {
  return <Site i={await index(p)} />;
}
