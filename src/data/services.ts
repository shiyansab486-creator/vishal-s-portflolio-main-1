export type Service = { icon: string; title: string; points: string[] };

export const services: Service[] = [
  {
    icon: "Clapperboard",
    title: "Video Editing",
    points: ["Adobe Premiere Pro", "Cinematic Storytelling", "Footage Sequencing", "Engaging Edits"],
  },
  {
    icon: "Sparkles",
    title: "Motion Graphics & VFX",
    points: ["After Effects", "Visual Effects", "Dynamic Transitions", "Creative Effects"],
  },
  {
    icon: "Film",
    title: "3D Modelling",
    points: ["Autodesk Maya", "Houdini", "Asset Creation", "Environment Modelling"],
  },
  {
    icon: "Megaphone",
    title: "Promotional Content",
    points: ["Business Ads", "Brand Content", "Social Media Marketing", "Campaign Videos"],
  },
  {
    icon: "Youtube",
    title: "Content Creation",
    points: ["YouTube Long-form", "Instagram Reels", "Digital Content Strategy", "Storytelling"],
  },
  {
    icon: "Sparkles",
    title: "Graphic Design",
    points: ["Adobe Photoshop", "Adobe Illustrator", "Photo Manipulation", "Brand Identity"],
  },
];

export type Tool = { name: string; short: string; color: string };

export const tools: Tool[] = [
  { name: "Premiere Pro", short: "Pr", color: "#9999FF" },
  { name: "After Effects", short: "Ae", color: "#8FB8FF" },
  { name: "Photoshop", short: "Ps", color: "#31A8FF" },
  { name: "Illustrator", short: "Ai", color: "#FF9A00" },
  { name: "Autodesk Maya", short: "Ma", color: "#31A8FF" },
  { name: "Houdini", short: "Hd", color: "#FF7D00" },
];

export const approachSteps = [
  {
    n: "01",
    title: "Understand",
    desc: "Understand the client's vision, requirements, audience and purpose before touching the timeline.",
  },
  {
    n: "02",
    title: "Create",
    desc: "Crafting the story using raw footage, motion graphics, and creative transitions.",
  },
  {
    n: "03",
    title: "Polish",
    desc: "Refining with color correction, sound design, and visual effects to ensure perfection.",
  },
  {
    n: "04",
    title: "Deliver",
    desc: "Exporting high-quality visual content that makes a lasting impression.",
  },
];
