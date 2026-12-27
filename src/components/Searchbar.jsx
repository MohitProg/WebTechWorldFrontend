import React, { useState } from "react";
import { Search, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { UpdateSearchvalue } from "../Redux/Slice/blogslice";

const Searchbar = ({ placeholder = "Search articles...", className = "" }) => {
  const dispatch = useDispatch();
  const globalSearch = useSelector((state) => state.blog.searchvalue);
  const [searchdata, setsearchdata] = useState(globalSearch || "");

  const handleChange = (e) => {
    const val = e.target.value;
    setsearchdata(val);
    dispatch(UpdateSearchvalue(val));
  };

  const handleClear = () => {
    setsearchdata("");
    dispatch(UpdateSearchvalue(""));
  };

  return (
    <div
      className={`relative flex w-full items-center rounded-lg border border-border bg-card transition-colors focus-within:border-foreground/40 ${className}`}
    >
      <Search className="pointer-events-none ml-3.5 h-4 w-4 shrink-0 text-muted-foreground" />
      <input
        type="text"
        value={searchdata}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full bg-transparent px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
      />
      {searchdata && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="mr-2 rounded-md p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
};

export default Searchbar;
