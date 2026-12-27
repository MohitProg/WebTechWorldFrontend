import React, { memo, useEffect, useState } from "react";
import BlogItem from "../components/BlogItem";
import { useDispatch, useSelector } from "react-redux";
import { Getblogbycategory, GetblogbyId } from "../Redux/Api/blogApi";
import { Link, useLocation } from "react-router-dom";
import moment from "moment";
import DOMPurify from "dompurify";
import { marked } from "marked";
import {
  ArrowLeft,
  MessageSquare,
  Send,
  X,
} from "lucide-react";
import {
  DeleteCommentfromblog,
  GetCommentofblog,
  PostCommentonBlog,
} from "../Redux/Api/commentApi";
import toast from "react-hot-toast";
import { DeleteCommentfromState } from "../Redux/Slice/commentSlice";
import SingleLoader from "@/components/SingleLoader";

const estimateReadTime = (content = "") => {
  const words = content
    .replace(/<[^>]*>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
};

const Singleblog = () => {
  const token = localStorage.getItem("token");
  const { pathname } = useLocation();
  const blogid = pathname.split("/")[2];
  const userid = localStorage.getItem("userid");
  const dispatch = useDispatch();

  const {
    singleblogdata,
    blogsbycategory,
    singleblogtstatus,
    blogcategorystatus,
  } = useSelector((state) => state.blog);

  const { commentsdata } = useSelector((state) => state.comment);

  const [comments, setcomments] = useState({
    id: "",
    comment: "",
  });

  const handleComment = (e) => {
    if (e) e.preventDefault();
    if (token && token.length > 0) {
      if (comments?.comment?.trim().length > 0) {
        dispatch(
          PostCommentonBlog({
            id: singleblogdata?._id || blogid,
            comment: comments.comment.trim(),
          })
        )
          .unwrap()
          .then((res) => {
            if (res?.success) {
              toast.success(res.message);
              setcomments({ id: blogid, comment: "" });
            } else {
              toast.error(res?.message || "Could not post comment");
            }
          });
      } else {
        toast.error("Please write a comment before posting");
      }
    } else {
      toast.error("Please log in to leave a comment");
    }
  };

  const deleteComment = (commentid) => {
    dispatch(DeleteCommentfromblog(commentid))
      .unwrap()
      .then((res) => {
        if (res?.success) {
          toast.success(res.message);
          dispatch(DeleteCommentfromState(commentid));
        } else {
          toast.error(res?.message || "Could not delete comment");
        }
      });
  };

  useEffect(() => {
    dispatch(GetblogbyId(blogid))
      .unwrap()
      .then((res) => {
        if (res?.success) {
          setcomments((prev) => ({ ...prev, id: blogid }));
          if (res.data?.category) {
            dispatch(Getblogbycategory(res.data.category));
          }
          if (res.data?.title) {
            document.title = `${res.data.title} — WebTechWorld`;
          }
        }
      })
      .catch(() => {});

    dispatch(GetCommentofblog(blogid));
  }, [blogid, dispatch]);

  if (singleblogtstatus === "pending" || singleblogtstatus === "idle") {
    return <SingleLoader />;
  }

  if (singleblogtstatus === "rejected" || !singleblogdata?._id) {
    return (
      <div className="reading-container py-24 text-center space-y-4">
        <h1 className="font-serif text-3xl font-medium text-foreground">
          Article unavailable
        </h1>
        <p className="text-sm text-muted-foreground">
          We couldn’t load this article right now. It may have been removed or
          the server is temporarily unavailable.
        </p>
        <Link to="/blog" className="cmn-btn inline-flex">
          Back to Blog
        </Link>
      </div>
    );
  }

  const sanitizedHtml = DOMPurify.sanitize(
    marked(singleblogdata?.content || "")
  );
  const relatedPosts =
    blogsbycategory?.filter((item) => item?._id !== singleblogdata?._id) || [];

  return (
    <article className="pb-16">
      {/* Header */}
      <header className="reading-container pt-10 sm:pt-16">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-brand mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to all articles</span>
        </Link>

        {Array.isArray(singleblogdata?.category) &&
          singleblogdata.category.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {singleblogdata.category.map((tag, index) => (
                <Link
                  key={index}
                  to={`/category?value=${encodeURIComponent(tag)}`}
                  className="rounded-full bg-brand-soft px-3 py-1 font-mono text-xs font-medium text-brand transition-colors hover:bg-brand hover:text-brand-foreground"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] tracking-tight text-foreground">
          {singleblogdata?.title}
        </h1>

        {singleblogdata?.summary && (
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {singleblogdata.summary}
          </p>
        )}

        <div className="mt-8 flex items-center gap-3.5 border-y border-border py-4">
          {singleblogdata?.Author?.avatar ? (
            <img
              src={singleblogdata.Author.avatar}
              alt={singleblogdata?.Author?.name || "Author"}
              className="h-10 w-10 rounded-full object-cover border border-border"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-medium text-foreground">
              {(singleblogdata?.Author?.name || "M").charAt(0).toUpperCase()}
            </div>
          )}
          <div className="flex flex-col">
            <span className="text-sm font-medium text-foreground">
              {singleblogdata?.Author?.name || "Mohit Sharma"}
            </span>
            <span className="text-xs text-muted-foreground">
              {moment(singleblogdata?.createdAt).format("MMMM D, YYYY")} ·{" "}
              {estimateReadTime(singleblogdata?.content)}
            </span>
          </div>
        </div>
      </header>

      {/* Cover Image */}
      {singleblogdata?.file && (
        <div className="mx-auto mt-10 max-w-4xl px-5 sm:px-8">
          <div className="overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src={singleblogdata.file}
              alt={singleblogdata?.title || "Article cover"}
              className="max-h-[70vh] w-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Rich Content */}
      <div className="reading-container mt-12">
        <div
          id="rich-text-content"
          dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
        />
      </div>

      {/* Comments Section */}
      <section className="reading-container mt-16 pt-12 border-t border-border">
        <div className="flex items-center gap-2 mb-6">
          <MessageSquare className="h-5 w-5 text-brand" />
          <h2 className="font-serif text-2xl font-medium text-foreground">
            Discussion{" "}
            <span className="font-mono text-sm text-muted-foreground">
              ({commentsdata?.length || 0})
            </span>
          </h2>
        </div>

        <form onSubmit={handleComment} className="flex flex-col sm:flex-row gap-3 mb-8">
          <input
            type="text"
            value={comments?.comment}
            onChange={(e) =>
              setcomments({
                id: singleblogdata?._id,
                comment: e.target.value,
              })
            }
            placeholder={
              token
                ? "Share your thoughts on this article..."
                : "Log in to leave a comment..."
            }
            className="flex-1 rounded-lg border border-border bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
          <button
            type="submit"
            className="cmn-btn gap-2 shrink-0"
          >
            <Send className="h-4 w-4" />
            <span>Post Comment</span>
          </button>
        </form>

        {commentsdata && commentsdata.length > 0 ? (
          <div className="space-y-4">
            {commentsdata.map((item) => (
              <div
                key={item?._id}
                className="flex items-start justify-between gap-4 rounded-xl border border-border bg-card p-5"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-foreground">
                      {item?.senderId?.name || "Reader"}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {moment(item?.createdAt).format("MMM D, YYYY")}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground/85 break-words">
                    {item?.comment}
                  </p>
                </div>

                {userid && userid === item?.senderId?._id && (
                  <button
                    type="button"
                    onClick={() => deleteComment(item?._id)}
                    aria-label="Delete comment"
                    className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive shrink-0"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-card/50 py-10 text-center">
            <p className="text-sm text-muted-foreground">
              No comments yet. Be the first to start the discussion.
            </p>
          </div>
        )}
      </section>

      {/* Related Articles */}
      {blogcategorystatus !== "pending" && relatedPosts.length > 0 && (
        <section className="editorial-container mt-20 pt-12 border-t border-border">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground mb-8">
            More to read
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {relatedPosts.slice(0, 2).map((item) => (
              <BlogItem key={item._id} value={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
};

export default memo(Singleblog);
