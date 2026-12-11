import { ArrowRight, Boxes, BrainCircuit, Code2 } from "lucide-react";

import { isLocale, type Locale } from "@/i18n/config";
import { company } from "@/lib/company";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { ButtonLink, Card, Eyebrow } from "@/components/ui";

const copy = {
  pt: {
    eyebrow: "Engenharia de software & produtos digitais",
    title1: "Construindo tecnologia.",
    title2: "Criando possibilidades.",
    subtitle: "Desenvolvemos produtos digitais e soluções de software inovadoras, pensadas para resolver problemas reais.",
    ctaProducts: "Conheça nossos produtos",
    ctaContact: "Fale conosco",
    productsEyebrow: "Nossos produtos",
    productsTitle: "Tecnologia com propósito para desafios do dia a dia.",
    pillarsEyebrow: "O que fazemos",
    pillars: [
      { title: "Engenharia de Software", text: "Aplicações web, mobile e desktop sob medida, com arquitetura sólida e foco em qualidade." },
      { title: "Produtos Digitais", text: "Criamos, publicamos e mantemos produtos próprios, do conceito à App Store." },
      { title: "Inteligência Artificial", text: "Soluções e produtos que usam IA para tornar processos mais simples e inteligentes." },
    ],
    aboutEyebrow: "Sobre a TheXCodes",
    aboutText: "Uma empresa brasileira de tecnologia, fundada em 2015 em Belo Horizonte, focada em engenharia de software, inovação e desenvolvimento de produtos digitais.",
    aboutCta: "Conheça a empresa",
    stats: [
      { value: "2015", label: "Fundada em" },
      { value: "BH", label: "Belo Horizonte, MG" },
      { value: "2", label: "Produtos próprios" },
    ],
  },
  en: {
    eyebrow: "Software engineering & digital products",
    title1: "Building technology.",
    title2: "Creating possibilities.",
    subtitle: "We build innovative digital products and software solutions designed to solve real-world problems.",
    ctaProducts: "Explore our products",
    ctaContact: "Contact us",
    productsEyebrow: "Our products",
    productsTitle: "Purpose-driven technology for everyday challenges.",
    pillarsEyebrow: "What we do",
    pillars: [
      { title: "Software Engineering", text: "Custom web, mobile and desktop applications with solid architecture and a focus on quality." },
      { title: "Digital Products", text: "We create, ship and maintain our own products, from concept to the App Store." },
      { title: "Artificial Intelligence", text: "Solutions and products that use AI to make processes simpler and smarter." },
    ],
    aboutEyebrow: "About TheXCodes",
    aboutText: "A Brazilian technology company founded in 2015 in Belo Horizonte, focused on software engineering, innovation and the development of digital products.",
    aboutCta: "About the company",
    stats: [
      { value: "2015", label: "Founded" },
      { value: "BH", label: "Belo Horizonte, Brazil" },
      { value: "2", label: "Own products" },
    ],
  },
};

const pillarIcons = [Code2, Boxes, BrainCircuit];

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "pt";
  const t = copy[locale];

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(22,227,186,0.18),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="container-page relative flex flex-col items-center py-24 text-center sm:py-32">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h1 className="mt-6 font-display text-5xl font-bold tracking-tight text-white sm:text-7xl">
            {t.title1}
            <br />
            <span className="text-gradient">{t.title2}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-300">{t.subtitle}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={`/${locale}/products`}>
              {t.ctaProducts} <ArrowRight size={16} />
            </ButtonLink>
            <ButtonLink href={`/${locale}/contact`} variant="ghost">
              {t.ctaContact}
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <Eyebrow>{t.productsEyebrow}</Eyebrow>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-bold text-white sm:text-4xl">{t.productsTitle}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} locale={locale} />
          ))}
        </div>
      </section>

      <section className="border-y border-white/5 bg-ink-900/50">
        <div className="container-page py-20">
          <Eyebrow>{t.pillarsEyebrow}</Eyebrow>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {t.pillars.map((p, i) => {
              const Icon = pillarIcons[i];
              return (
                <Card key={p.title}>
                  <Icon className="text-brand-400" size={28} />
                  <h3 className="mt-5 font-display text-xl font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-300">{p.text}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-page grid items-center gap-12 py-20 md:grid-cols-2">
        <div>
          <Eyebrow>{t.aboutEyebrow}</Eyebrow>
          <p className="mt-4 text-2xl leading-snug text-white">{t.aboutText}</p>
          <ButtonLink href={`/${locale}/about`} variant="ghost" className="mt-8">
            {t.aboutCta} <ArrowRight size={16} />
          </ButtonLink>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {t.stats.map((s) => (
            <Card key={s.label} className="text-center">
              <p className="font-display text-3xl font-bold text-brand-400">{s.value}</p>
              <p className="mt-1 text-xs text-ink-300">{s.label}</p>
            </Card>
          ))}
        </div>
        <p className="text-xs text-ink-500 md:col-span-2">
          {company.legalName} · CNPJ {company.cnpj}
        </p>
      </section>
    </>
  );
}
