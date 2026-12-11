import Image from "next/image";

export default function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return <Image src="/logo.png" alt="TheXCodes" width={456} height={117} className={className} priority />;
}
