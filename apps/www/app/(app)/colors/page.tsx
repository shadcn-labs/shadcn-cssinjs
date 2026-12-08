"use client";

import * as stylex from "@stylexjs/stylex";
import { useState } from "react";

import { getColorFormat, getColors } from "@/lib/colors";
import type { ColorFormat } from "@/lib/colors";

const formatOptions: { value: ColorFormat; label: string }[] = [
  { label: "HEX", value: "hex" },
  { label: "RGB", value: "rgb" },
  { label: "HSL", value: "hsl" },
  { label: "CSS Variable", value: "var" },
  { label: "Tailwind Class", value: "className" },
];

const styles = stylex.create({
  card: {
    backgroundColor: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: "10px",
    overflow: "hidden",
  },
  cardContent: {
    padding: "10px",
  },
  controls: {
    alignItems: "center",
    display: "flex",
    flexWrap: "wrap",
    gap: "16px",
    justifyContent: "space-between",
    marginBottom: "32px",
  },
  copyButton: {
    ":hover": {
      backgroundColor: "var(--muted)",
    },
    backgroundColor: "transparent",
    border: "1px solid var(--border)",
    borderRadius: "6px",
    color: "var(--foreground)",
    cursor: "pointer",
    fontSize: "12px",
    marginTop: "9px",
    padding: "7px",
    width: "100%",
  },
  description: {
    color: "var(--muted-foreground)",
    fontSize: "16px",
    lineHeight: 1.7,
    marginInline: "auto",
    maxWidth: "650px",
  },
  grid: {
    display: "grid",
    gap: "12px",
    gridTemplateColumns: "repeat(auto-fill, minmax(145px, 1fr))",
  },
  header: {
    marginBottom: "48px",
    textAlign: "center",
  },
  nav: {
    display: "flex",
    gap: "8px",
    overflowX: "auto",
    paddingBlock: "12px",
    scrollbarWidth: "thin",
  },
  navLink: {
    ":hover": {
      backgroundColor: "var(--muted)",
      color: "var(--foreground)",
    },
    border: "1px solid var(--border)",
    borderRadius: "8px",
    color: "var(--muted-foreground)",
    fontSize: "13px",
    padding: "7px 12px",
    textDecoration: "none",
    whiteSpace: "nowrap",
  },
  page: {
    marginInline: "auto",
    maxWidth: "1440px",
    padding: "48px 24px",
    width: "100%",
  },
  palette: {
    marginBottom: "48px",
    scrollMarginTop: "110px",
  },
  paletteTitle: {
    fontSize: "20px",
    fontWeight: 600,
    marginBottom: "16px",
    textTransform: "capitalize",
  },
  select: {
    backgroundColor: "var(--background)",
    border: "1px solid var(--border)",
    borderRadius: "8px",
    color: "var(--foreground)",
    fontSize: "14px",
    minWidth: "160px",
    padding: "10px 14px",
  },
  shade: {
    color: "var(--muted-foreground)",
    fontSize: "12px",
    marginBottom: "7px",
  },
  swatch: {
    alignItems: "center",
    display: "flex",
    fontSize: "13px",
    fontWeight: 600,
    height: "88px",
    justifyContent: "center",
  },
  title: {
    fontSize: "clamp(2rem, 5vw, 3.5rem)",
    fontWeight: 700,
    letterSpacing: "-0.04em",
    marginBottom: "16px",
  },
  value: {
    fontFamily: "monospace",
    fontSize: "12px",
    minHeight: "30px",
    overflowWrap: "anywhere",
  },
});

export default function ColorsPage() {
  const palettes = getColors();
  const [format, setFormat] = useState<ColorFormat>("hex");
  const [copied, setCopied] = useState("");

  const copyColor = async (value: string, id: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
    } catch {
      setCopied("");
    }
  };

  return (
    <main {...stylex.props(styles.page)}>
      <header {...stylex.props(styles.header)}>
        <h1 {...stylex.props(styles.title)}>Tailwind Colors in Every Format</h1>
        <p {...stylex.props(styles.description)}>
          Explore the complete color palette with HEX, RGB, HSL, CSS variables
          and Tailwind classes. Select a format and copy any color with one
          click.
        </p>
      </header>

      <div {...stylex.props(styles.controls)}>
        <nav aria-label="Color palettes" {...stylex.props(styles.nav)}>
          {palettes.map((palette) => (
            <a
              key={palette.name}
              href={`#${palette.name}`}
              {...stylex.props(styles.navLink)}
            >
              {palette.name}
            </a>
          ))}
        </nav>

        <label>
          <span className="sr-only">Color format</span>
          <select
            value={format}
            onChange={(event) => setFormat(event.target.value as ColorFormat)}
            {...stylex.props(styles.select)}
          >
            {formatOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {palettes.map((palette) => (
        <section
          key={palette.name}
          id={palette.name}
          {...stylex.props(styles.palette)}
        >
          <h2 {...stylex.props(styles.paletteTitle)}>{palette.name}</h2>

          <div {...stylex.props(styles.grid)}>
            {palette.colors.map((color) => {
              const formats = getColorFormat(color);
              const value = formats[format];
              const id = `${color.id}-${format}`;

              return (
                <article key={color.id} {...stylex.props(styles.card)}>
                  <div
                    {...stylex.props(styles.swatch)}
                    style={{
                      backgroundColor: color.hex,
                      color: color.foreground,
                    }}
                  >
                    {color.scale}
                  </div>

                  <div {...stylex.props(styles.cardContent)}>
                    <p {...stylex.props(styles.shade)}>Shade {color.scale}</p>

                    <p {...stylex.props(styles.value)}>{value}</p>

                    <button
                      type="button"
                      {...stylex.props(styles.copyButton)}
                      onClick={() => copyColor(value, id)}
                    >
                      {copied === id ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
