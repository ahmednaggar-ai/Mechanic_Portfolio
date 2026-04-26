import Link from "next/link";
import type { Locale } from "@/lib/i18n";

type LocaleSwitcherProps = {
  locale: Locale;
  otherLocale: Locale;
  label: string;
};

export function LocaleSwitcher({ locale, otherLocale, label }: LocaleSwitcherProps) {
  return (
    <Link href={`/${otherLocale}`} className="language-switch" aria-label={`Switch language from ${locale} to ${otherLocale}`}>
      {label}
    </Link>
  );
}

