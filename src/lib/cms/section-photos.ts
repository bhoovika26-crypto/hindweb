import type { PageSectionContent } from './types';

type SectionItem = NonNullable<PageSectionContent['items']>[number];

export function getSectionPhotoIds(item: SectionItem): string[] {
  const gallery = item.galleryMediaIds || [];
  const ordered = item.mediaId && !gallery.includes(item.mediaId) ? [item.mediaId, ...gallery] : gallery;
  return Array.from(new Set(ordered.filter(Boolean)));
}

export function getVisibleSectionPhotoIds(item: SectionItem): string[] {
  return getSectionPhotoIds(item).filter((id) => !item.hiddenGalleryMediaIds?.includes(id));
}
