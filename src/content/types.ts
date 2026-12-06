// Home page content is a list of typed blocks: { type, props }.
// This is the same shape stored in page_translations.blocks, so moving the page to the database
// later only changes where getHomeBlocks() reads from.

export type Cta = { label: string; href: string };

export type HeroVisual = {
  illustrative: string;
  requestLabel: string;
  requestText: string;
  packagesLabel: string;
  packages: {
    title: string;
    critical?: boolean;
    chips: { label: string; kind: "capability" | "language" }[];
  }[];
  matchLabel: string;
  matchInitials: string;
  matchRole: string;
  confidenceLabel: string;
  confidence: number; // 0..1
  packageOutcomeLabel: string;
  packageOutcomeText: string;
};

export type Audience = {
  tag: string;
  title: string;
  items: string[];
  cta: Cta;
  imageUrl?: string;
  imageAlt?: string;
};

export type HeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  /** Legacy image source; also serves as a poster fallback for video slides. */
  imageUrl?: string;
  imageAlt: string;
  /** Omitted mediaType keeps existing database records working as image slides. */
  mediaType?: "image" | "video";
  videoUrl?: string;
  posterUrl?: string;
  captionsUrl?: string;
  captionsLanguage?: "en" | "fr";
  captionsLabel?: string;
  primary: Cta;
  secondary: Cta;
};

export type HomeBlock =
  | {
      type: "hero_slider";
      props: {
        slides: HeroSlide[];
        label: string;
        previousLabel: string;
        nextLabel: string;
        slideLabel: string;
        regionLabel: string;
      };
    }
  | {
      type: "hero";
      props: {
        eyebrow: string;
        title: string;
        subtitle: string;
        primary: Cta;
        secondary: Cta;
        note: string;
        visual: HeroVisual;
      };
    }
  | {
      type: "highlights";
      props: { ariaLabel: string; items: { title: string; text: string }[] };
    }
  | {
    type: "steps";
    props: {
      id: string;
      eyebrow: string;
      title: string;
      subtitle: string;
      items: { title: string; text: string }[];
    };
  }
  | {
      type: "intelligence";
      props: {
        id: string;
        eyebrow: string;
        title: string;
        subtitle: string;
        layers: { tag: string; title: string; text: string }[];
        flowTitle: string;
        flow: string[];
        statusNote: string;
        link: Cta;
      };
    }
  | {
      type: "principles";
      props: {
        id: string;
        title: string;
        subtitle: string;
        items: {
          icon: "layers" | "languages" | "shield" | "coins" | "accessibility";
          title: string;
          text: string;
        }[];
      };
    }
  | {
      type: "audiences";
      props: {
        id: string;
        eyebrow: string;
        title: string;
        subtitle: string;
        employers: Audience;
        talent: Audience;
        institutions: Audience;
      };
    }
  | {
      type: "regions";
      props: {
        eyebrow: string;
        title: string;
        subtitle: string;
        items: {
          kicker: string;
          title: string;
          text: string;
          imageUrl: string;
          imageAlt: string;
        }[];
        contextTitle: string;
        contextText: string;
        contextLinks: { label: string; href: string }[];
      };
    }
  | {
      type: "languages";
      props: {
        id: string;
        title: string;
        subtitle: string;
        live: string[];
        liveLabel: string;
        soonLabel: string;
        soon: string[];
      };
    }
  | {
      type: "journal";
      props: {
        id: string;
        eyebrow: string;
        title: string;
        subtitle: string;
        items: {
          slug: string;
          href: string;
          category: string;
          title: string;
          excerpt: string;
        }[];
        link: Cta;
        readLabel: string;
        previewNote: string;
      };
    }
  | {
      type: "faq";
      props: { id: string; title: string; items: { q: string; a: string }[] };
    }
  | {
      type: "cta";
      props: { title: string; text: string; primary: Cta; secondary: Cta };
    };
