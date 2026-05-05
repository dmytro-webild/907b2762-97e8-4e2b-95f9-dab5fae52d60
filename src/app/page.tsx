"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeLargeTitles"
        background="none"
        cardStyle="glass-depth"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Domov",
          id: "hero",
        },
        {
          name: "O nas",
          id: "about",
        },
        {
          name: "Vozila",
          id: "products",
        },
        {
          name: "Kontakt",
          id: "contact",
        },
      ]}
      brandName="AutoDrive"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Vaš partner na cesti"
      description="Odkrijte vrhunsko izbiro novih in rabljenih vozil z garancijo in popolno servisno podporo."
      tag="PREMIUM AVTOMOBILI"
      buttons={[
        {
          text: "Preglej zalogo",
          href: "#products",
        },
        {
          text: "Kontaktiraj nas",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-looking-car-thinking-purchase_1303-14583.jpg",
          imageAlt: "luxury car dealership interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-black-white-background_23-2150498664.jpg",
          imageAlt: "car alloy wheel close up",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-standing-by-car-beach_23-2148756442.jpg",
          imageAlt: "luxury car driving coastal",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cushion-modern-car_1339-5504.jpg",
          imageAlt: "luxury car interior leather",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/business-men-work-with-tablet-computers-their-cars_1359-1340.jpg",
          imageAlt: "prestigious car garage minimalist",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/details-car-with-sunset-sky-reflecting-it_181624-43732.jpg",
          imageAlt: "car headlight LED glow",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="O NAS"
      title="Tradicija in zaupanje"
      description="Več kot 20 let izkušenj pri prodaji vozil."
      subdescription="Naša ekipa strokovnjakov vam pomaga najti vozilo, ki ustreza vašemu življenjskemu slogu."
      imageSrc="http://img.b2bpic.net/free-photo/woman-enjoying-her-financially-independence-while-buying-car_23-2149434340.jpg"
      mediaAnimation="slide-up"
      icon={ShieldCheck}
      imageAlt="happy car buyer handshake"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          label: "01",
          title: "Pregledana vozila",
          items: [
            "Tehnični pregled",
            "Servisna zgodovina",
            "Garancija",
          ],
        },
        {
          id: "f2",
          label: "02",
          title: "Financiranje",
          items: [
            "Hitri kredit",
            "Leasing",
            "Nizke obresti",
          ],
        },
        {
          id: "f3",
          label: "03",
          title: "Podpora",
          items: [
            "Servis na lokaciji",
            "Pomoč na cesti",
            "Nadomestno vozilo",
          ],
        },
      ]}
      title="Zakaj izbrati nas?"
      description="Popolna servisna podpora in vrhunska vozila."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Športni kupe",
          price: "45.000 €",
          variant: "Bencinski",
          imageSrc: "http://img.b2bpic.net/free-photo/successful-arab-man-wear-striped-shirt-sunglasses-pose-near-his-white-suv-car-stylish-arabian-men-transport_627829-4283.jpg",
          imageAlt: "luxury sports car black",
        },
        {
          id: "p2",
          name: "Cabrio Edition",
          price: "38.500 €",
          variant: "Hibridni",
          imageSrc: "http://img.b2bpic.net/free-photo/successful-arab-man-wear-striped-shirt-sunglasses-sitting-roof-his-white-suv-car_627829-4299.jpg",
          imageAlt: "red convertible car exterior",
        },
        {
          id: "p3",
          name: "SUV Pro",
          price: "52.000 €",
          variant: "Dizelski",
          imageSrc: "http://img.b2bpic.net/free-photo/car-front-empire-state-building_23-2150897565.jpg",
          imageAlt: "premium SUV urban landscape",
        },
        {
          id: "p4",
          name: "Eco City",
          price: "29.900 €",
          variant: "Električni",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-car-futuristic-road_23-2151021110.jpg",
          imageAlt: "hybrid car charging station",
        },
        {
          id: "p5",
          name: "Kompaktni model",
          price: "22.500 €",
          variant: "Bencinski",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-parking-with-trees_1127-341.jpg",
          imageAlt: "compact urban car white",
        },
        {
          id: "p6",
          name: "Karavan Edition",
          price: "35.000 €",
          variant: "Dizelski",
          imageSrc: "http://img.b2bpic.net/free-photo/couple-enjoying-time-camping-site_23-2149496851.jpg",
          imageAlt: "metallic station wagon parked",
        },
      ]}
      title="Trenutna zaloga"
      description="Najboljša ponudba vozil ta teden."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Številke, ki štejejo"
      tag="USPEŠNOST"
      metrics={[
        {
          id: "m1",
          value: "1500+",
          description: "Prodana vozila",
        },
        {
          id: "m2",
          value: "20+",
          description: "Let izkušenj",
        },
        {
          id: "m3",
          value: "100%",
          description: "Zadovoljni kupci",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Marko H.",
          role: "Inženir",
          company: "Tech Corp",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/frustrated-office-worker-complaining-gesturing-looking-disappointed-standing-white-backgrou_1258-110788.jpg",
        },
        {
          id: "2",
          name: "Ana K.",
          role: "Managerka",
          company: "Growth Co",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/successful-businesswoman-posing-outdoors_1262-16431.jpg",
        },
        {
          id: "3",
          name: "Luka P.",
          role: "Oblikovalec",
          company: "Lab XYZ",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/glad-man-showing-okay-gesture-approval-sign-giving-positive-reply-against-orange-background-attractive-guy-asserting-everything-is-ok-colorful-background_574295-6132.jpg",
        },
        {
          id: "4",
          name: "Sara Z.",
          role: "Direktorica",
          company: "Trend",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-business-woman-white-background-business-job_185193-110287.jpg",
        },
        {
          id: "5",
          name: "Janez M.",
          role: "Podjetnik",
          company: "Startups",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-woman-smiling-with-top-hat-thumbs-up_1187-1549.jpg",
        },
      ]}
      title="Mnenja naših kupcev"
      description="Kaj pravijo naše stranke po nakupu svojega sanjskega avtomobila."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Ali nudite garancijo?",
          content: "Seveda, na vsa rabljena vozila nudimo 12-mesečno jamstvo.",
        },
        {
          id: "q2",
          title: "Kako poteka financiranje?",
          content: "Uredimo hitri leasing ali kredit z nizkimi obrestmi.",
        },
        {
          id: "q3",
          title: "Ali vzamete staro vozilo?",
          content: "Da, opravimo cenitev vašega starega vozila v zamenjavo.",
        },
        {
          id: "q4",
          title: "Je možna testna vožnja?",
          content: "Seveda, testna vožnja je na voljo za vsa vozila na zalogi.",
        },
        {
          id: "q5",
          title: "Kako rezerviram vozilo?",
          content: "Vozilo lahko rezervirate preko spletnega obrazca ali nas obiščete v salonu.",
        },
      ]}
      sideTitle="Pogosta vprašanja"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Stopite v stik"
      description="Pišite nam za termin testne vožnje ali vprašanja."
      inputs={[
        {
          name: "ime",
          type: "text",
          placeholder: "Vaše ime",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Vaš email",
          required: true,
        },
      ]}
      textarea={{
        name: "sporocilo",
        placeholder: "Vaše sporočilo",
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-customer-with-business-person-car-dealership_23-2149117148.jpg"
      imageAlt="dealership customer service office"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="AutoDrive"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
