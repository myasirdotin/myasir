import { ImageIcon } from "lucide-react";
import type { IconComponent } from "@/types";
import { cn } from "@/lib/utils";

type Aspect = "video" | "square" | "portrait" | "banner";

const aspectStyles: Record<Aspect, string> = {
  video: "aspect-video",
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  banner: "aspect-[16/6]",
};

export function ImagePlaceholder({
  icon: Icon = ImageIcon,
  label,
  aspect = "video",
  className,
}: {
  icon?: IconComponent;
  label?: string;
  aspect?: Aspect;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-card",
        "bg-gradient-to-br from-emerald via-emerald-light to-gold/40",
        "dark:from-emerald-dark dark:via-emerald dark:to-gold/30",
        aspectStyles[aspect],
        className
      )}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgb(250 247 240) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative flex flex-col items-center gap-3 px-6 text-center text-ivory">
        <Icon className="h-10 w-10 sm:h-12 sm:w-12" strokeWidth={1.5} />
        {label && <span className="text-sm font-medium tracking-wide">{label}</span>}
      </div>
    </div>
  );
}
