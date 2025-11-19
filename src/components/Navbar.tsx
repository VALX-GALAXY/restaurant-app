import { useState, useEffect } from "react";
import { Menu, User, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { User as SupabaseUser } from "@supabase/supabase-js";
import AuthDialog from "./AuthDialog";
import MobileSidebar from "./MobileSidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const navigate = useNavigate();

  useEffect(() => {
    // Check current user
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const openAuthDialog = (mode: "login" | "signup") => {
    setAuthMode(mode);
    setAuthDialogOpen(true);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[hsl(28,30%,20%)] backdrop-blur-sm shadow-md">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium tracking-[0.2em] text-[hsl(40,30%,98%)]">
              RESTAURANT
            </div>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex items-center gap-8 text-xs font-medium tracking-widest uppercase">
              <li>
                <button
                  className="text-[hsl(40,25%,95%)] hover:text-[hsl(35,40%,65%)] transition-colors"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  className="text-[hsl(40,25%,95%)] hover:text-[hsl(35,40%,65%)] transition-colors"
                  onClick={() => document.getElementById('promo-video')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  About
                </button>
              </li>
              <li>
                <button
                  className="text-[hsl(40,25%,95%)] hover:text-[hsl(35,40%,65%)] transition-colors"
                  onClick={() => document.getElementById('promo-video')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  For Business
                </button>
              </li>
              <li>
                <button className="text-[hsl(40,25%,95%)] hover:text-[hsl(35,40%,65%)] transition-colors">
                  FAQs
                </button>
              </li>
              <li>
                <button className="text-[hsl(40,25%,95%)] hover:text-[hsl(35,40%,65%)] transition-colors">
                  Contact
                </button>
              </li>
            </ul>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center gap-3">
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="border-[hsl(40,30%,98%)] text-[hsl(40,30%,98%)] hover:bg-[hsl(40,30%,98%)] hover:text-[hsl(28,30%,20%)]"
                    >
                      <User className="w-4 h-4 mr-2" />
                      {user.email?.split('@')[0]}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem disabled className="text-xs text-muted-foreground">
                      {user.email}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <>
                  <Button
                    onClick={() => openAuthDialog("login")}
                    variant="outline"
                    className="border-[hsl(40,30%,98%)] text-[hsl(40,30%,98%)] hover:bg-[hsl(28,30%,25%)] hover:text-[hsl(35,40%,65%)]"
                  >
                    Login
                  </Button>
                  <Button
                    onClick={() => openAuthDialog("signup")}
                    className="bg-[hsl(30,35%,45%)] hover:bg-[hsl(28,35%,30%)] text-white"
                  >
                    Sign Up
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <MobileSidebar
                user={user}
                onLogout={handleLogout}
                onOpenAuth={openAuthDialog}
                trigger={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-[hsl(40,30%,98%)] hover:bg-[hsl(28,30%,25%)] hover:text-[hsl(35,40%,65%)]"
                  >
                    <Menu className="w-6 h-6" />
                  </Button>
                }
              />
            </div>
          </div>
        </div>
      </nav>

      <AuthDialog 
        open={authDialogOpen}
        onOpenChange={setAuthDialogOpen}
        initialMode={authMode}
      />
    </>
  );
};

export default Navbar;
