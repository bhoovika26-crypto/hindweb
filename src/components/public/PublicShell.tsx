import { readCmsStore, getMediaUrl } from '@/lib/cms/store';
import { CustomCursor } from './CustomCursor';
import { Footer } from './Footer';
import { MobileContactBar } from './MobileContactBar';
import { Navbar } from './Navbar';
import { SmoothScrollProvider } from './SmoothScrollProvider';
import { PageMotion } from './PageMotion';
import { PageScrollRail } from './PageScrollRail';
import { CurtainReveal } from './CurtainReveal';

export async function PublicShell({
  children,
  isHomeHero = false,
}: {
  children: React.ReactNode;
  isHomeHero?: boolean;
}) {
  const store = await readCmsStore();
  const logoUrl = store.appearance.logoMediaId
    ? getMediaUrl(store, store.appearance.logoMediaId, '')
    : undefined;

  const categories = store.categories
    .filter((c) => c.isPublished)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((c) => ({
      ...c,
      imageUrl: getMediaUrl(store, c.heroMediaId),
    }));

  return (
    <SmoothScrollProvider>
      {isHomeHero && <CurtainReveal logoUrl={logoUrl} companyName={store.business.companyName} />}
      <CustomCursor />
      <PageMotion />
      <PageScrollRail />
      <Navbar
        companyName={store.business.companyName}
        logoUrl={logoUrl}
        promotionalBanner={store.appearance.promotionalBanner}
        isHomeHero={isHomeHero}
        categories={categories}
      />
      <main id="public-page-content" className="flex-1">{children}</main>
      <Footer business={store.business} footerNote={store.appearance.footerNote} />
      <MobileContactBar
        phone={store.business.phonePrimary}
        whatsappNumber={store.business.whatsappNumber}
      />
    </SmoothScrollProvider>
  );
}
