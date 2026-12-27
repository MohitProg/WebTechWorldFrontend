import React, { useState } from "react";
import BlogItem from "../components/BlogItem";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { PenSquare } from "lucide-react";
import Loader from "../components/Loader";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const Profilepage = () => {
  const { userdata } = useSelector((state) => state.user);
  const { userblog, savedblogdata, userblogstatus } = useSelector(
    (state) => state.blog
  );

  const [activeTab, setActiveTab] = useState("Your blog");

  return (
    <div className="editorial-container py-12 sm:py-16">
      {/* Profile Header */}
      <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 sm:p-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16 sm:h-20 sm:w-20 border border-border">
            <AvatarImage className="object-cover" src={userdata?.avatar} />
            <AvatarFallback className="bg-secondary text-lg font-medium text-foreground">
              {(userdata?.name || "U").charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h1 className="font-serif text-2xl sm:text-3xl font-medium text-foreground">
              {userdata?.name || "My Profile"}
            </h1>
            {userdata?.email && (
              <p className="font-mono text-xs text-muted-foreground">
                {userdata.email}
              </p>
            )}
            {userdata?.desc && (
              <p className="text-sm text-muted-foreground max-w-lg pt-0.5">
                {userdata.desc}
              </p>
            )}
          </div>
        </div>

        <Link to="/addblog" className="cmn-btn gap-2 self-start sm:self-center">
          <PenSquare className="h-4 w-4" />
          <span>Write Article</span>
        </Link>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex items-center gap-2 border-b border-border pb-4">
        {[
          { id: "Your blog", label: `My Articles (${userblog?.length || 0})` },
          {
            id: "Saved blog",
            label: `Saved (${savedblogdata?.length || 0})`,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="mt-8">
        {activeTab === "Your blog" ? (
          userblogstatus === "pending" ? (
            <Loader count={4} />
          ) : userblog && userblog.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {userblog.map((value) => (
                <BlogItem value={value} key={value?._id} showOwnerActions />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border bg-card/50 py-20 text-center space-y-3">
              <p className="font-serif text-xl text-foreground">
                No articles published yet
              </p>
              <p className="text-sm text-muted-foreground">
                Start writing your first post to share it on WebTechWorld.
              </p>
              <Link to="/addblog" className="cmn-btn inline-flex mt-2">
                Write Article
              </Link>
            </div>
          )
        ) : savedblogdata && savedblogdata.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {savedblogdata.map((value) => (
              <BlogItem value={value} key={value?._id} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-card/50 py-20 text-center space-y-2">
            <p className="font-serif text-xl text-foreground">
              No saved articles yet
            </p>
            <p className="text-sm text-muted-foreground">
              Bookmark articles you want to revisit later.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profilepage;
