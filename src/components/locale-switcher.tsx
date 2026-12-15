import { setLocale } from "@/app/actions/locale";
import { buttonVariants } from "@/components/ui/button";
import { LOCALES, type Locale } from "@/messages";
import { cn } from "cn";

type LocaleSwitcherProps = {
  locale: Locale;
  label: string;
};

export function LocaleSwitcher({ locale, label }: LocaleSwitcherProps) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-1">
      {LOCALES.map((item) => (
        <form key={item} action={setLocale}>
          <input type="hidden" name="locale" value={item} />
          <button
            type="submit"
            lang={item}
            aria-current={item === locale ? "true" : undefined}
            className={cn(
              buttonVariants({
                variant: item === locale ? "secondary" : "ghost",
                size: "sm",
              }),
              "cursor-pointer uppercase",
            )}
          >
            {item}
          </button>
        </form>
      ))}
    </div>
  );
}
