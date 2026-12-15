import Link from "next/link";
import { Fragment } from "react";

export type BreadcrumbItem = {
  label: string;
  href?: string;
  truncate?: boolean;
};

export function Breadcrumbs({
  items,
  ariaLabel,
}: {
  items: BreadcrumbItem[];
  ariaLabel: string;
}) {
  return (
    <nav aria-label={ariaLabel} className="min-w-0">
      <ol className="flex min-w-0 items-center gap-2 text-sm text-muted-foreground">
        {items.map((item, index) => {
          const textClass = item.truncate ? "block truncate" : "";

          return (
            <Fragment key={index}>
              {index > 0 && (
                <li aria-hidden="true" className="shrink-0">
                  /
                </li>
              )}
              <li className={item.truncate ? "min-w-0" : "shrink-0"}>
                {item.href ? (
                  <Link
                    href={item.href}
                    title={item.label}
                    className={`${textClass} hover:underline`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current="page"
                    title={item.label}
                    className={`${textClass} font-medium text-primary`}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
