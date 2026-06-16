import { useState, useEffect, useRef } from "react";
import { Cpu, Wrench, Copy, Key, ChevronRight, Globe } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

type LangCode = "nl" | "en" | "de" | "fr" | "ar";

const LANGUAGES: { code: LangCode; label: string }[] = [
  { code: "nl", label: "NL" },
  { code: "en", label: "EN" },
  { code: "de", label: "DE" },
  { code: "fr", label: "FR" },
  { code: "ar", label: "AR" },
];

type Translations = {
  navContact: string;
  badge: string;
  headline: string;
  subheadline: string;
  cta: string;
  aboutTitle: string;
  aboutBody: string;
  servicesTitle: string;
  servicesSubtitle: string;
  services: { title: string; desc: string }[];
  contactTitle: string;
  contactDesc: string;
  nameLabel: string;
  garageLabel: string;
  phoneLabel: string;
  messageLabel: string;
  submitBtn: string;
  successMsg: string;
  emailLabel: string;
  kvkLabel: string;
  footer: string;
};

const T: Record<LangCode, Translations> = {
  nl: {
    navContact: "[ CONTACT ]",
    badge: "SYSTEEM ONLINE",
    headline: "Professionele Mobiele Autodiagnostiek & ECU Tuning",
    subheadline:
      "Geavanceerde software op dealerniveau, module klonen en chiptuning direct op uw werkplaatsvloer. Heel Noord Brabant.",
    cta: "Specialist Contacteren",
    aboutTitle: "Dealer Bezoek Omzeilen",
    aboutBody:
      "Wij zijn een mobiele specialist die onafhankelijke garages helpt dure dealerbezoeken te omzeilen. Wij komen naar uw locatie met hoogwaardige master-diagnose en programmeerhardware om complexe software-lockouts, componentbeveiligingen en voertuigfouten direct op uw werkplaatsvloer op te lossen.",
    servicesTitle: "Kernservices",
    servicesSubtitle: "SELECTEER_DIENST",
    services: [
      {
        title: "Geavanceerde Voertuigdiagnostiek & Foutopsporing",
        desc: "Diepgaand scannen, live datalogging en nauwkeurige foutopsporing met dealer-grade protocollen voor alle grote merken.",
      },
      {
        title: "ECU Remapping & Chiptuning",
        desc: "Aangepaste Stage 1 & 2 maps. Professionele DPF-, EGR- en AdBlue-oplossingen op maat van uw klant.",
      },
      {
        title: "Module Klonen, Flashen & Coderen",
        desc: "Directe EEPROM/Flash uitlezing voor module-vervanging. SCN-codering, aanpassingen en retrofits ter plaatse geprogrammeerd.",
      },
      {
        title: "Componentbeveiliging & Sleutelprogrammering",
        desc: "Verwijdering van componentbeveiliging op VAG/BMW. Veilige sleutelprogrammering en immobilisatoraanpassing op dealerniveau.",
      },
    ],
    contactTitle: "Service Aanvragen",
    contactDesc:
      "Beschikbaar voor onafhankelijke garages in Noord Brabant. Vul het formulier in of neem direct contact op.",
    nameLabel: "Contactnaam",
    garageLabel: "Garage / Bedrijfsnaam",
    phoneLabel: "Telefoonnummer",
    messageLabel: "Voertuigprobleem / Gewenste Service",
    submitBtn: "VERZOEK VERZENDEN",
    successMsg: "Bericht verzonden. Wij nemen spoedig contact op.",
    emailLabel: "E-MAIL",
    kvkLabel: "KvK / Kamer van Koophandel",
    footer: "ALLE SYSTEMEN NOMINAAL.",
  },
  en: {
    navContact: "[ CONTACT ]",
    badge: "SYSTEM ONLINE",
    headline: "Professional Mobile Car Diagnostics & ECU Tuning",
    subheadline:
      "Advanced dealer-level software solutions, module cloning, and chiptuning delivered straight to your workshop floor. All of Noord Brabant.",
    cta: "Contact Specialist",
    aboutTitle: "Bypass the Dealer",
    aboutBody:
      "We're a mobile specialist helping independent garages bypass expensive dealer visits. We come to your location with high-end master diagnostic and programming hardware to resolve complex software lockouts, component protections, and vehicle faults — instantly, on your shop floor.",
    servicesTitle: "Core Services",
    servicesSubtitle: "SELECT_OPERATION",
    services: [
      {
        title: "Advanced Vehicle Diagnostics & Fault Tracing",
        desc: "Deep-level scanning, live data logging, and precise fault isolation using dealer-grade protocols across all major brands.",
      },
      {
        title: "ECU Remapping & Chip Tuning",
        desc: "Custom Stage 1 & 2 maps. Professional solutions for DPF, EGR, and AdBlue systems tailored to your client.",
      },
      {
        title: "Module Cloning, Flashing & Coding",
        desc: "Direct EEPROM/Flash reads for module replacement. SCN coding, adaptations, and retrofits programmed on-site.",
      },
      {
        title: "Component Protection & Key Programming",
        desc: "Removal of component protection on VAG/BMW. Secure dealer-level key programming and immobilizer adaptation.",
      },
    ],
    contactTitle: "Request Service",
    contactDesc:
      "Available for independent garages in Noord Brabant. Fill out the form or reach out directly for urgent support.",
    nameLabel: "Contact Name",
    garageLabel: "Garage / Business Name",
    phoneLabel: "Phone Number",
    messageLabel: "Vehicle Issue / Required Service",
    submitBtn: "TRANSMIT REQUEST",
    successMsg: "Message sent. We will contact you shortly.",
    emailLabel: "EMAIL",
    kvkLabel: "KvK / Chamber of Commerce",
    footer: "ALL SYSTEMS NOMINAL.",
  },
  de: {
    navContact: "[ KONTAKT ]",
    badge: "SYSTEM ONLINE",
    headline: "Professionelle Mobile KFZ-Diagnose & ECU Tuning",
    subheadline:
      "Modernste Diagnoselösungen auf Händlerniveau, Modul-Klonen und Chiptuning direkt in Ihrer Werkstatt. Ganz Noord Brabant.",
    cta: "Spezialisten Kontaktieren",
    aboutTitle: "Händlerbesuch Umgehen",
    aboutBody:
      "Wir sind ein mobiler Spezialist, der unabhängigen Werkstätten hilft, teure Händlerbesuche zu umgehen. Wir kommen zu Ihnen mit professioneller Master-Diagnose- und Programmierhardware, um komplexe Software-Sperren, Komponentenschutz und Fahrzeugfehler sofort in Ihrer Werkstatt zu lösen.",
    servicesTitle: "Kernleistungen",
    servicesSubtitle: "DIENST_WÄHLEN",
    services: [
      {
        title: "Erweiterte Fahrzeugdiagnose & Fehlersuche",
        desc: "Tiefes Scanning, Live-Datenprotokollierung und präzise Fehlerisolierung mit Händler-Protokollen für alle Marken.",
      },
      {
        title: "ECU Remapping & Chiptuning",
        desc: "Individuelle Stage 1 & 2 Maps. Professionelle Lösungen für DPF, EGR und AdBlue-Systeme.",
      },
      {
        title: "Modul-Klonen, Flashen & Codieren",
        desc: "Direkte EEPROM/Flash-Auslesungen für Modulaustausch. SCN-Codierung, Anpassungen und Retrofits vor Ort.",
      },
      {
        title: "Komponentenschutz & Schlüsselprogrammierung",
        desc: "Entfernung des Komponentenschutzes bei VAG/BMW. Sichere Schlüsselprogrammierung auf Händlerniveau.",
      },
    ],
    contactTitle: "Service Anfragen",
    contactDesc:
      "Verfügbar für unabhängige Werkstätten in Noord Brabant. Formular ausfüllen oder direkt kontaktieren.",
    nameLabel: "Ansprechpartner",
    garageLabel: "Werkstatt / Firmenname",
    phoneLabel: "Telefonnummer",
    messageLabel: "Fahrzeugproblem / Gewünschter Service",
    submitBtn: "ANFRAGE SENDEN",
    successMsg: "Nachricht gesendet. Wir melden uns in Kürze.",
    emailLabel: "E-MAIL",
    kvkLabel: "KvK / Handelskammer",
    footer: "ALLE SYSTEME NOMINAL.",
  },
  fr: {
    navContact: "[ CONTACT ]",
    badge: "SYSTÈME EN LIGNE",
    headline: "Diagnostic Automobile Mobile Professionnel & Tuning ECU",
    subheadline:
      "Solutions logicielles de niveau concessionnaire, clonage de modules et chiptuning directement dans votre atelier. Tout Noord Brabant.",
    cta: "Contacter un Spécialiste",
    aboutTitle: "Contourner le Concessionnaire",
    aboutBody:
      "Nous sommes un spécialiste mobile aidant les garages indépendants à éviter les visites coûteuses chez le concessionnaire. Nous venons chez vous avec du matériel de diagnostic et de programmation master haut de gamme pour résoudre les blocages logiciels, protections de composants et défauts — instantanément, dans votre atelier.",
    servicesTitle: "Services Principaux",
    servicesSubtitle: "SÉLECTIONNER_OPÉRATION",
    services: [
      {
        title: "Diagnostic Avancé & Traçage des Pannes",
        desc: "Scanning profond, journalisation de données en direct et isolation précise des pannes avec des protocoles de niveau concessionnaire.",
      },
      {
        title: "Reprogrammation ECU & Chiptuning",
        desc: "Cartes Stage 1 & 2 personnalisées. Solutions professionnelles pour systèmes DPF, EGR et AdBlue.",
      },
      {
        title: "Clonage, Flashage & Codage de Modules",
        desc: "Lectures EEPROM/Flash directes pour remplacement de modules. Codage SCN, adaptations et retrofits sur place.",
      },
      {
        title: "Protection de Composants & Programmation de Clés",
        desc: "Suppression de la protection de composants sur VAG/BMW. Programmation de clés et adaptation d'antidémarrage niveau concessionnaire.",
      },
    ],
    contactTitle: "Demander un Service",
    contactDesc:
      "Disponible pour les garages indépendants dans la région Noord Brabant. Remplissez le formulaire ou contactez-nous directement.",
    nameLabel: "Nom du Contact",
    garageLabel: "Nom du Garage / Entreprise",
    phoneLabel: "Numéro de Téléphone",
    messageLabel: "Problème Véhicule / Service Requis",
    submitBtn: "ENVOYER LA DEMANDE",
    successMsg: "Message envoyé. Nous vous contacterons sous peu.",
    emailLabel: "E-MAIL",
    kvkLabel: "KvK / Chambre de Commerce",
    footer: "TOUS SYSTÈMES NOMINAUX.",
  },
  ar: {
    navContact: "[ تواصل ]",
    badge: "النظام متصل",
    headline: "تشخيص احترافي متنقل للسيارات وضبط وحدة ECU",
    subheadline:
      "حلول برمجية متطورة بمستوى الوكالة، استنساخ الوحدات وضبط الشرائح مباشرة في ورشتك. منطقة نورد برابانت بأكملها.",
    cta: "تواصل مع المختص",
    aboutTitle: "تجاوز الوكالة",
    aboutBody:
      "نحن متخصصون متنقلون نساعد مراكز الخدمة المستقلة على تجنب الزيارات المكلفة للوكالات. نأتي إلى موقعك بأجهزة تشخيص وبرمجة احترافية متقدمة لحل إشكاليات البرامج المعقدة وحماية المكونات وأعطال المركبات — فوراً في ورشتك.",
    servicesTitle: "الخدمات الأساسية",
    servicesSubtitle: "اختر_الخدمة",
    services: [
      {
        title: "تشخيص متقدم للمركبات وتتبع الأعطال",
        desc: "فحص عميق وتسجيل بيانات حي وعزل دقيق للأعطال باستخدام بروتوكولات بمستوى الوكالة لجميع الماركات الكبرى.",
      },
      {
        title: "إعادة برمجة ECU وضبط الشريحة",
        desc: "خرائط Stage 1 و 2 مخصصة. حلول احترافية لأنظمة DPF وEGR وAdBlue.",
      },
      {
        title: "استنساخ وفلاش وترميز الوحدات",
        desc: "قراءات EEPROM/Flash مباشرة لاستبدال الوحدات. ترميز SCN وتكييفات وتحديثات في الموقع.",
      },
      {
        title: "حماية المكونات وبرمجة المفاتيح",
        desc: "إزالة حماية المكونات على VAG/BMW. برمجة مفاتيح آمنة على مستوى الوكالة وتكييف جهاز منع التشغيل.",
      },
    ],
    contactTitle: "طلب خدمة",
    contactDesc:
      "متاح لمراكز الخدمة المستقلة في منطقة نورد برابانت. املأ النموذج أو تواصل معنا مباشرة.",
    nameLabel: "اسم المسؤول",
    garageLabel: "اسم المرآب / الشركة",
    phoneLabel: "رقم الهاتف",
    messageLabel: "مشكلة المركبة / الخدمة المطلوبة",
    submitBtn: "إرسال الطلب",
    successMsg: "تم إرسال الرسالة. سنتواصل معك قريباً.",
    emailLabel: "البريد الإلكتروني",
    kvkLabel: "KvK / غرفة التجارة",
    footer: "جميع الأنظمة تعمل بشكل طبيعي.",
  },
};

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  garageName: z.string().min(2, "Garage name is required"),
  phone: z.string().min(8, "Valid phone number is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

const serviceIcons = [Wrench, Cpu, Copy, Key];

export default function Home() {
  const [lang, setLang] = useState<LangCode>("nl");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const t = T[lang];
  const isRtl = lang === "ar";

  useEffect(() => {
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    return () => {
      document.documentElement.dir = "ltr";
    };
  }, [isRtl]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", garageName: "", phone: "", message: "" },
  });

  function onSubmit(_values: z.infer<typeof formSchema>) {
    toast.success(t.successMsg);
    form.reset();
  }

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <Cpu className="w-5 h-5 text-primary" />
            <span className="font-bold text-lg tracking-tight">
              VORTEX<span className="text-primary">.AUTO</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Language switcher */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen((o) => !o)}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground font-mono text-xs transition-colors"
                data-testid="button-language-switcher"
                aria-label="Switch language"
              >
                <Globe className="w-3.5 h-3.5" />
                {lang.toUpperCase()}
              </button>
              {dropdownOpen && (
                <div className="absolute top-full mt-1 end-0 bg-card border border-border shadow-xl z-50 min-w-[80px]">
                  {LANGUAGES.map(({ code, label }) => (
                    <button
                      key={code}
                      onClick={() => { setLang(code); setDropdownOpen(false); }}
                      className={`w-full text-start px-4 py-2 font-mono text-xs transition-colors hover:bg-primary/10 hover:text-primary ${
                        code === lang ? "text-primary bg-primary/5" : "text-muted-foreground"
                      }`}
                      data-testid={`button-lang-${code}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Button
              variant="ghost"
              className="font-mono text-xs shrink-0"
              onClick={scrollToContact}
              data-testid="button-nav-contact"
            >
              {t.navContact}
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              {t.badge}
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tighter">
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-[hsl(4,72%,58%)] via-[hsl(4,72%,44%)] to-[hsl(4,60%,28%)]">
                Vortex Auto
              </span>
              <br />
              <span className="text-foreground">Diagnostics & Tuning</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              {t.headline}
            </p>
            <p className="text-base text-muted-foreground/80 max-w-lg leading-relaxed">
              {t.subheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button
                size="lg"
                className="h-14 px-8 text-base font-medium rounded-none bg-primary hover:bg-primary/85 transition-colors"
                onClick={scrollToContact}
                data-testid="button-contact-hero"
              >
                {t.cta} <ChevronRight className="ms-2 w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="hidden md:block relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/15 to-transparent opacity-60 blur-3xl rounded-full"></div>
            <div className="border border-border bg-card p-6 relative z-10 shadow-2xl overflow-hidden group">
              <div className="absolute top-0 start-0 w-1 h-full bg-gradient-to-b from-[hsl(4,72%,58%)] to-[hsl(4,60%,28%)]"></div>
              <div className="font-mono text-sm text-muted-foreground space-y-2 opacity-70 group-hover:opacity-100 transition-opacity">
                <p>{`> INIT DIAGNOSTIC SEQUENCE...`}</p>
                <p>{`> SCANNING MODULES [OK]`}</p>
                <p>{`> READING DTCs...`}</p>
                <p className="text-destructive">{`> 2 FAULTS DETECTED IN ENGINE CONTROL MODULE`}</p>
                <p>{`> ESTABLISHING SECURE CONNECTION...`}</p>
                <p className="text-primary animate-pulse">{`> AWAITING INPUT_`}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <div className="w-8 h-1 bg-gradient-to-r from-[hsl(4,72%,58%)] to-[hsl(4,60%,28%)] shrink-0"></div>
              {t.aboutTitle}
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">{t.aboutBody}</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold tracking-tight">{t.servicesTitle}</h2>
            <p className="text-muted-foreground font-mono mt-4">{t.servicesSubtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {t.services.map((service, i) => {
              const Icon = serviceIcons[i];
              return (
                <Card
                  key={i}
                  className="bg-card border-border hover:border-primary/50 transition-all duration-300 group rounded-none"
                  data-testid={`card-service-${i}`}
                >
                  <CardContent className="p-8">
                    <Icon className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground">{service.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold tracking-tight mb-6">{t.contactTitle}</h2>
            <p className="text-muted-foreground mb-12 max-w-md">{t.contactDesc}</p>

            <div className="space-y-4 font-mono text-sm">
              <div className="flex items-center gap-4 border border-border p-4">
                <span className="text-muted-foreground shrink-0">{t.emailLabel}:</span>
                <a
                  href="mailto:info@vortexautodiagnostics.nl"
                  className="text-primary hover:underline transition-all break-all"
                  data-testid="link-email"
                >
                  info@vortexautodiagnostics.nl
                </a>
              </div>
              <div className="flex items-center gap-4 border border-border p-4">
                <span className="text-muted-foreground shrink-0">{t.kvkLabel}:</span>
                <span className="text-foreground">99894343</span>
              </div>
            </div>
          </div>

          <div className="bg-background border border-border p-8 relative">
            <div className="absolute top-0 start-0 w-full h-1 bg-gradient-to-r from-[hsl(4,72%,58%)] to-[hsl(4,60%,28%)]"></div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono uppercase text-xs text-muted-foreground">
                        {t.nameLabel}
                      </FormLabel>
                      <FormControl>
                        <Input
                          className="bg-card border-border focus-visible:ring-primary rounded-none"
                          {...field}
                          data-testid="input-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="garageName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono uppercase text-xs text-muted-foreground">
                        {t.garageLabel}
                      </FormLabel>
                      <FormControl>
                        <Input
                          className="bg-card border-border focus-visible:ring-primary rounded-none"
                          {...field}
                          data-testid="input-garageName"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono uppercase text-xs text-muted-foreground">
                        {t.phoneLabel}
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          className="bg-card border-border focus-visible:ring-primary rounded-none"
                          {...field}
                          data-testid="input-phone"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono uppercase text-xs text-muted-foreground">
                        {t.messageLabel}
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          className="min-h-[120px] bg-card border-border focus-visible:ring-primary rounded-none resize-none"
                          {...field}
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full h-12 rounded-none bg-primary hover:bg-primary/85 font-mono text-sm tracking-widest transition-colors"
                  data-testid="button-submit"
                >
                  {t.submitBtn}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border text-center text-muted-foreground font-mono text-xs">
        <p>
          &copy; {new Date().getFullYear()} VORTEX AUTO DIAGNOSTICS & TUNING. {t.footer}
        </p>
      </footer>
    </div>
  );
}
