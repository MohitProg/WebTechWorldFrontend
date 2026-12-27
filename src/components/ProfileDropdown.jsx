import React, { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDispatch, useSelector } from "react-redux";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link } from "react-router-dom";
import EditProfileModal from "@/modal/EditProfileModal";
import { LogoutUser } from "@/Redux/Api/userApi";
import toast from "react-hot-toast";
import { LogOut, PenSquare, User, UserCog } from "lucide-react";

const ProfileDropdown = () => {
  const [open, setopen] = useState(false);
  const { userdata } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const handleLogoutUser = () => {
    dispatch(LogoutUser())
      .unwrap()
      .then((res) => {
        if (res?.success) {
          toast.success(res.message);
          localStorage.removeItem("token");
          localStorage.removeItem("userid");
          window.location.href = "/login";
        } else {
          toast.error(res?.message || "Could not log out");
        }
      });
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger className="rounded-full outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring">
          <Avatar className="h-9 w-9 border border-border transition-opacity hover:opacity-85">
            <AvatarImage className="object-cover" src={userdata?.avatar} />
            <AvatarFallback className="bg-secondary text-xs font-medium text-foreground">
              {(userdata?.name || "U").charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-52 rounded-xl border border-border bg-card p-1.5 shadow-sm"
        >
          <DropdownMenuLabel className="px-2.5 py-2">
            <p className="truncate text-sm font-medium text-foreground">
              {userdata?.name || "My Account"}
            </p>
            {userdata?.email && (
              <p className="truncate text-xs font-normal text-muted-foreground">
                {userdata.email}
              </p>
            )}
          </DropdownMenuLabel>
          <DropdownMenuSeparator className="bg-border" />

          <DropdownMenuItem asChild className="cursor-pointer rounded-lg px-2.5 py-2 text-sm">
            <Link to="/profile" className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span>Profile</span>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem asChild className="cursor-pointer rounded-lg px-2.5 py-2 text-sm">
            <Link to="/addblog" className="flex items-center gap-2">
              <PenSquare className="h-4 w-4 text-muted-foreground" />
              <span>Write Article</span>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => setopen(true)}
            className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-sm"
          >
            <UserCog className="h-4 w-4 text-muted-foreground" />
            <span>Edit Profile</span>
          </DropdownMenuItem>

          <DropdownMenuSeparator className="bg-border" />

          <DropdownMenuItem
            onClick={handleLogoutUser}
            className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-destructive focus:bg-destructive/10 focus:text-destructive"
          >
            <LogOut className="h-4 w-4" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <EditProfileModal open={open} setopen={setopen} />
    </>
  );
};

export default ProfileDropdown;
