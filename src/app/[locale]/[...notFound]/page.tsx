import { notFound } from "next/navigation";

export function generateStaticParams() {
  return [
    { locale: "en", notFound: ["404"] },
    { locale: "pl", notFound: ["404"] },
  ];
}

export default function NotFoundCatch() {
  notFound();
}
