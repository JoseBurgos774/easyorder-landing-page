/**
 * SvgIcon – Renderiza un ícono del sprite SVG inline.
 *
 * Uso:
 *   <SvgIcon id="icon-qr"        className="w-6 h-6" />
 *   <SvgIcon id="icon-menu"      className="w-6 h-6" />
 *   <SvgIcon id="icon-inventory" className="w-6 h-6" />
 *   <SvgIcon id="icon-tables"    className="w-6 h-6" />
 *
 * IDs válidos (definidos en SvgSprite.tsx):
 *   icon-qr | icon-menu | icon-inventory | icon-tables
 */

export type SvgIconId =
  | 'icon-qr'
  | 'icon-menu'
  | 'icon-inventory'
  | 'icon-tables'

interface SvgIconProps {
  id: SvgIconId
  className?: string
  style?: React.CSSProperties
  title?: string          // texto accesible opcional
}

export default function SvgIcon({ id, className, style, title }: SvgIconProps) {
  return (
    <svg
      className={className}
      style={style}
      aria-hidden={title ? undefined : true}
      focusable="false"
      role={title ? 'img' : undefined}
    >
      {title && <title>{title}</title>}
      <use href={`#${id}`} />
    </svg>
  )
}
