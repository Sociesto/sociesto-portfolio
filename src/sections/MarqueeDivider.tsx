import { DARK, LIGHT } from "../app/theme";
import { Marquee } from "../components/primitives";

export function MarqueeDivider() {
  return (
    <div className="py-4 overflow-hidden border-t border-b"
      style={{ backgroundColor: DARK, borderColor: `${LIGHT}08`, color: `${LIGHT}35` }}>
      <Marquee items={["CRAFT", "CREATE", "CONVERT", "CONNECT"]} reverse speed={20} color={`${LIGHT}35`} />
    </div>
  );
}
