type IconProps = { size?: number; className?: string; stroke?: number };

const base = (size: number, stroke: number, children: any, className?: string) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden
  >
    {children}
  </svg>
);

export function IconHome({ size = 22, stroke = 1.75, className }: IconProps) {
  return base(size, stroke, (<><path d="M3 10.5 12 3l9 7.5" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></>), className);
}
export function IconSearch({ size = 22, stroke = 1.75, className }: IconProps) {
  return base(size, stroke, (<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>), className);
}
export function IconBell({ size = 22, stroke = 1.75, className }: IconProps) {
  return base(size, stroke, (<><path d="M6 9a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9" /><path d="M10 21a2 2 0 0 0 4 0" /></>), className);
}
export function IconDownload({ size = 22, stroke = 1.75, className }: IconProps) {
  return base(size, stroke, (<><path d="M12 3v12" /><path d="m7 11 5 5 5-5" /><path d="M4 21h16" /></>), className);
}
export function IconPlay({ size = 22, stroke = 1.75, className }: IconProps) {
  return base(size, stroke, <path d="M8 5.5v13l11-6.5L8 5.5z" fill="currentColor" stroke="none" />, className);
}
export function IconPlus({ size = 22, stroke = 1.75, className }: IconProps) {
  return base(size, stroke, (<><path d="M12 5v14" /><path d="M5 12h14" /></>), className);
}
export function IconInfo({ size = 22, stroke = 1.75, className }: IconProps) {
  return base(size, stroke, (<><circle cx="12" cy="12" r="9" /><path d="M12 11v6" /><path d="M12 8h.01" /></>), className);
}
export function IconMore({ size = 22, stroke = 1.75, className }: IconProps) {
  return base(size, stroke, (<><circle cx="12" cy="5" r="1.2" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" /><circle cx="12" cy="19" r="1.2" fill="currentColor" stroke="none" /></>), className);
}
export function IconUser({ size = 22, stroke = 1.75, className }: IconProps) {
  return base(size, stroke, (<><circle cx="12" cy="8" r="4" /><path d="M4 20c1.5-3.5 4-5 8-5s6.5 1.5 8 5" /></>), className);
}
export function IconLogout({ size = 22, stroke = 1.75, className }: IconProps) {
  return base(size, stroke, (<><path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5" /><path d="M16 12H8" /><path d="m14 8 4 4-4 4" /></>), className);
}
export function IconClips({ size = 22, stroke = 1.75, className }: IconProps) {
  return base(size, stroke, (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M10 9.5v5l5-2.5-5-2.5z" fill="currentColor" stroke="none" /></>), className);
}
export function IconClose({ size = 22, stroke = 1.75, className }: IconProps) {
  return base(size, stroke, (<><path d="M6 6l12 12" /><path d="M18 6 6 18" /></>), className);
}
export function IconThumb({ size = 22, stroke = 1.75, className }: IconProps) {
  return base(size, stroke, (<><path d="M7 11v9h3v-9H7z" /><path d="M10 11.5 12 4a2 2 0 0 1 2 2v3h5.2a1.5 1.5 0 0 1 1.45 1.9l-1.3 6A2 2 0 0 1 17.4 20H10" /></>), className);
}
export function IconShare({ size = 22, stroke = 1.75, className }: IconProps) {
  return base(size, stroke, (<><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="m8.2 10.8 7.6-4.6" /><path d="m8.2 13.2 7.6 4.6" /></>), className);
}
export function IconCheck({ size = 22, stroke = 1.75, className }: IconProps) {
  return base(size, stroke, <path d="M5 13l4 4L19 7" />, className);
}
