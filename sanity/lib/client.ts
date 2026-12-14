import { createClient } from 'next-sanity';
import { createImageUrlBuilder } from '@sanity/image-url';

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'y21qypsp';
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const apiVersion = '2024-03-27';

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true, // Use CDN for fast, cacheable reads
});

// Helper function for easily generating Image URLs from Sanity image assets
const builder = createImageUrlBuilder(client);

export const urlFor = (source: any) => {
  return builder.image(source);
};
