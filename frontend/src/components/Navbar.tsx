import { LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { User } from "../types";

type Props = {
  user: User;
  onLogout: () => void;
};

export const Navbar = ({ user, onLogout }: Props) => (
  <header className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
    <div className="mx-auto flex w-full max-w-4xl items-center justify-between px-4 py-3">
      <div>
        <h1 className="text-base font-semibold text-white">Tiffin Manager</h1>
        <p className="text-xs text-slate-400">{user.name}</p>
      </div>
      <Button variant="outline" onClick={onLogout} className="flex items-center gap-2">
        <LogOut size={16} />
        Logout
      </Button>
    </div>
  </header>
);
