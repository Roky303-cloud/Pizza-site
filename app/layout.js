import "./globals.css";
import CartProvider from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "FriendlyPizzaria | Fresh, Hot Pizza Delivered",
  description: "Order fresh handmade pizza, sides, desserts and drinks from FriendlyPizzaria for delivery or carryout.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
