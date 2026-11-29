import type { ReactNode } from 'react'

function Svg({ size = 20, sw = 1.8, children }: { size?: number; sw?: number; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} aria-hidden="true">
      {children}
    </svg>
  )
}

type P = { size?: number }

export const Check = ({ size = 16 }: P) => <Svg size={size} sw={2.4}><path d="M5 12.5l4.5 4.5L19 7.5" /></Svg>
export const Chat = ({ size = 20 }: P) => <Svg size={size} sw={2}><path d="M21 11.5a8.5 8.5 0 01-12.6 7.4L3 20.5l1.7-5.1A8.5 8.5 0 1121 11.5z" /><path d="M8.5 10h7M8.5 13.5h4.5" /></Svg>
export const ChatPlain = ({ size = 18 }: P) => <Svg size={size}><path d="M21 11.5a8.5 8.5 0 01-12.6 7.4L3 20.5l1.7-5.1A8.5 8.5 0 1121 11.5z" /></Svg>
export const Shield = ({ size = 24 }: P) => <Svg size={size}><path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></Svg>
export const Rocket = ({ size = 24 }: P) => <Svg size={size}><path d="M12 2c3 3 4.5 6.5 4.5 10.5L12 17l-4.5-4.5C7.5 8.5 9 5 12 2z" /><path d="M7.5 12.5L4 15l1 4 3.5-1.5M16.5 12.5L20 15l-1 4-3.5-1.5" /><circle cx="12" cy="9" r="1.5" /></Svg>
export const Filter = ({ size = 20 }: P) => <Svg size={size}><path d="M4 5h16l-6 7v6l-4 2v-8z" /></Svg>
export const Info = ({ size = 18 }: P) => <Svg size={size}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></Svg>
export const Card = ({ size = 20 }: P) => <Svg size={size}><rect x="3" y="6" width="18" height="12" /><path d="M3 10h18M7 15h4" /></Svg>
export const Bag = ({ size = 20 }: P) => <Svg size={size}><path d="M5 8h14l-1 12H6z" /><path d="M9 8V6a3 3 0 016 0v2" /></Svg>
export const Bolt = ({ size = 20 }: P) => <Svg size={size}><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></Svg>
export const Hanger = ({ size = 20 }: P) => <Svg size={size}><path d="M10 6a2 2 0 114 0c0 1.2-2 1.6-2 3v1" /><path d="M12 10L3 17h18z" /></Svg>
export const Monitor = ({ size = 20 }: P) => <Svg size={size}><rect x="3" y="4" width="18" height="12" /><path d="M8 20h8M12 16v4" /></Svg>
export const Building = ({ size = 20 }: P) => <Svg size={size}><path d="M4 21V5l8-3v19M12 9h8v12M3 21h18M8 8h.01M8 12h.01M8 16h.01M16 13h.01M16 17h.01" /></Svg>
export const Store = ({ size = 20 }: P) => <Svg size={size}><path d="M3 9l2-5h14l2 5M3 9h18v11H3zM9 20v-6h6v6" /></Svg>
export const Plus = ({ size = 20 }: P) => <Svg size={size}><path d="M12 5v14M5 12h14" /></Svg>
export const Bars = ({ size = 20 }: P) => <Svg size={size}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></Svg>
export const Search = ({ size = 20 }: P) => <Svg size={size}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></Svg>
export const Folder = ({ size = 20 }: P) => <Svg size={size}><path d="M3 6h6l2 2h10v12H3z" /><path d="M8 14h8" /></Svg>
export const People = ({ size = 20 }: P) => <Svg size={size}><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0112 0v1M16 4a3 3 0 010 6M18 20v-1a6 6 0 00-2-4.5" /></Svg>
export const Scale = ({ size = 24 }: P) => <Svg size={size}><path d="M12 3v18M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z" /></Svg>
export const Lock = ({ size = 18 }: P) => <Svg size={size}><rect x="5" y="10" width="14" height="10" /><path d="M8 10V7a4 4 0 018 0v3" /></Svg>
export const Megaphone = ({ size = 20 }: P) => <Svg size={size}><path d="M3 11l15-6v14L3 13z" /><path d="M7 13v5h4v-4" /></Svg>
export const Gear = ({ size = 20 }: P) => <Svg size={size}><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" /></Svg>
export const Mail = ({ size = 18 }: P) => <Svg size={size}><rect x="3" y="5" width="18" height="14" /><path d="M3 7l9 6 9-6" /></Svg>
export const Close = ({ size = 22 }: P) => <Svg size={size} sw={2}><path d="M6 6l12 12M6 18L18 6" /></Svg>
export const Menu = ({ size = 22 }: P) => <Svg size={size} sw={2}><path d="M4 8h16M4 16h16" /></Svg>
