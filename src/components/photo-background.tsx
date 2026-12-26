import Image from "next/image";
import cafeCode from "@/assets/photos/cafe-code.jpg";
import codeDesk from "@/assets/photos/code-desk.jpg";
import codeSunset from "@/assets/photos/code-sunset.jpg";
import lakeSunset from "@/assets/photos/lake-sunset.jpg";
import metricsScreen from "@/assets/photos/metrics-screen.jpg";
import nulaLeerShop from "@/assets/photos/nula-leer-shop.jpg";
import openOffice from "@/assets/photos/open-office.jpg";
import pathSunset from "@/assets/photos/path-sunset.jpg";
import savannahDashboard from "@/assets/photos/savannah-dashboard.jpg";
import stickyBoard from "@/assets/photos/sticky-board.jpg";
import studioDesk from "@/assets/photos/studio-desk.jpg";
import valleySunset from "@/assets/photos/valley-sunset.jpg";
import whiteMacbook from "@/assets/photos/white-macbook.jpg";
import whiteDesk from "@/assets/photos/white-desk.jpg";

/**
 * Photos, in natural colour, with metadata (including location) removed.
 * Page headers and calls to action use UndaNova's own photos (screens showing
 * code, desktop files or personal names are blurred). Body images are free
 * Unsplash photos: studioDesk (Lasse Jensen), whiteDesk (Andrew Neel),
 * codeDesk (Rich Tervet), stickyBoard (Paymo), metricsScreen (Stephen Dawson),
 * openOffice (Madeline Liu) and whiteMacbook (KOBU Agency, on Contact).
 * nulaLeerShop and savannahDashboard are UndaNova's own projects, framed from
 * the screenshots in public/work (sample data, no personal names).
 */
export const photos = {
  cafeCode,
  codeDesk,
  codeSunset,
  lakeSunset,
  metricsScreen,
  nulaLeerShop,
  openOffice,
  pathSunset,
  savannahDashboard,
  stickyBoard,
  studioDesk,
  valleySunset,
  whiteMacbook,
  whiteDesk,
};

/** Classes for photos shown on their own (natural colour). */
export const photoTone = "object-cover";

export type PhotoName = keyof typeof photos;

/** A photo for each service, keyed by the service slug (Services page and the Home preview). */
export const serviceImage: Record<string, { photo: PhotoName; alt: string }> = {
  "web-development": { photo: "nulaLeerShop", alt: "The Nula Leer online shop, built by UndaNova, in a browser window" },
  "custom-software": { photo: "codeDesk", alt: "A laptop showing code on a white desk beside a lamp" },
  "business-systems": { photo: "savannahDashboard", alt: "The Savannah Minimart dashboard, built by UndaNova, with sales, stock alerts and reports (sample data)" },
  "ui-ux-design": { photo: "stickyBoard", alt: "Sticky notes arranged in columns on a whiteboard" },
  "automation-integrations": { photo: "metricsScreen", alt: "A screen showing live performance metrics" },
  "digital-transformation": { photo: "openOffice", alt: "A modern open-plan office with workstations" },
};

const veils = {
  /** Behind longer text over a bright photo: mostly teal-blue, the photo just a texture. */
  deep: "bg-gradient-to-b from-navy/80 via-navy/80 to-navy/90",
  /** For white text on top: a deep teal-blue wash, darker at the bottom where text sits. */
  dark: "bg-gradient-to-b from-navy/55 via-navy/60 to-navy/80",
  /** A lighter wash where only large text sits on top. */
  medium: "bg-gradient-to-b from-navy/35 via-navy/45 to-navy/70",
  none: "",
};

type PhotoBackgroundProps = {
  photo: PhotoName;
  veil?: keyof typeof veils;
  /** Set on the first photo of a page so it loads straight away. */
  priority?: boolean;
  /** How wide the photo shows, for picking the right file size. */
  sizes?: string;
};

/** Full-bleed photo behind a section. Place inside a `relative isolate overflow-clip` element. */
export function PhotoBackground({ photo, veil = "dark", priority = false, sizes = "100vw" }: PhotoBackgroundProps) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <Image
        src={photos[photo]}
        alt=""
        fill
        sizes={sizes}
        quality={60}
        priority={priority}
        placeholder="blur"
        className={photoTone}
      />
      {veil !== "none" && <div className={`absolute inset-0 ${veils[veil]}`} />}
    </div>
  );
}
