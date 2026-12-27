// TODO: 보여 주기용 더미 값입니다. 실제 내용으로 바꿔 주세요.

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type ProfileData = {
  name: string;
  bio: string;
  /** public/ 기준 경로 또는 외부 이미지 URL */
  image: string;
};

export const profile: ProfileData = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  image: "https://placehold.co/150x150/orange/white",
};

export const links: LinkItem[] = [
  { id: "github", title: "깃허브", url: "https://github.com/dlaghdms" },
  { id: "instagram", title: "인스타", url: "https://www.instagram.com/cdmsgh/" },
  { id: "email", title: "이메일", url: "mailto:choieunho0529@naver.com" },
];
