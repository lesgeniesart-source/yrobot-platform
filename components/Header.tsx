
"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";

const navigation = [
  { label: "Accueil", href: "/" },
  { label: "Cours", href: "/cours" },
  { label: "Ressources", href: "/ressources" },
  { label: "Projets", href: "/projets" },
  { label: "Communauté", href: "/communaute" },
];

const whatsappLink = "https://wa.me/message/LU6ZJI3VKMYUP1";

function HeaderContent() {
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = useState(false);

  const checkAdmin = useCallback(async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setIsAdmin(false);
      return;
    }

    const { data, error } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    setIsAdmin(!error && !!data);
  }, []);

  useEffect(() => {
    checkAdmin();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      checkAdmin();
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [checkAdmin]);

  return (
    <header className="relative z-50 w-full border-b border-[#34483A] bg-[#090B09] text-white">
      <div className="mx-auto flex min-h-[112px] max-w-[1800px] items-center justify-between gap-6 px-6 md:px-10 lg:px-12">
        <Link href="/" className="shrink-0 text-3xl font-extrabold tracking-tight">
          YROBOT<span className="text-green-500">.</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative whitespace-nowrap py-3 text-[16px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? "text-green-500"
                    : "text-white hover:text-green-500"
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-[3px] w-full origin-left bg-green-500 transition-transform duration-200 ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          {isAdmin && (
            <Link
              href="/admin"
              className={`hidden shrink-0 border border-green-500 px-5 py-3 font-semibold transition-colors duration-200 md:block ${
                pathname.startsWith("/admin")
                  ? "bg-green-500 text-black"
                  : "text-green-400 hover:bg-green-500 hover:text-black"
              }`}
            >
              Administration
            </Link>
          )}

          <Link
            href="/services"
            className={`shrink-0 px-5 py-3 font-semibold transition-colors duration-200 ${
              pathname === "/services"
                ? "bg-green-500 text-black"
                : "bg-green-600 text-white hover:bg-green-500 hover:text-black"
            }`}
          >
            Nos services
          </Link>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#26352A] px-4 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-green-700 md:px-6 md:text-base"
          >
            Nous contacter
          </a>
        </div>
      </div>

      <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#34483A] px-6 py-4 lg:hidden">
        {navigation.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative py-2 text-sm font-semibold transition-colors ${
                isActive
                  ? "text-green-500"
                  : "text-white hover:text-green-500"
              }`}
            >
              {item.label}
              {isActive && (
                <span className="absolute bottom-0 left-0 h-[2px] w-full bg-green-500" />
              )}
            </Link>
          );
        })}

        {isAdmin && (
          <Link
            href="/admin"
            className={`py-2 text-sm font-bold transition-colors ${
              pathname.startsWith("/admin")
                ? "text-green-500"
                : "text-green-400 hover:text-green-300"
            }`}
          >
            Administration
          </Link>
        )}

        <Link
          href="/services"
          className={`py-2 text-sm font-semibold transition-colors ${
            pathname === "/services"
              ? "text-green-500"
              : "text-white hover:text-green-500"
          }`}
        >
          Nos services
        </Link>
      </nav>
    </header>
  );
}

export default function Header() {
  return (
    <Suspense
      fallback={
        <header className="min-h-[112px] w-full border-b border-[#34483A] bg-[#090B09]" />
      }
    >
      <HeaderContent />
    </Suspense>
  );
}
