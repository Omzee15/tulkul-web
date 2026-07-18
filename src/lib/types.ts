export type Category = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
};

import type { IconName } from "@/components/icons/Icon";

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  weight: string;
  tagline: string;
  description: string;
  icon: IconName;
  eyebrow: string;
  photo: string;
  featured?: boolean;
};
