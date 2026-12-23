/** Shared editorial section header with a masked, line-by-line heading. */
export default function SectionHeading({
  eyebrow,
  lines,
  className = '',
  size = 'lg',
  children,
}) {
  const sizeClass = {
    hero: 'display-hero',
    xl: 'display-xl',
    lg: 'display-lg',
    md: 'display-md',
  }[size] || 'display-lg'

  return (
    <div className={className}>
      {eyebrow && (
        <span className="eyebrow mb-8 text-brown before:content-[''] before:block before:w-[1.8rem] before:h-px before:bg-current before:opacity-55 before:shrink-0" data-reveal>
          {eyebrow}
        </span>
      )}
      <h2 className={`${sizeClass} text-balance`} data-split>
        {lines.map((line, index) => (
          <span className="block" key={`${line}-${index}`}>
            {line}
          </span>
        ))}
      </h2>
      {children}
    </div>
  )
}
