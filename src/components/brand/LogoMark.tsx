type LogoMarkProps = {
  className?: string;
  sizeClassName?: string;
};

export function LogoMark({
  className = "",
  sizeClassName = "h-12 w-12",
}: LogoMarkProps) {
  return (
    <span
      aria-label="MODERGENCE Logo"
      role="img"
      className={`relative inline-block ${sizeClassName} ${className}`}
    >
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(103,232,249,0.9),transparent_42%),radial-gradient(circle_at_70%_70%,rgba(251,191,36,0.88),transparent_38%),linear-gradient(135deg,rgba(255,255,255,0.96),rgba(148,163,184,0.92))] [mask-image:url('/logo_modergence.svg')] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] [-webkit-mask-image:url('/logo_modergence.svg')] [-webkit-mask-position:center] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:contain]" />
      <span className="absolute inset-0 opacity-70 blur-[16px] bg-[radial-gradient(circle_at_35%_35%,rgba(103,232,249,0.55),transparent_46%),radial-gradient(circle_at_68%_68%,rgba(251,191,36,0.5),transparent_42%)] [mask-image:url('/logo_modergence.svg')] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] [-webkit-mask-image:url('/logo_modergence.svg')] [-webkit-mask-position:center] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:contain]" />
    </span>
  );
}
