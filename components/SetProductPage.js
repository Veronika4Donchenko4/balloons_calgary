import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SetProduct from '@/components/SetProduct'
import { NEW_SETS } from '@/lib/newSets'
import { SITE_NAME, BUSINESS, OG_IMAGE, abs } from '@/lib/site'

export function setMetadata(id) {
  const cfg = NEW_SETS[id]
  return {
    title: cfg.name,
    description: cfg.seo,
    alternates: { canonical: `/product/${id}` },
    openGraph: { title: `${cfg.name} · ${SITE_NAME}`, description: cfg.seo, url: `/product/${id}`, images: [{ url: OG_IMAGE }] },
  }
}

export default function SetProductPage({ id }) {
  const cfg = NEW_SETS[id]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: cfg.name,
    image: cfg.images.map(abs),
    description: cfg.seo,
    brand: { '@type': 'Brand', name: SITE_NAME },
    offers: {
      '@type': 'Offer',
      priceCurrency: BUSINESS.currency,
      price: cfg.price,
      availability: 'https://schema.org/InStock',
      url: abs(`/product/${id}`),
    },
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <section className="package-detail">
        <div className="container">
          <div className="breadcrumb-nav">
            <Link href="/">Home</Link> &rsaquo; <Link href="/collections">Collections</Link> &rsaquo;{' '}
            <Link href={cfg.collection.href}>{cfg.collection.name}</Link> &rsaquo; {cfg.name}
          </div>
          <SetProduct id={id} />
        </div>
      </section>
      <Footer />
    </>
  )
}
