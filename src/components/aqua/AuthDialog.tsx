import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useStore } from "@/lib/store";
import { api } from "@/services/api";
import { toast } from "sonner";
import { Loader2, LogOut } from "lucide-react";

interface Props { open: boolean; onOpenChange: (v: boolean) => void; }

export function AuthDialog({ open, onOpenChange }: Props) {
  const { user, setUser } = useStore();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!email || !password) return toast.error("Fill all fields");
    setLoading(true);
    try {
      const u = mode === "login" ? await api.login(email, password) : await api.register(email, password, name || email.split("@")[0]);
      setUser(u);
      toast.success(mode === "login" ? "Welcome back" : "Account created", { description: u.email });
      onOpenChange(false);
    } catch (e) { toast.error(String(e)); }
    finally { setLoading(false); }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md border-white/40 bg-white/95 backdrop-blur-xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-deep">
            {user ? "Your account" : "Welcome to AQUA"}
          </DialogTitle>
          <DialogDescription>
            {user ? "Manage your profile and session." : "Sign in or create an account to track your orders."}
          </DialogDescription>
        </DialogHeader>

        {user ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-border bg-secondary p-4">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Signed in as</div>
              <div className="font-display text-lg font-bold text-deep">{user.name}</div>
              <div className="text-sm text-muted-foreground">{user.email}</div>
            </div>
            <Button variant="outline" onClick={() => { setUser(null); toast("Signed out"); }} className="w-full gap-2 rounded-full">
              <LogOut className="h-4 w-4" /> Sign out
            </Button>
          </div>
        ) : (
          <Tabs value={mode} onValueChange={(v) => setMode(v as "login" | "register")}>
            <TabsList className="grid w-full grid-cols-2 rounded-full bg-secondary p-1">
              <TabsTrigger value="login" className="rounded-full data-[state=active]:bg-deep data-[state=active]:text-white">Sign in</TabsTrigger>
              <TabsTrigger value="register" className="rounded-full data-[state=active]:bg-deep data-[state=active]:text-white">Register</TabsTrigger>
            </TabsList>
            <div className="mt-4 space-y-3">
              {mode === "register" && (
                <div>
                  <label className="text-sm font-semibold text-deep">Name</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 h-11 w-full rounded-xl border border-input bg-white px-3 text-sm outline-none" />
                </div>
              )}
              <div>
                <label className="text-sm font-semibold text-deep">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 h-11 w-full rounded-xl border border-input bg-white px-3 text-sm outline-none" />
              </div>
              <div>
                <label className="text-sm font-semibold text-deep">Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 h-11 w-full rounded-xl border border-input bg-white px-3 text-sm outline-none" />
              </div>
              <Button onClick={submit} disabled={loading} className="h-11 w-full rounded-full bg-deep text-white hover:bg-deep/90">
                {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Please wait…</> : mode === "login" ? "Sign in" : "Create account"}
              </Button>
            </div>
          </Tabs>
        )}
      </DialogContent>
    </Dialog>
  );
}
