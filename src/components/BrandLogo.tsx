type BrandLogoProps = {
  variant?: "header" | "footer";
  className?: string;
};

export default function BrandLogo({ variant = "header", className = "" }: BrandLogoProps) {
  const isHeader = variant === "header";

  return (
    <img
      src="/logo-nav.png"
      alt="KB Agency"
      width={376}
      height={280}
      className={`object-contain object-left w-auto shrink-0 ${
        isHeader ? "h-[48px] sm:h-[54px]" : "h-[60px]"
      } ${className}`}
    />
  );
}
