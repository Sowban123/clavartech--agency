/**
 * ClavarTech logo: the CT mark plus the CLAVARTECH wordmark, taken from the official logo and
 * recoloured for the dark site (navy parts become off-white, the brand blue is kept).
 */
export function Logo({ className = '', showWordmark = true }: { className?: string; showWordmark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img src="/brand/mark.png" alt="" width={193} height={160} className="h-8 w-auto md:h-9" draggable={false} />
      {showWordmark ? (
        <img
          src="/brand/wordmark.png"
          alt="ClavarTech"
          width={733}
          height={84}
          className="h-[15px] w-auto md:h-[17px]"
          draggable={false}
        />
      ) : (
        <span className="sr-only">ClavarTech</span>
      )}
    </span>
  );
}
