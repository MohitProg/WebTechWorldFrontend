import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import DOMPurify from "dompurify";
import { marked } from "marked";
import toast from "react-hot-toast";
import { ClipLoader } from "react-spinners";
import {
  ArrowLeft,
  Eye,
  Image as ImageIcon,
  PenLine,
  Plus,
  Send,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import TextEdito from "../components/TextEdito";
import SingleLoader from "@/components/SingleLoader";
import { AddBlog, GetblogbyId, UpdateUserBlog } from "../Redux/Api/blogApi";
import {
  AddBlogstoState,
  updateStateofUserblogAfterUpdateblog,
} from "../Redux/Slice/blogslice";

const suggestedTags = [
  "programming",
  "tech",
  "Web Development",
  "React",
  "Node.js",
  "JavaScript",
  "Personal Project",
  "news",
];

const emptyBlogState = {
  category: [],
  title: "",
  summary: "",
  content: "",
  file: "",
};

const stripHtml = (html = "") => html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

const Addblog = () => {
  const imageRef = useRef(null);
  const editorRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  const segments = location.pathname.split("/");
  const isEditMode = segments[1] === "updateblog" && Boolean(segments[2]);
  const updateblogid = isEditMode ? segments[2] : null;

  const singleblogdata = useSelector((state) => state.blog.singleblogdata);
  const postblogstatus = useSelector((state) => state.blog.postblogstatus);
  const updateblogstatus = useSelector((state) => state.blog.updateblogstatus);
  const singleblogtstatus = useSelector((state) => state.blog.singleblogtstatus);

  const [blogdata, setblogdata] = useState(emptyBlogState);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [inputTagValue, setInputTagValue] = useState("");
  const [mode, setMode] = useState("write"); // "write" | "preview"
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState({});

  const isSubmitting =
    postblogstatus === "pending" || updateblogstatus === "pending";

  // Set page title and reset state when switching between create & edit
  useEffect(() => {
    if (isEditMode && updateblogid) {
      document.title = "Edit Article — WebTechWorld";
      dispatch(GetblogbyId(updateblogid)).unwrap().catch(() => {});
    } else {
      document.title = "Write Article — WebTechWorld";
      setblogdata(emptyBlogState);
      setSelectedFile(null);
      setPreviewUrl("");
      setErrors({});
      setMode("write");
    }
  }, [dispatch, isEditMode, updateblogid]);

  // Populate fields when editing an existing article
  useEffect(() => {
    if (isEditMode && updateblogid && singleblogdata?._id === updateblogid) {
      const normalizedCategories = Array.isArray(singleblogdata?.category)
        ? singleblogdata.category
        : typeof singleblogdata?.category === "string" &&
          singleblogdata.category.trim().length > 0
        ? singleblogdata.category
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [];

      const initialContent = singleblogdata?.content || "";
      setblogdata({
        title: singleblogdata?.title || "",
        category: normalizedCategories,
        content: initialContent,
        summary: singleblogdata?.summary || "",
        file: singleblogdata?.file || "",
      });
      setSelectedFile(null);
    }
  }, [singleblogdata, isEditMode, updateblogid]);

  // Memory-safe object URL for newly picked thumbnail image
  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl(typeof blogdata.file === "string" ? blogdata.file : "");
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile, blogdata.file]);

  // Word count & read time
  const { wordCount, readTime } = useMemo(() => {
    const plainText = stripHtml(blogdata.content);
    const words = plainText ? plainText.split(/\s+/).length : 0;
    return {
      wordCount: words,
      readTime: Math.max(1, Math.ceil(words / 200)),
    };
  }, [blogdata.content]);

  const previewHtml = useMemo(() => {
    if (mode !== "preview") return "";
    return DOMPurify.sanitize(marked(blogdata.content || ""));
  }, [mode, blogdata.content]);

  const handleFilePicked = useCallback((file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }
    setSelectedFile(file);
    setblogdata((prev) => ({ ...prev, file }));
    setErrors((prev) => ({ ...prev, file: "" }));
  }, []);

  const handleRemoveImage = () => {
    setSelectedFile(null);
    setPreviewUrl("");
    setblogdata((prev) => ({ ...prev, file: "" }));
    if (imageRef.current) imageRef.current.value = "";
  };

  const addTag = useCallback((rawTag) => {
    const tag = rawTag.replace(/,/g, "").trim();
    if (!tag) return;
    if (tag.length > 25) {
      toast.error("Tags must be 25 characters or fewer");
      return;
    }

    setblogdata((prev) => {
      const exists = prev.category.some(
        (existing) => existing.toLowerCase() === tag.toLowerCase()
      );
      if (exists) {
        toast.error(`"${tag}" is already added`);
        return prev;
      }
      if (prev.category.length >= 6) {
        toast.error("You can add up to 6 tags");
        return prev;
      }
      return { ...prev, category: [...prev.category, tag] };
    });

    setInputTagValue("");
    setErrors((prev) => ({ ...prev, category: "" }));
  }, []);

  const handleTagKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(inputTagValue);
    }
  };

  const handleDeleteTag = (indexToRemove) => {
    setblogdata((prev) => ({
      ...prev,
      category: prev.category.filter((_, idx) => idx !== indexToRemove),
    }));
  };

  const getLatestContent = () => {
    if (editorRef.current && typeof editorRef.current.getContent === "function") {
      return editorRef.current.getContent();
    }
    return blogdata.content || "";
  };

  const validateForm = (latestContent) => {
    const nextErrors = {};
    if (!blogdata.title.trim()) {
      nextErrors.title = "Please add an article title.";
    }
    if (!blogdata.summary.trim() || blogdata.summary.trim().length < 20) {
      nextErrors.summary = "Add a brief summary (at least 20 characters).";
    }
    if (!blogdata.category || blogdata.category.length === 0) {
      nextErrors.category = "Add at least one tag or category.";
    }
    if (!isEditMode && !blogdata.file) {
      nextErrors.file = "Please upload a cover thumbnail image.";
    }
    if (!stripHtml(latestContent)) {
      nextErrors.content = "Article content cannot be empty.";
    }

    setErrors(nextErrors);
    const firstError = Object.values(nextErrors)[0];
    if (firstError) {
      toast.error(firstError);
      return false;
    }
    return true;
  };

  const buildFormData = (latestContent) => {
    const formdata = new FormData();
    formdata.append("title", blogdata.title.trim());
    formdata.append("summary", blogdata.summary.trim());
    formdata.append("content", latestContent);
    formdata.append("category", blogdata.category.join(","));
    if (selectedFile) {
      formdata.append("file", selectedFile);
    } else if (blogdata.file) {
      formdata.append("file", blogdata.file);
    }
    return formdata;
  };

  const handlePublish = useCallback(
    (e) => {
      if (e) e.preventDefault();
      const latestContent = getLatestContent();
      setblogdata((prev) => ({ ...prev, content: latestContent }));

      if (!validateForm(latestContent)) return;

      const formdata = buildFormData(latestContent);

      if (isEditMode && updateblogid) {
        dispatch(UpdateUserBlog({ formdata, updateblogid }))
          .unwrap()
          .then((res) => {
            if (res?.success) {
              toast.success(res.message || "Article updated");
              dispatch(updateStateofUserblogAfterUpdateblog(res?.data));
              navigate("/profile");
            } else {
              toast.error(res?.message || "Failed to update article");
            }
          })
          .catch(() => {});
      } else {
        dispatch(AddBlog(formdata))
          .unwrap()
          .then((res) => {
            if (res?.success) {
              toast.success(res.message || "Article published");
              dispatch(AddBlogstoState(res?.data));
              setblogdata(emptyBlogState);
              setSelectedFile(null);
              setPreviewUrl("");
              navigate("/profile");
            } else {
              toast.error(res?.message || "Failed to publish article");
            }
          })
          .catch(() => {});
      }
    },
    [blogdata, selectedFile, isEditMode, updateblogid, dispatch, navigate]
  );

  if (isEditMode && singleblogtstatus === "pending") {
    return <SingleLoader />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky Editor Top Bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/profile"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary shrink-0"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back</span>
            </Link>
            <div className="min-w-0">
              <p className="truncate font-serif text-base sm:text-lg font-medium text-foreground">
                {isEditMode ? "Edit Article" : "Write Article"}
              </p>
              <p className="hidden sm:block font-mono text-[11px] text-muted-foreground">
                {wordCount} words · {readTime} min read
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Write / Preview Switcher */}
            <div className="inline-flex items-center rounded-lg border border-border bg-secondary/70 p-0.5">
              <button
                type="button"
                onClick={() => setMode("write")}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  mode === "write"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <PenLine className="h-3.5 w-3.5" />
                <span>Write</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const latest = getLatestContent();
                  setblogdata((prev) => ({ ...prev, content: latest }));
                  setMode("preview");
                }}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  mode === "preview"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Preview</span>
              </button>
            </div>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={handlePublish}
              className="cmn-btn gap-2 px-4 py-2 text-xs sm:text-sm disabled:opacity-60"
            >
              {isSubmitting ? (
                <ClipLoader color="#fafaf9" size={16} />
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" />
                  <span>{isEditMode ? "Update" : "Publish"}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <form
        onSubmit={handlePublish}
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
      >
        {mode === "preview" ? (
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-6 sm:p-10 space-y-6">
            {blogdata.category.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {blogdata.category.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-brand-soft px-3 py-1 font-mono text-xs font-medium text-brand"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight tracking-tight text-foreground">
              {blogdata.title || "Untitled article"}
            </h1>

            {blogdata.summary && (
              <p className="text-lg leading-relaxed text-muted-foreground">
                {blogdata.summary}
              </p>
            )}

            <div className="border-y border-border py-3 text-xs text-muted-foreground font-mono">
              Preview Mode · {wordCount} words · {readTime} min read
            </div>

            {previewUrl && (
              <div className="overflow-hidden rounded-xl border border-border bg-muted">
                <img
                  src={previewUrl}
                  alt={blogdata.title || "Cover preview"}
                  className="max-h-[60vh] w-full object-cover"
                />
              </div>
            )}

            {stripHtml(blogdata.content) ? (
              <div
                id="rich-text-content"
                dangerouslySetInnerHTML={{ __html: previewHtml }}
              />
            ) : (
              <p className="py-12 text-center text-sm text-muted-foreground">
                Nothing written yet. Switch back to Write mode to start drafting.
              </p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Main Writing Area */}
            <div className="lg:col-span-8 space-y-6">
              {/* Title */}
              <div className="space-y-1.5">
                <label
                  htmlFor="article-title"
                  className="sr-only"
                >
                  Article Title
                </label>
                <input
                  id="article-title"
                  type="text"
                  name="title"
                  value={blogdata.title}
                  onChange={(e) => {
                    setblogdata((prev) => ({ ...prev, title: e.target.value }));
                    if (errors.title) setErrors((prev) => ({ ...prev, title: "" }));
                  }}
                  placeholder="Article title..."
                  className={`w-full rounded-xl border bg-card px-5 py-4 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring/20 transition-colors ${
                    errors.title ? "border-destructive" : "border-border focus:border-foreground/30"
                  }`}
                />
                {errors.title && (
                  <p className="text-xs text-destructive px-1">{errors.title}</p>
                )}
              </div>

              {/* Editor */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between px-1">
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                    Article Content
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Synced automatically
                  </span>
                </div>
                <TextEdito
                  value={blogdata.content}
                  editorRef={editorRef}
                  onChange={(content) => {
                    setblogdata((prev) => ({ ...prev, content }));
                    if (errors.content && stripHtml(content)) {
                      setErrors((prev) => ({ ...prev, content: "" }));
                    }
                  }}
                />
                {errors.content && (
                  <p className="text-xs text-destructive px-1">{errors.content}</p>
                )}
              </div>
            </div>

            {/* Right Metadata Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Summary */}
              <div className="rounded-xl border border-border bg-card p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="article-summary"
                    className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground"
                  >
                    Summary
                  </label>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {blogdata.summary.length}/280
                  </span>
                </div>
                <textarea
                  id="article-summary"
                  name="summary"
                  maxLength={280}
                  rows={4}
                  value={blogdata.summary}
                  onChange={(e) => {
                    setblogdata((prev) => ({ ...prev, summary: e.target.value }));
                    if (errors.summary) setErrors((prev) => ({ ...prev, summary: "" }));
                  }}
                  placeholder="Write a concise excerpt shown on article cards and previews..."
                  className={`w-full resize-none rounded-lg border bg-background px-3.5 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 ${
                    errors.summary ? "border-destructive" : "border-border focus:border-foreground/30"
                  }`}
                />
                {errors.summary && (
                  <p className="text-xs text-destructive">{errors.summary}</p>
                )}
              </div>

              {/* Cover Thumbnail */}
              <div className="rounded-xl border border-border bg-card p-5 space-y-3">
                <span className="block font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                  Cover Thumbnail
                </span>

                <input
                  type="file"
                  name="file"
                  ref={imageRef}
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFilePicked(e.target.files?.[0])}
                />

                {previewUrl ? (
                  <div className="space-y-3">
                    <div className="relative overflow-hidden rounded-lg border border-border bg-muted aspect-[16/10]">
                      <img
                        src={previewUrl}
                        alt="Cover thumbnail preview"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => imageRef.current?.click()}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-foreground hover:bg-secondary transition-colors"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        <span>Replace</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        aria-label="Remove thumbnail"
                        className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-destructive hover:bg-destructive/10 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => imageRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        imageRef.current?.click();
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      handleFilePicked(e.dataTransfer?.files?.[0]);
                    }}
                    className={`flex flex-col items-center justify-center rounded-lg border border-dashed px-4 py-10 text-center cursor-pointer transition-colors ${
                      isDragging
                        ? "border-brand bg-brand-soft/50"
                        : errors.file
                        ? "border-destructive bg-destructive/5"
                        : "border-border bg-background hover:border-foreground/30 hover:bg-secondary/40"
                    }`}
                  >
                    <ImageIcon className="h-7 w-7 text-muted-foreground mb-2" />
                    <p className="text-sm font-medium text-foreground">
                      Click to upload or drag image
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      PNG, JPG, or WebP recommended
                    </p>
                  </div>
                )}

                {errors.file && (
                  <p className="text-xs text-destructive">{errors.file}</p>
                )}
              </div>

              {/* Tags / Categories */}
              <div className="rounded-xl border border-border bg-card p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="article-tags"
                    className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground"
                  >
                    Tags
                  </label>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {blogdata.category.length}/6
                  </span>
                </div>

                <div className="flex gap-2">
                  <input
                    id="article-tags"
                    type="text"
                    maxLength={25}
                    value={inputTagValue}
                    onKeyDown={handleTagKeyDown}
                    onChange={(e) => setInputTagValue(e.target.value)}
                    placeholder="Add a tag..."
                    className="flex-1 min-w-0 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground/30 focus:outline-none focus:ring-2 focus:ring-ring/20"
                  />
                  <button
                    type="button"
                    onClick={() => addTag(inputTagValue)}
                    className="inline-flex items-center justify-center rounded-lg border border-border bg-secondary px-3 py-2 text-foreground transition-colors hover:bg-accent"
                    aria-label="Add tag"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {blogdata.category.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {blogdata.category.map((tag, ind) => (
                      <span
                        key={`${tag}-${ind}`}
                        className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2.5 py-1 font-mono text-xs font-medium text-brand"
                      >
                        #{tag}
                        <button
                          type="button"
                          onClick={() => handleDeleteTag(ind)}
                          aria-label={`Remove tag ${tag}`}
                          className="rounded-full p-0.5 hover:bg-brand/15 transition-colors"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                {errors.category && (
                  <p className="text-xs text-destructive">{errors.category}</p>
                )}

                <div className="pt-2 border-t border-border">
                  <p className="text-[11px] text-muted-foreground mb-2">
                    Quick add:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {suggestedTags
                      .filter(
                        (tag) =>
                          !blogdata.category.some(
                            (existing) =>
                              existing.toLowerCase() === tag.toLowerCase()
                          )
                      )
                      .map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => addTag(tag)}
                          className="rounded-md border border-border bg-background px-2 py-1 text-[11px] text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
                        >
                          + {tag}
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </form>
    </div>
  );
};

export default memo(Addblog);
