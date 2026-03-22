import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

const SEO = () => {
  const { t, i18n } = useTranslation()

  useEffect(() => {
    // Update html lang attribute
    document.documentElement.lang = i18n.language || 'es'

    // Update title
    document.title = t('seo.title')

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', t('seo.description'))
    }

    // Update keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]')
    if (metaKeywords) {
      metaKeywords.setAttribute('content', t('seo.keywords'))
    }

    // Update og:title
    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) {
      ogTitle.setAttribute('content', t('seo.title'))
    }

    // Update og:description
    const ogDescription = document.querySelector('meta[property="og:description"]')
    if (ogDescription) {
      ogDescription.setAttribute('content', t('seo.description'))
    }

    // Update twitter:title
    const twitterTitle = document.querySelector('meta[name="twitter:title"]')
    if (twitterTitle) {
      twitterTitle.setAttribute('content', t('seo.title'))
    }

    // Update twitter:description
    const twitterDescription = document.querySelector('meta[name="twitter:description"]')
    if (twitterDescription) {
      twitterDescription.setAttribute('content', t('seo.description'))
    }

    // Update canonical URL with language parameter
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      canonical.setAttribute('href', `https://catathumzenfit.com/?lang=${i18n.language}`)
    }

  }, [i18n.language, t])

  return null // This component doesn't render anything
}

export default SEO