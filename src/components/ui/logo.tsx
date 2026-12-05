import Image from "next/image";
import { site } from "@/lib/site";

export function Logo() {
  return <Image src="/logo.svg" alt={site.name} width={137} height={44} loading="eager" className="h-11 w-auto" />;
}
