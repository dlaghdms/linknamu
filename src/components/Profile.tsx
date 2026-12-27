import Image from "next/image";
import type { ProfileData } from "@/data/profile";

export default function Profile({ name, bio, image }: ProfileData) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={144}
        height={144}
        priority
        unoptimized
        className="size-36 rounded-full border-4 border-white/90 object-cover shadow-photo"
      />
      <h1 className="mt-7 text-[1.75rem] leading-tight font-bold tracking-tight">{name}</h1>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-balance break-keep text-muted">{bio}</p>
    </header>
  );
}
