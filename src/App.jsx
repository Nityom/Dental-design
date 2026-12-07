import { useState, useEffect, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import Navbar from './components/Navbar'
import './App.css'

const HomePage = lazy(() => import('./pages/HomePage'))
const AboutUsPage = lazy(() => import('./pages/AboutUsPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const ContactUsPage = lazy(() => import('./pages/ContactUsPage'))
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'))
const TermsPage = lazy(() => import('./pages/TermsPage'))
const TreatmentsPage = lazy(() => import('./pages/TreatmentsPage'))
const SitemapPage = lazy(() => import('./pages/SitemapPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

const siteUrl = 'https://ekdantdentalclinics.com'

const organizationSchema = {
  '@type': 'Dentist',
  name: 'Ekdant Dental Clinic',
  url: siteUrl,
  telephone: '+919415252552',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Andawa Tiraha, Sahson Road, beside Bikaner Mishthan Bhandar',
    addressLocality: 'Jhusi, Prayagraj',
    postalCode: '211019',
    addressCountry: 'IN',
  },
}

const routeSeo = {
  '/': {
    label: 'Home',
    title: 'Best Dental Clinic in Jhusi Prayagraj | Ekdant Dental Clinic',
    description:
      'Ekdant Dental Clinic in Jhusi offers root canals, implants, braces, and family dental care in Prayagraj. Call now to book your appointment.',
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ItemList',
          '@id': `${siteUrl}/#treatment-topics`,
          name: 'Top Dental Treatments in Jhusi Prayagraj',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Root Canal Treatment', url: `${siteUrl}/services` },
            { '@type': 'ListItem', position: 2, name: 'Dental Implants', url: `${siteUrl}/services` },
            { '@type': 'ListItem', position: 3, name: 'Orthodontic Braces', url: `${siteUrl}/services` },
            { '@type': 'ListItem', position: 4, name: 'Teeth Whitening', url: `${siteUrl}/services` },
          ],
        },
        {
          '@type': 'FAQPage',
          '@id': `${siteUrl}/#faq`,
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What dental treatments are available at Ekdant Dental Clinic?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We provide scaling, fillings, root canal treatment, crowns, braces, implants, dentures, and preventive family dental care.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you provide root canal treatment in Jhusi Prayagraj?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, we provide diagnosis-led root canal treatment with modern protocols focused on pain relief and long-term tooth preservation.',
              },
            },
            {
              '@type': 'Question',
              name: 'How can I book an appointment?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'You can book via our contact page or call +91 94152 52552 for consultation and appointment scheduling.',
              },
            },
          ],
        },
      ],
    },
  },
  '/about': {
    label: 'About Us',
    title: 'About Ekdant Dental Clinic | Expert Dentist in Jhusi Prayagraj',
    description:
      'Learn about Ekdant Dental Clinic, our dental team, modern technology, and our patient-first approach to quality oral healthcare.',
    path: '/about',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          '@id': `${siteUrl}/about#webpage`,
          url: `${siteUrl}/about`,
          name: 'About Ekdant Dental Clinic',
          description:
            'Learn about Ekdant Dental Clinic, our dental team, modern technology, and our patient-first approach to quality oral healthcare.',
          inLanguage: 'en-IN',
          isPartOf: {
            '@id': `${siteUrl}/#website`,
          },
          about: {
            '@id': `${siteUrl}/#organization`,
          },
        },
        {
          ...organizationSchema,
          '@id': `${siteUrl}/#organization`,
        },
      ],
    },
  },
  '/services': {
    label: 'Services',
    title: 'Dental Services in Jhusi Prayagraj | Ekdant Dental Clinic',
    description:
      'Explore complete dental services including cleaning, fillings, root canal, crowns, braces, and smile care at Ekdant Dental Clinic.',
    path: '/services',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': `${siteUrl}/services#service`,
          serviceType: 'Comprehensive Dental Care',
          provider: {
            '@id': `${siteUrl}/#organization`,
          },
          areaServed: 'Prayagraj, Uttar Pradesh, India',
          availableChannel: {
            '@type': 'ServiceChannel',
            serviceUrl: `${siteUrl}/services`,
          },
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Dental Services',
            itemListElement: [
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Teeth Whitening' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Root Canal Treatment' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Dental Implants' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Orthodontic Braces' } },
            ],
          },
        },
        {
          ...organizationSchema,
          '@id': `${siteUrl}/#organization`,
        },
      ],
    },
  },
  '/contact': {
    label: 'Contact Us',
    title: 'Contact Ekdant Dental Clinic | Book Dental Appointment',
    description:
      'Contact Ekdant Dental Clinic in Andawa, Jhusi, Prayagraj. Call, email, or book an appointment for trusted dental treatment.',
    path: '/contact',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ContactPage',
          '@id': `${siteUrl}/contact#webpage`,
          url: `${siteUrl}/contact`,
          name: 'Contact Ekdant Dental Clinic',
          description:
            'Contact Ekdant Dental Clinic in Andawa, Jhusi, Prayagraj. Call, email, or book an appointment for trusted dental treatment.',
          inLanguage: 'en-IN',
          mainEntity: {
            '@id': `${siteUrl}/#organization`,
          },
        },
        {
          ...organizationSchema,
          '@id': `${siteUrl}/#organization`,
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'customer service',
            telephone: '+919415252552',
            areaServed: 'IN',
            availableLanguage: ['en', 'hi'],
          },
        },
      ],
    },
  },
  '/gallery': {
    label: 'Gallery',
    title: 'Dental Treatments Gallery | Ekdant Dental Clinic Prayagraj',
    description:
      'View dental treatment highlights, services, and outcomes at Ekdant Dental Clinic in Jhusi, Prayagraj.',
    path: '/gallery',
  },
  '/privacy-policy': {
    label: 'Privacy Policy',
    title: 'Privacy Policy | Ekdant Dental Clinic',
    description:
      'Read the privacy policy for Ekdant Dental Clinic website, including data collection, contact forms, and user privacy protection.',
    path: '/privacy-policy',
  },
  '/terms': {
    label: 'Terms and Conditions',
    title: 'Terms and Conditions | Ekdant Dental Clinic',
    description:
      'Read the website terms and conditions for Ekdant Dental Clinic, including usage terms, liabilities, and user responsibilities.',
    path: '/terms',
  },
  '/sitemap': {
    label: 'Sitemap',
    title: 'Website Sitemap | Ekdant Dental Clinic',
    description:
      'Browse all pages and services on Ekdant Dental Clinic in Jhusi, Prayagraj, including home, about, services, gallery, and contact pages.',
    path: '/sitemap',
  },
}

