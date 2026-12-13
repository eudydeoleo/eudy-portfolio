import { notFound } from "next/navigation";
import Lab from "../../Lab";
import { labs } from "../../../data/labs";

export const dynamicParams = false;

export function generateStaticParams() {
  return labs.map((l) => ({ tema: l.id }));
}

export async function generateMetadata({ params }) {
  const { tema } = await params;
  const lab = labs.find((l) => l.id === tema);
  if (!lab) return {};
  return { title: `Laboratorio de ${lab.nombre} | Eudy De Oleo`, description: lab.area, alternates: { canonical: `/laboratorios/${lab.id}` } };
}

export default async function Page({ params }) {
  const { tema } = await params;
  const lab = labs.find((l) => l.id === tema);
  if (!lab) notFound();
  return <Lab lab={lab} />;
}
