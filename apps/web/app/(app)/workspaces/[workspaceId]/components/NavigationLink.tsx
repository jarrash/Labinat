import Link from "next/link";
import React from "react";
import { cn } from "@/lib/cn";
import { Popover, PopoverContent, PopoverTrigger } from "@/modules/ui/components/popover";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/modules/ui/components/tooltip";

interface NavigationLinkProps {
  href: string;
  isActive: boolean;
  isCollapsed: boolean;
  children: React.ReactNode;
  linkText: string;
  isTextVisible: boolean;
  disabled?: boolean;
  disabledMessage?: string;
}

export const NavigationLink = ({
  href,
  isActive,
  isCollapsed = false,
  children,
  linkText,
  isTextVisible = true,
  disabled = false,
  disabledMessage,
}: NavigationLinkProps) => {
  const tooltipText = disabled ? disabledMessage || linkText : linkText;
  const activeClass = "bg-primary text-primary-foreground font-semibold";
  const inactiveClass =
    "text-ink-muted transition-colors duration-150 ease-in-out hover:bg-white/5 hover:text-white";
  const disabledClass = "text-ink-muted/50 cursor-not-allowed";
  const getColorClass = () => {
    if (disabled) {
      return disabledClass;
    }

    return isActive ? activeClass : inactiveClass;
  };

  const colorClass = getColorClass();

  const label = (
    <span
      className={cn(
        "ms-2 flex transition-opacity duration-100",
        isTextVisible ? "opacity-0" : "opacity-100"
      )}>
      {linkText}
    </span>
  );

  return (
    <>
      {isCollapsed ? (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger asChild>
              <li className={cn("mx-2 mb-1 rounded-xl py-2 ps-2 text-sm", colorClass)}>
                {disabled ? (
                  <div className="flex items-center">{children}</div>
                ) : (
                  <Link href={href}>{children}</Link>
                )}
              </li>
            </TooltipTrigger>
            <TooltipContent side="right">{tooltipText}</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ) : (
        <li className={cn("mx-3 mb-1 rounded-xl py-2.5 ps-3 text-sm", colorClass)}>
          {disabled ? (
            <Popover>
              <PopoverTrigger asChild>
                <div className="flex items-center">
                  {children}
                  {label}
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-fit max-w-72 px-3 py-2 text-sm text-slate-700">
                {disabledMessage || linkText}
              </PopoverContent>
            </Popover>
          ) : (
            <Link href={href} className="flex items-center">
              {children}
              {label}
            </Link>
          )}
        </li>
      )}
    </>
  );
};
