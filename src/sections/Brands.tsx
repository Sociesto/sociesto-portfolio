import { O, CREAM, DARK, LIGHT, FD } from "../app/theme";
import { BRANDS } from "../app/constants";
import { CurtainReveal, GridTex, Parallax, Blob, FadeUp, ClipReveal, Marquee, Label } from "../components/primitives";

export function Brands() {
  return (
    <section id="brands" className="relative overflow-hidden" style={{ backgroundColor: CREAM }}>
      <CurtainReveal color={DARK} />
      <GridTex />
      <Parallax strength={40} className="absolute -bottom-20 -right-20 w-80 h-80">
        <Blob className="inset-0 w-full h-full" fill={O} opacity={0.07} />
      </Parallax>
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 pt-24 pb-16">
        <FadeUp className="mb-14">
          <Label n="04" text="Trusted By" />
          <ClipReveal>
            <h2 className="font-black leading-none tracking-tighter"
              style={{ fontFamily: FD, fontSize: "clamp(48px,9vw,120px)", color: DARK }}>
              BRANDS <span style={{ color: O }}>WE&apos;VE</span><br />WORKED WITH.
            </h2>
          </ClipReveal>
        </FadeUp>
      </div>
      <div className="border-t border-b overflow-hidden" style={{ borderColor: `${DARK}10` }}>
        {BRANDS.map((row, ri) => (
          <div key={ri} className="py-3.5 border-b last:border-0 overflow-hidden"
            style={{ borderColor: `${DARK}08`, backgroundColor: ri === 1 ? O : "transparent" }}>
            <Marquee items={row} reverse={ri % 2 !== 0} speed={ri === 1 ? 18 : 26}
              color={ri === 1 ? LIGHT : `${DARK}70`} />
          </div>
        ))}
      </div>
      <div className="py-10" />
    </section>
  );
}
