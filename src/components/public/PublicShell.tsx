import { readCmsStore, getMediaUrl } from '@/lib/cms/store';
import { CustomCursor } from './CustomCursor';
import { Footer } from './Footer';
import { MobileContactBar } from './MobileContactBar';
import { Navbar } from './Navbar';
import { SmoothScrollProvider } from './SmoothScrollProvider';
import { WoodScrollbar } from './WoodScrollbar';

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
      <CustomCursor />
      <WoodScrollbar />
      <Navbar
        companyName={store.business.companyName}
        logoUrl={logoUrl}
        promotionalBanner={store.appearance.promotionalBanner}
        isHomeHero={isHomeHero}
        categories={categories}
      />
      <main className="flex-1">{children}</main>
      <Footer business={store.business} footerNote={store.appearance.footerNote} />
      <MobileContactBar
        phone={store.business.phonePrimary}
        whatsappNumber={store.business.whatsappNumber}
      />
    </SmoothScrollProvider>
  );
}
