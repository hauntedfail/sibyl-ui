"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Highlight, type PrismTheme } from "prism-react-renderer";
import { DESIGN_COLORS } from "../tokens/colors.js";
import { cn } from "../utils/cn.js";

const PRISM_THEME: PrismTheme = {
  plain: {
    color: DESIGN_COLORS.ink,
    backgroundColor: "transparent",
  },
  styles: [
    { types: ["comment", "prolog", "doctype", "cdata"], style: { color: DESIGN_COLORS.inkMuted } },
    { types: ["punctuation", "operator"], style: { color: DESIGN_COLORS.inkSecondary } },
    { types: ["property", "tag", "boolean", "number", "constant", "symbol"], style: { color: DESIGN_COLORS.accentBright } },
    { types: ["selector", "attr-name", "string", "char", "builtin"], style: { color: DESIGN_COLORS.ok } },
    { types: ["atrule", "attr-value", "keyword", "function"], style: { color: DESIGN_COLORS.info } },
    { types: ["regex", "important", "variable"], style: { color: DESIGN_COLORS.warn } },
    { types: ["deleted"], style: { color: DESIGN_COLORS.danger } },
  ],
};

export type CodeBlockProps = Omit<React.ComponentProps<"div">, "children"> & {
  code: string;
  language?: string;
  filename?: string;
  showFrame?: boolean;
  showHeader?: boolean;
  showLineNumbers?: boolean;
  showCopyButton?: boolean;
  highlightLines?: number[];
};

export const CodeBlock = React.memo(function CodeBlock({
  code,
  language = "text",
  filename,
  showFrame = true,
  showHeader = true,
  showLineNumbers = false,
  showCopyButton = true,
  highlightLines,
  className,
  ...props
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const highlighted = React.useMemo(
    () => new Set(highlightLines ?? []),
    [highlightLines],
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    void navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div
      data-slot="code-block"
      className={cn(
        "min-w-0 max-w-full",
        showFrame && "overflow-hidden rounded-lg border border-line bg-input",
        className,
      )}
      {...props}
    >
      {showFrame && showHeader && (
        <div className="flex min-w-0 items-center justify-between gap-2 border-b border-line bg-rail px-3.5 py-2">
          <span className="min-w-0 truncate font-mono text-xs text-ink-muted">
            {filename || language}
          </span>
          {showCopyButton && (
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy code"
              className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md border border-line bg-elevated px-2 text-xs text-ink-secondary transition-colors duration-150 hover:border-line-strong hover:text-ink"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-ok" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          )}
        </div>
      )}
      <div className="overflow-x-auto p-3.5">
        <Highlight theme={PRISM_THEME} code={code.trimEnd()} language={language}>
          {({ className: preCls, style, tokens, getLineProps, getTokenProps }) => (
            <pre
              className={cn("font-mono text-xs leading-relaxed", preCls)}
              style={style}
            >
              {tokens.map((line, i) => {
                const lineNum = i + 1;
                const isHl = highlighted.has(lineNum);
                const lineProps = getLineProps({ line });
                return (
                  <div
                    key={i}
                    {...lineProps}
                    className={cn(
                      "flex",
                      isHl && "-mx-3.5 bg-accent-soft px-3.5",
                      lineProps.className,
                    )}
                  >
                    {showLineNumbers && (
                      <span className="mr-4 w-7 shrink-0 select-none text-right text-ink-muted tabular-nums">
                        {lineNum}
                      </span>
                    )}
                    <span>
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </span>
                  </div>
                );
              })}
            </pre>
          )}
        </Highlight>
      </div>
    </div>
  );
});
