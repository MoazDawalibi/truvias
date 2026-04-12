import { useEffect, useMemo, useState } from 'react'
import truviasLogo from './assets/truvias-logo.png'
import './App.scss'
import { FaWhatsapp } from "react-icons/fa";

type Theme = 'light' | 'dark'
type Language = 'ar' | 'en'

type SectionText = {
  nav: {
    services: string
    how: string
    pricing: string
    testimonials: string
    contact: string
  }
  hero: {
    eyebrow: string
    title: string
    subtitle: string
    primary: string
    secondary: string
    trust: string[]
    statLabels: string[]
    status: string
    statusLabel: string
    statusValue: string
    cardTitle: string
    cardSubtitle: string
    metrics: { label: string; value: string }[]
  }
  services: {
    title: string
    subtitle: string
    items: { title: string; description: string; comingSoon?: boolean }[]
  }
  how: {
    title: string
    subtitle: string
    steps: { title: string; description: string }[]
  }
  pricing: {
    title: string
    subtitle: string
    note: string
    cards: { range: string; price: string; description: string }[]
  }
  testimonials: {
    title: string
    subtitle: string
    rating: string
    ratingLabel: string
    stats: { label: string; value: string }[]
    items: { quote: string; name: string; detail: string }[]
  }
  future: {
    title: string
    subtitle: string
    label: string
    items: { title: string; description: string }[]
  }
  contact: {
    title: string
    subtitle: string
    call: string
    instagram: string
    whatsapp: string
    directLabel: string
    responseLabel: string
    responseValue: string
  }
  footer: {
    description: string
    quickLinks: string
    contact: string
    copyright: string
  }
  buttons: {
    theme: string
    language: string
  }
}
const content: Record<Language, SectionText> = {
  ar: {
    nav: {
      services: 'الخدمات',
      how: 'كيف نعمل',
      pricing: 'الأسعار',
      testimonials: 'آراء العملاء',
      contact: 'تواصل',
    },
    hero: {
      eyebrow: 'طلب عالمي. توصيل محلي. تجربة أوضح.',
      title: 'اطلب من أي موقع عالمي ونوصّله لعندك',
      subtitle:
        'مع ترافياس، نقرّب العالم إلك من الطلب للتوصيل. نرتّب العملية معك بخطوات واضحة، وأسعار مفهومة، وتواصل سريع يخلّي الطلب أسهل وأوثق.',
      primary: 'تواصل معنا',
      secondary: 'Instagram',
      trust: ['Amazon', 'SHEIN', 'إلى سوريا'],
      statLabels: ['طلبات دقيقة', 'تأكيد واضح', 'وصول مرتب'],
      status: 'جاهزون لاستقبال روابط الطلبات',
      statusLabel: 'حالة الخدمة',
      statusValue: 'نشطة الآن',
      cardTitle: 'رحلة الطلب مع Truvias',
      cardSubtitle: 'من الرابط إلى الاستلام بطريقة مرتبة وواضحة.',
      metrics: [
        { label: 'المنصات المدعومة', value: 'Amazon / SHEIN' },
        { label: 'أسلوب التواصل', value: 'واتساب + إنستغرام' },
        { label: 'منطقة الوساطة', value: 'السعودية' },
      ],
    },
    services: {
      title: 'خدمات تركّز على ما تحتاجه فعلاً',
      subtitle:
        'الخدمة الحالية بسيطة ومباشرة: ترسل الرابط، نؤكد التكلفة، ونكمل معك الشحن حتى الوصول.',
      items: [
        {
          title: 'الطلب من Amazon و SHEIN',
          description: 'تنسيق الطلب من المتاجر العالمية المعروفة بخطوات واضحة وسريعة.',
        },
        {
          title: 'الشحن إلى سوريا',
          description: 'تنظيم وصول الطلبات عبر وسيط في السعودية مع متابعة مرتبة.',
        },
        {
          title: 'الطباعة على الكنزات',
          description: 'خدمة مخصصة للطلبات المطبوعة سيتم إطلاقها قريباً.',
          comingSoon: true,
        },
        {
          title: 'بيع مباشر لمختلف أنواع البضائع',
          description: 'واجهة لاحقة لمنتجات مختارة بالتعاون مع موردين موثوقين.',
          comingSoon: true,
        },
      ],
    },
    how: {
      title: 'كيف نعمل',
      subtitle: 'أربع خطوات فقط لتبقى الصورة واضحة من البداية للنهاية.',
      steps: [
        {
          title: 'إرسال رابط المنتج',
          description: 'ترسل لنا رابط المنتج المطلوب عبر واتساب أو إنستغرام.',
        },
        {
          title: 'تأكيد السعر',
          description: 'نراجع التفاصيل ونرسل لك التكلفة النهائية بشكل واضح.',
        },
        {
          title: 'الشحن',
          description: 'نبدأ ترتيب الطلب والشحن عبر المسار الأنسب والأوضح.',
        },
        {
          title: 'الاستلام',
          description: 'يوصلك الطلب وتكون متابع معنا حتى آخر خطوة.',
        },
      ],
    },
    pricing: {
      title: 'تسعير بسيط وواضح',
      subtitle: 'نعرض الفئات الأساسية للشحن بشكل مباشر لتكون الصورة أسهل.',
      note: 'للتفاصيل الدقيقة أو الأوزان الخاصة، تواصل معنا مباشرة لتأكيد السعر.',
      cards: [
        {
          range: ' الإكسسوار و النظارات و الكفرات و الساعات والمكياج  ',
          price: '5,000 ليرة سورية',
          description: 'طلب خاص ب Shein ',
        },
        {
          range: ' الملابس الصيفية و الشتوية والأحذية  ',
          price: '  10,000 ليرة سورية',
          description: 'طلب خاص ب Shein',
        },
        {
          range: ' الأدوات الكهربائية  ',
          price: ' سعر يُحدَّد عند الطلب',
          description: 'طلب خاص ب Shein',
        },
        {
          range: '1 – 3 كغ',
          price: 'سعر يُحدَّد عند الطلب',
          description: 'مناسب للطلبات المتوسطة مع توضيح التكلفة قبل التأكيد.',
        },
      ],
    },
    testimonials: {
      title: 'ثقة تُبنى من التجربة',
      subtitle: 'واجهة الثقة هنا تعتمد على الوضوح، السرعة، والانطباع الاحترافي.',
      rating: '4.9',
      ratingLabel: 'تقييم عام',
      stats: [
        { label: 'عدد الطلبات', value: '+180' },
        { label: 'عملاء متكررين', value: '+70' },
        { label: 'نسبة رضا', value: '98%' },
      ],
      items: [
        {
          quote: 'التعامل مرتب جداً، وكل خطوة كانت واضحة من أول رسالة.',
          name: 'رنا',
          detail: 'طلب SHEIN',
        },
        {
          quote: 'أكثر شيء طمّنني هو سرعة الرد وتأكيد السعر بدون تعقيد.',
          name: 'محمد',
          detail: 'طلب Amazon',
        },
        {
          quote: 'الهوية مرتبة والخدمة احترافية وتعطي شعور ثقة من البداية.',
          name: 'سارة',
          detail: 'عميلة متكررة',
        },
      ],
    },
    future: {
      title: 'خدمات قادمة',
      subtitle: 'نعرض ما نطوّره للمستقبل، لكن بدون فتحه حالياً قبل الجاهزية الكاملة.',
      label: 'Coming Soon',
      items: [
        {
          title: 'طباعة على الملابس',
          description: 'خدمة تصميم وطباعة بطابع بصري منظم وجودة أعلى.',
        },
        {
          title: 'بيع منتجات بالتعاون مع موردين',
          description: 'توسعة لاحقة لتوفير منتجات مختارة بموثوقية أكبر.',
        },
        {
          title: 'خدمات إضافية قادمة',
          description: 'تطويرات مستقبلية تركّز على سهولة الطلب وتجربة العميل.',
        },
      ],
    },
    contact: {
      title: 'ابدأ الطلب الآن',
      subtitle: 'إذا عندك رابط منتج أو استفسار، نحن جاهزون لنكمل معك مباشرة.',
      call: 'اتصال مباشر',
      instagram: 'Instagram',
      whatsapp: 'WhatsApp',
      directLabel: 'رقم الهاتف',
      responseLabel: 'زمن الرد',
      responseValue: 'سريع خلال ساعات العمل',
    },
    footer: {
      description:
        'Truvias تربطك بالمتاجر العالمية بخدمة واضحة، موثوقة، وسهلة التواصل.',
      quickLinks: 'روابط سريعة',
      contact: 'تواصل',
      copyright: 'جميع الحقوق محفوظة لـ Truvias',
    },
    buttons: {
      theme: 'تبديل المظهر',
      language: 'English',
    },
  },
  en: {
    nav: {
      services: 'Services',
      how: 'How It Works',
      pricing: 'Pricing',
      testimonials: 'Reviews',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Global shopping. Local delivery. A clearer process.',
      title: 'Order from any global store and get it delivered to you',
      subtitle:
        'With Truvias, we bring the world closer from checkout to delivery. The process stays simple, pricing stays clear, and communication stays fast.',
      primary: 'Contact Us',
      secondary: 'Instagram',
      trust: ['Amazon', 'SHEIN', 'To Syria'],
      statLabels: ['Careful orders', 'Clear pricing', 'Smooth delivery'],
      status: 'Ready to receive product links',
      statusLabel: 'Service status',
      statusValue: 'Active now',
      cardTitle: 'Your order journey with Truvias',
      cardSubtitle: 'From product link to delivery in a neat, guided flow.',
      metrics: [
        { label: 'Supported stores', value: 'Amazon / SHEIN' },
        { label: 'Communication', value: 'WhatsApp + Instagram' },
        { label: 'Proxy location', value: 'Saudi Arabia' },
      ],
    },
    services: {
      title: 'Focused services that solve the real need',
      subtitle:
        'The current offer is intentionally simple: send the link, confirm the total, and let us handle the route to Syria.',
      items: [
        {
          title: 'Ordering from Amazon and SHEIN',
          description: 'Managed purchases from trusted international platforms.',
        },
        {
          title: 'Shipping to Syria',
          description: 'Organized delivery through a Saudi-based intermediary.',
        },
        {
          title: 'Printed apparel',
          description: 'A custom clothing printing service planned for launch soon.',
          comingSoon: true,
        },
        {
          title: 'Direct product sales',
          description: 'A future offering for selected goods through partner suppliers.',
          comingSoon: true,
        },
      ],
    },
    how: {
      title: 'How it works',
      subtitle: 'A simple four-step journey that keeps everything clear.',
      steps: [
        {
          title: 'Send the product link',
          description: 'Share the item URL with us on WhatsApp or Instagram.',
        },
        {
          title: 'Confirm the price',
          description: 'We review the details and confirm the final total clearly.',
        },
        {
          title: 'Shipping',
          description: 'We organize the order and shipping through the best route.',
        },
        {
          title: 'Receive your order',
          description: 'You stay updated until the package is in your hands.',
        },
      ],
    },
    pricing: {
      title: 'Simple, easy-to-read pricing',
      subtitle: 'Core shipping ranges are presented clearly for quick understanding.',
      note: 'For exact totals or special weights, contact us directly for confirmation.',
      cards: [
        {
          range: '0 – 1 kg',
          price: 'Quoted on request',
          description: 'Great for smaller and lighter purchases.',
        },
        {
          range: '1 – 3 kg',
          price: 'Quoted on request',
          description: 'Ideal for medium-size orders with clear pre-confirmation.',
        },
      ],
    },
    testimonials: {
      title: 'Trust shaped by the experience',
      subtitle: 'This section is built to feel reliable, polished, and reassuring.',
      rating: '4.9',
      ratingLabel: 'Overall rating',
      stats: [
        { label: 'Orders handled', value: '+180' },
        { label: 'Returning clients', value: '+70' },
        { label: 'Satisfaction rate', value: '98%' },
      ],
      items: [
        {
          quote: 'Everything felt organized and transparent from the first message.',
          name: 'Rana',
          detail: 'SHEIN order',
        },
        {
          quote: 'Fast replies and clear pricing made the service feel trustworthy.',
          name: 'Mohammad',
          detail: 'Amazon order',
        },
        {
          quote: 'The branding and communication feel premium and dependable.',
          name: 'Sarah',
          detail: 'Returning customer',
        },
      ],
    },
    future: {
      title: 'Coming next',
      subtitle: 'Future ideas are visible, but intentionally marked as unavailable for now.',
      label: 'Coming Soon',
      items: [
        {
          title: 'Apparel printing',
          description: 'Custom printed clothing with a cleaner visual experience.',
        },
        {
          title: 'Supplier-backed product sales',
          description: 'Selected products offered later through trusted partners.',
        },
        {
          title: 'More additional services',
          description: 'Future extensions focused on convenience and clarity.',
        },
      ],
    },
    contact: {
      title: 'Start your order today',
      subtitle: 'Have a product link or a question? Reach out and we will take it from there.',
      call: 'Call',
      instagram: 'Instagram',
      whatsapp: 'WhatsApp',
      directLabel: 'Phone number',
      responseLabel: 'Response time',
      responseValue: 'Fast during working hours',
    },
    footer: {
      description:
        'Truvias connects you to global stores through a clear, trusted, and easy-to-reach service.',
      quickLinks: 'Quick links',
      contact: 'Contact',
      copyright: 'All rights reserved to Truvias',
    },
    buttons: {
      theme: 'Toggle theme',
      language: 'العربية',
    },
  },
}

