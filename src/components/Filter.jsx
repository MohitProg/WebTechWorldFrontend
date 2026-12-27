import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  UpdateCategoryValue,
  UpdatePageValue,
} from "@/Redux/Slice/blogslice";

const categories = [
  { label: "All Articles", value: "All Blogs" },
  { label: "Programming", value: "programming" },
  { label: "Tech", value: "tech" },
  { label: "News", value: "news" },
  { label: "Mobile", value: "mobile" },
  { label: "Computer", value: "computer" },
  { label: "Web Development", value: "Web Development" },
  { label: "Personal Project", value: "Personal Project" },
];

const Filter = () => {
  const dispatch = useDispatch();
  const activeCategory = useSelector((state) => state.blog.category);

  const handleSelect = (val) => {
    dispatch(UpdateCategoryValue(val));
    dispatch(UpdatePageValue(1));
  };

  return (
    <div
      role="tablist"
      aria-label="Filter articles by category"
      className="flex flex-wrap items-center gap-2"
    >
      {categories.map((cat) => {
        const isActive =
          (cat.value === "All Blogs" &&
            (!activeCategory || activeCategory === "All Blogs")) ||
          activeCategory?.toLowerCase() === cat.value.toLowerCase();

        return (
          <button
            key={cat.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => handleSelect(cat.value)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
              isActive
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
            }`}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
};

export default Filter;
