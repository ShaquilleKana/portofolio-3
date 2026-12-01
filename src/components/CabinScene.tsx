import ChalkboardPortfolio from "@/components/ChalkboardPortfolio";
import WoodenDesk from "@/components/WoodenDesk";

/**
 * Two snap points share one continuous, proportionally scaled cabin image.
 * Camera tuning lives in globals.css as --camera-start, --camera-end,
 * --camera-distance, and --background-scale.
 */
export default function CabinScene() {
  return (
    <main className="cabin-scene" aria-label="Portfolio cabin scene">
      <div className="cabin-scene__image" aria-hidden="true" />
      <section
        className="cabin-scene__section--top cabin-scene__section--chalkboard"
        aria-label="Chalkboard area"
      >
        <ChalkboardPortfolio />
      </section>
      <section
        className="cabin-scene__section--bottom cabin-scene__section--desk"
        aria-label="Wooden desk area"
      ><WoodenDesk /></section>
    </main>
  );
}

