
import Header from "@/components/Header";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Products from "@/components/Products";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900">
      <ThemeSwitcher />
      <Header />
      <Hero />
      <Features />
      <Products />
      <Footer />
      <Chatbot />
    </main>
  );
}
