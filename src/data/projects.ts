export type ProjectStatus = "released" | "in development";

export interface Project {
  slug: string;
  description: string;
  status: ProjectStatus;
  links?: Array<{ title: string; href: string }>;
}

export const projects: Array<Project> = [
  {
    slug: "planter",
    description:
      "A houseplant care app for iPhone and iPad. It learns the real watering interval of each plant from the care you log, so the reminders follow the plant and not a fixed timetable.",
    status: "in development",
  },
  {
    slug: "trainy",
    description:
      "A dashboard of my own train journeys in Germany, in the style of a departure board. It shows a delay report, a passport of stations and operators, and rolling-stock stats.",
    status: "released",
    links: [{ title: "website", href: "https://trainy.snapsnapturtle.eu" }],
  },
  {
    slug: "retrofit-zed",
    description:
      "A theme for the Zed editor with muted accent colors, optimized for readability on dark backgrounds.",
    status: "released",
    links: [
      {
        title: "zed extensions",
        href: "https://zed.dev/extensions/retrofit-theme",
      },
      {
        title: "github",
        href: "https://github.com/snapsnapturtle/retrofit-zed",
      },
    ],
  },
];
