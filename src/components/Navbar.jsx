import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useThemeContext } from "../context/ThemeContext";
import SideMenu from "../modal/SideMenu";
import { useDispatch, useSelector } from "react-redux";
import { GetSingleUserdata } from "../Redux/Api/userApi";
import toast from "react-hot-toast";
import { Menu } from "lucide-react";
import {
  GetAllblogs,
  Getrecentblogdata,
  GetSavedBlogdata,
  GetUserblog,
} from "../Redux/Api/blogApi";
import TopMenuForMobile from "./TopMenuForMobile";
import ProfileDropdown from "./ProfileDropdown";
import { UpdateCategoryValue } from "@/Redux/Slice/blogslice";
import { profileData } from "@/data/portfolioData";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Blog", to: "/blog" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [toggleNav, setToggleNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [opensidemenu, setsideopenmenu] = useState(false);

  const location = useLocation();
  const pathname = location.pathname;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { darkmode } = useThemeContext();

  const { singleuserstatus } = useSelector((state) => state.user);
  const {
    userblogstatus,
    getallblogstatus,
    getrecentblogstatus,
    pagevalue,
    searchvalue,
    getsaveblogstatus,
    category,
  } = useSelector((state) => state.blog);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Preserve global data fetching
  useEffect(() => {
    if (singleuserstatus === "idle" && token) {
      dispatch(GetSingleUserdata())
        .unwrap()
        .then((res) => {
          if (res && !res.success) {
            toast.error(res.msg);
            localStorage.removeItem("token");
          }
        })
        .catch(() => {});
    }

    if (getrecentblogstatus === "idle" && token) dispatch(Getrecentblogdata());
    if (userblogstatus === "idle" && token) dispatch(GetUserblog());
    if (getsaveblogstatus === "idle" && token) dispatch(GetSavedBlogdata());
  }, [
    dispatch,
    userblogstatus,
    singleuserstatus,
    getallblogstatus,
    getsaveblogstatus,
    getrecentblogstatus,
    token,
    pagevalue,
  ]);

  // Fetch blogs based on pagination, search, and category
  useEffect(() => {
    if (pagevalue !== 0) {
      const normalizedCategory =
        category === "All Blogs" || category === null ? "" : category;
      const timer = setTimeout(() => {
        dispatch(
          GetAllblogs({
            pagevalue,
            searchvalue,
            category: normalizedCategory,
          })
        );
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [dispatch, pagevalue, searchvalue, category]);

  useEffect(() => {
    if (pathname === "/") {
      dispatch(UpdateCategoryValue(null));
    }
  }, [pathname, dispatch]);

  useEffect(() => {
    const routeTitles = {
      "/": `${profileData.siteName} — ${profileData.name}`,
      "/blog": `Blog — ${profileData.siteName}`,
      "/portfolio": `Portfolio — ${profileData.name}`,
      "/about": `About — ${profileData.name}`,
      "/contact": `Contact — ${profileData.name}`,
      "/profile": `Profile — ${profileData.siteName}`,
    };
    if (routeTitles[pathname]) {
      document.title = routeTitles[pathname];
    } else if (pathname.startsWith("/category")) {
      document.title = `${category || "Blog"} — ${profileData.siteName}`;
    }
  }, [pathname, category]);

  const hiddenPaths = [
    "/admin/allblog",
    "/admin/alluser",
    "/addblog",
    "/login",
    "/signup",
  ];

  if (hiddenPaths.includes(pathname)) return null;

  return (
    <>
      <SideMenu opensidemenu={opensidemenu} setsideopenmenu={setsideopenmenu} />

      <header
        className={`${
          darkmode ? "dark" : ""
        } sticky top-0 z-50 w-full transition-all duration-200 ${
          scrolled
            ? "border-b border-border bg-background/90 backdrop-blur-md"
            : "border-b border-transparent bg-background/80 backdrop-blur-sm"
        }`}
      >
        <nav className="editorial-container flex h-16 items-center justify-between gap-4">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-baseline gap-0.5 font-serif text-xl sm:text-2xl font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
          >
            <span>{profileData.brandName}</span>
            <span className="text-brand">.</span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `relative py-1 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-foreground after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-brand"
                        : "text-muted-foreground hover:text-foreground"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            {!token ? (
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="hidden sm:inline-flex items-center justify-center rounded-lg border border-border bg-card px-4 py-1.5 text-sm font-medium text-foreground transition-all duration-200 hover:border-foreground/30 hover:bg-secondary"
              >
                Log in
              </button>
            ) : (
              <ProfileDropdown />
            )}

            <button
              type="button"
              onClick={() => setToggleNav(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-secondary md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      <TopMenuForMobile
        ToggleNav={toggleNav}
        setToggleNav={setToggleNav}
        navItems={navItems}
        token={token}
      />
    </>
  );
};

export default Navbar;
