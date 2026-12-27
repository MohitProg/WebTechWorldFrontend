import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BookOpen } from "lucide-react";
import BlogItem from "@/components/BlogItem";
import Searchbar from "@/components/Searchbar";
import Loader from "@/components/Loader";
import Filter from "@/components/Filter";
import PaginationBar from "@/components/PaginationBar";
import Reveal from "@/components/Reveal";
import { UpdatePageValue } from "@/Redux/Slice/blogslice";

const Blog = () => {
  const dispatch = useDispatch();
  const { getallblogs, totalvalue, getallblogstatus, category, pagevalue } =
    useSelector((state) => state.blog);

  const handlePagination = (value) => {
    dispatch(UpdatePageValue(value));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    document.title = "Blog — WebTechWorld";
  }, []);

  const totalPages = Math.ceil((Number(totalvalue) || 0) / 6);
  const displayCategory =
    !category || category === "All Blogs" ? "All Articles" : category;

  return (
    <div className="editorial-container py-12 sm:py-16">
      {/* Header */}
      <header className="border-b border-border pb-10">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
          Writing & Tutorials
        </p>
        <div className="mt-3 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-foreground">
              The Blog
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Practical articles on JavaScript, React, backend development, and
              lessons from building full-stack projects.
            </p>
          </div>
          <div className="w-full md:w-80">
            <Searchbar placeholder="Search articles..." />
          </div>
        </div>

        <div className="mt-8">
          <Filter />
        </div>
      </header>

      {/* Results Header */}
      <div className="mt-8 mb-6 flex items-center justify-between">
        <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground capitalize">
          {displayCategory}
          {totalvalue ? ` (${totalvalue})` : ""}
        </h2>
      </div>

      {/* Article Grid */}
      {getallblogstatus === "pending" ? (
        <Loader count={6} />
      ) : getallblogs && getallblogs.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {getallblogs.map((post, index) => (
              <Reveal key={post._id} delay={(index % 4) * 50}>
                <BlogItem value={post} />
              </Reveal>
            ))}
          </div>

          <PaginationBar
            currentPage={pagevalue || 1}
            totalPages={totalPages}
            onPageChange={handlePagination}
          />
        </>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 px-6 py-24 text-center">
          <BookOpen className="h-8 w-8 text-muted-foreground/60 mb-3" />
          <h3 className="font-serif text-xl font-medium text-foreground">
            {getallblogstatus === "rejected"
              ? "Unable to load articles right now"
              : "No articles match your filter"}
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-muted-foreground">
            {getallblogstatus === "rejected"
              ? "The backend service may be starting up or temporarily unavailable. Please try again in a moment."
              : "Try clearing your search or selecting a different category."}
          </p>
        </div>
      )}
    </div>
  );
};

export default Blog;