const navIds = {
  services: 'services',
  how: 'how-it-works',
  pricing: 'pricing',
  testimonials: 'testimonials',
  contact: 'contact',
} as const

const servicesIcons = [
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5z" />
    <path d="M12 12 4 7.5M12 12l8-4.5M12 12v8" />
  </svg>,
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 8.5A6 6 0 0 1 18 8.5c0 5-6 9.5-6 9.5S6 13.5 6 8.5Z" />
    <circle cx="12" cy="8.5" r="2.5" />
  </svg>,
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 17c1.2-2.2 3.1-3 5-3s3.8.8 5 3" />
    <path d="M8 6.5c1.2 1.1 2.6 1.7 4 1.7s2.8-.6 4-1.7" />
    <path d="M5 12h14" />
  </svg>,
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 6h12v12H6z" />
    <path d="M9 9h6M9 12h6M9 15h4" />
  </svg>,
]

const CONTACT_PHONE = '+963939511908'
const WHATSAPP_LINK = 'https://wa.me/963939511908'
const INSTAGRAM_LINK = 'https://instagram.com/truvias_tore'
const SHEIN_LINK = 'https://ar.shein.com/'
const AMAZON_LINK = 'https://www.amazon.sa/-/en/'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') {
      return 'light'
    }

    const savedTheme = window.localStorage.getItem('truvias-theme')

    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === 'undefined') {
      return 'ar'
    }

    const savedLanguage = window.localStorage.getItem('truvias-language')
    return savedLanguage === 'en' ? 'en' : 'ar'
  })
  const [isScrolled, setIsScrolled] = useState(false)

  const text = useMemo(() => content[language], [language])
  const isRtl = language === 'ar'

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.lang = language
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
    window.localStorage.setItem('truvias-theme', theme)
    window.localStorage.setItem('truvias-language', language)
  }, [isRtl, language, theme])

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.18 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [language])

  return (
    <div className="page-shell">
    <header className={`site-header ${isScrolled ? 'is-scrolled mobile-scrolled' : ''}`}>
          <div className="container nav-row">
          <a className="brand-mark" href="#top" aria-label="Truvias home">
            <img className="brand-logo" src={truviasLogo} alt="Truvias logo" />
            <div>
              <strong>Truvias</strong>
              <span>Global orders, closer delivery</span>
            </div>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href={`#${navIds.services}`}>{text.nav.services}</a>
            <a href={`#${navIds.how}`}>{text.nav.how}</a>
            <a href={`#${navIds.pricing}`}>{text.nav.pricing}</a>
            <a href={`#${navIds.testimonials}`}>{text.nav.testimonials}</a>
            <a href={`#${navIds.contact}`}>{text.nav.contact}</a>
          </nav>

          <div className="nav-actions">
            {/* Hamburger */}
            <button
              className={`hamburger ${menuOpen ? 'active' : ''}`}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>

            <button
              className="icon-button"
              onClick={() =>
                setTheme((t) => (t === 'light' ? 'dark' : 'light'))
              }
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>

            <button
              className="lang-button"
              onClick={() =>
                setLanguage((l) => (l === 'ar' ? 'en' : 'ar'))
              }
            >
              {language === 'ar' ? 'EN' : 'AR'}
            </button>

            <a className="nav-cta" href={INSTAGRAM_LINK} target="_blank">
              Instagram
            </a>
          </div>

          {/* 🔥 Mobile Menu */}
          <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
            <button
              className="menu-close"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>

            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How</a>
            <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

            {/* 🔥 NEW ACTIONS */}
            <div className="mobile-actions">
              <button
                className="mobile-action-btn"
                onClick={() =>
                  setTheme((t) => (t === 'light' ? 'dark' : 'light'))
                }
              >
                {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
              </button>
 
              <button
                className="mobile-action-btn"
                onClick={() =>
                  setLanguage((l) => (l === 'ar' ? 'en' : 'ar'))
                }
              >
                {language === 'ar' ? 'English' : 'العربية'}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-aurora hero-aurora-one" />
          <div className="hero-aurora hero-aurora-two" />
          <div className="container hero-grid">
            <div className="hero-copy" data-reveal>
              <span className="eyebrow">{text.hero.eyebrow}</span>
              <h1>{text.hero.title}</h1>
              <p className="hero-subtitle">{text.hero.subtitle}</p>

              <div className="hero-actions">
                <a className="primary-button" href="#contact">
                  {text.hero.primary}
                </a>
                <a
                  className="secondary-button"
                  href={INSTAGRAM_LINK}
                  target="_blank"
                  rel="noreferrer"
                >
                  {text.hero.secondary}
                </a>
              </div>

              <div className="hero-trust">
                {text.hero.trust.map((item) => {
                  let link = '#'

                  if (item.toLowerCase().includes('amazon')) {
                    link = AMAZON_LINK
                  } else if (item.toLowerCase().includes('shein')) {
                    link = SHEIN_LINK
                  } else {
                    link = INSTAGRAM_LINK
                  }

                  return (
                    <a
                      key={item}
                      href={link}
                      target="_blank"
                      rel="noreferrer"
                      className="trust-pill"
                    >
                      {item}
                    </a>
                  )
                })}
              </div>

              <div className="hero-mini-stats">
                {text.hero.statLabels.map((item) => (
                  <div key={item}>
                    <strong />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-panel reveal-delay" data-reveal>
              <div className="panel-status">
                  <span>{text.hero.statusLabel}</span>
                  <strong>{text.hero.statusValue}</strong>
              </div>

              <div className="order-card">
                <div className="order-card-head">
                  <div>
                    <span>{text.hero.cardTitle}</span>
                    <strong>{text.hero.cardSubtitle}</strong>
                  </div>
                  <div className="pulse-badge">{text.hero.status}</div>
                </div>

                <div className="platform-pills">
                  {text.hero.trust.map((item) => {
                    let link = '#'

                    if (item.toLowerCase().includes('amazon')) {
                      link = AMAZON_LINK
                    } else if (item.toLowerCase().includes('shein')) {
                      link = SHEIN_LINK
                    } else {
                      link = INSTAGRAM_LINK
                    }

                    return (
                      <a
                        key={item}
                        href={link}
                        target="_blank"
                        rel="noreferrer"
                        className="trust-pill"
                      >
                        {item}
                      </a>
                    )
                  })}
                </div>

                <div className="route-flow">
                  <div className="route-node">
                    <small>01</small>
                    <strong>Link</strong>
                  </div>
                  <div className="route-line" />
                  <div className="route-node">
                    <small>02</small>
                    <strong>Quote</strong>
                  </div>
                  <div className="route-line" />
                  <div className="route-node">
                    <small>03</small>
                    <strong>Ship</strong>
                  </div>
                  <div className="route-line" />
                  <div className="route-node active">
                    <small>04</small>
                    <strong>Doorstep</strong>
                  </div>
                </div>

                <div className="metric-list">
                  {text.hero.metrics.map((item) => (
                    <div key={item.label} className="metric-item">
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id={navIds.services} className="section-block">
          <div className="container" data-reveal>
            <div className="section-heading">
              <span className="section-kicker">Services</span>
              <h2>{text.services.title}</h2>
              <p>{text.services.subtitle}</p>
            </div>

            <div className="service-grid">
              {text.services.items.map((item, index) => (
                <article className="service-card" key={item.title}>
                  <div className="service-icon">{servicesIcons[index]}</div>
                  <div className="service-copy">
                    <div className="card-topline">
                      <h3>{item.title}</h3>
                      {item.comingSoon ? <span className="soon-tag">Coming Soon</span> : null}
                    </div>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id={navIds.how} className="section-block soft-section">
          <div className="container" data-reveal>
            <div className="section-heading">
              <span className="section-kicker">Flow</span>
              <h2>{text.how.title}</h2>
              <p>{text.how.subtitle}</p>
            </div>

            <div className="timeline">
              {text.how.steps.map((step, index) => (
                <article key={step.title} className="timeline-step">
                  <div className="timeline-count">{index + 1}</div>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id={navIds.pricing} className="section-block">
          <div className="container" data-reveal>
            <div className="section-heading">
              <span className="section-kicker">Pricing</span>
              <h2>{text.pricing.title}</h2>
              <p>{text.pricing.subtitle}</p>
            </div>

            <div className="pricing-grid">
              {text.pricing.cards.map((card) => (
                <article key={card.range} className="price-card">
                  <span className="price-range">{card.range}</span>
                  <strong>{card.price}</strong>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>

            <p className="pricing-note">{text.pricing.note}</p>
          </div>
        </section>

        <section id={navIds.testimonials} className="section-block soft-section">
          <div className="container" data-reveal>
            <div className="section-heading">
              <span className="section-kicker">Trust</span>
              <h2>{text.testimonials.title}</h2>
              <p>{text.testimonials.subtitle}</p>
            </div>

            <div className="testimonial-overview">
              <div className="rating-panel">
                <span>{text.testimonials.ratingLabel}</span>
                <strong>{text.testimonials.rating}</strong>
                <p>★★★★★</p>
              </div>
              <div className="rating-stats">
                {text.testimonials.stats.map((stat) => (
                  <div key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="testimonial-grid">
              {text.testimonials.items.map((item) => (
                <article key={item.name} className="testimonial-card">
                  <p>“{item.quote}”</p>
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.detail}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-block">
          <div className="container" data-reveal>
            <div className="section-heading">
              <span className="section-kicker">Future</span>
              <h2>{text.future.title}</h2>
              <p>{text.future.subtitle}</p>
            </div>

            <div className="future-grid">
              {text.future.items.map((item) => (
                <article key={item.title} className="future-card">
                  <span className="soon-tag">{text.future.label}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id={navIds.contact} className="section-block contact-section">
          <div className="container contact-card" data-reveal>
            <div className="contact-copy">
              <span className="section-kicker">Contact</span>
              <h2>{text.contact.title}</h2>
              <p>{text.contact.subtitle}</p>
            </div>

            <div className="contact-actions">
              <a className="primary-button" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                {text.contact.whatsapp}
              </a>
              <a className="secondary-button" href={INSTAGRAM_LINK} target="_blank" rel="noreferrer">
                {text.contact.instagram}
              </a>
              <a className="secondary-button" href={`tel:${CONTACT_PHONE}`}>
                {text.contact.call}
              </a>
            </div>

            <div className="contact-info">
              <div>
                <a className='href_line' href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                  <span>{text.contact.directLabel}</span>
                  <strong>{CONTACT_PHONE}</strong>
                </a>
              </div>
              <div>
                <a className='href_line' href={INSTAGRAM_LINK} target="_blank" rel="noreferrer">
                  <span>Instagram</span>
                  <strong>@truvias_tore</strong>
                </a>  
              </div>
              <div>
                <span>{text.contact.responseLabel}</span>
                <strong>{text.contact.responseValue}</strong>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <a className="brand-mark footer-brand" href="#top">
              <img className="brand-logo" src={truviasLogo} alt="Truvias logo" />
              <div>
                <strong>Truvias</strong>
                <span>{text.footer.description}</span>
              </div>
            </a>
          </div>

          <div>
            <h3>{text.footer.quickLinks}</h3>
            <div className="footer-links">
              <a href={`#${navIds.services}`}>{text.nav.services}</a>
              <a href={`#${navIds.how}`}>{text.nav.how}</a>
              <a href={`#${navIds.pricing}`}>{text.nav.pricing}</a>
              <a href={`#${navIds.contact}`}>{text.nav.contact}</a>
            </div>
          </div>

          <div>
            <h3>{text.footer.contact}</h3>
            <div className="footer-links">
              <a href={`tel:${CONTACT_PHONE}`}>{CONTACT_PHONE}</a>
              <a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer">
                @truvias_tore
              </a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>{text.footer.copyright}</span>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
      >
        <FaWhatsapp/>
      </a>
    </div>
  )
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 14.5A6.5 6.5 0 0 1 9.5 6a7.5 7.5 0 1 0 8.5 8.5Z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 11.8a8 8 0 0 1-11.7 7.1L4 20l1.2-4.1A8 8 0 1 1 20 11.8Z" />
      <path d="M9.5 8.7c.2-.5.4-.5.7-.5h.6c.2 0 .5.1.6.4l.8 1.9c.1.3.1.5-.1.7l-.5.7c-.1.1-.2.3 0 .6.4.8 1.1 1.5 1.9 2 .3.1.5.1.6 0l.7-.5c.2-.1.5-.2.7-.1l1.8.8c.3.1.4.4.4.6v.6c0 .3 0 .5-.4.7-.5.2-1.1.4-1.8.2-1.2-.2-2.4-.9-3.5-2-1.1-1.1-1.8-2.3-2-3.5-.1-.7 0-1.3.3-1.8Z" />
    </svg>
  )
}

export default App
