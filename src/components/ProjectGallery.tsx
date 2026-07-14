import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DARK, LIGHT, OL, EO } from "../app/theme";

/** Hero gallery for the project modal. Renders a single static image when there's
 *  only one, and a small crossfade carousel with arrows + dots when there are
 *  multiple screenshots — matching the modal's own easing (EO) rather than adding
 *  a new animation system. */
export function ProjectGallery({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0);
  if (images.length === 0) return null;

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + images.length) % images.length);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.img
          key={images[index]}
          src={images[index]}
          alt={`${alt} screenshot ${index + 1} of ${images.length}`}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EO }}
        />
      </AnimatePresence>

      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous screenshot"
            onClick={() => go(-1)}
            className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-full"
            style={{ backgroundColor: `${DARK}80`, backdropFilter: "blur(6px)", border: `1px solid ${LIGHT}20`, color: LIGHT }}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next screenshot"
            onClick={() => go(1)}
            className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-full"
            style={{ backgroundColor: `${DARK}80`, backdropFilter: "blur(6px)", border: `1px solid ${LIGHT}20`, color: LIGHT }}
          >
            <ChevronRight size={16} />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to screenshot ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className="h-1.5 rounded-full transition-all"
                style={{
                  width: i === index ? 18 : 6,
                  backgroundColor: i === index ? OL : `${LIGHT}50`,
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
