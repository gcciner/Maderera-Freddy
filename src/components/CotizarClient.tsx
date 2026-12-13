"use client";

import { useSearchParams } from "next/navigation";
import { BoardFootCalculator } from "./BoardFootCalculator";

export function CotizarClient() {
  const searchParams = useSearchParams();
  const especie = searchParams.get("especie") || undefined;
  return <BoardFootCalculator initialSpecies={especie} />;
}
