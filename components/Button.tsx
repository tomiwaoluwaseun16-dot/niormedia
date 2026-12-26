import Link from 'next/link';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
}

export default function Button({
  children,
  href,
  variant = 'primary',
  onClick,
  type = 'button',
  className = '',
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium transition-all duration-200 cursor-pointer';

  const variants = {
    primary:
      'bg-[#d4af37] text-black font-semibold shadow-lg shadow-[#d4af37]/15 hover:bg-[#f2d99a]',
    secondary:
      'bg-[#151515] text-white border border-white/10 hover:border-[#d4af37]/50 hover:text-[#d4af37]',
    outline:
      'bg-transparent text-[#f5f1e8] border border-[#d4af37]/40 hover:bg-[#d4af37]/10 hover:border-[#d4af37]',
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedStyles}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedStyles}>
      {children}
    </button>
  );
}
