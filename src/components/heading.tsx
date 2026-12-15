import { cn } from "cn";

const HEADING_CLASSES = {
  1: "text-xl font-semibold sm:text-2xl",
  2: "text-lg font-semibold sm:text-xl",
} as const;

type HeadingProps = React.ComponentProps<"h1"> & {
  level: 1 | 2;
};

export function Heading({ level, className, ...props }: HeadingProps) {
  const Tag = level === 1 ? "h1" : "h2";
  return <Tag className={cn(HEADING_CLASSES[level], className)} {...props} />;
}