function updateMeta(selector, attribute, value) {
  const tag = document.querySelector(selector)
  if (tag) tag.setAttribute(attribute, value)
}

function updateLinkHref(selector, href) {
  const link = document.querySelector(selector)
  if (link) link.setAttribute('href', href)
}

function updateRouteJsonLd(data) {
  const scriptId = 'route-jsonld'
  const existing = document.getElementById(scriptId)

  if (!data) {
    if (existing) existing.remove()
    return
  }

  const script = existing || document.createElement('script')
  script.setAttribute('id', scriptId)
  script.setAttribute('type', 'application/ld+json')
  script.textContent = JSON.stringify(data)

  if (!existing) {
    document.head.appendChild(script)
  }
}

function buildRouteJsonLd(pathname, data, canonicalUrl) {
  const baseNodes = [
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: data.title,
      description: data.description,
      inLanguage: 'en-IN',
      isPartOf: {
        '@id': `${siteUrl}/#website`,
      },
      about: {
        '@id': `${siteUrl}/#organization`,
      },
    },
  ]

  if (pathname !== '/') {
    baseNodes.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${siteUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: data.label,
          item: canonicalUrl,
        },
      ],
    })
  }

  const extraNodes = data.jsonLd?.['@graph'] || []

  return {
    '@context': 'https://schema.org',
    '@graph': [...baseNodes, ...extraNodes],
  }
}

