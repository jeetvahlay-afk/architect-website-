import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { CurtainMedia, DraftRule, EditorialReveal, ParallaxFrame, RevealLine } from '../MotionPrimitives.jsx';

export function ImmersiveSpacesSection() {
  return (
    <section
      aria-label="Immersive Interior Environments"
      className="bg-[#EFEBE3] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                03 · Immersive Interior Spaces
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>Spatial typologies tuned</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                to daily ritual and scale.
              </RevealLine>
            </h2>
          </div>
          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43] max-w-md lg:ml-auto leading-relaxed">
              From double-height entrance halls and sculptural staircases to quiet living rooms opening onto planted courts (illustrative interior studies).
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        {/* Environment 1: Full-Width Double-Height Living & Circulation Hall */}
        <article className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <CurtainMedia className="border border-[#231F1B]/14">
                <ParallaxFrame offset={20} className="w-full aspect-[16/10]">
                  <img
                    src={GENERATED_MEDIA.interiorTimberHall}
                    alt="Double-height living hall with exposed timber joists, limestone wall, and walnut stair paneling"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover natural-plate"
                  />
                </ParallaxFrame>
              </CurtainMedia>
            </div>
            <EditorialReveal className="lg:col-span-4 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C6B4A]">
                01 · Double-Height Living &amp; Entrance Hall
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-light text-[#231F1B]">
                Timber, Masonry &amp; Vertical Volume
              </h3>
              <p className="text-sm text-[#524B43] leading-relaxed">
                Clerestory glazing draws daylight down across rough-hewn limestone and warm limewash plaster, while full-height walnut paneling conceals corridor thresholds and storage cleanly beneath the stair flight.
              </p>
            </EditorialReveal>
          </div>
        </article>

        {/* Environment 2: Sculptural Staircases & Arrival Galleries */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-6 border-t border-[#231F1B]/12">
          <EditorialReveal className="lg:col-span-5 space-y-4 order-2 lg:order-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C6B4A]">
              02 · Sculptural Staircases &amp; Circulation
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-light text-[#231F1B]">
              Movement as Spatial Centerpiece
            </h3>
            <p className="text-sm text-[#524B43] leading-relaxed">
              Curved stone treads, brushed bronze stringers, and smoked-glass balustrades transform vertical circulation into a sculptural pause bathed in tall perimeter daylight and warm under-tread illumination.
            </p>
          </EditorialReveal>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <CurtainMedia className="border border-[#231F1B]/14">
              <img
                src={GENERATED_MEDIA.interiorSculpturalStair}
                alt="Curved double marble and brushed bronze sculptural staircase with glass balustrades and recessed tread lighting"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover natural-plate"
              />
            </CurtainMedia>
          </div>
        </article>

        {/* Environment 3: Asymmetric Split — Living Threshold & Woodland Retreat */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-6 border-t border-[#231F1B]/12 items-start">
          <article className="lg:col-span-6 space-y-4">
            <CurtainMedia className="border border-[#231F1B]/14">
              <img
                src={GENERATED_MEDIA.architectureCourtyard}
                alt="Living room with walnut cabinetry and wide sliding glass opening flush onto stone courtyard"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/10] object-cover natural-plate"
              />
            </CurtainMedia>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C6B4A]">
              03 · Living Spaces &amp; Courtyard Thresholds
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-light text-[#231F1B]">
              Continuous Indoor-Outdoor Ground Plane
            </h3>
            <p className="text-sm text-[#524B43] leading-relaxed">
              Pocketed floor-to-ceiling glazing and flush stone paving dissolve the boundary between interior timber living rooms and sheltered private courts.
            </p>
          </article>

          <article className="lg:col-span-6 space-y-4">
            <CurtainMedia delay={0.08} className="border border-[#231F1B]/14">
              <img
                src="/assets/images/image_17c35abf.webp"
                alt="Double-height dark slate lounge with hearth fire and arched woodland window"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover natural-plate"
              />
            </CurtainMedia>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C6B4A]">
              04 · Sanctuary Lounges &amp; Private Retreats
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-light text-[#231F1B]">
              Dark Slate &amp; Hearth Intimacy
            </h3>
            <p className="text-sm text-[#524B43] leading-relaxed">
              Low lounge seating, textured rugs, and honed dark stone chimney masses anchor double-height woodland volumes with quiet acoustic warmth.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
