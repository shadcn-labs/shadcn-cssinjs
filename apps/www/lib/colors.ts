import { colors } from "@/lib/registry-colors";

interface ColorItem {
  name: string;
  id: string;
  scale: number;
  className: string;
  hex: string;
  rgb: string;
  hsl: string;
  foreground: string;
  oklch: string;
  var: string;
}

export interface ColorPalette {
  name: string;
  colors: ColorItem[];
}

const toLinear = (value: number): number => {
  const channel = value / 255;

  return channel <= 0.040_45
    ? channel / 12.92
    : ((channel + 0.055) / 1.055) ** 2.4;
};

export const getForegroundFromBackground = (rgb: string): string => {
  const values = rgb
    .match(/[\d.]+/g)
    ?.slice(0, 3)
    .map(Number);

  if (!values || values.length !== 3) {
    return "#000";
  }

  const [r, g, b] = values;
  const luminance =
    0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

  return luminance > 0.179 ? "#000" : "#fff";
};

export const getColors = (): ColorPalette[] =>
  Object.entries(colors)
    .map(([name, color]) => {
      if (!Array.isArray(color)) {
        return null;
      }

      return {
        colors: color.map((item) => {
          const rgb = item.rgb
            .replace(/^rgb\((.*)\)$/, "$1")
            .replaceAll(",", " ");

          const hsl = item.hsl
            .replace(/^hsl\((.*)\)$/, "$1")
            .replaceAll(",", " ");

          return {
            ...item,
            className: `bg-${name}-${item.scale}`,
            foreground: getForegroundFromBackground(rgb),
            hsl,
            id: `${name}-${item.scale}`,
            name,
            rgb,
            var: `--color-${name}-${item.scale}`,
          };
        }),
        name,
      };
    })
    .filter((palette): palette is ColorPalette => palette !== null);

export type Color = ReturnType<typeof getColors>[number]["colors"][number];

export const getColorFormat = (color: Color) => ({
  className: color.className,
  hex: color.hex,
  hsl: `hsl(${color.hsl})`,
  rgb: `rgb(${color.rgb})`,
  var: `var(${color.var})`,
});

export type ColorFormat = keyof ReturnType<typeof getColorFormat>;
