import React, { memo, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowUpRight,
  Bookmark,
  Heart,
  Pencil,
  Trash2,
} from "lucide-react";
import {
  AddSavedBlogdata,
  DeleteBlog,
  Likeandisliketheblog,
  Updaterecentblogdata,
} from "../Redux/Api/blogApi";
import {
  DeleteBlogtoState,
  DeleteStateofRecentblogdata,
  UpdateStateofrecentblogdata,
} from "../Redux/Slice/blogslice";
import toast from "react-hot-toast";

const estimateReadTime = (value) => {
  const text = `${value?.summary || ""} ${value?.content || ""}`.replace(
    /<[^>]*>/g,
    " "
  );
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
};

const BlogItem = ({ value, variant = "grid", showOwnerActions = false }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userid = localStorage.getItem("userid");
  const token = localStorage.getItem("token");
  const { savedblogdata } = useSelector((state) => state.blog);

  const [bookmark, setbookmark] = useState(false);
  const [like, setlike] = useState({ like: false, count: 0 });

  const handleRecentBlogData = (blog) => {
    if (token) {
      dispatch(Updaterecentblogdata(blog?._id))
        .unwrap()
        .then((res) => {
          if (res?.success) {
            dispatch(UpdateStateofrecentblogdata(blog));
          }
        })
        .catch(() => {});
    }
  };

  const deleteUserBlog = (blog) => {
    const confirmed = window.confirm("Do you want to delete this article?");
    if (!confirmed) return;

    dispatch(DeleteBlog(blog?._id))
      .unwrap()
      .then((res) => {
        if (res?.success) {
          toast.success(res.message);
          dispatch(DeleteStateofRecentblogdata(blog?._id));
          dispatch(DeleteBlogtoState(blog?._id));
        } else {
          toast.error(res?.message || "Could not delete blog");
        }
      });
  };

  const handleSavedBlog = (blogdata) => {
    if (token && token.length > 0) {
      dispatch(AddSavedBlogdata(blogdata?._id))
        .unwrap()
        .then((res) => {
          if (res?.success) {
            toast.success(res.message);
            setbookmark(res.message === "Blog saved successfully");
          } else {
            toast.error(res?.message || "Could not update bookmark");
          }
        });
    } else {
      toast.error("Please log in to bookmark articles");
    }
  };

  const handleReaction = (blogid) => {
    if (token && token.length > 0) {
      dispatch(Likeandisliketheblog(blogid))
        .unwrap()
        .then((res) => {
          if (res?.success) {
            const likecount = res?.data?.likes?.length ?? like.count;
            setlike((prev) => ({ count: likecount, like: !prev.like }));
            toast.success(res.message);
          } else {
            toast.error(res?.message || "Could not update reaction");
          }
        });
    } else {
      toast.error("Please log in to like articles");
    }
  };

  const handleUpdateBlog = (blogid) => {
    navigate(`/updateblog/${blogid}`);
  };

  useEffect(() => {
    if (savedblogdata && savedblogdata.length > 0) {
      const isBookmarked = savedblogdata.some(
        (blog) => blog?._id === value?._id
      );
      setbookmark(isBookmarked);
    }
  }, [savedblogdata, value?._id]);

  useEffect(() => {
    setlike({
      like: Boolean(userid && value?.likes?.includes(userid)),
      count: value?.likes?.length || 0,
    });
  }, [value?.likes, userid]);

  const categories = Array.isArray(value?.category) ? value.category : [];
  const isOwner =
    Boolean(token && token.length > 0) &&
    (showOwnerActions || (userid && value?.Author?._id === userid));

  const isFeatured = variant === "featured";

  return (
    <article
      className={`group flex h-full overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-foreground/25 hover:-translate-y-0.5 ${
        isFeatured ? "flex-col md:flex-row" : "flex-col"
      }`}
    >
      <Link
        to={`/blog/${value?._id}`}
        onClick={() => handleRecentBlogData(value)}
        className={`relative block overflow-hidden bg-muted ${
          isFeatured
            ? "aspect-[16/10] w-full md:aspect-auto md:w-[48%] shrink-0"
            : "aspect-[16/10] w-full"
        }`}
      >
        {value?.file ? (
          <img
            src={value.file}
            alt={value?.title || "Article thumbnail"}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-secondary text-muted-foreground font-serif italic">
            WebTech.
          </div>
        )}
      </Link>

      <div
        className={`flex flex-1 flex-col ${
          isFeatured ? "p-6 sm:p-8 justify-between" : "p-5 sm:p-6"
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            {categories.slice(0, 2).map((cat, idx) => (
              <Link
                key={idx}
                to={`/category?value=${encodeURIComponent(cat)}`}
                className="rounded-full bg-brand-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand transition-colors hover:bg-brand hover:text-brand-foreground"
              >
                {cat}
              </Link>
            ))}
            <span className="text-border">•</span>
            <span>{moment(value?.createdAt).format("MMM D, YYYY")}</span>
            <span className="hidden sm:inline text-border">•</span>
            <span className="hidden sm:inline">{estimateReadTime(value)}</span>
          </div>

          <Link
            to={`/blog/${value?._id}`}
            onClick={() => handleRecentBlogData(value)}
            className="block mt-3"
          >
            <h3
              className={`font-serif font-medium tracking-tight text-foreground transition-colors group-hover:text-brand ${
                isFeatured
                  ? "text-2xl sm:text-3xl leading-snug"
                  : "text-xl sm:text-[1.35rem] leading-snug line-clamp-2"
              }`}
            >
              {value?.title}
            </h3>
          </Link>

          <p
            className={`mt-2.5 text-sm leading-relaxed text-muted-foreground ${
              isFeatured ? "line-clamp-3 sm:text-[0.95rem]" : "line-clamp-2"
            }`}
          >
            {value?.summary}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex items-center gap-2.5 min-w-0">
            {value?.Author?.avatar ? (
              <img
                src={value.Author.avatar}
                alt={value?.Author?.name || "Author"}
                className="h-7 w-7 rounded-full object-cover border border-border shrink-0"
              />
            ) : (
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-[11px] font-medium text-secondary-foreground">
                {(value?.Author?.name || "M").charAt(0).toUpperCase()}
              </div>
            )}
            <span className="truncate text-xs font-medium text-foreground">
              {value?.Author?.name || "Mohit Sharma"}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleReaction(value?._id)}
              aria-label={like?.like ? "Unlike article" : "Like article"}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs transition-colors ${
                like?.like
                  ? "text-rose-600 bg-rose-50"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${like?.like ? "fill-current" : ""}`}
              />
              <span>{like?.count || 0}</span>
            </button>

            <button
              type="button"
              onClick={() => handleSavedBlog(value)}
              aria-label={bookmark ? "Remove bookmark" : "Bookmark article"}
              className={`inline-flex items-center justify-center rounded-md p-1.5 transition-colors ${
                bookmark
                  ? "text-brand bg-brand-soft"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${bookmark ? "fill-current" : ""}`}
              />
            </button>

            {isOwner && (
              <>
                <button
                  type="button"
                  onClick={() => handleUpdateBlog(value?._id)}
                  aria-label="Edit article"
                  className="inline-flex items-center justify-center rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteUserBlog(value)}
                  aria-label="Delete article"
                  className="inline-flex items-center justify-center rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </>
            )}

            <Link
              to={`/blog/${value?._id}`}
              onClick={() => handleRecentBlogData(value)}
              aria-label="Read article"
              className="inline-flex items-center justify-center rounded-md p-1.5 text-foreground transition-colors hover:bg-secondary hover:text-brand"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default memo(BlogItem);
