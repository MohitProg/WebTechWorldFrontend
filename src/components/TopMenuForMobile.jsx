import React from "react";
import { NavLink, Link } from "react-router-dom";
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { X } from "lucide-react";
import { profileData } from "@/data/portfolioData";

const defaultItems = [
  { label: "Home", to: "/" },
  { label: "Blog", to: "/blog" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const TopMenuForMobile = ({
  ToggleNav,
  setToggleNav,
  navItems = defaultItems,
  token,
}) => {
  return (
    <Drawer open={ToggleNav} onOpenChange={setToggleNav}>
      <DrawerContent className="border-border bg-background text-foreground outline-none">
        <DrawerHeader className="flex flex-row items-center justify-between border-b border-border px-6 py-4 text-left">
          <DrawerTitle className="font-serif text-xl font-semibold tracking-tight">
            {profileData.brandName}
            <span className="text-brand">.</span>
          </DrawerTitle>
          <button
            type="button"
            onClick={() => setToggleNav(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </DrawerHeader>

        <nav className="px-4 py-4">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setToggleNav(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-brand-soft text-brand"
                        : "text-foreground hover:bg-secondary"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <DrawerFooter className="border-t border-border px-6 py-4">
          {token ? (
            <Link
              to="/profile"
              onClick={() => setToggleNav(false)}
              className="cmn-btn w-full"
            >
              My Profile
            </Link>
          ) : (
            <Link
              to="/login"
              onClick={() => setToggleNav(false)}
              className="cmn-btn w-full"
            >
              Log in
            </Link>
          )}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

export default TopMenuForMobile;
