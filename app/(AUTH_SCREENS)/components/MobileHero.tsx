import Image from "next/image";

/**
 * Mobile/tablet auth hero: a dashboard preview tucked behind the form sheet.
 *
 * The preview is sized from the hero height (not the viewport width), so the
 * same slice of the dashboard — header, greeting and KPI cards — is visible on
 * both phones and tablets. It is anchored 15% from the left, scaled up and
 * cropped by the right edge, matching the reference composition.
 */
const MobileHero = () => {
  return (
    <div
      aria-hidden="true"
      className="relative h-[clamp(10.5rem,33dvh,24rem)] w-full shrink-0 overflow-hidden bg-linear-to-b from-[#130E41] to-[#4E4891] lg:hidden"
    >
      <div className="absolute top-[35%] -right-[50%] h-[140%] scale-[120%] overflow-hidden rounded-tl-[18px] ring-1 ring-white/10 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.5)]">
        <Image
          src="/assets/dashboard.jpg"
          alt=""
          width={2048}
          height={1489}
          priority
          sizes="(max-width: 640px) 768px, 1024px"
          className="h-full w-auto max-w-none"
        />
      </div>
    </div>
  );
};

export default MobileHero;
