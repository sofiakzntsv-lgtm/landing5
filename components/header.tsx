"use client";

import { useState } from "react";
import { Radio, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="px-6 md:px-12 lg:px-24 py-4">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary">
              <Radio className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg hidden sm:block">
              Как звучит твоя Россия
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#episodes"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Эпизоды
            </a>
            <a
              href="#collection"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Коллекция
            </a>
            <a
              href="#about"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              О проекте
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <Button variant="default" size="sm" className="hidden sm:flex font-semibold">
              Слушать
            </Button>
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300",
            mobileMenuOpen ? "max-h-48 pt-4" : "max-h-0"
          )}
        >
          <nav className="flex flex-col gap-4 pb-4">
            <a
              href="#episodes"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Эпизоды
            </a>
            <a
              href="#collection"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Коллекция
            </a>
            <a
              href="#about"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              О проекте
            </a>
            <Button variant="default" size="sm" className="w-fit font-semibold">
              Слушать
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
