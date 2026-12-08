import Link from "next/link";

import { BrandContextMenu } from "@/components/brand-context-menu";
import { CommandMenu } from "@/components/command-menu";
import { LabsNav } from "@/components/labs-nav";
import { LogoMark } from "@/components/logo";
import { MainNav } from "@/components/main-nav";
import { MobileNav } from "@/components/mobile-nav";
import { NavItemGithub } from "@/components/nav-item-github";
import { SiteSettings } from "@/components/site-settings";
import { SponsorLink } from "@/components/sponsor-link";
import { ThemeCustomizer } from "@/components/theme-customizer";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { source } from "@/lib/source";

const navItems = [
  { href: ROUTES.DOCS, label: "Docs" },
  { href: ROUTES.DOCS_COMPONENTS, label: "Components" },
  { href: ROUTES.COLORS, label: "Colors" },
];

export const SiteHeader = () => (
  <header
    className="bg-background sticky top-0 z-50 w-full"
    style={{ viewTransitionName: "site-header" }}
  >
    <div className="container-wrapper 3xl:fixed:px-0 relative px-6">
      <div className="3xl:fixed:container relative flex h-(--header-height) items-center">
        <MobileNav
          items={navItems}
          tree={source.pageTree}
          className="flex lg:hidden mr-2"
        />
        <div className="flex items-center">
          <BrandContextMenu>
            <Button
              asChild
              variant="ghost"
              size="icon-sm"
              className="hover:bg-transparent focus-visible:bg-transparent dark:hover:bg-transparent"
              sound="click"
            >
              <Link href={ROUTES.HOME} transitionTypes={["nav-back"]}>
                <LogoMark className="size-5" />
                <span className="sr-only">{SITE.NAME}</span>
              </Link>
            </Button>
          </BrandContextMenu>
          <LabsNav />
        </div>
        <MainNav items={navItems} className="hidden lg:flex">
          <SponsorLink />
        </MainNav>
        <div className="ml-auto flex items-center gap-1 md:gap-2 md:flex-1 md:justify-end">
          <div className="hidden w-full flex-1 md:flex md:w-auto md:flex-none">
            <CommandMenu navItems={navItems} tree={source.pageTree} />
          </div>
          <NavItemGithub />
          <ThemeCustomizer />
          <SiteSettings />
        </div>
      </div>
    </div>
  </header>
);
