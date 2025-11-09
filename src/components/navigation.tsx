"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { 
  Globe, 
  Menu, 
  X, 
  Shield, 
  Users, 
  MapPin, 
  Heart, 
  BookOpen, 
  MessageCircle,
  LogIn,
  UserPlus,
  ChevronDown
} from "lucide-react";

interface NavigationProps {
  currentLanguage: "en" | "my";
  onLanguageChange: (lang: "en" | "my") => void;
  user?: {
    name?: string;
    email?: string;
    role?: string;
    avatar?: string;
  } | null;
}

const translations = {
  en: {
    logo: "LinYone Tech",
    register: "Register",
    login: "Login",
    dashboard: "Dashboard",
    map: "Live Map",
    family: "Family Locator",
    learning: "Safety Learning",
    chat: "AI Assistant",
    volunteer: "Volunteer",
    organization: "Organization",
    admin: "Admin",
    emergencyKit: "Emergency Kit",
    profile: "Profile",
    settings: "Settings",
    logout: "Logout"
  },
  my: {
    logo: "လင်းယုန်",
    register: "စာရင်းသွင်းရန်",
    login: "ဝင်ရောက်ရန်",
    dashboard: "ဒက်ရှ်ဘုတ်",
    map: "တိုက်ရိုက်မြေပုံ",
    family: "မိသားစုရှာဖွေရေး",
    learning: "လုံခြုံရေးသင်ခန်းစာများ",
    chat: "AI အကူအညီ",
    volunteer: "စေတနာ့ဝန်ထမ်း",
    organization: "အဖွဲ့အစည်း",
    admin: "စီမံခန့်ခွဲသူ",
    emergencyKit: "အရေးပေါ်အထောက်အပံ့ပစ္စည်း",
    profile: "ကိုယ်ရေးအကိုယ်တာ",
    settings: "ဆက်တင်များ",
    logout: "ထွက်ရန်"
  }
};

export default function Navigation({ currentLanguage, onLanguageChange, user }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = translations[currentLanguage];

  const getNavItems = () => {
    const items = [
      { href: "/map", label: t.map, icon: MapPin },
      { href: "/learning", label: t.learning, icon: BookOpen },
      { href: "/chat", label: t.chat, icon: MessageCircle },
    ];

    if (user) {
      items.push({ href: "/dashboard", label: t.dashboard, icon: Shield });
      
      if (user.role === "USER" || user.role === "VOLUNTEER") {
        items.push({ href: "/family", label: t.family, icon: Users });
      }
      
      if (user.role === "VOLUNTEER") {
        items.push({ href: "/volunteer", label: t.volunteer, icon: Heart });
      }
      
      if (user.role === "ORGANIZATION") {
        items.push({ href: "/organization", label: t.organization, icon: Users });
      }
      
      if (user.role === "ADMIN") {
        items.push({ href: "/admin", label: t.admin, icon: Shield });
      }
      
      items.push({ href: "/emergency-kit", label: t.emergencyKit, icon: Heart });
    }

    return items;
  };

  const navItems = getNavItems();

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-red-600" />
            <span className="text-xl font-bold text-gray-900 hidden sm:block">
              {t.logo}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center space-x-1 text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          {/* Right side items */}
          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="flex items-center space-x-1">
                  <Globe className="h-4 w-4" />
                  <span className="hidden sm:inline">{currentLanguage === "en" ? "EN" : "MY"}</span>
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => onLanguageChange("en")}>
                  English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onLanguageChange("my")}>
                  မြန်မာ
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User Menu */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>
                        {user.name?.charAt(0) || user.email?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                    {user.role && (
                      <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs">
                        {user.role === "ADMIN" && "A"}
                        {user.role === "ORGANIZATION" && "O"}
                        {user.role === "VOLUNTEER" && "V"}
                        {user.role === "USER" && "U"}
                      </Badge>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Link href="/profile" className="flex items-center space-x-2">
                      <span>{t.profile}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/settings" className="flex items-center space-x-2">
                      <span>{t.settings}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <span>{t.logout}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center space-x-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="flex items-center space-x-1">
                    <LogIn className="h-4 w-4" />
                    <span className="hidden sm:inline">{t.login}</span>
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" className="flex items-center space-x-1">
                    <UserPlus className="h-4 w-4" />
                    <span className="hidden sm:inline">{t.register}</span>
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center space-x-2 text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}