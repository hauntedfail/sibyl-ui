"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { cn } from "../utils/cn.js";
import { Input } from "./primitives.js";

export interface SearchInputProps {
  value: string;
  onValueChange: (next: string) => void;
  placeholder?: string;
  ariaLabel: string;
  className?: string;
  inputClassName?: string;
}

export const SearchInput = React.memo(function SearchInput({
  value,
  onValueChange,
  placeholder = "Search...",
  ariaLabel,
  className,
  inputClassName,
}: SearchInputProps) {
  return (
    <div className={cn("relative w-full min-w-0 sm:w-auto sm:flex-1 sm:basis-52", className)}>
      <Search
        className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
        aria-hidden="true"
      />
      <Input
        type="search"
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        placeholder={placeholder}
        className={cn("pl-8", inputClassName)}
      />
    </div>
  );
});
