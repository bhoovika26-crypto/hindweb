import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Hindustan Saw Mill & Wood Industries',
    short_name: 'Hindustan Timber',
    description: 'Trusted timber suppliers in Mysuru, Karnataka since 1971.',
    start_url: '/timber-suppliers-mysuru/',
    display: 'standalone',
    background_color: '#DCE0D9',
    theme_color: '#494331',
    icons: [
      {
        src: '/brand/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
