import "./globals.css";

export const metadata = {
  title: "Tonight With Shraddha",
  description: "A cinematic night-to-sunrise interactive gift for Shraddha Yadav."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
