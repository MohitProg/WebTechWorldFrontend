import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import BlogItem from "@/components/BlogItem";
import Loader from "@/components/Loader";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import PaginationBar from "@/components/PaginationBar";
import Searchbar from "@/components/Searchbar";
import { UpdateCategoryValue, UpdatePageValue } from "@/Redux/Slice/blogslice";
import {
  blogTopics,
  journeyHighlights,
  profileData,
} from "@/data/portfolioData";

const Home = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const queryvalue = params.get("value");

  const { getallblogs, totalvalue, getallblogstatus, category, pagevalue } =
    useSelector((state) => state.blog);

  const handlePagination = (value) => {
    dispatch(UpdatePageValue(value));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (queryvalue !== null && queryvalue !== undefined) {
      dispatch(UpdateCategoryValue(queryvalue));
      dispatch(UpdatePageValue(1));
    }
  }, [queryvalue, dispatch]);

  const isCategoryFiltered = Boolean(queryvalue);
  const featuredPost = !isCategoryFiltered && getallblogs?.length > 0 ? getallblogs[0] : null;
  const remainingPosts =
    !isCategoryFiltered && getallblogs?.length > 1
      ? getallblogs.slice(1, 5)
      : isCategoryFiltered
      ? getallblogs || []
      : [];
  const totalPages = Math.ceil((Number(totalvalue) || 0) / 6);

  return (
    <div className="w-full">
      {/* Hero Section */}
      {!isCategoryFiltered ? (
        <section className="editorial-container pt-14 pb-16 sm:pt-24 sm:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
                Personal Blog & Developer Notes
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-medium leading-[1.08] tracking-tight text-foreground">
                Thoughts on code, web craft, and{" "}
                <span className="italic text-brand">building</span> across the
                stack.
              </h1>
              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground">
                {profileData.shortBio}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link to="/blog" className="cmn-btn gap-2">
                  <span>Read Articles</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-all duration-200 hover:border-foreground/30 hover:bg-secondary"
                >
                  <span>View Portfolio</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex justify-start lg:col-span-4 lg:justify-end">
              <div className="w-full max-w-[260px] sm:max-w-[290px] lg:max-w-[300px] overflow-hidden rounded-2xl border border-border bg-card p-3">
                <div className="aspect-square w-full overflow-hidden rounded-xl bg-muted">
                  <img
                    src={profileData.homeAvatar}
                    alt={profileData.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
                <div className="px-1 pt-4 pb-1">
                  <p className="font-serif text-lg font-medium text-foreground">
                    {profileData.name}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground mt-0.5">
                    {profileData.role} · {profileData.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="editorial-container pt-12 pb-8 sm:pt-16">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-6">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand">
                Filtered Topic
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-foreground capitalize">
                {category || queryvalue}
              </h1>
            </div>
            <div className="w-full sm:w-72">
              <Searchbar placeholder="Search in articles..." />
            </div>
          </div>
          <div className="mt-4">
            <Link
              to="/blog"
              className="text-sm text-muted-foreground hover:text-brand transition-colors"
            >
              ← Browse all articles
            </Link>
          </div>
        </section>
      )}

      {/* Featured & Latest Blog Posts */}
      <section className="editorial-container py-12 sm:py-16">
        {!isCategoryFiltered && (
          <Reveal>
            <SectionHeader
              eyebrow="Latest Writing"
              title="Featured & recent articles"
              description="Tutorials, practical notes, and reflections on modern web development."
              actionLabel="All articles"
              actionTo="/blog"
            />
          </Reveal>
        )}

        {getallblogstatus === "pending" ? (
          <Loader count={isCategoryFiltered ? 4 : 3} />
        ) : getallblogs && getallblogs.length > 0 ? (
          <div className="space-y-8">
            {featuredPost && (
              <Reveal>
                <BlogItem value={featuredPost} variant="featured" />
              </Reveal>
            )}

            {remainingPosts.length > 0 && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {remainingPosts.map((post, index) => (
                  <Reveal key={post._id} delay={index * 60}>
                    <BlogItem value={post} />
                  </Reveal>
                ))}
              </div>
            )}

            {isCategoryFiltered && totalPages > 1 && (
              <PaginationBar
                currentPage={pagevalue || 1}
                totalPages={totalPages}
                onPageChange={handlePagination}
              />
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 px-6 py-20 text-center">
            <BookOpen className="h-8 w-8 text-muted-foreground/60 mb-3" />
            <h3 className="font-serif text-xl font-medium text-foreground">
              {getallblogstatus === "rejected"
                ? "Unable to load articles right now"
                : "No articles found"}
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-muted-foreground">
              {getallblogstatus === "rejected"
                ? "The blog server may be waking up or temporarily unreachable. Please try refreshing in a moment."
                : "Check back soon for new posts, or explore other topics and projects in the meantime."}
            </p>
            <div className="mt-5 flex items-center gap-3">
              {isCategoryFiltered && (
                <Link
                  to="/blog"
                  className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                >
                  View all articles
                </Link>
              )}
              <Link to="/portfolio" className="cmn-btn py-2 px-4">
                Explore Portfolio
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Categories / Topics Section */}
      {!isCategoryFiltered && (
        <>
          <section className="editorial-container py-14 sm:py-20">
            <Reveal>
              <SectionHeader
                eyebrow="Topics"
                title="Explore by category"
                description="Browse articles organized around the technologies and ideas I write about most."
              />
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {blogTopics.map((topic, index) => (
                <Reveal key={topic.value} delay={index * 50}>
                  <Link
                    to={`/category?value=${encodeURIComponent(topic.value)}`}
                    className="group flex h-full flex-col justify-between rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-foreground/25 hover:-translate-y-0.5"
                  >
                    <div>
                      <h3 className="font-serif text-xl font-medium text-foreground group-hover:text-brand transition-colors">
                        {topic.label}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        {topic.description}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground group-hover:text-brand transition-colors">
                      Browse
                      <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Development Journey Section */}
          <section className="editorial-container py-14 sm:py-20">
            <Reveal>
              <SectionHeader
                eyebrow="Development Journey"
                title="How I got here"
                description="A steady path of self-learning, building real products, and documenting what works along the way."
                actionLabel="More about me"
                actionTo="/about"
              />
            </Reveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {journeyHighlights.map((item, index) => (
                <Reveal key={item.step} delay={index * 70}>
                  <div className="flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-foreground/20">
                    <span className="font-mono text-xs text-brand">
                      {item.step}
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-medium tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Portfolio Call-to-Action */}
          <section className="editorial-container py-10 sm:py-16">
            <Reveal>
              <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-border bg-card p-8 sm:p-12 md:flex-row md:items-center">
                <div className="max-w-xl space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand">
                    Portfolio
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
                    Interested in my development work?
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                    Explore my projects, technical stack, experience at Optimize
                    Innovation and iDESIGN.market, and how to get in touch.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link to="/portfolio" className="cmn-btn gap-2">
                    <span>Explore Portfolio</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                  >
                    Get in touch
                  </Link>
                </div>
              </div>
            </Reveal>
          </section>
        </>
      )}
    </div>
  );
};

export default Home;
