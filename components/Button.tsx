import { Link } from "@/i18n/navigation";
import { CornerMarks } from "./CornerMarks";

type CommonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
  download?: boolean | string;
  onClick?: never;
};
type ButtonAsButton = CommonProps & {
  href?: undefined;
  onClick?: () => void;
  type?: "button" | "submit";
};

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { children, variant = "primary", className = "" } = props;
  const base = "relative inline-flex items-center gap-2 px-5 py-2.5 text-[14.5px] transition-colors";
  const styles =
    variant === "primary"
      ? "bg-accent text-bg hover:bg-accent-700"
      : "border border-divider hover:bg-accent-100";
  const content = (
    <>
      {variant === "primary" && <CornerMarks />}
      {children}
    </>
  );

  if ("href" in props && props.href) {
    const { href, external, download } = props as ButtonAsLink;
    if (external || download) {
      return (
        <a
          href={href}
          download={download}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={`${base} ${styles} ${className}`}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={`${base} ${styles} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={(props as ButtonAsButton).type ?? "button"}
      onClick={(props as ButtonAsButton).onClick}
      className={`${base} ${styles} ${className}`}
    >
      {content}
    </button>
  );
}
