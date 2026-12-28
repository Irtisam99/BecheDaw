// Free photos from unsplash.com.
type HeroItem = {
  word: string; // shown in the headline
  image: string;
  alt: string;
  position?: string; // which part of the photo stays visible
};

const photo = (id: string) =>
  `https://images.unsplash.com/${id}?w=1200&q=80&auto=format&fit=crop`;

export const heroItems: HeroItem[] = [
  {
    word: "bicycle",
    image: photo("photo-1761634731512-5ce43389cccb"),
    alt: "A blue bicycle in front of an orange wall",
  },
  {
    word: "camera",
    image: photo("photo-1505739998589-00fc191ce01d"),
    alt: "A black camera on a yellow table",
    position: "object-[88%_50%]", // keeps the camera inside the photo
  },
  {
    word: "sofa",
    image: photo("photo-1567912992050-a1c88e0065ae"),
    alt: "An orange sofa in a bright room",
  },
  {
    word: "sewing machine",
    image: photo("photo-1564848534648-558dc1ef55c7"),
    alt: "A grey sewing machine in front of a yellow wall",
  },
  {
    word: "radio",
    image: photo("photo-1624347443725-dac2bcc04c82"),
    alt: "An old wooden radio with a warm light",
  },
];
