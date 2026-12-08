import { COMMERCIALS, FILMS } from "./data";

export const CATEGORIES = [
  { id: "archive", label: "Archive" },
  { id: "films", label: "Films" },
  { id: "commercials", label: "Commercials" },
  { id: "crew", label: "Crew" },
];

const commercialProjects = COMMERCIALS.map((work) => ({
  ...work,
  key: work.id,
  group: "commercials",
  groupLabel: "Commercials",
  category: "Commercial",
  thumbnail: work.image,
  aspect: `${work.imageWidth} / ${work.imageHeight}`,
}));

// Intrinsic lead-still sizes, measured from the existing files (not a forced crop).
const FILM_FRAMES = { 1: [1206, 651], 2: [3456, 1852], 3: [2466, 1760], 4: [2200, 943], 5: [2048, 858] };

const filmProjects = FILMS.map((film) => ({
  ...film,
  key: `film-${film.id}`,
  group: "films",
  groupLabel: "Films",
  subtitle: film.titleKr,
  thumbnail: film.stills[0],
  imageAlt: `A still from ${film.title}`,
  imageWidth: FILM_FRAMES[film.id][0],
  imageHeight: FILM_FRAMES[film.id][1],
  aspect: `${FILM_FRAMES[film.id][0]} / ${FILM_FRAMES[film.id][1]}`,
}));

const archiveLeadKeys = new Set(["film-5", "film-1"]);

export const PROJECTS = [
  ...filmProjects.filter(({ key }) => archiveLeadKeys.has(key)),
  ...commercialProjects,
  ...filmProjects.filter(({ key }) => !archiveLeadKeys.has(key)),
];

export function getProjects(group) {
  return group === "archive" ? PROJECTS : PROJECTS.filter((project) => project.group === group);
}

export function getProject(key) {
  return PROJECTS.find((project) => project.key === key);
}

export function getYouTubeId(url) {
  if (!url) return null;
  const parsed = new URL(url);
  return parsed.hostname === "youtu.be" ? parsed.pathname.slice(1) : parsed.searchParams.get("v");
}