function RouteSeo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const matched = routeSeo[normalizedPath]

    if (!matched) {
      const notFoundTitle = 'Page Not Found | Ekdant Dental Clinic'
      const notFoundDescription = 'The requested page could not be found on Ekdant Dental Clinic.'
      const currentUrl = `${siteUrl}${pathname}`

      document.title = notFoundTitle
      updateMeta('meta[name="robots"]', 'content', 'noindex, nofollow')
      updateMeta('meta[name="description"]', 'content', notFoundDescription)
      updateMeta('meta[name="title"]', 'content', notFoundTitle)
      updateMeta('meta[property="og:title"]', 'content', notFoundTitle)
      updateMeta('meta[property="og:description"]', 'content', notFoundDescription)
      updateMeta('meta[property="og:url"]', 'content', currentUrl)
      updateMeta('meta[property="twitter:title"]', 'content', notFoundTitle)
      updateMeta('meta[property="twitter:description"]', 'content', notFoundDescription)
      updateMeta('meta[property="twitter:url"]', 'content', currentUrl)
      updateLinkHref('link[rel="canonical"]', currentUrl)
      updateRouteJsonLd(null)
      return
    }

    const canonicalUrl = `${siteUrl}${matched.path}`

    document.title = matched.title

    updateMeta('meta[name="robots"]', 'content', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
    updateMeta('meta[name="description"]', 'content', matched.description)
    updateMeta('meta[name="title"]', 'content', matched.title)

    updateMeta('meta[property="og:title"]', 'content', matched.title)
    updateMeta('meta[property="og:description"]', 'content', matched.description)
    updateMeta('meta[property="og:url"]', 'content', canonicalUrl)

    updateMeta('meta[property="twitter:title"]', 'content', matched.title)
    updateMeta('meta[property="twitter:description"]', 'content', matched.description)
    updateMeta('meta[property="twitter:url"]', 'content', canonicalUrl)

    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', canonicalUrl)

    updateLinkHref('link[rel="alternate"][hreflang="en-IN"]', canonicalUrl)
    updateLinkHref('link[rel="alternate"][hreflang="en"]', canonicalUrl)
    updateLinkHref('link[rel="alternate"][hreflang="x-default"]', canonicalUrl)

    updateRouteJsonLd(buildRouteJsonLd(normalizedPath, matched, canonicalUrl))
  }, [pathname])

  return null
}

function Spinner() {
  return (
    <div className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-white">
      {/* Tooth logo */}
      <div className="mb-6 animate-bounce bg-[#1BBDC4] p-4 rounded-full flex items-center justify-center w-32 h-32">
        <img src="/ekdant_logo-white.webp" alt="Loading Logo" className="w-24 h-24 object-contain" />
      </div>
      {/* Spinner ring */}
      <div className="w-10 h-10 rounded-full border-4 border-[#C8EDF0] border-t-[#1BBDC4] animate-spin mb-5" />
      {/* Label */}
      <p className="text-[#1BBDC4] font-semibold text-sm tracking-widest">LOADING...</p>
    </div>
  )
}

function ScrollRestoration() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-[#1BBDC4] text-white flex items-center justify-center shadow-lg hover:bg-[#0C9DA6] transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  )
}

function App() {
  return (
    <BrowserRouter>
      <RouteSeo />
      <ScrollRestoration />
      <ScrollToTop />
      <main className="min-h-screen bg-white">
        <Suspense fallback={<Spinner />}>
          <Routes>
            {/* Home page – has its own Navbar inside a fixed wrapper */}
            <Route
              path="/"
              element={
                <>
                  <div className="fixed top-0 left-0 right-0 z-50 px-4">
                    <div className="container mx-auto">
                      <Navbar />
                    </div>
                  </div>
                  <div className="container mx-auto px-4 pt-16 sm:pt-20 lg:pt-24 pb-6">
                    <HomePage />
                  </div>
                </>
              }
            />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactUsPage />} />
            <Route path="/gallery" element={<TreatmentsPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/sitemap" element={<SitemapPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
    </BrowserRouter>
  )
}

export default App
