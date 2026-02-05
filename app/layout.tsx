import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Rooted - Grow Deeper in Faith',
    description: 'Grow deeper in faith. One step, one verse, one prayer at a time.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
