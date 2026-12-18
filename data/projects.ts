export type Project = {
  title: string; category: string; description: string; image: string; alt: string;
  video?: string; action?: string; format?: "portrait" | "landscape";
  note?: string; credit?: string; group: "film" | "studio";
};

export const projects: Project[] = [
  { title: "Beat the Cancer", category: "Short Film", group: "film",
    description: "A personal animated short about resilience, completed for my 3D animation and VFX degree.",
    image: "/images/projects/beat-the-cancer.webp", alt: "Artwork for Beat the Cancer",
    video: "/videos/beat-the-cancer.mp4", action: "Watch the film" },
  { title: "Siberian Tiger", category: "Cinematic Look Development", group: "film",
    description: "A quiet wildlife portrait built around one gesture: a yawn. The framing and warm backlight separate the whiskers and fur from the woodland backdrop.",
    image: "/images/projects/tiger.webp", alt: "Close-up of a Siberian tiger mid-yawn",
    video: "/videos/tiger.mp4", action: "Play the 4-second preview", format: "portrait",
    note: "Animation preview · 432 × 768. Poster rendered at 1080 × 1920.",
    credit: "B-Rainy Studio: camera, lighting and rendering. VFX Grace: model, textures, groom, rig and animation." },
  { title: "Villa in the Rain", category: "Architectural Visualization", group: "film",
    description: "A dusk study in wet stone, pool reflections and warm light under the roofline.",
    image: "/images/projects/villa.webp", alt: "Villa at dusk with wet stone terrace, pool and waterfall",
    note: "Blender still · Travelling shot in progress." },
  { title: "Writer", category: "01 / Writing", group: "studio",
    description: "Develop a story, organise chapters and character notes, and prepare the manuscript for export.",
    image: "/images/projects/writer.webp", alt: "B-Rainy Writer interface and manuscript",
    video: "/videos/writer.mp4", action: "Watch the 26-second demo" },
  { title: "Pictures", category: "02 / Storyboard", group: "studio",
    description: "Plan the storyboard and review the sequence before animation.",
    image: "/images/projects/pictures.webp", alt: "B-Rainy Pictures storyboard and animatic",
    video: "/videos/pictures.mp4", action: "Watch the 27-second demo" },
  { title: "Dreamer", category: "03 / 2D Animation", group: "studio",
    description: "Sketch, organise layers and time drawings frame by frame on the animation timeline.",
    image: "/images/projects/dreamer-pencil.webp", alt: "B-Rainy Dreamer local drawing deformation and timeline",
    video: "/videos/dreamer.mp4", action: "Watch the 29-second demo" },
];
