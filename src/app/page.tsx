import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Categories from "@/components/Categories";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Products />
        <Categories />
        <WhyUs />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
