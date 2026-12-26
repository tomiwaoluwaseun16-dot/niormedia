interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? 'mx-auto max-w-3xl text-center' : ''}`}>
      <h2 className="mb-4 text-3xl font-medium tracking-tight text-[#f5f1e8] sm:text-4xl">
        {title}
      </h2>

      {subtitle && (
        <p className="text-base leading-relaxed text-white/55 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
