// TODO: 보여 주기용 더미 값입니다. 실제 내용으로 바꿔 주세요.

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type ProfileData = {
  name: string;
  bio: string;
  /** public/ 기준 경로 */
  image: string;
};

export const profile: ProfileData = {
  name: "김클로",
  bio: "최강 바이브코더",
  image: "/profile.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com" },
];
