export type ReelCategory = "Brand Reel" | "Cinematic Edit" | "Content Cut";

export type Reel = {
  id: string;
  index: string;
  title: string;
  category: ReelCategory;
  src: string;
  thumb: string;
  fileName: string;
  caption: string;
};

const CATEGORIES: ReelCategory[] = ["Brand Reel", "Cinematic Edit", "Content Cut"];

export const reels: Reel[] = Array.from({ length: 17 }, (_, i) => {
  const index = String(i + 1).padStart(2, "0");
  return {
    id: `reel-${index}`,
    index,
    title: `Video ${index}`,
    category: CATEGORIES[i % CATEGORIES.length]!,
    src: `/assets/videos/web/VIDEO-${index}.mp4`,
    thumb: `/assets/thumbs/VIDEO-${index}.jpg`,
    fileName: `VIDEO-${index}.mp4`,
    caption: `Reel ${index}`,
  };
});
