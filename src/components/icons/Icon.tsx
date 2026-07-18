import { ICON_VIEWBOX } from "./IconDefs";

export type IconName =
  | "almond"
  | "walnut"
  | "apricot"
  | "fig"
  | "date"
  | "berry"
  | "honey"
  | "saffron"
  | "chilli"
  | "powder"
  | "chinar";

const SYMBOL_ID: Record<IconName, string> = {
  almond: "fr-almond",
  walnut: "fr-walnut",
  apricot: "fr-apricot",
  fig: "fr-fig",
  date: "fr-date",
  berry: "fr-berry",
  honey: "fr-honey",
  saffron: "fr-saffron",
  chilli: "fr-chilli",
  powder: "fr-powder",
  chinar: "lf-chinar",
};

export default function Icon({
  name,
  className,
  style,
}: {
  name: IconName;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox={ICON_VIEWBOX[name]}
      className={className}
      style={{ overflow: "visible", ...style }}
      aria-hidden="true"
    >
      <use href={`#${SYMBOL_ID[name]}`} />
    </svg>
  );
}
