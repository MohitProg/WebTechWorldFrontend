import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Upload } from "lucide-react";
import { UpdateUser } from "../Redux/Api/userApi";
import toast from "react-hot-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";

const EditProfileModal = ({ open, setopen }) => {
  const dispatch = useDispatch();
  const ref = useRef();
  const { userdata } = useSelector((state) => state.user);

  const [user, setuser] = useState({
    name: "",
    desc: "",
    avatar: "",
  });
  const [file, setfile] = useState(null);

  useEffect(() => {
    setuser({
      name: userdata?.name || "",
      desc: userdata?.desc || "",
      avatar: userdata?.avatar || "",
    });
  }, [userdata]);

  const handleUpdateUser = (e) => {
    e.preventDefault();
    const formdata = new FormData();
    formdata.append("name", user.name);
    formdata.append("desc", user.desc);
    formdata.append("avatar", user.avatar);

    dispatch(UpdateUser(formdata))
      .unwrap()
      .then((res) => {
        if (res?.success) {
          toast.success(res.message);
          setopen(false);
        } else {
          toast.error(res?.message || "Could not update profile");
        }
      })
      .catch(() => {});
  };

  return (
    <Dialog open={open} onOpenChange={setopen}>
      <DialogContent className="sm:max-w-[440px] rounded-2xl border border-border bg-card">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl font-medium text-foreground">
            Edit profile
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Update your display name, bio, or avatar.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleUpdateUser} className="mt-2 flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 border border-border">
              <AvatarImage
                className="object-cover"
                src={file ? URL.createObjectURL(file) : user.avatar}
              />
              <AvatarFallback className="bg-secondary text-base font-medium text-foreground">
                {(user.name || "U").charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const selected = e.target.files?.[0];
                if (selected) {
                  setuser({ ...user, avatar: selected });
                  setfile(selected);
                }
              }}
              name="avatar"
              className="hidden"
              ref={ref}
            />
            <button
              type="button"
              onClick={() => ref.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground hover:bg-secondary transition-colors"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Change photo</span>
            </button>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-foreground">
              Username
            </label>
            <input
              name="name"
              value={user.name}
              onChange={(e) => setuser({ ...user, name: e.target.value })}
              type="text"
              placeholder="Your username"
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-ring/20"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-foreground">
              Bio
            </label>
            <Textarea
              name="desc"
              value={user.desc}
              onChange={(e) => setuser({ ...user, desc: e.target.value })}
              placeholder="A short bio about yourself"
              rows={3}
              className="rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground/40"
            />
          </div>

          <button type="submit" className="cmn-btn w-full">
            Save Changes
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditProfileModal;
