import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: '바다식탁 | 신선한 생선가게', description: '바다의 신선함을 오늘의 식탁으로' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ko"><body>{children}</body></html>; }
