import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { api } from "../services/api";
import { User } from "../types";

type Props = {
  onLogin: (token: string, user: User) => void;
};

export const LoginPage = ({ onLogin }: Props) => {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/api/auth/login", { phone, password });
      onLogin(data.token, data.user);
      navigate(data.user.role === "admin" ? "/admin" : "/customer");
    } catch {
      setError("Invalid phone or password");
    }
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-4">
      <Card className="w-full space-y-6 border-cyan-400/20">
        <div className="text-center">
          <p className="mx-auto mb-3 w-fit rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cyan-300">
            Tiffin Management
          </p>
          <h1 className="text-2xl font-semibold text-white">Welcome back</h1>
          <p className="text-sm text-slate-400">Login to manage your daily meal operations</p>
        </div>
        <form className="space-y-3" onSubmit={handleSubmit}>
          <Input placeholder="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p className="text-sm text-rose-400">{error}</p>}
          <Button type="submit" className="w-full py-3 text-base">
            Sign In
          </Button>
        </form>
      </Card>
    </main>
  );
};
