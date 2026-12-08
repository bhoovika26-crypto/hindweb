import { CmsStore } from './types';

const now = '2026-12-07T10:00:00.000Z';

export const INITIAL_CMS_STORE: CmsStore = {
  media: [
    // Hero & 8 Journey Stages
    {
      id: 'hero-main',
      fileName: 'hero-main.webp',
      url: '/media/hero/hero-main.webp',
      title: 'Timber Architecture Hero',
      description: 'Architectural composition of raw golden-brown teakwood logs and precision-cut planks.',
      caption: 'Timber that builds, Homes That Last',
      altText: 'Golden-brown teakwood logs and precision-cut wooden planks for Hindustan Saw Mill & Wood Industries in Mysuru',
      category: 'hero',
      associatedTarget: 'Homepage Hero',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 1,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },
    {
      id: 'stage-1-forest',
      fileName: 'stage-1-forest.webp',
      url: '/media/hero/stage-1-forest.webp',
      title: 'Stage 1 — The Origin of Wood',
      description: 'Mature trees in a natural forest environment.',
      caption: 'Stage 1 — The origin of wood (Illustrative)',
      altText: 'Mature teak and hardwood forest trees in natural morning light',
      category: 'journey',
      associatedTarget: 'Journey Stage 1',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 2,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },
    {
      id: 'stage-2-logs',
      fileName: 'stage-2-logs.webp',
      url: '/media/hero/stage-2-logs.webp',
      title: 'Stage 2 — Round Timber',
      description: 'Large round wooden logs with detailed bark and grain.',
      caption: 'Stage 2 — Round timber (Illustrative)',
      altText: 'Round hardwood timber logs showing natural bark and end-grain rings',
      category: 'journey',
      associatedTarget: 'Journey Stage 2',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 3,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },
    {
      id: 'stage-3-transport',
      fileName: 'stage-3-transport.webp',
      url: '/media/hero/stage-3-transport.webp',
      title: 'Stage 3 — Log Transportation',
      description: 'Timber logs transported through an industrial yard.',
      caption: 'Stage 3 — Log transportation (Illustrative)',
      altText: 'Round timber logs loaded for industrial transport',
      category: 'journey',
      associatedTarget: 'Journey Stage 3',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 4,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },
    {
      id: 'stage-4-sawmill',
      fileName: 'stage-4-sawmill.webp',
      url: '/media/hero/stage-4-sawmill.webp',
      title: 'Stage 4 — Debarking and Cutting',
      description: 'Transformation of logs into processed timber and sawn wooden planks.',
      caption: 'Stage 4 — Debarking and cutting (Illustrative)',
      altText: 'Precision sawmill cutting hardwood log into straight wooden planks',
      category: 'journey',
      associatedTarget: 'Journey Stage 4',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 5,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },
    {
      id: 'stage-5-seasoning',
      fileName: 'stage-5-seasoning.webp',
      url: '/media/hero/stage-5-seasoning.webp',
      title: 'Stage 5 — Drying and Seasoning',
      description: 'Neatly organised timber undergoing drying and seasoning.',
      caption: 'Stage 5 — Drying and seasoning (Illustrative)',
      altText: 'Sawn hardwood planks stacked with air-drying spacers for seasoning',
      category: 'journey',
      associatedTarget: 'Journey Stage 5',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 6,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },
    {
      id: 'stage-6-finishing',
      fileName: 'stage-6-finishing.webp',
      url: '/media/hero/stage-6-finishing.webp',
      title: 'Stage 6 — Processing and Finishing',
      description: 'Refined wooden planks, finished surfaces and detailed natural grain.',
      caption: 'Stage 6 — Processing and finishing (Illustrative)',
      altText: 'Smoothly planed golden teakwood planks showing natural grain',
      category: 'journey',
      associatedTarget: 'Journey Stage 6',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 7,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },
    {
      id: 'stage-7-storage',
      fileName: 'stage-7-storage.webp',
      url: '/media/hero/stage-7-storage.webp',
      title: 'Stage 7 — Quality Inspection and Storage',
      description: 'Neatly organised finished timber materials.',
      caption: 'Stage 7 — Quality inspection and storage (Illustrative)',
      altText: 'Organised timber warehouse with graded sawn timber stacks',
      category: 'journey',
      associatedTarget: 'Journey Stage 7',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 8,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },
    {
      id: 'stage-8-living',
      fileName: 'stage-8-living.webp',
      url: '/media/hero/stage-8-living.webp',
      title: 'Stage 8 — Wood in Everyday Life',
      description: 'Luxurious wooden doors, furniture and architectural interiors.',
      caption: 'Stage 8 — Wood in everyday life (Illustrative)',
      altText: 'Architectural home interior with solid teakwood door, staircase and dining table',
      category: 'journey',
      associatedTarget: 'Journey Stage 8',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 9,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },

    // Spaces (Get Inspired)
    {
      id: 'space-doors-windows',
      fileName: 'doors-windows.webp',
      url: '/media/spaces/doors-windows.webp',
      title: 'Doors & Windows',
      description: 'Strong and elegant wooden frames designed for lasting durability.',
      caption: 'Doors & Windows',
      altText: 'Solid wooden main door and architectural timber window frames',
      category: 'spaces',
      associatedTarget: 'Get Inspired — Doors & Windows',
      aspectRatio: '3:4',
      focalPoint: '50% 50%',
      displayOrder: 10,
      sourceStatus: 'placeholder',
      width: 900,
      height: 1200,
      createdAt: now,
    },
    {
      id: 'space-sofa-dining',
      fileName: 'sofa-dining.webp',
      url: '/media/spaces/sofa-dining.webp',
      title: 'Sofa & Dining Table',
      description: 'Quality timber for stylish, sturdy and comfortable furniture.',
      caption: 'Sofa & Dining Table',
      altText: 'Solid hardwood dining table and sculpted timber-framed sofa',
      category: 'spaces',
      associatedTarget: 'Get Inspired — Sofa & Dining Table',
      aspectRatio: '3:4',
      focalPoint: '50% 50%',
      displayOrder: 11,
      sourceStatus: 'placeholder',
      width: 900,
      height: 1200,
      createdAt: now,
    },
    {
      id: 'space-stairs-swings',
      fileName: 'stairs-swings.webp',
      url: '/media/spaces/stairs-swings.webp',
      title: 'Stairs & Swings',
      description: 'Durable wood that combines strength, safety and timeless charm.',
      caption: 'Stairs & Swings',
      altText: 'Solid hardwood staircase and carved indoor wooden swing',
      category: 'spaces',
      associatedTarget: 'Get Inspired — Stairs & Swings',
      aspectRatio: '3:4',
      focalPoint: '50% 50%',
      displayOrder: 12,
      sourceStatus: 'placeholder',
      width: 900,
      height: 1200,
      createdAt: now,
    },
    {
      id: 'space-bedroom-wardrobes',
      fileName: 'bedroom-wardrobes.webp',
      url: '/media/spaces/bedroom-wardrobes.webp',
      title: 'Bedroom & Wardrobes',
      description: 'Beds, wardrobes and frames built to last',
      caption: 'Bedroom & Wardrobes',
      altText: 'Solid wood bed frame and floor-to-ceiling wooden wardrobes',
      category: 'spaces',
      associatedTarget: 'Get Inspired — Bedroom & Wardrobes',
      aspectRatio: '3:4',
      focalPoint: '50% 50%',
      displayOrder: 13,
      sourceStatus: 'placeholder',
      width: 900,
      height: 1200,
      createdAt: now,
    },

    // Timber Species & Grain
    {
      id: 'timber-teakwood',
      fileName: 'teakwood-logs.webp',
      url: '/media/timber/teakwood-logs.webp',
      title: 'Teakwood Round Logs',
      description: 'Premium, durable wood for fine furniture and doors.',
      caption: 'Teakwood — Illustrative Sample',
      altText: 'Golden-brown teakwood round logs with rich heartwood grain',
      category: 'timber',
      associatedTarget: 'Teakwood',
      aspectRatio: '1:1',
      focalPoint: '50% 50%',
      displayOrder: 14,
      sourceStatus: 'placeholder',
      width: 1000,
      height: 1000,
      createdAt: now,
    },
    {
      id: 'timber-silverwood',
      fileName: 'silverwood-logs.webp',
      url: '/media/timber/silverwood-logs.webp',
      title: 'Silverwood Round Logs',
      description: 'Light, versatile wood for everyday carpentry.',
      caption: 'Silverwood — Illustrative Sample',
      altText: 'Light-toned silverwood round logs with fine straight grain',
      category: 'timber',
      associatedTarget: 'Silverwood',
      aspectRatio: '1:1',
      focalPoint: '50% 50%',
      displayOrder: 15,
      sourceStatus: 'placeholder',
      width: 1000,
      height: 1000,
      createdAt: now,
    },
    {
      id: 'timber-mahogany',
      fileName: 'mahogany-logs.webp',
      url: '/media/timber/mahogany-logs.webp',
      title: 'Mahogany Round Logs',
      description: 'Rich, deep-toned wood for premium interiors.',
      caption: 'Mahogany — Illustrative Sample',
      altText: 'Deep reddish-brown mahogany round logs with smooth grain',
      category: 'timber',
      associatedTarget: 'Mahogany',
      aspectRatio: '1:1',
      focalPoint: '50% 50%',
      displayOrder: 16,
      sourceStatus: 'placeholder',
      width: 1000,
      height: 1000,
      createdAt: now,
    },
    {
      id: 'timber-pine',
      fileName: 'pine-logs.webp',
      url: '/media/timber/pine-logs.webp',
      title: 'Pine Round Logs',
      description: 'Smooth, light wood for furniture and packing.',
      caption: 'Pinewood — Illustrative Sample',
      altText: 'Light blonde pinewood round logs showing natural growth rings',
      category: 'timber',
      associatedTarget: 'Pine',
      aspectRatio: '1:1',
      focalPoint: '50% 50%',
      displayOrder: 17,
      sourceStatus: 'placeholder',
      width: 1000,
      height: 1000,
      createdAt: now,
    },
    {
      id: 'timber-neem',
      fileName: 'neem-logs.webp',
      url: '/media/timber/neem-logs.webp',
      title: 'Neem Round Logs',
      description: 'Naturally strong wood for furniture and carpentry.',
      caption: 'Neemwood — Illustrative Sample',
      altText: 'Warm reddish-amber neemwood round logs with dense grain',
      category: 'timber',
      associatedTarget: 'Neem',
      aspectRatio: '1:1',
      focalPoint: '50% 50%',
      displayOrder: 18,
      sourceStatus: 'placeholder',
      width: 1000,
      height: 1000,
      createdAt: now,
    },
    {
      id: 'timber-honne',
      fileName: 'honne-logs.webp',
      url: '/media/timber/honne-logs.webp',
      title: 'Honne Round Logs',
      description: 'Hard, sturdy wood for construction and frames.',
      caption: 'Honnewood — Illustrative Sample',
      altText: 'Dense dark golden-red honnewood round logs',
      category: 'timber',
      associatedTarget: 'Honne',
      aspectRatio: '1:1',
      focalPoint: '50% 50%',
      displayOrder: 19,
      sourceStatus: 'placeholder',
      width: 1000,
      height: 1000,
      createdAt: now,
    },
    {
      id: 'timber-nandi',
      fileName: 'nandi-logs.webp',
      url: '/media/timber/nandi-logs.webp',
      title: 'Nandi Round Logs',
      description: 'Dependable wood for structural and general use.',
      caption: 'Nandiwood — Illustrative Sample',
      altText: 'Medium-brown nandiwood round logs with cross-cut ends',
      category: 'timber',
      associatedTarget: 'Nandi',
      aspectRatio: '1:1',
      focalPoint: '50% 50%',
      displayOrder: 20,
      sourceStatus: 'placeholder',
      width: 1000,
      height: 1000,
      createdAt: now,
    },
    {
      id: 'timber-mathi',
      fileName: 'mathi-logs.webp',
      url: '/media/timber/mathi-logs.webp',
      title: 'Mathi Round Logs',
      description: 'Strong wood for beams, doors and windows.',
      caption: 'Mathiwood — Illustrative Sample',
      altText: 'Heavy dark-brown mathiwood round logs with figured grain',
      category: 'timber',
      associatedTarget: 'Mathi',
      aspectRatio: '1:1',
      focalPoint: '50% 50%',
      displayOrder: 21,
      sourceStatus: 'placeholder',
      width: 1000,
      height: 1000,
      createdAt: now,
    },
    {
      id: 'timber-grain-macro',
      fileName: 'teak-grain-macro.webp',
      url: '/media/timber/teak-grain-macro.webp',
      title: 'Teak Grain Macro',
      description: 'Detailed close-up of natural golden-brown teakwood grain.',
      caption: 'Wood Grain Macro Inspection (Illustrative)',
      altText: 'Macro close-up of natural golden-brown teakwood grain texture',
      category: 'timber',
      associatedTarget: 'Wood Texture Experience',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 22,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },
    {
      id: 'timber-planks-stack',
      fileName: 'planks-stack.webp',
      url: '/media/timber/planks-stack.webp',
      title: 'Wooden Planks (Sawn Sizes)',
      description: 'Smooth, even sawn sizes, ready for carpentry and furniture.',
      caption: 'Sawn Timber Planks (Illustrative)',
      altText: 'Precision-sawn hardwood wooden planks stacked neatly',
      category: 'timber',
      associatedTarget: 'Wooden Planks',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 23,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },

    // Construction Materials & Plywood
    {
      id: 'const-shuttering-sheets',
      fileName: 'shuttering-sheets.webp',
      url: '/media/construction/shuttering-sheets.webp',
      title: 'Shuttering Sheets',
      description: 'Smooth, reusable sheets for concrete formwork.',
      caption: 'Shuttering Sheets (Illustrative)',
      altText: 'Smooth reusable shuttering sheets for concrete formwork',
      category: 'construction',
      associatedTarget: 'Shuttering Sheets',
      aspectRatio: '1:1',
      focalPoint: '50% 50%',
      displayOrder: 24,
      sourceStatus: 'placeholder',
      width: 1000,
      height: 1000,
      createdAt: now,
    },
    {
      id: 'const-jack',
      fileName: 'construction-jack.webp',
      url: '/media/construction/construction-jack.webp',
      title: 'Construction Jack',
      description: 'Adjustable support for slabs and beams.',
      caption: 'Jack (Illustrative)',
      altText: 'Adjustable steel construction prop jacks for slabs and beams',
      category: 'construction',
      associatedTarget: 'Jack',
      aspectRatio: '1:1',
      focalPoint: '50% 50%',
      displayOrder: 25,
      sourceStatus: 'placeholder',
      width: 1000,
      height: 1000,
      createdAt: now,
    },
    {
      id: 'const-aero-span',
      fileName: 'aero-span.webp',
      url: '/media/construction/aero-span.webp',
      title: 'Aero Span',
      description: 'Strong, lightweight support for formwork.',
      caption: 'Aero Span (Illustrative)',
      altText: 'Telescopic Aero Span formwork support beams',
      category: 'construction',
      associatedTarget: 'Aero Span',
      aspectRatio: '1:1',
      focalPoint: '50% 50%',
      displayOrder: 26,
      sourceStatus: 'placeholder',
      width: 1000,
      height: 1000,
      createdAt: now,
    },
    {
      id: 'const-h-frame',
      fileName: 'h-frame-scaffolding.webp',
      url: '/media/construction/h-frame-scaffolding.webp',
      title: 'H Frame Scaffolding',
      description: 'Stable, sturdy frames for safe site access.',
      caption: 'H Frame Scaffolding (Illustrative)',
      altText: 'Sturdy steel H frame scaffolding units',
      category: 'construction',
      associatedTarget: 'H Frame Scaffolding',
      aspectRatio: '1:1',
      focalPoint: '50% 50%',
      displayOrder: 27,
      sourceStatus: 'placeholder',
      width: 1000,
      height: 1000,
      createdAt: now,
    },
    {
      id: 'const-c-clamps',
      fileName: 'c-clamps.webp',
      url: '/media/construction/c-clamps.webp',
      title: 'C Clamps (Shikanja)',
      description: 'Firm grip for formwork and fixing.',
      caption: 'C Clamps / Shikanja (Illustrative)',
      altText: 'Forged steel C clamps (shikanja) for formwork and fixing',
      category: 'construction',
      associatedTarget: 'C Clamps (Shikanja)',
      aspectRatio: '1:1',
      focalPoint: '50% 50%',
      displayOrder: 28,
      sourceStatus: 'placeholder',
      width: 1000,
      height: 1000,
      createdAt: now,
    },
    {
      id: 'ply-shuttering',
      fileName: 'shuttering-plywood.webp',
      url: '/media/construction/shuttering-plywood.webp',
      title: 'Shuttering Plywood (8x4)',
      description: 'Durable, water-resistant 8x4 standard shuttering plywood.',
      caption: '8x4 Shuttering Plywood (Illustrative)',
      altText: 'Stack of 8x4 water-resistant shuttering plywood sheets',
      category: 'construction',
      associatedTarget: 'Shuttering Plywood',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 29,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },
    {
      id: 'ply-readyboards',
      fileName: 'readyboards.webp',
      url: '/media/construction/readyboards.webp',
      title: 'Readyboards (30 kg & 34 kg)',
      description: 'Pre-finished boards available in 30 kg and 34 kg.',
      caption: 'Pre-finished Readyboards (Illustrative)',
      altText: 'Pre-finished wooden readyboards in calibrated edges',
      category: 'construction',
      associatedTarget: 'Readyboards',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 30,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },

    // Editorial & Blog
    {
      id: 'ed-about-sawmill',
      fileName: 'about-sawmill.webp',
      url: '/media/editorial/about-sawmill.webp',
      title: 'Mysuru Timber & Sawmill Craftsmanship',
      description: 'Traditional craftsmanship combined with modern sawmill services.',
      caption: 'About Us — Illustrative Sawmill Visual',
      altText: 'Clean sawmill interior with stacked hardwood logs and sawn beams',
      category: 'editorial',
      associatedTarget: 'About Us Page',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 31,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },
    {
      id: 'ed-contact-timber',
      fileName: 'contact-timber.webp',
      url: '/media/editorial/contact-timber.webp',
      title: 'Timber Material Samples',
      description: 'Assorted hardwood timber sample blocks.',
      caption: 'Contact Us — Material Library',
      altText: 'Assorted precision-cut hardwood timber sample blocks',
      category: 'editorial',
      associatedTarget: 'Contact Page',
      aspectRatio: '3:4',
      focalPoint: '50% 50%',
      displayOrder: 32,
      sourceStatus: 'placeholder',
      width: 900,
      height: 1200,
      createdAt: now,
    },
    {
      id: 'blog-choose-timber',
      fileName: 'blog-choose-timber.webp',
      url: '/media/editorial/blog-choose-timber.webp',
      title: 'How to Choose the Right Timber Cover',
      description: 'Cover visual for How to Choose the Right Timber for Your Home.',
      caption: 'Blog Guide 01',
      altText: 'Architectural blueprint and timber sample planks on a workbench',
      category: 'blog',
      associatedTarget: 'Blog Article 1',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 33,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },
    {
      id: 'blog-teak-vs-others',
      fileName: 'blog-teak-vs-others.webp',
      url: '/media/editorial/blog-teak-vs-others.webp',
      title: 'Teak vs. Other Woods Cover',
      description: 'Cover visual for Teak vs. Other Woods: Whats Best for Furniture?.',
      caption: 'Blog Guide 02',
      altText: 'Side-by-side comparison of teak, mahogany, and silverwood planks',
      category: 'blog',
      associatedTarget: 'Blog Article 2',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 34,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },
    {
      id: 'blog-care-furniture',
      fileName: 'blog-care-furniture.webp',
      url: '/media/editorial/blog-care-furniture.webp',
      title: 'Caring for Wooden Furniture Cover',
      description: 'Cover visual for Caring for Wooden Furniture: Simple Tips.',
      caption: 'Blog Guide 03',
      altText: 'Soft cotton cloth and natural wood oil beside a glowing teakwood table',
      category: 'blog',
      associatedTarget: 'Blog Article 3',
      aspectRatio: '16:9',
      focalPoint: '50% 50%',
      displayOrder: 35,
      sourceStatus: 'placeholder',
      width: 1600,
      height: 900,
      createdAt: now,
    },
  ],

  pages: [
    { id: 'home', slug: '/timber-suppliers-mysuru/', title: 'Homepage', isPublished: true },
    { id: 'about', slug: '/about-us/', title: 'About Us', isPublished: true },
    { id: 'products-main', slug: '/products/timber-plywood/', title: 'Our Products', isPublished: true },
    { id: 'contact', slug: '/contact-us/', title: 'Contact Us', isPublished: true },
  ],

  sections: [
    {
      id: 'home-hero',
      pageId: 'home',
      sectionKey: 'hero',
      label: 'Hero Section',
      displayOrder: 1,
      isVisible: true,
      backgroundToken: 'deep-charcoal',
      updatedAt: now,
      draft: {
        eyebrow: 'EST. 1971 · MYSURU, KARNATAKA',
        heading: 'Timber that builds, Homes That Last',
        subheading: 'Trusted timber suppliers in Mysuru, crafting strength into every project since 1971.',
        ctaPrimaryLabel: 'View Products',
        ctaPrimaryHref: '/products/timber-plywood/',
        ctaSecondaryLabel: 'Get a Quote',
        ctaSecondaryHref: '/contact-us/',
        mediaId: 'hero-main',
      },
      published: {
        eyebrow: 'EST. 1971 · MYSURU, KARNATAKA',
        heading: 'Timber that builds, Homes That Last',
        subheading: 'Trusted timber suppliers in Mysuru, crafting strength into every project since 1971.',
        ctaPrimaryLabel: 'View Products',
        ctaPrimaryHref: '/products/timber-plywood/',
        ctaSecondaryLabel: 'Get a Quote',
        ctaSecondaryHref: '/contact-us/',
        mediaId: 'hero-main',
      },
    },
    {
      id: 'home-heritage',
      pageId: 'home',
      sectionKey: 'heritage',
      label: 'About Preview / Heritage',
      displayOrder: 2,
      isVisible: true,
      backgroundToken: 'sage-mist',
      updatedAt: now,
      draft: {
        eyebrow: 'SINCE 1971 · 50+ YEARS',
        heading: "Mysuru's Timber Experts Since 1971",
        body: 'For over 50 years, Hindustan Saw Mill & Wood Industries has been one of the most trusted names among timber suppliers in Mysuru. Our saw mill in Mysuru supplies carefully selected timber to builders, carpenters, furniture makers and homeowners.',
        ctaPrimaryLabel: 'Explore Our Heritage',
        ctaPrimaryHref: '/about-us/',
        mediaId: 'ed-about-sawmill',
      },
      published: {
        eyebrow: 'SINCE 1971 · 50+ YEARS',
        heading: "Mysuru's Timber Experts Since 1971",
        body: 'For over 50 years, Hindustan Saw Mill & Wood Industries has been one of the most trusted names among timber suppliers in Mysuru. Our saw mill in Mysuru supplies carefully selected timber to builders, carpenters, furniture makers and homeowners.',
        ctaPrimaryLabel: 'Explore Our Heritage',
        ctaPrimaryHref: '/about-us/',
        mediaId: 'ed-about-sawmill',
      },
    },
    {
      id: 'home-inspired',
      pageId: 'home',
      sectionKey: 'get-inspired',
      label: 'Get Inspired',
      displayOrder: 3,
      isVisible: true,
      backgroundToken: 'pebble-beige',
      updatedAt: now,
      draft: {
        eyebrow: 'GET INSPIRED',
        heading: 'Wood for every space in your life.',
        items: [
          {
            id: 'insp-1',
            title: 'Doors & Windows',
            description: 'Strong and elegant wooden frames designed for lasting durability.',
            mediaId: 'space-doors-windows',
          },
          {
            id: 'insp-2',
            title: 'Sofa & Dining Table',
            description: 'Quality timber for stylish, sturdy and comfortable furniture.',
            mediaId: 'space-sofa-dining',
          },
          {
            id: 'insp-3',
            title: 'Stairs & Swings',
            description: 'Durable wood that combines strength, safety and timeless charm.',
            mediaId: 'space-stairs-swings',
          },
          {
            id: 'insp-4',
            title: 'Bedroom & Wardrobes',
            description: 'Beds, wardrobes and frames built to last',
            mediaId: 'space-bedroom-wardrobes',
          },
        ],
      },
      published: {
        eyebrow: 'GET INSPIRED',
        heading: 'Wood for every space in your life.',
        items: [
          {
            id: 'insp-1',
            title: 'Doors & Windows',
            description: 'Strong and elegant wooden frames designed for lasting durability.',
            mediaId: 'space-doors-windows',
          },
          {
            id: 'insp-2',
            title: 'Sofa & Dining Table',
            description: 'Quality timber for stylish, sturdy and comfortable furniture.',
            mediaId: 'space-sofa-dining',
          },
          {
            id: 'insp-3',
            title: 'Stairs & Swings',
            description: 'Durable wood that combines strength, safety and timeless charm.',
            mediaId: 'space-stairs-swings',
          },
          {
            id: 'insp-4',
            title: 'Bedroom & Wardrobes',
            description: 'Beds, wardrobes and frames built to last',
            mediaId: 'space-bedroom-wardrobes',
          },
        ],
      },
    },
    {
      id: 'home-products',
      pageId: 'home',
      sectionKey: 'our-products',
      label: 'Our Products',
      displayOrder: 4,
      isVisible: true,
      backgroundToken: 'sage-mist',
      updatedAt: now,
      draft: {
        eyebrow: 'OUR PRODUCTS',
        heading: 'Quality timber & construction materials under one roof.',
        items: [
          {
            id: 'prod-cat-1',
            title: 'Timber',
            description: 'For construction and structural work',
            mediaId: 'timber-teakwood',
            href: '/products/timber-round-logs/',
          },
          {
            id: 'prod-cat-2',
            title: 'Wooden Planks',
            description: 'Smooth, even sawn sizes, ready for carpentry and furniture',
            mediaId: 'timber-planks-stack',
            href: '/products/wooden-planks-sawn-timber/',
          },
          {
            id: 'prod-cat-3',
            title: 'Construction Materials',
            description: 'Shuttering sheets, jacks and scaffolding for safe, solid sites',
            mediaId: 'const-h-frame',
            href: '/products/construction-materials/',
          },
          {
            id: 'prod-cat-4',
            title: 'Shuttering Plywood',
            description: '8x4 sheets built for strong concrete formwork',
            mediaId: 'ply-shuttering',
            href: '/products/shuttering-plywood/readyboards/',
          },
        ],
      },
      published: {
        eyebrow: 'OUR PRODUCTS',
        heading: 'Quality timber & construction materials under one roof.',
        items: [
          {
            id: 'prod-cat-1',
            title: 'Timber',
            description: 'For construction and structural work',
            mediaId: 'timber-teakwood',
            href: '/products/timber-round-logs/',
          },
          {
            id: 'prod-cat-2',
            title: 'Wooden Planks',
            description: 'Smooth, even sawn sizes, ready for carpentry and furniture',
            mediaId: 'timber-planks-stack',
            href: '/products/wooden-planks-sawn-timber/',
          },
          {
            id: 'prod-cat-3',
            title: 'Construction Materials',
            description: 'Shuttering sheets, jacks and scaffolding for safe, solid sites',
            mediaId: 'const-h-frame',
            href: '/products/construction-materials/',
          },
          {
            id: 'prod-cat-4',
            title: 'Shuttering Plywood',
            description: '8x4 sheets built for strong concrete formwork',
            mediaId: 'ply-shuttering',
            href: '/products/shuttering-plywood/readyboards/',
          },
        ],
      },
    },
    {
      id: 'home-why-choose-us',
      pageId: 'home',
      sectionKey: 'why-choose-us',
      label: 'Why Choose Us',
      displayOrder: 5,
      isVisible: true,
      backgroundToken: 'deep-charcoal',
      updatedAt: now,
      draft: {
        eyebrow: 'WHY CHOOSE US',
        heading: 'Built on five decades of timber discipline.',
        items: [
          { id: 'wcu-1', title: '50+ years of experience', description: 'Trusted since 1971' },
          { id: 'wcu-2', title: 'Quality you can rely on', description: 'Well-seasoned, carefully selected timber' },
          { id: 'wcu-3', title: 'Fair, honest pricing', description: 'Direct from the mill' },
          { id: 'wcu-4', title: 'Timely delivery', description: 'Within Mysuru, across Karnataka and beyond' },
        ],
      },
      published: {
        eyebrow: 'WHY CHOOSE US',
        heading: 'Built on five decades of timber discipline.',
        items: [
          { id: 'wcu-1', title: '50+ years of experience', description: 'Trusted since 1971' },
          { id: 'wcu-2', title: 'Quality you can rely on', description: 'Well-seasoned, carefully selected timber' },
          { id: 'wcu-3', title: 'Fair, honest pricing', description: 'Direct from the mill' },
          { id: 'wcu-4', title: 'Timely delivery', description: 'Within Mysuru, across Karnataka and beyond' },
        ],
      },
    },
    {
      id: 'home-cta',
      pageId: 'home',
      sectionKey: 'contact-cta',
      label: 'Contact CTA',
      displayOrder: 10,
      isVisible: true,
      backgroundToken: 'earth-brown',
      updatedAt: now,
      draft: {
        eyebrow: 'GET IN TOUCH',
        heading: "Let's Build Something Together",
        subheading: 'Need timber, plywood or construction materials in bulk? Visit our Mysuru sawmill or request a tailored quotation.',
        ctaPrimaryLabel: 'Get a Quote',
        ctaPrimaryHref: '/contact-us/',
        mediaId: 'ed-contact-timber',
      },
      published: {
        eyebrow: 'GET IN TOUCH',
        heading: "Let's Build Something Together",
        subheading: 'Need timber, plywood or construction materials in bulk? Visit our Mysuru sawmill or request a tailored quotation.',
        ctaPrimaryLabel: 'Get a Quote',
        ctaPrimaryHref: '/contact-us/',
        mediaId: 'ed-contact-timber',
      },
    },
    // About Us page sections
    {
      id: 'about-hero',
      pageId: 'about',
      sectionKey: 'hero',
      label: 'About Us Hero',
      displayOrder: 1,
      isVisible: true,
      backgroundToken: 'deep-charcoal',
      updatedAt: now,
      draft: {
        eyebrow: 'ABOUT US · EST. 1971',
        heading: "Mysuru's Timber Experts Since 1971",
        body: 'For over 50 years, Hindustan Saw Mill & Wood Industries has been one of the most trusted names among timber suppliers in Mysuru. Our saw mill in Mysuru supplies carefully selected timber to builders, carpenters, furniture makers and homeowners.',
        mediaId: 'ed-about-sawmill',
      },
      published: {
        eyebrow: 'ABOUT US · EST. 1971',
        heading: "Mysuru's Timber Experts Since 1971",
        body: 'For over 50 years, Hindustan Saw Mill & Wood Industries has been one of the most trusted names among timber suppliers in Mysuru. Our saw mill in Mysuru supplies carefully selected timber to builders, carpenters, furniture makers and homeowners.',
        mediaId: 'ed-about-sawmill',
      },
    },
  ],

  categories: [
    {
      id: 'cat-round-logs',
      slug: '/products/timber-round-logs/',
      name: 'Timber (Round Logs)',
      shortDescription: 'Strong, carefully selected round logs from a wide range of woods, ideal for construction, carpentry and furniture manufacturing.',
      heroMediaId: 'timber-teakwood',
      displayOrder: 1,
      isPublished: true,
    },
    {
      id: 'cat-wooden-planks',
      slug: '/products/wooden-planks-sawn-timber/',
      name: 'Wooden Planks (Sawn Sizes)',
      shortDescription: 'Cut at our own saw mill in Mysuru, our wooden planks come in standard and custom sawn sizes, smooth, even and ready to use.',
      heroMediaId: 'timber-planks-stack',
      displayOrder: 2,
      isPublished: true,
    },
    {
      id: 'cat-construction',
      slug: '/products/construction-materials/',
      name: 'Construction Materials',
      shortDescription: 'Everything your site needs, from one trusted source. Formwork and scaffolding materials for safe, solid sites.',
      heroMediaId: 'const-h-frame',
      displayOrder: 3,
      isPublished: true,
    },
    {
      id: 'cat-shuttering-plywood',
      slug: '/products/shuttering-plywood/readyboards/',
      name: 'Shuttering Plywood & Readyboards',
      shortDescription: 'Durable, water-resistant 8x4 standard shuttering plywood and pre-finished 30 kg & 34 kg readyboards.',
      heroMediaId: 'ply-shuttering',
      displayOrder: 4,
      isPublished: true,
    },
  ],

  products: [
    // Round Logs (8 species)
    {
      id: 'log-teakwood',
      categoryId: 'cat-round-logs',
      slug: 'teakwood-round-logs',
      name: 'Teakwood Round Logs',
      shortDescription: 'Premium, durable wood for fine furniture and doors',
      fullDescription: 'Strong, carefully selected Teakwood round logs supplied in retail and bulk quantities for premium furniture, doors, windows and custom sawmill cutting.',
      applications: ['Premium furniture', 'Main doors', 'Window frames', 'Staircases'],
      grades: [
        { grade: '1st', bestFor: 'Premium furniture, doors and windows' },
        { grade: 'M', bestFor: 'General furniture and carpentry' },
        { grade: '2nd', bestFor: 'Basic furniture and everyday pieces' },
      ],
      specifications: [{ label: 'Form', value: 'Round Logs (Retail & Bulk)' }],
      mediaIds: ['timber-teakwood', 'timber-grain-macro'],
      featuredMediaId: 'timber-teakwood',
      isAvailable: true,
      isPublished: true,
      displayOrder: 1,
    },
    {
      id: 'log-silverwood',
      categoryId: 'cat-round-logs',
      slug: 'silverwood-round-logs',
      name: 'Silverwood Round Logs',
      shortDescription: 'Light, versatile wood for everyday carpentry',
      fullDescription: 'Light, versatile Silverwood round logs ready for custom sizing, interior panelling, and everyday carpentry.',
      applications: ['Everyday carpentry', 'Furniture', 'Panelling', 'Interior work'],
      grades: [],
      specifications: [{ label: 'Form', value: 'Round Logs (Retail & Bulk)' }],
      mediaIds: ['timber-silverwood'],
      featuredMediaId: 'timber-silverwood',
      isAvailable: true,
      isPublished: true,
      displayOrder: 2,
    },
    {
      id: 'log-mahogany',
      categoryId: 'cat-round-logs',
      slug: 'mahogany-round-logs',
      name: 'Mahogany Round Logs',
      shortDescription: 'Rich, deep-toned wood for premium interiors',
      fullDescription: 'Rich, deep-toned Mahogany round logs favoured for fine furniture, cabinets, headboards and decorative interior work.',
      applications: ['Premium interiors', 'Fine furniture', 'Cabinets', 'Decorative work'],
      grades: [],
      specifications: [{ label: 'Form', value: 'Round Logs (Retail & Bulk)' }],
      mediaIds: ['timber-mahogany'],
      featuredMediaId: 'timber-mahogany',
      isAvailable: true,
      isPublished: true,
      displayOrder: 3,
    },
    {
      id: 'log-pine',
      categoryId: 'cat-round-logs',
      slug: 'pine-round-logs',
      name: 'Pine Round Logs',
      shortDescription: 'Smooth, light wood for furniture and packing',
      fullDescription: 'Smooth, lightweight Pine round logs easy to cut and shape for light furniture, shelves, panelling and packing.',
      applications: ['Light furniture', 'Shelves', 'Packing', 'Interior panelling'],
      grades: [],
      specifications: [{ label: 'Form', value: 'Round Logs (Retail & Bulk)' }],
      mediaIds: ['timber-pine'],
      featuredMediaId: 'timber-pine',
      isAvailable: true,
      isPublished: true,
      displayOrder: 4,
    },
    {
      id: 'log-neem',
      categoryId: 'cat-round-logs',
      slug: 'neem-round-logs',
      name: 'Neem Round Logs',
      shortDescription: 'Naturally strong wood for furniture and carpentry',
      fullDescription: 'Hardy, naturally strong Neem round logs valued for traditional furniture, cots, tables, doors and general household carpentry.',
      applications: ['Furniture', 'Cots & tables', 'Doors', 'General carpentry'],
      grades: [],
      specifications: [{ label: 'Form', value: 'Round Logs (Retail & Bulk)' }],
      mediaIds: ['timber-neem'],
      featuredMediaId: 'timber-neem',
      isAvailable: true,
      isPublished: true,
      displayOrder: 5,
    },
    {
      id: 'log-honne',
      categoryId: 'cat-round-logs',
      slug: 'honne-round-logs',
      name: 'Honne Round Logs',
      shortDescription: 'Hard, sturdy wood for construction and frames',
      fullDescription: 'Dense, sturdy Honne round logs widely used in South Indian construction, door frames, window frames and furniture.',
      applications: ['Construction', 'Door & window frames', 'Beams', 'Furniture'],
      grades: [],
      specifications: [{ label: 'Form', value: 'Round Logs (Retail & Bulk)' }],
      mediaIds: ['timber-honne'],
      featuredMediaId: 'timber-honne',
      isAvailable: true,
      isPublished: true,
      displayOrder: 6,
    },
    {
      id: 'log-nandi',
      categoryId: 'cat-round-logs',
      slug: 'nandi-round-logs',
      name: 'Nandi Round Logs',
      shortDescription: 'Dependable wood for structural and general use',
      fullDescription: 'Dependable Nandi round logs suited for structural framing, rafters, carpentry and general construction use.',
      applications: ['Structural work', 'Frames', 'Rafters', 'General carpentry'],
      grades: [],
      specifications: [{ label: 'Form', value: 'Round Logs (Retail & Bulk)' }],
      mediaIds: ['timber-nandi'],
      featuredMediaId: 'timber-nandi',
      isAvailable: true,
      isPublished: true,
      displayOrder: 7,
    },
    {
      id: 'log-mathi',
      categoryId: 'cat-round-logs',
      slug: 'mathi-round-logs',
      name: 'Mathi Round Logs',
      shortDescription: 'Strong wood for beams, doors and windows',
      fullDescription: 'Strong, heavy-duty Mathi round logs trusted for structural beams, doors, windows and durable carpentry.',
      applications: ['Beams', 'Doors & windows', 'Heavy-duty carpentry'],
      grades: [],
      specifications: [{ label: 'Form', value: 'Round Logs (Retail & Bulk)' }],
      mediaIds: ['timber-mathi'],
      featuredMediaId: 'timber-mathi',
      isAvailable: true,
      isPublished: true,
      displayOrder: 8,
    },

    // Wooden Planks (8 species)
    {
      id: 'plank-teakwood',
      categoryId: 'cat-wooden-planks',
      slug: 'teakwood-sawn-sizes',
      name: 'Teakwood Sawn Sizes',
      shortDescription: 'Precision-cut teakwood planks in 1st, M, and 2nd grades.',
      fullDescription: 'Cut at our own saw mill in Mysuru, our Teakwood planks come in standard and custom sawn sizes, smooth, even and ready to use.',
      applications: ['Premium furniture', 'Doors and windows', 'Staircases'],
      grades: [
        { grade: '1st', bestFor: 'Premium furniture, doors and windows' },
        { grade: 'M', bestFor: 'General furniture and carpentry' },
        { grade: '2nd', bestFor: 'Basic furniture and everyday pieces' },
      ],
      specifications: [{ label: 'Cut', value: 'Standard and custom sawn sizes' }],
      mediaIds: ['timber-planks-stack', 'timber-teakwood'],
      featuredMediaId: 'timber-planks-stack',
      isAvailable: true,
      isPublished: true,
      displayOrder: 1,
    },
    {
      id: 'plank-silverwood',
      categoryId: 'cat-wooden-planks',
      slug: 'silverwood-sawn-sizes',
      name: 'Silverwood Sawn Sizes',
      shortDescription: 'Light, versatile planks for furniture, panelling and carpentry',
      fullDescription: 'Smooth, ready-to-use Silverwood sawn planks ideal for furniture, interior panelling and everyday carpentry.',
      applications: ['Furniture', 'Panelling', 'Carpentry'],
      grades: [],
      specifications: [{ label: 'Cut', value: 'Standard and custom sawn sizes' }],
      mediaIds: ['timber-silverwood', 'timber-planks-stack'],
      featuredMediaId: 'timber-silverwood',
      isAvailable: true,
      isPublished: true,
      displayOrder: 2,
    },
    {
      id: 'plank-mahogany',
      categoryId: 'cat-wooden-planks',
      slug: 'mahogany-sawn-sizes',
      name: 'Mahogany Sawn Sizes',
      shortDescription: 'Rich, deep-toned planks for premium furniture and doors',
      fullDescription: 'Smooth Mahogany planks sawn to order for premium furniture, doors and fine interior cabinetry.',
      applications: ['Premium furniture', 'Doors', 'Cabinets'],
      grades: [],
      specifications: [{ label: 'Cut', value: 'Standard and custom sawn sizes' }],
      mediaIds: ['timber-mahogany'],
      featuredMediaId: 'timber-mahogany',
      isAvailable: true,
      isPublished: true,
      displayOrder: 3,
    },
    {
      id: 'plank-pine',
      categoryId: 'cat-wooden-planks',
      slug: 'pine-sawn-sizes',
      name: 'Pine Sawn Sizes',
      shortDescription: 'Smooth, light planks for furniture, shelves and packing',
      fullDescription: 'Lightweight Pine sawn planks suitable for shelves, light furniture, interior panelling and packing.',
      applications: ['Furniture', 'Shelves', 'Packing'],
      grades: [],
      specifications: [{ label: 'Cut', value: 'Standard and custom sawn sizes' }],
      mediaIds: ['timber-pine'],
      featuredMediaId: 'timber-pine',
      isAvailable: true,
      isPublished: true,
      displayOrder: 4,
    },
    {
      id: 'plank-neem',
      categoryId: 'cat-wooden-planks',
      slug: 'neem-sawn-sizes',
      name: 'Neem Sawn Sizes',
      shortDescription: 'Naturally strong planks for furniture and everyday carpentry',
      fullDescription: 'Sturdy Neem sawn planks cut at our Mysuru sawmill for furniture and everyday carpentry.',
      applications: ['Furniture', 'Everyday carpentry'],
      grades: [],
      specifications: [{ label: 'Cut', value: 'Standard and custom sawn sizes' }],
      mediaIds: ['timber-neem'],
      featuredMediaId: 'timber-neem',
      isAvailable: true,
      isPublished: true,
      displayOrder: 5,
    },
    {
      id: 'plank-honne',
      categoryId: 'cat-wooden-planks',
      slug: 'honne-sawn-sizes',
      name: 'Honne Sawn Sizes',
      shortDescription: 'Hard, sturdy planks for frames, beams and construction',
      fullDescription: 'Dense, sturdy Honne sawn planks for door frames, beams and construction.',
      applications: ['Frames', 'Beams', 'Construction'],
      grades: [],
      specifications: [{ label: 'Cut', value: 'Standard and custom sawn sizes' }],
      mediaIds: ['timber-honne'],
      featuredMediaId: 'timber-honne',
      isAvailable: true,
      isPublished: true,
      displayOrder: 6,
    },
    {
      id: 'plank-nandi',
      categoryId: 'cat-wooden-planks',
      slug: 'nandi-sawn-sizes',
      name: 'Nandi Sawn Sizes',
      shortDescription: 'Dependable planks for structural and general use',
      fullDescription: 'Dependable Nandi sawn planks ready for structural framing and general carpentry.',
      applications: ['Structural work', 'General use'],
      grades: [],
      specifications: [{ label: 'Cut', value: 'Standard and custom sawn sizes' }],
      mediaIds: ['timber-nandi'],
      featuredMediaId: 'timber-nandi',
      isAvailable: true,
      isPublished: true,
      displayOrder: 7,
    },
    {
      id: 'plank-mathi',
      categoryId: 'cat-wooden-planks',
      slug: 'mathi-sawn-sizes',
      name: 'Mathi Sawn Sizes',
      shortDescription: 'Strong planks for doors, windows and heavy-duty work',
      fullDescription: 'Strong Mathi sawn planks ideal for doors, windows and heavy-duty structural work.',
      applications: ['Doors', 'Windows', 'Heavy-duty work'],
      grades: [],
      specifications: [{ label: 'Cut', value: 'Standard and custom sawn sizes' }],
      mediaIds: ['timber-mathi'],
      featuredMediaId: 'timber-mathi',
      isAvailable: true,
      isPublished: true,
      displayOrder: 8,
    },

    // Construction Materials (5 items)
    {
      id: 'const-shuttering-sheets',
      categoryId: 'cat-construction',
      slug: 'shuttering-sheets',
      name: 'Shuttering Sheets',
      shortDescription: 'Smooth, reusable sheets for concrete formwork',
      fullDescription: 'Smooth, reusable shuttering sheets engineered for clean concrete formwork on residential and commercial sites.',
      applications: ['Concrete formwork', 'Slabs', 'Columns'],
      grades: [],
      specifications: [{ label: 'Supply', value: 'Retail & Bulk Site Orders' }],
      mediaIds: ['const-shuttering-sheets'],
      featuredMediaId: 'const-shuttering-sheets',
      isAvailable: true,
      isPublished: true,
      displayOrder: 1,
    },
    {
      id: 'const-jack',
      categoryId: 'cat-construction',
      slug: 'jack',
      name: 'Jack',
      shortDescription: 'Adjustable support for slabs and beams',
      fullDescription: 'Adjustable construction jacks providing reliable vertical support for concrete slabs and beams.',
      applications: ['Slab support', 'Beam shoring'],
      grades: [],
      specifications: [{ label: 'Supply', value: 'Retail & Bulk Site Orders' }],
      mediaIds: ['const-jack'],
      featuredMediaId: 'const-jack',
      isAvailable: true,
      isPublished: true,
      displayOrder: 2,
    },
    {
      id: 'const-aero-span',
      categoryId: 'cat-construction',
      slug: 'aero-span',
      name: 'Aero Span',
      shortDescription: 'Strong, lightweight support for formwork',
      fullDescription: 'Strong, lightweight Aero Span horizontal support beams for efficient slab formwork.',
      applications: ['Formwork spanning', 'Slab decking'],
      grades: [],
      specifications: [{ label: 'Supply', value: 'Retail & Bulk Site Orders' }],
      mediaIds: ['const-aero-span'],
      featuredMediaId: 'const-aero-span',
      isAvailable: true,
      isPublished: true,
      displayOrder: 3,
    },
    {
      id: 'const-h-frame',
      categoryId: 'cat-construction',
      slug: 'h-frame-scaffolding',
      name: 'H Frame Scaffolding',
      shortDescription: 'Stable, sturdy frames for safe site access',
      fullDescription: 'Stable, sturdy H Frame scaffolding systems for safe working platforms and site access.',
      applications: ['Working platforms', 'Site access', 'Facade work'],
      grades: [],
      specifications: [{ label: 'Supply', value: 'Retail & Bulk Site Orders' }],
      mediaIds: ['const-h-frame'],
      featuredMediaId: 'const-h-frame',
      isAvailable: true,
      isPublished: true,
      displayOrder: 4,
    },
    {
      id: 'const-c-clamps',
      categoryId: 'cat-construction',
      slug: 'c-clamps-shikanja',
      name: 'C Clamps (Shikanja)',
      shortDescription: 'Firm grip for formwork and fixing',
      fullDescription: 'Heavy-duty C Clamps (Shikanja) providing a firm grip for column and beam formwork fixing.',
      applications: ['Formwork fixing', 'Column clamping'],
      grades: [],
      specifications: [{ label: 'Supply', value: 'Retail & Bulk Site Orders' }],
      mediaIds: ['const-c-clamps'],
      featuredMediaId: 'const-c-clamps',
      isAvailable: true,
      isPublished: true,
      displayOrder: 5,
    },

    // Shuttering Plywood & Readyboards
    {
      id: 'ply-8x4-shuttering',
      categoryId: 'cat-shuttering-plywood',
      slug: 'shuttering-plywood-8x4',
      name: 'Shuttering Plywood (8x4 Sheets)',
      shortDescription: 'Durable, water-resistant 8x4 standard shuttering plywood for concrete formwork, columns, slabs and beams.',
      fullDescription: 'Available for small and bulk orders from trusted shuttering plywood dealers in Mysuru. Brands available: Red Tag, Mine Gold, Magnus, and K Board (Gloss).',
      applications: ['Concrete formwork', 'Columns', 'Slabs', 'Beams'],
      grades: [],
      specifications: [
        { label: 'Standard Size', value: '8x4' },
        { label: 'Brands', value: 'Red Tag, Mine Gold, Magnus, K Board (Gloss)' },
      ],
      mediaIds: ['ply-shuttering'],
      featuredMediaId: 'ply-shuttering',
      isAvailable: true,
      isPublished: true,
      displayOrder: 1,
    },
    {
      id: 'ply-readyboards',
      categoryId: 'cat-shuttering-plywood',
      slug: 'readyboards',
      name: 'Readyboards (30 kg & 34 kg)',
      shortDescription: 'Pre-finished boards from Red Tag, Mine Gold, Magnus and K Board (Gloss) that save time and effort.',
      fullDescription: 'Available in 30 kg and 34 kg readyboards across 8x9, 8x12, 8x18, 8x24, and 8x48 sizes. Contact us for current availability and bulk pricing.',
      applications: ['Wardrobes', 'Cabinets', 'Interior partitions', 'Formwork'],
      grades: [],
      specifications: [
        { label: 'Readyboards 30 kg', value: '8x9, 8x12, 8x18, 8x24, 8x48' },
        { label: 'Readyboards 34 kg', value: '8x9, 8x12, 8x18, 8x24, 8x48' },
        { label: 'Brands', value: 'Red Tag, Mine Gold, Magnus, K Board (Gloss)' },
      ],
      mediaIds: ['ply-readyboards'],
      featuredMediaId: 'ply-readyboards',
      isAvailable: true,
      isPublished: true,
      displayOrder: 2,
    },
  ],

  woodSpecies: [
    {
      id: 'sp-teakwood',
      name: 'Teakwood',
      summary: 'Teak is the classic choice for Indian homes. Known for its strength, rich golden-brown colour, natural oils and long life.',
      strengthDurability: 'Excellent',
      lookDescription: 'Golden-brown, rich grain',
      budgetTier: 'Premium',
      bestFor: 'Beds, dining tables, sofas, wardrobes, main doors',
      availableForms: ['Round Logs (1st, M, 2nd Grade)', 'Sawn Timber Planks'],
      primaryMediaId: 'timber-teakwood',
      grainMediaId: 'timber-grain-macro',
      displayOrder: 1,
    },
    {
      id: 'sp-mahogany',
      name: 'Mahogany',
      summary: 'Mahogany has a reddish-brown tone and a smooth, elegant finish that takes polish beautifully.',
      strengthDurability: 'Very good',
      lookDescription: 'Reddish-brown, smooth finish',
      budgetTier: 'Medium to high',
      bestFor: 'Fine furniture, cabinets, decorative pieces',
      availableForms: ['Round Logs', 'Sawn Timber Planks'],
      primaryMediaId: 'timber-mahogany',
      grainMediaId: 'timber-grain-macro',
      displayOrder: 2,
    },
    {
      id: 'sp-silverwood',
      name: 'Silverwood',
      summary: 'Silverwood is lighter in colour and easier to work with, offering a clean, light look at a friendlier price.',
      strengthDurability: 'Good',
      lookDescription: 'Light, clean colour',
      budgetTier: 'Affordable',
      bestFor: 'Beds, wardrobes, tables, interior furniture',
      availableForms: ['Round Logs', 'Sawn Timber Planks'],
      primaryMediaId: 'timber-silverwood',
      grainMediaId: 'timber-grain-macro',
      displayOrder: 3,
    },
    {
      id: 'sp-pine',
      name: 'Pine',
      summary: 'Pine is a lightweight softwood that is easy to cut and shape for interior panelling, shelves and light furniture.',
      strengthDurability: 'Moderate (softwood)',
      lookDescription: 'Light, with visible grain',
      budgetTier: 'Budget-friendly',
      bestFor: "Shelves, light furniture, kids' furniture, panelling",
      availableForms: ['Round Logs', 'Sawn Timber Planks'],
      primaryMediaId: 'timber-pine',
      grainMediaId: 'timber-grain-macro',
      displayOrder: 4,
    },
    {
      id: 'sp-neem',
      name: 'Neem',
      summary: 'Neem is a hardy, locally loved timber, valued in Indian homes for sturdy everyday furniture and doors.',
      strengthDurability: 'Good',
      lookDescription: 'Warm, natural tone',
      budgetTier: 'Affordable',
      bestFor: 'Tables, chairs, cots, general household furniture',
      availableForms: ['Round Logs', 'Sawn Timber Planks'],
      primaryMediaId: 'timber-neem',
      grainMediaId: 'timber-grain-macro',
      displayOrder: 5,
    },
    {
      id: 'sp-honne',
      name: 'Honne',
      summary: 'Dense, sturdy regional hardwood widely used in South Indian construction for frames, beams and furniture.',
      strengthDurability: 'Very good',
      lookDescription: 'Reddish, durable',
      budgetTier: 'Medium',
      bestFor: 'Furniture, doors, frames',
      availableForms: ['Round Logs', 'Sawn Timber Planks'],
      primaryMediaId: 'timber-honne',
      grainMediaId: 'timber-grain-macro',
      displayOrder: 6,
    },
    {
      id: 'sp-nandi',
      name: 'Nandi',
      summary: 'Sturdy, dependable regional hardwood suited for structural work, frames, rafters and furniture.',
      strengthDurability: 'Very good',
      lookDescription: 'Sturdy, dependable',
      budgetTier: 'Medium',
      bestFor: 'Furniture, frames, rafters',
      availableForms: ['Round Logs', 'Sawn Timber Planks'],
      primaryMediaId: 'timber-nandi',
      grainMediaId: 'timber-grain-macro',
      displayOrder: 7,
    },
    {
      id: 'sp-mathi',
      name: 'Mathi',
      summary: 'Strong regional hardwood trusted for heavy-duty beams, doors, windows and solid furniture.',
      strengthDurability: 'Very good',
      lookDescription: 'Strong hardwood',
      budgetTier: 'Medium',
      bestFor: 'Doors, windows, frames, heavy furniture',
      availableForms: ['Round Logs', 'Sawn Timber Planks'],
      primaryMediaId: 'timber-mathi',
      grainMediaId: 'timber-grain-macro',
      displayOrder: 8,
    },
  ],

  heroStages: [
    {
      id: 'hs-1',
      stageNumber: 1,
      title: 'The origin of wood',
      subtitle: 'Stage 01 · Illustrative Industry Journey',
      description: 'Mature timber trees in natural forest environments form the foundation of every lasting structure.',
      mediaId: 'stage-1-forest',
      isVisible: true,
      displayOrder: 1,
    },
    {
      id: 'hs-2',
      stageNumber: 2,
      title: 'Round timber',
      subtitle: 'Stage 02 · Illustrative Industry Journey',
      description: 'Carefully selected round logs across Teak, Mahogany, Silverwood, Pine, Neem, Honne, Nandi and Mathi.',
      mediaId: 'stage-2-logs',
      isVisible: true,
      displayOrder: 2,
    },
    {
      id: 'hs-3',
      stageNumber: 3,
      title: 'Log transportation',
      subtitle: 'Stage 03 · Illustrative Industry Journey',
      description: 'Coordinated transport bringing raw round timber safely to the sawmill yard.',
      mediaId: 'stage-3-transport',
      isVisible: true,
      displayOrder: 3,
    },
    {
      id: 'hs-4',
      stageNumber: 4,
      title: 'Debarking and cutting',
      subtitle: 'Stage 04 · Illustrative Industry Journey',
      description: 'Precision sawmill cutting transforms round logs into straight, accurate standard and custom sawn sizes.',
      mediaId: 'stage-4-sawmill',
      isVisible: true,
      displayOrder: 4,
    },
    {
      id: 'hs-5',
      stageNumber: 5,
      title: 'Drying and seasoning',
      subtitle: 'Stage 05 · Illustrative Industry Journey',
      description: 'Well-seasoned timber is far less likely to shrink, crack or warp after installation.',
      mediaId: 'stage-5-seasoning',
      isVisible: true,
      displayOrder: 5,
    },
    {
      id: 'hs-6',
      stageNumber: 6,
      title: 'Processing and finishing',
      subtitle: 'Stage 06 · Illustrative Industry Journey',
      description: 'Cutting, planing and finishing reveal smooth surfaces and natural grain ready for carpentry.',
      mediaId: 'stage-6-finishing',
      isVisible: true,
      displayOrder: 6,
    },
    {
      id: 'hs-7',
      stageNumber: 7,
      title: 'Quality inspection and storage',
      subtitle: 'Stage 07 · Illustrative Industry Journey',
      description: 'Graded timber, shuttering plywood and readyboards stocked cleanly for retail and wholesale dispatch.',
      mediaId: 'stage-7-storage',
      isVisible: true,
      displayOrder: 7,
    },
    {
      id: 'hs-8',
      stageNumber: 8,
      title: 'Wood in everyday life',
      subtitle: 'Stage 08 · Illustrative Industry Journey',
      description: 'Doors, windows, staircases, beds and dining tables that shape homes for generations.',
      mediaId: 'stage-8-living',
      isVisible: true,
      displayOrder: 8,
    },
  ],

  articles: [
    {
      id: 'blog-1',
      urlPath: '/blog/timber-suppliers-in-mysuru-how-to-choose-right-wood',
      title: 'How to Choose the Right Timber for Your Home',
      excerpt: 'Planning a home or renovation? Learn how to choose teak, mahogany, silverwood & more for doors, windows and furniture.',
      coverMediaId: 'blog-choose-timber',
      seoTitle: 'How to Choose the Right Timber for Your Home A Guide',
      metaDescription: 'Planning a home or renovation? Learn how to choose teak, mahogany, silverwood & more for doors, windows and furniture. Get a quote.',
      readingMinutes: 6,
      status: 'published',
      publishedAt: now,
      updatedAt: now,
      relatedProductLinks: [
        { label: 'Timber (Round Logs)', href: '/products/timber-round-logs/' },
        { label: 'Wooden Planks (Sawn Sizes)', href: '/products/wooden-planks-sawn-timber/' },
        { label: 'Construction Materials', href: '/products/construction-materials/' },
      ],
      contentHtml: `
<p>Wood is one of the few materials that adds strength, warmth and character to a home at once. But with so many species, sizes and grades on the market, choosing the right timber can feel confusing. The wrong choice can mean warping doors, cracked furniture or repairs within a few years.</p>
<p>At Hindustan Saw Mill &amp; Wood Industries, we help homeowners, builders, carpenters and contractors choose timber that suits their needs and budget. This guide walks you through how to choose well.</p>
<hr />
<h2>1. Start With Where You'll Use the Timber</h2>
<p>Different parts of a home put different demands on wood. Decide the use first, then the species.</p>
<ul>
  <li><strong>Main doors and door frames:</strong> need strength, stability and durability.</li>
  <li><strong>Windows:</strong> need wood that handles sun, rain and humidity without twisting.</li>
  <li><strong>Furniture (beds, wardrobes, tables):</strong> need wood that is attractive, easy to work and finishes well.</li>
  <li><strong>Roofing, beams and structural work:</strong> need dense, strong timber.</li>
  <li><strong>Interiors (panelling, cabinets, shelves):</strong> can use lighter woods or ready boards.</li>
  <li><strong>Temporary construction work:</strong> needs shuttering and scaffolding materials rather than premium timber.</li>
</ul>
<hr />
<h2>2. Know Your Wood Species</h2>
<p>Here is a guide to the timber we offer, so you can match each wood to its best use.</p>
<h3>Teakwood</h3>
<p>Teak is the classic choice for Indian homes. It is known for its strength, rich golden-brown colour and long life. It suits main doors, frames, windows, premium furniture and staircases.</p>
<h3>Mahogany</h3>
<p>Mahogany has a reddish-brown tone and a smooth, elegant finish. It is a favourite for fine furniture, cabinets and decorative work.</p>
<h3>Silverwood</h3>
<p>Silverwood is lighter in colour and easier to work with. It is popular for furniture, planks, panelling and interior work where you want a clean, light look at a friendlier price.</p>
<h3>Pine</h3>
<p>Pine is a lightweight softwood that is easy to cut and shape. It suits interior panelling, shelves, light furniture, packing and general carpentry.</p>
<h3>Neem</h3>
<p>Neem is a hardy, locally loved timber, valued for furniture, doors and general household use.</p>
<h3>Honne, Nandi and Mathi</h3>
<p>These are strong, dependable hardwoods widely used in South Indian construction and carpentry for doors, windows, frames, rafters and furniture. They are good options when you want sturdy timber at a sensible price.</p>
<p><em>Tip: Our team can tell you which species suits your project once you share the application and budget.</em></p>
<hr />
<h2>3. Choose Between Round Logs and Sawn Planks</h2>
<p>We supply timber in two main forms:</p>
<ul>
  <li><strong>Round Logs</strong> (Teakwood, Silverwood, Mahogany, Pine, Silver, Neem, Honne, Nandi and Mathi) are best if you want to get wood cut to your own sizes, or if you are a furniture maker, builder or bulk buyer.</li>
  <li><strong>Wooden Planks / Sawn Sizes</strong> (available in the same species) are best if you want ready-to-use sizes for doors, windows, frames, flooring or furniture, saving time and reducing wastage.</li>
</ul>
<hr />
<h2>4. Check Quality Before You Buy</h2>
<p>Good timber is properly seasoned, because well-dried wood is far less likely to shrink, crack or warp. Look for straight grain, which gives better strength and a cleaner finish, and for few knots and cracks, since large knots weaken the wood and can spoil its look. The colour and texture should be even, which points to consistent quality. Finally, check carefully for insects or fungus, such as tiny holes, fine powder or dark patches.</p>
<hr />
<h2>5. Balance Budget and Durability</h2>
<p>Premium woods like teak cost more upfront but can last for generations. A smart approach is to spend on the places that matter most, such as the main door, frames and structural parts, and save on areas that don't need premium wood, such as interior shelves and the backs of cabinets.</p>
<hr />
<h2>6. Don't Forget Construction Materials</h2>
<p>If you're building or renovating, you'll also need reliable support materials. We supply shuttering plywood and shuttering sheets for strong, smooth concrete formwork, along with jacks for adjustable support, Aero Span, H Frame scaffolding for safe working platforms, and C Clamps (Shikanja) for secure fixing. Getting timber and construction materials from one supplier saves time, transport costs and coordination.</p>
<hr />
<h2>Common Mistakes to Avoid When Choosing Timber</h2>
<ol>
  <li><strong>Buying only on price.</strong> The cheapest wood may be unseasoned or low grade, and it can cost more in repairs later.</li>
  <li><strong>Using the wrong wood for the wrong job.</strong> A softwood like pine is not suited for a heavy-duty main door or structural beams.</li>
  <li><strong>Ignoring seasoning.</strong> Wet or poorly dried timber warps, shrinks and cracks after installation.</li>
  <li><strong>Not checking for defects.</strong> Hidden cracks, large knots and insect damage can ruin a project.</li>
  <li><strong>Ordering the wrong sizes.</strong> Take accurate measurements first, and add a little extra for cutting and wastage.</li>
</ol>
<hr />
<h2>Frequently Asked Questions (FAQs)</h2>
<h3>Q1. Which timber is best for a main door?</h3>
<p>Teakwood is the most popular choice thanks to its strength and long life. Mahogany, Honne, Nandi and Mathi are also good options depending on your budget and look.</p>
<h3>Q2. What is the difference between round logs and sawn timber?</h3>
<p>Round logs are uncut wood in log form, ideal if you want custom cutting. Sawn timber (planks) is already cut to standard sizes and ready to use.</p>
<h3>Q3. Is teakwood worth the higher price?</h3>
<p>For doors, frames, windows and staircases, yes. It lasts for decades with little maintenance, so it is often a better long-term investment.</p>
<h3>Q4. Which wood is good for furniture on a budget?</h3>
<p>Silverwood, Pine and Neem are practical choices. For wardrobes and cabinets, ready boards are also an economical option.</p>
<h3>Q5. Can I get wood cut to my required sizes?</h3>
<p>Yes. You can choose our sawn sizes, or buy round logs and have them cut to your needs. Contact us with your requirements.</p>
      `.trim(),
    },
    {
      id: 'blog-2',
      urlPath: '/teak-vs-other-woods-best-wood-for-furniture/',
      title: "Teak vs. Other Woods: What's Best for Furniture?",
      excerpt: 'Teak, mahogany, neem, pine or silverwood? Compare the best woods for furniture on durability, looks and price, with advice from Mysuru timber experts.',
      coverMediaId: 'blog-teak-vs-others',
      seoTitle: 'Teak vs Other Woods: Best Wood for Furniture',
      metaDescription: 'Teak, mahogany, neem, pine or silverwood? Compare the best woods for furniture on durability, looks and price, with advice from Mysuru timber experts.',
      readingMinutes: 6,
      status: 'published',
      publishedAt: now,
      updatedAt: now,
      relatedProductLinks: [
        { label: 'Teakwood Round Logs', href: '/products/timber-round-logs/' },
        { label: 'Wooden Planks (Sawn Sizes)', href: '/products/wooden-planks-sawn-timber/' },
      ],
      contentHtml: `
<p>Ask any carpenter which wood is best for furniture and the first answer is almost always <strong>teak</strong>. But is it right for every piece in your home? Not necessarily. The best wood depends on what you're making, where it will sit, and how much you want to spend.</p>
<p>At Hindustan Saw Mill &amp; Wood Industries, we supply timber in nine species &amp; sawn planks to homeowners, carpenters and furniture makers. This guide compares teak with the other woods we offer so you can choose with confidence.</p>
<hr />
<h2>Why Teak Is Called the "King of Timbers"</h2>
<p>Teak has earned its reputation for good reasons:</p>
<ul>
  <li><strong>Natural durability:</strong> Teak contains natural oils that help it resist moisture, termites and decay.</li>
  <li><strong>Stability:</strong> It shrinks, swells and warps less than most woods, so doors, beds and tables keep their shape.</li>
  <li><strong>Beautiful look:</strong> Its golden-brown colour and fine grain deepen gracefully with age.</li>
  <li><strong>Long life:</strong> Teak furniture often lasts for generations and can be polished and restored many times.</li>
  <li><strong>Low maintenance:</strong> It needs very little upkeep compared with other woods.</li>
</ul>
<p><strong>The trade-off:</strong> Teak is among the most expensive timbers, so using it for every piece may not suit every budget.</p>
<hr />
<h2>Teak vs. Other Woods: A Quick Comparison</h2>
<table>
  <thead>
    <tr>
      <th>Wood</th>
      <th>Strength &amp; Durability</th>
      <th>Look</th>
      <th>Budget</th>
      <th>Best For</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Teakwood</strong></td>
      <td>Excellent</td>
      <td>Golden-brown, rich grain</td>
      <td>Premium</td>
      <td>Beds, dining tables, sofas, wardrobes, main doors</td>
    </tr>
    <tr>
      <td><strong>Mahogany</strong></td>
      <td>Very good</td>
      <td>Reddish-brown, smooth finish</td>
      <td>Medium to high</td>
      <td>Fine furniture, cabinets, decorative pieces</td>
    </tr>
    <tr>
      <td><strong>Silverwood</strong></td>
      <td>Good</td>
      <td>Light, clean colour</td>
      <td>Affordable</td>
      <td>Beds, wardrobes, tables, interior furniture</td>
    </tr>
    <tr>
      <td><strong>Pine</strong></td>
      <td>Moderate (softwood)</td>
      <td>Light, with visible grain</td>
      <td>Budget-friendly</td>
      <td>Shelves, light furniture, kids' furniture, panelling</td>
    </tr>
    <tr>
      <td><strong>Neem</strong></td>
      <td>Good</td>
      <td>Warm, natural tone</td>
      <td>Affordable</td>
      <td>Tables, chairs, cots, general household furniture</td>
    </tr>
    <tr>
      <td><strong>Honne</strong></td>
      <td>Very good</td>
      <td>Reddish, durable</td>
      <td>Medium</td>
      <td>Furniture, doors, frames</td>
    </tr>
    <tr>
      <td><strong>Nandi</strong></td>
      <td>Very good</td>
      <td>Sturdy, dependable</td>
      <td>Medium</td>
      <td>Furniture, frames, rafters</td>
    </tr>
    <tr>
      <td><strong>Mathi</strong></td>
      <td>Very good</td>
      <td>Strong hardwood</td>
      <td>Medium</td>
      <td>Doors, windows, frames, heavy furniture</td>
    </tr>
  </tbody>
</table>
<p><em>Note: Actual performance depends on seasoning, cut and finishing. Our team can show you the real stock before you decide.</em></p>
<hr />
<h2>A Closer Look at Each Wood</h2>
<h3>Teakwood: the premium, long-term choice</h3>
<p>If you want furniture that stays beautiful for decades, teak is hard to beat. It is ideal for pieces that see heavy daily use, such as beds, dining tables and wardrobes, and for furniture placed near windows or in humid areas.</p>
<h3>Mahogany: for elegance and fine finish</h3>
<p>Mahogany's smooth surface takes polish beautifully, which makes it a favourite for showpiece furniture, cabinets, headboards and carved work. It is a good alternative when you want a rich, classic look.</p>
<h3>Silverwood: light, practical and budget-friendly</h3>
<p>Silverwood is easy to cut, shape and finish, which makes it popular for beds, wardrobes, study tables and interior furniture. With proper seasoning and a good finish, it gives a clean look at a friendlier price.</p>
<h3>Pine: lightweight and economical</h3>
<p>Pine is a softwood, so it is easy to work with and costs less. It works well for shelves, kids' furniture, TV units and decorative pieces, but it can dent or scratch more easily, so it is not the best choice for heavy-use furniture.</p>
<h3>Neem: traditional and dependable</h3>
<p>Neem has long been used in Indian homes for cots, tables, chairs and household furniture. It is a sensible choice for sturdy everyday pieces.</p>
<h3>Honne, Nandi and Mathi: strong regional hardwoods</h3>
<p>These dense, dependable timbers are widely used across South India for furniture, doors, windows and frames. If you want strength at a more sensible price than teak, they are worth considering.</p>
<hr />
<h2>So, What's Best for Your Furniture?</h2>
<ul>
  <li><strong>Want the best and longest-lasting?</strong> Choose Teakwood.</li>
  <li><strong>Want a rich, classic finish?</strong> Choose Mahogany.</li>
  <li><strong>Want good quality on a moderate budget?</strong> Choose Honne, Nandi, Mathi or Silverwood.</li>
  <li><strong>Want traditional, sturdy household furniture?</strong> Choose Neem.</li>
  <li><strong>Want light, affordable pieces?</strong> Choose Pine.</li>
</ul>
<hr />
<h2>Frequently Asked Questions (FAQs)</h2>
<h3>Q1. Is teak really the best wood for furniture?</h3>
<p>For durability, stability and long life, teak is the top choice. But other woods like mahogany, Honne, Nandi and Mathi can also give excellent results at a lower cost.</p>
<h3>Q2. Is teak furniture worth the price?</h3>
<p>Yes, if you want furniture to last decades with minimal maintenance. For secondary pieces, a good alternative can save money.</p>
<h3>Q3. Which is better for furniture, teak or mahogany?</h3>
<p>Teak is tougher and more weather-resistant. Mahogany is prized for its smooth, elegant finish. The choice depends on your priority.</p>
<h3>Q4. Which wood is the best budget alternative to teak?</h3>
<p>Silverwood, Neem and the regional hardwoods (Honne, Nandi, Mathi) are popular, practical options.</p>
<h3>Q5. Is pine good for furniture?</h3>
<p>Yes, for light-use items like shelves, kids' furniture and decorative pieces. It is not ideal for heavy-duty furniture because it is softer.</p>
      `.trim(),
    },
    {
      id: 'blog-3',
      urlPath: '/how-to-care-for-wooden-furniture/',
      title: 'Caring for Wooden Furniture: Simple Tips',
      excerpt: 'Learn how to clean, polish and protect wooden furniture from moisture, sunlight and termites. Simple care tips for teak, mahogany, pine and more.',
      coverMediaId: 'blog-care-furniture',
      seoTitle: 'How to Care for Wooden Furniture: 9 Simple Tips',
      metaDescription: 'Learn how to clean, polish and protect wooden furniture from moisture, sunlight and termites. Simple care tips for teak, mahogany, pine and more.',
      readingMinutes: 7,
      status: 'published',
      publishedAt: now,
      updatedAt: now,
      relatedProductLinks: [
        { label: 'Timber (Round Logs)', href: '/products/timber-round-logs/' },
        { label: 'Wooden Planks (Sawn Sizes)', href: '/products/wooden-planks-sawn-timber/' },
      ],
      contentHtml: `
<p>Wooden furniture is an investment. A good teak bed or a mahogany cabinet can serve a family for generations, but only if it is looked after properly. The good news is that wood care doesn't need expensive products or complicated routines. A few simple habits, followed regularly, make a big difference.</p>
<p>At Hindustan Saw Mill &amp; Wood Industries, we have worked with timber for years, and we know that how you care for wood matters almost as much as which wood you choose. Here are our simple tips.</p>
<hr />
<h2>1. Dust Regularly, and Gently</h2>
<p>Dust looks harmless, but when it is rubbed into the surface it acts like fine sandpaper and dulls the finish over time.</p>
<ul>
  <li>Wipe furniture every few days with a <strong>soft, dry cotton or microfibre cloth</strong>.</li>
  <li>Wipe <strong>along the grain</strong>, not against it.</li>
  <li>Avoid rough or scrubby clothes that can leave scratches.</li>
</ul>
<h2>2. Clean With Care</h2>
<p>For marks and sticky spots:</p>
<ul>
  <li>Use a <strong>slightly damp (not wet) cloth</strong>, then dry the surface immediately.</li>
  <li>For stubborn spots, use a <strong>few drops of mild soap in water</strong>, wipe lightly and dry well.</li>
  <li>Avoid harsh chemical cleaners, bleach and strong detergents, as they can strip the polish and discolour the wood.</li>
</ul>
<p><strong>Golden rule:</strong> Wood and standing water do not get along. Never leave a wet surface to air dry.</p>
<hr />
<h2>3. Protect Furniture From Moisture</h2>
<p>Moisture is the biggest enemy of wooden furniture. It causes swelling, warping, fungus and white patches.</p>
<ul>
  <li>Use <strong>coasters</strong> under glasses and cups.</li>
  <li>Place <strong>mats or trivets</strong> under hot dishes and tea or coffee pots.</li>
  <li>Wipe spills immediately.</li>
  <li>Keep furniture a few inches away from damp walls, bathrooms and leaking windows.</li>
  <li>During monsoon, keep rooms ventilated and avoid placing wood directly on wet floors.</li>
</ul>
<h2>4. Keep Wood Away From Direct Sunlight</h2>
<p>Strong sunlight fades colour, dries out the wood and can cause cracks.</p>
<ul>
  <li>Use curtains or blinds on sunny windows.</li>
  <li>Rearrange furniture occasionally so one side doesn't fade more than the other.</li>
  <li>Avoid placing wooden pieces right next to heaters or air conditioner vents.</li>
</ul>
<h2>5. Polish and Re-Finish at the Right Time</h2>
<p>A good finish is like a protective skin for your furniture.</p>
<ul>
  <li>Apply a <strong>furniture polish or wax</strong> every few months to keep the shine and add a protective layer.</li>
  <li>Don't over-polish, as too much buildup can look sticky and attract dust.</li>
  <li>If the finish has worn off or turned patchy, it may be time to <strong>lightly sand and re-varnish</strong> the piece.</li>
  <li>Teak and other oily hardwoods can be treated with a suitable <strong>wood oil</strong> to bring back the natural glow.</li>
</ul>
<hr />
<h2>6. Protect Against Termites and Insects</h2>
<p>Termites can quietly destroy furniture from the inside, so prevention is far better than repair.</p>
<ul>
  <li>Keep wood <strong>off damp floors</strong> and away from soil contact.</li>
  <li>Look out for tiny holes, wood powder or mud trails.</li>
  <li>Have <strong>anti-termite treatment</strong> done periodically, especially in humid areas.</li>
  <li>Use <strong>properly seasoned and treated timber</strong> when you build new furniture. Good timber is your first line of defence.</li>
</ul>
<h2>7. Prevent Scratches and Dents</h2>
<ul>
  <li>Fix <strong>felt pads</strong> under furniture legs to protect both the wood and your floor.</li>
  <li><strong>Lift</strong> furniture when moving it instead of dragging it.</li>
  <li>Use <strong>table runners, mats or glass tops</strong> on dining and study tables.</li>
  <li>Avoid placing sharp or heavy objects directly on soft woods like pine.</li>
</ul>
<h2>8. Handle Everyday Problems</h2>
<table>
  <thead>
    <tr>
      <th>Problem</th>
      <th>Simple fix</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Light scratches</strong></td>
      <td>Rub gently with a matching wood-colour touch-up marker or wax filler</td>
    </tr>
    <tr>
      <td><strong>White water rings</strong></td>
      <td>Wipe with a soft cloth and a little furniture polish; for stubborn rings, seek a professional touch-up</td>
    </tr>
    <tr>
      <td><strong>Dull, tired surface</strong></td>
      <td>Clean well and apply fresh polish or wax</td>
    </tr>
    <tr>
      <td><strong>Sticky surface</strong></td>
      <td>Wipe with a lightly damp cloth with a drop of mild soap, then dry and buff</td>
    </tr>
    <tr>
      <td><strong>Squeaky joints or loose legs</strong></td>
      <td>Tighten screws or have a carpenter re-glue the joint</td>
    </tr>
    <tr>
      <td><strong>Deep cracks or warping</strong></td>
      <td>Call a carpenter early, before the damage spreads</td>
    </tr>
  </tbody>
</table>
<h2>9. Care Tips by Type of Wood</h2>
<ul>
  <li><strong>Teakwood:</strong> Naturally oily and durable. Dust regularly and apply wood oil or polish occasionally to keep the golden glow.</li>
  <li><strong>Mahogany:</strong> Prized for its smooth finish, so use polish regularly and protect it from strong sunlight.</li>
  <li><strong>Silverwood and Neem:</strong> Keep them well finished and away from moisture to avoid swelling.</li>
  <li><strong>Pine:</strong> A softwood that dents easily, so use mats and pads, and handle with care.</li>
  <li><strong>Honne, Nandi and Mathi:</strong> Strong hardwoods that do well with regular dusting and periodic polishing.</li>
</ul>
<hr />
<h2>Mistakes to Avoid When Caring for Wooden Furniture</h2>
<ol>
  <li><strong>Using too much water.</strong> Soaking clothes cause swelling and stains.</li>
  <li><strong>Using harsh chemical cleaners.</strong> They can damage the finish.</li>
  <li><strong>Placing hot items directly on the surface.</strong> This leaves permanent marks.</li>
  <li><strong>Ignoring small problems.</strong> A small crack or termite hole can become a big repair.</li>
  <li><strong>Dragging heavy furniture.</strong> It damages both legs and joints.</li>
  <li><strong>Leaving furniture in direct sun or damp corners.</strong></li>
  <li><strong>Over-polishing.</strong> Too much polish makes the surface sticky and dull.</li>
</ol>
<hr />
<h2>Frequently Asked Questions (FAQs)</h2>
<h3>Q1. How often should I polish wooden furniture?</h3>
<p>Every few months is usually enough. Over-polishing causes buildup, so polish only when the surface looks dull.</p>
<h3>Q2. Can I clean wooden furniture with water?</h3>
<p>Only with a slightly damp cloth, followed by drying right away. Never soak or leave water on wood.</p>
<h3>Q3. How do I remove water rings or stains?</h3>
<p>Light marks can often be reduced by wiping and applying a little polish. For deeper stains, a carpenter can sand and refinish the area.</p>
<h3>Q4. How do I protect wooden furniture from termites?</h3>
<p>Keep furniture off damp floors, check regularly for signs of termites, and get periodic anti-termite treatment. Using well-seasoned timber also helps.</p>
<h3>Q5. Should wooden furniture be kept in sunlight?</h3>
<p>No. Direct sunlight fades and dries the wood. Use curtains or blinds, and rotate pieces occasionally.</p>
      `.trim(),
    },
  ],

  faqs: [
    {
      id: 'faq-1',
      question: 'Do you supply timber outside Mysuru?',
      answer: 'Yes. We supply across Karnataka and to other parts of India.',
      showOnHomepage: true,
      displayOrder: 1,
      isPublished: true,
    },
    {
      id: 'faq-2',
      question: 'Do you accept bulk and wholesale orders?',
      answer: 'Yes. We supply builders, contractors and manufacturers at wholesale rates.',
      showOnHomepage: true,
      displayOrder: 2,
      isPublished: true,
    },
    {
      id: 'faq-3',
      question: 'What types of wood do you offer?',
      answer: 'We offer timber, silverwood, shuttering plywood, readyboards, teakwood, mahogany, and wooden planks. Contact us for current availability.',
      showOnHomepage: true,
      displayOrder: 3,
      isPublished: true,
    },
    {
      id: 'faq-4',
      question: 'How can I get a price quote?',
      answer: "Call us or fill in the enquiry form, and we'll respond quickly.",
      showOnHomepage: true,
      displayOrder: 4,
      isPublished: true,
    },
    {
      id: 'faq-5',
      question: 'Do you supply shuttering plywood?',
      answer: 'Yes. We deal in shuttering plywood for construction and formwork, available for both small and bulk orders.',
      showOnHomepage: false,
      displayOrder: 5,
      isPublished: true,
    },
    {
      id: 'faq-6',
      question: 'Which wood is best for furniture?',
      answer: 'Teakwood and mahogany are popular for durable, good-looking furniture. Silverwood is a lighter, budget-friendly option for everyday pieces.',
      showOnHomepage: false,
      displayOrder: 6,
      isPublished: true,
    },
    {
      id: 'faq-7',
      question: 'Which wood should I use for construction?',
      answer: 'Our timber is well suited to structural work such as beams, frames and supports. Our team can help you choose the right size and type.',
      showOnHomepage: false,
      displayOrder: 7,
      isPublished: true,
    },
    {
      id: 'faq-8',
      question: 'What is teakwood used for?',
      answer: 'Teakwood is known for strength and long life. It is commonly used for furniture, doors, windows and interiors.',
      showOnHomepage: false,
      displayOrder: 8,
      isPublished: true,
    },
    {
      id: 'faq-9',
      question: 'Are you timber suppliers in Mysuru?',
      answer: 'Yes. We are a trusted saw mill in Mysuru, supplying timber and wood to local customers since 1971.',
      showOnHomepage: false,
      displayOrder: 9,
      isPublished: true,
    },
    {
      id: 'faq-10',
      question: 'Do you deliver across Karnataka and India?',
      answer: 'Yes. We deliver within Mysuru, across Karnataka and to other parts of India. Delivery charges and time depend on location and order size.',
      showOnHomepage: false,
      displayOrder: 10,
      isPublished: true,
    },
    {
      id: 'faq-11',
      question: 'Can I visit your saw mill and see the wood before buying?',
      answer: 'Yes. You are welcome to visit us in Mysuru to see our stock and choose your wood in person.',
      showOnHomepage: false,
      displayOrder: 11,
      isPublished: true,
    },
    {
      id: 'faq-12',
      question: 'Do you supply for commercial and industrial projects?',
      answer: "Yes. We supply commercial timber suppliers' requirements and industrial wood for large projects and manufacturers.",
      showOnHomepage: false,
      displayOrder: 12,
      isPublished: true,
    },
    {
      id: 'faq-13',
      question: 'How do I place a bulk order?',
      answer: "Share your requirements by phone, WhatsApp or the enquiry form, and we'll send a quote.",
      showOnHomepage: false,
      displayOrder: 13,
      isPublished: true,
    },
  ],

  // Strictly empty until genuine customer reviews are added by the administrator
  testimonials: [],

  enquiries: [],

  seo: [
    {
      pagePath: '/timber-suppliers-mysuru/',
      seoTitle: 'Best Timber Suppliers in Mysuru | Saw Mill & Wood Industries, Karnataka',
      metaDescription: 'Trusted timber suppliers in Karnataka, since 1971. Explore quality timber, wooden planks & shuttering plywood for your project.',
      ogMediaId: 'hero-main',
      canonicalUrl: '/timber-suppliers-mysuru/',
      isProtected: true,
    },
    {
      pagePath: '/about-us/',
      seoTitle: 'About Us | Hindustan Saw Mill & Wood Industries, Mysuru',
      metaDescription: 'Trusted timber suppliers in Mysuru since 1971. Teakwood, plywood, mahogany and sawmill services for builders, carpenters and homeowners.',
      ogMediaId: 'ed-about-sawmill',
      canonicalUrl: '/about-us/',
      isProtected: true,
    },
    {
      pagePath: '/products/timber-plywood/',
      seoTitle: 'Timber, Plywood & Construction Materials in Mysuru',
      metaDescription: 'Buy teak, mahogany and neem logs, sawn planks, shuttering plywood, readyboards and scaffolding from trusted timber suppliers in Mysuru, Karnataka.',
      ogMediaId: 'timber-teakwood',
      canonicalUrl: '/products/timber-plywood/',
      isProtected: true,
    },
    {
      pagePath: '/products/timber-round-logs/',
      seoTitle: 'Teak & Timber Round Logs Suppliers in Mysuru',
      metaDescription: 'Buy teak, mahogany, pine, neem, honne and more round logs from experienced timber suppliers in Mysuru. Retail and bulk supply across Karnataka.',
      ogMediaId: 'timber-teakwood',
      canonicalUrl: '/products/timber-round-logs/',
      isProtected: true,
    },
    {
      pagePath: '/products/wooden-planks-sawn-timber/',
      seoTitle: 'Wooden Planks & Sawn Timber in Mysuru | Saw Mill',
      metaDescription: 'Teak and hardwood planks cut at our own Mysuru saw mill. Smooth, ready-to-use sawn sizes for carpenters and builders across Karnataka and India.',
      ogMediaId: 'timber-planks-stack',
      canonicalUrl: '/products/wooden-planks-sawn-timber/',
      isProtected: true,
    },
    {
      pagePath: '/products/construction-materials/',
      seoTitle: 'Shuttering sheets & Construction Materials Dealers Mysuru',
      metaDescription: 'Construction timber suppliers and dealers in Mysuru for shuttering sheets, jacks, aero span, H frame scaffolding and C clamps (shikanja). Call for bulk rates.',
      ogMediaId: 'const-h-frame',
      canonicalUrl: '/products/construction-materials/',
      isProtected: true,
    },
    {
      pagePath: '/products/shuttering-plywood/readyboards/',
      seoTitle: 'Shuttering Plywood Dealers in Mysuru | 8x4 Sheets',
      metaDescription: 'Durable, water-resistant 8x4 shuttering plywood for columns, slabs and beams. Small and bulk orders from trusted plywood dealers in Mysuru.',
      ogMediaId: 'ply-shuttering',
      canonicalUrl: '/products/shuttering-plywood/readyboards/',
      isProtected: true,
    },
    {
      pagePath: '/blog/timber-suppliers-in-mysuru-how-to-choose-right-wood',
      seoTitle: 'How to Choose the Right Timber for Your Home A Guide',
      metaDescription: 'Planning a home or renovation? Learn how to choose teak, mahogany, silverwood & more for doors, windows and furniture. Get a quote.',
      ogMediaId: 'blog-choose-timber',
      canonicalUrl: '/blog/timber-suppliers-in-mysuru-how-to-choose-right-wood',
      isProtected: true,
    },
    {
      pagePath: '/teak-vs-other-woods-best-wood-for-furniture/',
      seoTitle: 'Teak vs Other Woods: Best Wood for Furniture',
      metaDescription: 'Teak, mahogany, neem, pine or silverwood? Compare the best woods for furniture on durability, looks and price, with advice from Mysuru timber experts.',
      ogMediaId: 'blog-teak-vs-others',
      canonicalUrl: '/teak-vs-other-woods-best-wood-for-furniture/',
      isProtected: true,
    },
    {
      pagePath: '/how-to-care-for-wooden-furniture/',
      seoTitle: 'How to Care for Wooden Furniture: 9 Simple Tips',
      metaDescription: 'Learn how to clean, polish and protect wooden furniture from moisture, sunlight and termites. Simple care tips for teak, mahogany, pine and more.',
      ogMediaId: 'blog-care-furniture',
      canonicalUrl: '/how-to-care-for-wooden-furniture/',
      isProtected: true,
    },
    {
      pagePath: '/blog/',
      seoTitle: 'Timber & Wood Care Guides | Hindustan Saw Mill & Wood Industries',
      metaDescription: 'Practical guides on choosing timber, comparing teak vs other woods, and caring for wooden furniture from Mysuru timber experts since 1971.',
      ogMediaId: 'blog-choose-timber',
      canonicalUrl: '/blog/',
      isProtected: true,
    },
    {
      pagePath: '/faqs/',
      seoTitle: 'Frequently Asked Questions | Hindustan Saw Mill & Wood Industries',
      metaDescription: 'Answers to common questions about timber supply, bulk orders, teakwood, shuttering plywood and delivery across Mysuru, Karnataka and India.',
      ogMediaId: 'ed-about-sawmill',
      canonicalUrl: '/faqs/',
      isProtected: true,
    },
    {
      pagePath: '/contact-us/',
      seoTitle: 'Contact Us | Hindustan Saw Mill & Wood Industries, Mysuru',
      metaDescription: 'Get in touch with Hindustan Saw Mill & Wood Industries in Mysuru for timber enquiries, bulk quotations and expert wood guidance.',
      ogMediaId: 'ed-contact-timber',
      canonicalUrl: '/contact-us/',
      isProtected: true,
    },
    {
      pagePath: '/privacy-policy/',
      seoTitle: 'Privacy Policy | Hindustan Saw Mill & Wood Industries',
      metaDescription: 'Privacy policy for Hindustan Saw Mill & Wood Industries, Mysuru.',
      ogMediaId: 'hero-main',
      canonicalUrl: '/privacy-policy/',
      isProtected: true,
    },
  ],

  redirects: [],

  business: {
    companyName: 'Hindustan Saw Mill & Wood Industries',
    establishedYear: '1971',
    tagline: 'Rooted in Mysuru. Connecting Across India.',
    phonePrimary: '+91 79962 22900',
    phoneSecondary: '+91 79962 22902',
    email: 'hindustansawmill@gmail.com',
    whatsappNumber: '917996222900',
    address: '99 C, Near Ganesh Temple, Visveshwara Nagar, Vidyaranyapura, Mysuru, Karnataka – 570008, India.',
    openingHours: 'Mon – Sat · 9:00 AM – 7:00 PM',
    mapEmbedUrl: 'https://www.google.com/maps?q=99+C,+Near+Ganesh+Temple,+Visveshwara+Nagar,+Vidyaranyapura,+Mysuru,+Karnataka+570008,+India&output=embed',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=99+C,+Near+Ganesh+Temple,+Visveshwara+Nagar,+Vidyaranyapura,+Mysuru,+Karnataka+570008,+India',
    instagramUrl: '',
    facebookUrl: '',
  },

  appearance: {
    logoMediaId: '',
    faviconUrl: '/favicon.ico',
    defaultOgMediaId: 'hero-main',
    animationSpeed: 'balanced',
    heroPosterMediaId: 'hero-main',
    mobileHeroMediaId: 'hero-main',
    heroVideoUrl: '',
    promotionalBanner: '',
    footerNote: 'Rooted in Mysuru. Connecting Across India.',
  },

  revisions: [],
};
