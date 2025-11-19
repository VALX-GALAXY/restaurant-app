import { Home, Info, Briefcase, HelpCircle, Mail, User, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { User as SupabaseUser } from "@supabase/supabase-js";

interface MobileSidebarProps {
  user: SupabaseUser | null;
  onLogout: () => void;
  onOpenAuth: (mode: "login" | "signup") => void;
  trigger: React.ReactNode;
}

const MobileSidebar = ({ user, onLogout, onOpenAuth, trigger }: MobileSidebarProps) => {
  const navigate = useNavigate();

  const menuItems = [
    {
      icon: Home,
      label: "Home",
      action: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
    },
    {
      icon: Info,
      label: "About",
      action: () => document.getElementById('promo-video')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      icon: Briefcase,
      label: "For Business",
      action: () => document.getElementById('promo-video')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      icon: HelpCircle,
      label: "FAQs",
      action: () => {},
    },
    {
      icon: Mail,
      label: "Contact",
      action: () => {},
    },
  ];

  return (
    <Sheet>
      <SheetTrigger asChild>
        {trigger}
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px] bg-[hsl(28,30%,20%)] border-[hsl(28,35%,30%)]">
        <SheetHeader>
          <SheetTitle className="font-playfair text-2xl text-[hsl(40,30%,98%)]">
            Menu
          </SheetTitle>
        </SheetHeader>

        <div className="mt-8 space-y-1">
          {menuItems.map((item) => (
            <Button
              key={item.label}
              variant="ghost"
              className="w-full justify-start text-[hsl(40,25%,95%)] hover:bg-[hsl(28,30%,25%)] hover:text-[hsl(35,40%,65%)]"
              onClick={item.action}
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </Button>
          ))}
        </div>

        <div className="absolute bottom-8 left-6 right-6 space-y-3 border-t border-[hsl(28,35%,30%)] pt-6">
          {user ? (
            <>
              <div className="px-3 py-2 text-[hsl(40,25%,95%)] text-sm bg-[hsl(28,30%,25%)] rounded">
                {user.email}
              </div>
              <Button
                onClick={onLogout}
                variant="outline"
                className="w-full border-[hsl(40,30%,98%)] text-[hsl(40,30%,98%)] hover:bg-[hsl(40,30%,98%)] hover:text-[hsl(28,30%,20%)]"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                onClick={() => onOpenAuth("login")}
                className="w-full bg-[hsl(30,35%,45%)] hover:bg-[hsl(28,35%,30%)] text-white"
              >
                <User className="w-4 h-4 mr-2" />
                Login
              </Button>
              <Button
                onClick={() => onOpenAuth("signup")}
                variant="outline"
                className="w-full border-[hsl(40,30%,98%)] text-[hsl(40,30%,98%)] hover:bg-[hsl(40,30%,98%)] hover:text-[hsl(28,30%,20%)]"
              >
                Sign Up
              </Button>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileSidebar;
