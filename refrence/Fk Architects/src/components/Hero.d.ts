import type { ComponentType } from "react";

export interface HeroProps {
  dayImage?: string;
  nightImage?: string;
  facadeImage?: string;
  bandImage?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  bandTitle?: string;
  bandKicker?: string;
  scrollLabel?: string;
  ctaLabel?: string;
  ctaTargetId?: string;
  onCtaClick?: () => void;
  isPageHero?: boolean;
}

declare const Hero: ComponentType<HeroProps>;
export default Hero;
