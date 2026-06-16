import { useState, useEffect, useRef } from "react";
import { Cpu, Wrench, Copy, Key, ChevronRight, Globe, Phone, Mail } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
  tagline: string;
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
  phoneContactLabel: string;
  kvkLabel: string;
  footer: string;
  waMessage: string;
  faqTitle: string;
  faqSubtitle: string;
  faqs: { q: string; a: string }[];
};

const T: Record<LangCode, Translations> = {
  nl: {
    navContact: "[ CONTACT ]",
    badge: "SYSTEEM ONLINE",
    tagline: "PROFESSIONEEL. PRECIES. KRACHTIG.",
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
    phoneContactLabel: "TELEFOON",
    kvkLabel: "KvK / Kamer van Koophandel",
    footer: "ALLE SYSTEMEN NOMINAAL.",
    waMessage: "Hallo, ik heb een vraag over uw mobiele autodiagnostiek service. Kunt u mij helpen?",
    faqTitle: "Veelgestelde Vragen",
    faqSubtitle: "VEELGESTELDE_VRAGEN",
    faqs: [
      { q: "Met welke automerken werkt u?", a: "Wij werken met alle grote Europese merken: VAG-groep (VW, Audi, Seat, Škoda), BMW, Mercedes-Benz, Renault, Peugeot, Citroën, Ford, Opel, Fiat en meer." },
      { q: "Hoe snel kunt u naar onze garage komen?", a: "In de meeste gevallen komen wij dezelfde dag of de volgende dag. Voor spoed kunt u ons direct benaderen via WhatsApp." },
      { q: "Brengt u uw eigen apparatuur mee?", a: "Ja, wij arriveren volledig uitgerust met professionele master-diagnose hardware en dealer-grade software. U hoeft niets voor te bereiden." },
      { q: "Wat zijn uw tarieven?", a: "De prijs hangt af van de benodigde dienst. Neem contact op voor een offerte — wij bespreken het probleem eerst en geven een duidelijke prijs voordat wij beginnen." },
      { q: "Kunt u componentbeveiliging op VAG/BMW verwijderen?", a: "Ja, wij zijn gespecialiseerd in componentbeveiligingsverwijdering, IMMO-aanpassing en sleutelprogrammering voor VAG- en BMW-platformen met toegang op dealerniveau." },
    ],
  },
  en: {
    navContact: "[ CONTACT ]",
    badge: "SYSTEM ONLINE",
    tagline: "PROFESSIONAL. PRECISE. POWERFUL.",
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
    phoneContactLabel: "PHONE",
    kvkLabel: "KvK / Chamber of Commerce",
    footer: "ALL SYSTEMS NOMINAL.",
    waMessage: "Hello, I have a question about your mobile car diagnostics service. Can you help me?",
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "FAQ",
    faqs: [
      { q: "Which car brands do you work with?", a: "We work with all major European brands: VAG group (VW, Audi, Seat, Škoda), BMW, Mercedes-Benz, Renault, Peugeot, Citroën, Ford, Opel, Fiat, and more." },
      { q: "How quickly can you come to our garage?", a: "In most cases we respond same day or next day in Noord Brabant. For urgent cases, contact us directly via WhatsApp." },
      { q: "Do you bring your own equipment?", a: "Yes, we arrive fully equipped with professional master-level diagnostic hardware and dealer-grade software. No preparation needed on your end." },
      { q: "What do you charge?", a: "Pricing depends on the service required. Contact us for a quote — we discuss the issue first and provide a clear price before we start." },
      { q: "Can you remove component protection on VAG/BMW?", a: "Yes, we specialise in component protection removal, IMMO adaptation, and key programming for VAG and BMW platforms using dealer-level access." },
    ],
  },
  de: {
    navContact: "[ KONTAKT ]",
    badge: "SYSTEM ONLINE",
    tagline: "PROFESSIONELL. PRÄZISE. KRAFTVOLL.",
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
    phoneContactLabel: "TELEFON",
    kvkLabel: "KvK / Handelskammer",
    footer: "ALLE SYSTEME NOMINAL.",
    waMessage: "Hallo, ich habe eine Frage zu Ihrem mobilen KFZ-Diagnoseservice. Können Sie mir helfen?",
    faqTitle: "Häufig Gestellte Fragen",
    faqSubtitle: "HÄUFIGE_FRAGEN",
    faqs: [
      { q: "Mit welchen Automarken arbeiten Sie?", a: "Wir arbeiten mit allen großen europäischen Marken: VAG-Gruppe (VW, Audi, Seat, Škoda), BMW, Mercedes-Benz, Renault, Peugeot, Citroën, Ford, Opel, Fiat und mehr." },
      { q: "Wie schnell können Sie zu unserer Werkstatt kommen?", a: "In den meisten Fällen kommen wir am selben oder nächsten Tag in Noord Brabant. Für dringende Fälle kontaktieren Sie uns direkt über WhatsApp." },
      { q: "Bringen Sie Ihre eigene Ausrüstung mit?", a: "Ja, wir kommen vollständig ausgestattet mit professioneller Master-Diagnose-Hardware und Händler-Software. Sie müssen nichts vorbereiten." },
      { q: "Was berechnen Sie?", a: "Der Preis hängt vom benötigten Service ab. Kontaktieren Sie uns für ein Angebot — wir besprechen das Problem zuerst und nennen einen klaren Preis, bevor wir beginnen." },
      { q: "Können Sie den Komponentenschutz bei VAG/BMW entfernen?", a: "Ja, wir sind spezialisiert auf Komponentenschutzentfernung, IMMO-Anpassung und Schlüsselprogrammierung für VAG- und BMW-Plattformen auf Händlerniveau." },
    ],
  },
  fr: {
    navContact: "[ CONTACT ]",
    badge: "SYSTÈME EN LIGNE",
    tagline: "PROFESSIONNEL. PRÉCIS. PUISSANT.",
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
    phoneContactLabel: "TÉLÉPHONE",
    kvkLabel: "KvK / Chambre de Commerce",
    footer: "TOUS SYSTÈMES NOMINAUX.",
    waMessage: "Bonjour, j'ai une question sur votre service de diagnostic automobile mobile. Pouvez-vous m'aider?",
    faqTitle: "Questions Fréquentes",
    faqSubtitle: "QUESTIONS_FRÉQUENTES",
    faqs: [
      { q: "Avec quelles marques de voiture travaillez-vous?", a: "Nous travaillons avec toutes les grandes marques européennes: groupe VAG (VW, Audi, Seat, Škoda), BMW, Mercedes-Benz, Renault, Peugeot, Citroën, Ford, Opel, Fiat et plus." },
      { q: "Combien de temps faut-il pour venir dans notre garage?", a: "Dans la plupart des cas, nous intervenons le jour même ou le lendemain dans Noord Brabant. Pour les urgences, contactez-nous directement via WhatsApp." },
      { q: "Apportez-vous votre propre équipement?", a: "Oui, nous arrivons entièrement équipés avec du matériel de diagnostic professionnel et des logiciels de niveau concessionnaire. Aucune préparation nécessaire." },
      { q: "Quels sont vos tarifs?", a: "Le prix dépend du service requis. Contactez-nous pour un devis — nous discutons d'abord du problème et fournissons un prix clair avant de commencer." },
      { q: "Pouvez-vous supprimer la protection de composants VAG/BMW?", a: "Oui, nous sommes spécialisés dans la suppression de la protection de composants, l'adaptation IMMO et la programmation de clés pour les plateformes VAG et BMW." },
    ],
  },
  ar: {
    navContact: "[ تواصل ]",
    badge: "النظام متصل",
    tagline: "احترافي. دقيق. قوي.",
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
    phoneContactLabel: "الهاتف",
    kvkLabel: "KvK / غرفة التجارة",
    footer: "جميع الأنظمة تعمل بشكل طبيعي.",
    waMessage: "مرحباً، لدي سؤال حول خدمة تشخيص السيارات المتنقلة. هل يمكنكم مساعدتي؟",
    faqTitle: "الأسئلة الشائعة",
    faqSubtitle: "الأسئلة_الشائعة",
    faqs: [
      { q: "ما هي ماركات السيارات التي تتعاملون معها؟", a: "نتعامل مع جميع الماركات الأوروبية الكبرى: مجموعة VAG (فولكسواغن، أودي، سيات، شكودا)، بي إم دبليو، مرسيدس بنز، رينو، بيجو، سيتروين، فورد، أوبل، فيات وأكثر." },
      { q: "كم من الوقت يستغرق الوصول إلى ورشتنا؟", a: "في معظم الحالات نصل في نفس اليوم أو اليوم التالي في منطقة نورد برابانت. للحالات العاجلة، تواصل معنا مباشرة عبر واتساب." },
      { q: "هل تحضرون معداتكم الخاصة؟", a: "نعم، نصل مجهزين بالكامل بأجهزة تشخيص احترافية وبرامج على مستوى الوكالة. لا تحتاج إلى أي تحضير مسبق من جانبك." },
      { q: "ما هي أسعاركم؟", a: "يعتمد السعر على الخدمة المطلوبة. تواصل معنا للحصول على عرض سعر — نناقش المشكلة أولاً ونقدم سعراً واضحاً قبل البدء." },
      { q: "هل يمكنكم إزالة حماية المكونات على VAG/BMW؟", a: "نعم، نتخصص في إزالة حماية المكونات وتكييف IMMO وبرمجة المفاتيح لمنصات VAG وBMW باستخدام وصول على مستوى الوكالة." },
    ],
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
    return () => { document.documentElement.dir = "ltr"; };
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
      <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">

          {/* Full business name */}
          <div className="flex items-center gap-2 min-w-0">
            <Cpu className="w-4 h-4 text-primary shrink-0" />
            <span className="font-black tracking-tight leading-none text-[11px] sm:text-sm md:text-base uppercase">
              <span className="chrome-text">Vortex</span>{" "}
              <span className="text-foreground/90">Auto</span>{" "}
              <span className="chrome-text">Diagnostics</span>
              <span className="text-primary"> &</span>{" "}
              <span className="chrome-text">Tuning</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Language switcher */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen((o) => !o)}
                className="flex items-center gap-1 px-2.5 py-1.5 border border-border hover:border-primary/60 text-muted-foreground hover:text-foreground font-mono text-xs transition-colors"
                data-testid="button-language-switcher"
                aria-label="Switch language"
              >
                <Globe className="w-3 h-3" />
                {lang.toUpperCase()}
              </button>
              {dropdownOpen && (
                <div className="absolute top-full mt-1 end-0 bg-card border border-border shadow-2xl z-50 min-w-[72px]">
                  {LANGUAGES.map(({ code, label }) => (
                    <button
                      key={code}
                      onClick={() => { setLang(code); setDropdownOpen(false); }}
                      className={`w-full text-start px-4 py-2 font-mono text-xs transition-colors hover:bg-primary/10 hover:text-primary ${
                        code === lang ? "text-primary bg-primary/8" : "text-muted-foreground"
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
              className="font-mono text-xs px-2 sm:px-4 hidden sm:flex"
              onClick={scrollToContact}
              data-testid="button-nav-contact"
            >
              {t.navContact}
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        {/* Red glow behind */}
        <div className="absolute top-1/3 start-1/4 w-[600px] h-[400px] bg-primary/8 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              {t.badge}
            </div>

            {/* Chrome wordmark */}
            <div>
              <div className="text-5xl md:text-7xl font-black leading-none tracking-tighter uppercase mb-1">
                <span className="chrome-text">VORTEX</span>
              </div>
              <div className="text-xl md:text-3xl font-bold tracking-widest text-foreground/80 uppercase mb-1">
                AUTO DIAGNOSTICS
              </div>
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 red-metal-line opacity-70" />
                <span className="text-primary font-bold tracking-[0.3em] text-sm uppercase">
                  & TUNING
                </span>
                <div className="h-px flex-1 red-metal-line opacity-70" />
              </div>
            </div>

            {/* Tagline */}
            <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground">
              {t.tagline}
            </p>

            <p className="text-base md:text-lg text-muted-foreground max-w-lg leading-relaxed">
              {t.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button
                size="lg"
                className="h-13 px-8 text-base font-bold rounded-none bg-primary hover:bg-primary/85 transition-colors tracking-wide"
                onClick={scrollToContact}
                data-testid="button-contact-hero"
              >
                {t.cta} <ChevronRight className="ms-2 w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Diagnostic terminal panel */}
          <div className="hidden md:block relative">
            <div className="absolute inset-0 bg-primary/6 blur-3xl rounded-full" />
            <div className="border border-border bg-card p-6 relative z-10 shadow-2xl overflow-hidden group">
              <div className="absolute top-0 start-0 w-1 h-full red-metal-line" />
              <div className="absolute top-0 start-0 w-full h-px red-metal-line opacity-60" />
              <div className="font-mono text-sm text-muted-foreground space-y-2 opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                <p className="chrome-text text-xs tracking-widest mb-4">// VORTEX DIAGNOSTIC ENGINE v3.2</p>
                <p>{`> INIT DIAGNOSTIC SEQUENCE...`}</p>
                <p>{`> SCANNING MODULES [OK]`}</p>
                <p>{`> READING DTCs...`}</p>
                <p className="text-primary">{`> 2 FAULTS DETECTED: ECM / BCM`}</p>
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
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
              <div className="w-8 h-[3px] red-metal-line shrink-0" />
              {t.aboutTitle}
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">{t.aboutBody}</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute end-0 top-1/2 w-[400px] h-[400px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-16">
            <h2 className="text-4xl font-bold tracking-tight">{t.servicesTitle}</h2>
            <div className="flex items-center gap-3 mt-3">
              <div className="w-12 h-[2px] red-metal-line" />
              <p className="text-muted-foreground font-mono text-xs tracking-widest">{t.servicesSubtitle}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {t.services.map((service, i) => {
              const Icon = serviceIcons[i];
              return (
                <Card
                  key={i}
                  className="bg-card border-border hover:border-primary/50 transition-all duration-300 group rounded-none relative overflow-hidden"
                  data-testid={`card-service-${i}`}
                >
                  <div className="absolute top-0 start-0 w-[3px] h-0 group-hover:h-full red-metal-line transition-all duration-500" />
                  <CardContent className="p-8">
                    <Icon className="w-9 h-9 text-primary mb-5 group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="text-lg font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 px-6 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold tracking-tight">{t.faqTitle}</h2>
            <div className="flex items-center gap-3 mt-3">
              <div className="w-12 h-[2px] red-metal-line" />
              <p className="text-muted-foreground font-mono text-xs tracking-widest">{t.faqSubtitle}</p>
            </div>
          </div>

          <Accordion type="single" collapsible className="max-w-3xl space-y-2">
            {t.faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border border-border bg-background px-6 rounded-none data-[state=open]:border-primary/40 transition-colors"
                data-testid={`faq-item-${i}`}
              >
                <AccordionTrigger className="text-start font-semibold hover:text-primary hover:no-underline transition-colors py-5 gap-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5 text-sm">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold tracking-tight mb-4">{t.contactTitle}</h2>
            <div className="w-12 h-[2px] red-metal-line mb-8" />
            <p className="text-muted-foreground mb-10 max-w-md">{t.contactDesc}</p>

            <div className="space-y-3 font-mono text-sm">
              <div className="flex items-center gap-4 border border-border p-4 hover:border-primary/40 transition-colors">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span className="text-muted-foreground shrink-0 text-xs">{t.phoneContactLabel}:</span>
                <a
                  href="tel:0644150208"
                  className="text-foreground hover:text-primary transition-colors"
                  data-testid="link-phone"
                >
                  0644150208
                </a>
              </div>
              <div className="flex items-center gap-4 border border-border p-4 hover:border-primary/40 transition-colors">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span className="text-muted-foreground shrink-0 text-xs">{t.emailLabel}:</span>
                <a
                  href="mailto:vortexcardiag@gmail.com"
                  className="text-primary hover:underline transition-all break-all"
                  data-testid="link-email"
                >
                  vortexcardiag@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-4 border border-border p-4">
                <Cpu className="w-4 h-4 text-muted-foreground shrink-0" />
                <span className="text-muted-foreground shrink-0 text-xs">{t.kvkLabel}:</span>
                <span className="text-foreground">99894343</span>
              </div>
            </div>
          </div>

          <div className="bg-background border border-border p-8 relative">
            <div className="absolute top-0 start-0 w-full h-[3px] red-metal-line" />
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono uppercase text-xs text-muted-foreground tracking-wider">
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
                      <FormLabel className="font-mono uppercase text-xs text-muted-foreground tracking-wider">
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
                      <FormLabel className="font-mono uppercase text-xs text-muted-foreground tracking-wider">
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
                      <FormLabel className="font-mono uppercase text-xs text-muted-foreground tracking-wider">
                        {t.messageLabel}
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          className="min-h-[110px] bg-card border-border focus-visible:ring-primary rounded-none resize-none"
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

      {/* WhatsApp Floating Button */}
      <a
        href={`https://wa.me/31644150208?text=${encodeURIComponent(t.waMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        data-testid="button-whatsapp"
        className="fixed bottom-6 end-6 z-50 flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-mono text-xs font-bold px-4 py-3 shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(37,211,102,0.4)]"
      >
        <SiWhatsapp className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline tracking-wide uppercase">WhatsApp</span>
      </a>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-primary" />
            <span className="font-black text-xs tracking-widest uppercase">
              <span className="chrome-text">VORTEX</span>{" "}
              <span className="text-foreground/70">AUTO DIAGNOSTICS & TUNING</span>
            </span>
          </div>
          <p className="font-mono text-xs text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} — {t.footer}
          </p>
        </div>
      </footer>
    </div>
  );
}
