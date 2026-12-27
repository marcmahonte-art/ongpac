import { HeartHandshake, Package, Sprout, Wheat } from "lucide-react";
import type { ProgramItem } from "@/lib/content";

export function ProgramIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ProgramItem["icon"];
  className?: string;
}) {
  switch (name) {
    case "heartHandshake":
      return <HeartHandshake className={className} aria-hidden="true" />;
    case "wheat":
      return <Wheat className={className} aria-hidden="true" />;
    case "package":
      return <Package className={className} aria-hidden="true" />;
    case "sprout":
      return <Sprout className={className} aria-hidden="true" />;
  }
}
