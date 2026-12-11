export type ProjectCategory = "all" | "global" | "platforms";

export interface ProjectMeta {
  id: string;
  index: string;
  domain: string;
  url: string;
  thumbnail: string;
  category: Exclude<ProjectCategory, "all">;
}

export const projectMetas: ProjectMeta[] = [
  {
    id: "ecrano",
    index: "01",
    domain: "ecrano.ir",
    url: "https://ecrano.ir/",
    thumbnail: "/projects/ecrano.png",
    category: "platforms",
  },
  {
    id: "schmitz-global",
    index: "02",
    domain: "schmitzglobal.com",
    url: "https://schmitzglobal.com/",
    thumbnail: "/projects/schmitz-global.png",
    category: "global",
  },
  {
    id: "bastex",
    index: "03",
    domain: "bastextile.com",
    url: "https://bastextile.com/en",
    thumbnail: "/projects/bastex.png",
    category: "global",
  },
  {
    id: "izhab",
    index: "04",
    domain: "izhab.org",
    url: "https://izhab.org/en",
    thumbnail: "/projects/izhab.png",
    category: "global",
  },
  {
    id: "walmart-mussel",
    index: "05",
    domain: "walmartmussel.com",
    url: "https://walmartmussel.com/en",
    thumbnail: "/projects/walmart-mussel.png",
    category: "global",
  },
  {
    id: "smart-electric",
    index: "06",
    domain: "smart-electric.ir",
    url: "https://smart-electric.ir/",
    thumbnail: "/projects/smart-electric.png",
    category: "platforms",
  },
  {
    id: "dr-motaghedi",
    index: "07",
    domain: "dr-motaghedi.ir",
    url: "https://dr-motaghedi.ir/",
    thumbnail: "/projects/dr-motaghedi.png",
    category: "platforms",
  },
  {
    id: "totoroo",
    index: "08",
    domain: "totoroo.ir",
    url: "https://totoroo.ir/",
    thumbnail: "/projects/totoroo.png",
    category: "platforms",
  },
];
