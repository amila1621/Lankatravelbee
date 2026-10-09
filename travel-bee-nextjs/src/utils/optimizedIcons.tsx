/**
 * Optimized icon components to reduce bundle size
 * Instead of importing the entire lucide-react library,
 * we create lightweight SVG components for commonly used icons
 */

interface IconProps {
  className?: string;
  size?: number;
  color?: string;
}

// Commonly used icons as lightweight SVG components
export const ChevronRightIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill="none" stroke={color} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

export const StarIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill={color} viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

export const MapPinIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill="none" stroke={color} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export const CalendarIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill="none" stroke={color} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

export const UsersIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill="none" stroke={color} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

export const CarIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill="none" stroke={color} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

export const PhoneIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill="none" stroke={color} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

export const EmailIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill="none" stroke={color} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

export const CheckIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill="none" stroke={color} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export const XIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill="none" stroke={color} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export const MenuIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill="none" stroke={color} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

export const ChevronLeftIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill="none" stroke={color} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

export const BusIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill="none" stroke={color} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 6h8M3 6h18v12H3V6zM3 14h18M7 18v2m10-2v2M5 10h2m10 0h2" />
  </svg>
);

export const TruckIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill="none" stroke={color} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8zM5.5 21a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm13 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
  </svg>
);

export const ArrowRightIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill="none" stroke={color} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

export const LoadingIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={`animate-spin ${className}`} fill="none" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
    <path fill={color} d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" className="opacity-75" />
  </svg>
);

// Social media icons
export const FacebookIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill={color} viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

export const InstagramIcon = ({ className = '', size = 20, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} className={className} fill={color} viewBox="0 0 24 24">
    <path d="M12.017 0C8.396 0 7.989.013 7.041.048 5.51.084 4.572.26 3.789.496A5.038 5.038 0 0 0 1.934 1.64a5.014 5.014 0 0 0-1.144 1.855C.554 4.278.378 5.216.342 6.747.307 7.695.294 8.102.294 11.723s.013 4.028.048 4.976c.036 1.531.212 2.469.448 3.252.236.784.52 1.337.997 1.855a5.038 5.038 0 0 0 1.855 1.144c.783.236 1.721.412 3.252.448.948.035 1.355.048 4.976.048s4.028-.013 4.976-.048c1.531-.036 2.469-.212 3.252-.448a5.014 5.014 0 0 0 1.855-.997 5.038 5.038 0 0 0 1.144-1.855c.236-.783.412-1.721.448-3.252.035-.948.048-1.355.048-4.976s-.013-4.028-.048-4.976c-.036-1.531-.212-2.469-.448-3.252a5.014 5.014 0 0 0-.997-1.855A5.038 5.038 0 0 0 20.307.342C19.524.106 18.586-.07 17.055-.106 16.107-.141 15.7-.154 12.079-.154H12.017zm-.132 1.847h.132c3.538 0 3.96.014 5.356.092 1.28.058 1.975.27 2.437.447.613.238 1.05.523 1.509.982.459.459.744.896.982 1.509.177.462.389 1.157.447 2.437.078 1.396.092 1.818.092 5.356s-.014 3.96-.092 5.356c-.058 1.28-.27 1.975-.447 2.437-.238.613-.523 1.05-.982 1.509-.459.459-.896.744-1.509.982-.462.177-1.157.389-2.437.447-1.396.078-1.818.092-5.356.092s-3.96-.014-5.356-.092c-1.28-.058-1.975-.27-2.437-.447-.613-.238-1.05-.523-1.509-.982-.459-.459-.744-.896-.982-1.509-.177-.462-.389-1.157-.447-2.437-.078-1.396-.092-1.818-.092-5.356s.014-3.96.092-5.356c.058-1.28.27-1.975.447-2.437.238-.613.523-1.05.982-1.509.459-.459.896-.744 1.509-.982.462-.177 1.157-.389 2.437-.447 1.218-.055 1.69-.07 4.224-.087v.098zm8.385 2.498a1.154 1.154 0 1 1-2.308 0 1.154 1.154 0 0 1 2.308 0zm-8.253 2.09c-3.618 0-6.553 2.935-6.553 6.553s2.935 6.553 6.553 6.553 6.553-2.935 6.553-6.553-2.935-6.553-6.553-6.553zm0 1.846a4.707 4.707 0 1 1 0 9.414 4.707 4.707 0 0 1 0-9.414z" />
  </svg>
);

// Create a mapping for easy icon selection
export const Icons = {
  chevronRight: ChevronRightIcon,
  chevronLeft: ChevronLeftIcon,
  star: StarIcon,
  mapPin: MapPinIcon,
  calendar: CalendarIcon,
  users: UsersIcon,
  car: CarIcon,
  bus: BusIcon,
  truck: TruckIcon,
  phone: PhoneIcon,
  email: EmailIcon,
  check: CheckIcon,
  x: XIcon,
  menu: MenuIcon,
  arrowRight: ArrowRightIcon,
  loading: LoadingIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
} as const;

export type IconName = keyof typeof Icons;