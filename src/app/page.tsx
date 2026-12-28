import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-7 py-16 sm:px-6 sm:py-20">
      <Profile {...profile} />
      <LinkList links={links} />
    </main>
  );
}
