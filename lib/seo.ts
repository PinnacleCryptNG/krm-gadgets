import { business } from "@/data/business";
import type { Metadata } from "next";

export function marketingMetadata(pageName: string, description: string): Metadata {
  return {
    title: { absolute: `${pageName} | ${business.tagline}` },
    description,
  };
}

export function noIndexMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    robots: {
      index: false,
      follow: false,
    },
  };
}
