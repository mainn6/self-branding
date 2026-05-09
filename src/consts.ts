import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "your name",
  EMAIL: "harajucu12@gmail.com",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_WORKS_ON_HOMEPAGE: 2,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "builder · writer · learner. 만들고, 쓰고, 배운 것들의 기록.",
};

export const BLOG: Metadata = {
  TITLE: "Blog",
  DESCRIPTION: "글, 노트, 메모.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "지나온 길.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "만들고 있는 것들과 만든 것들.",
};

export const SOCIALS: Socials = [
  {
    NAME: "twitter-x",
    HREF: "https://twitter.com/yourhandle",
  },
  {
    NAME: "github",
    HREF: "https://github.com/mainn6",
  },
  {
    NAME: "linkedin",
    HREF: "https://www.linkedin.com/",
  },
];
