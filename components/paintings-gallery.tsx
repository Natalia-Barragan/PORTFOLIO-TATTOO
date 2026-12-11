"use client"

import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { X, ArrowUpRight } from "lucide-react"
import { useLanguage, type Language } from "@/lib/i18n"
import BackToTopArrow from "@/components/scroll-to-top"

const STORE_URL = "https://coniperez.mitiendanube.com/"

interface PaintingItem {
  id: number
  image: string
  category: string
  categoryKey: string
  year: number
  rotation: number
  title: Record<Language, string>
  description: Record<Language, string>
}

const paintingsItems: PaintingItem[] = [
  {
    id: 1,
    image: "/estrella-2.jpg",
    category: "Paintings",
    categoryKey: "cat_custom",
    year: 2024,
    rotation: 5,
    title: {
      es: "Estrella",
      en: "Star",
      pt: "Estrela",
    },
    description: {
      es: "Obra plástica de autor",
      en: "Original visual artwork",
      pt: "Obra plástica autoral",
    },
  },
  {
    id: 2,
    image: "/estrella2-2.jpg",
    category: "Paintings",
    categoryKey: "cat_custom",
    year: 2024,
    rotation: -6,
    title: {
      es: "Estrella II",
      en: "Star II",
      pt: "Estrela II",
    },
    description: {
      es: "Obra plástica de autor",
      en: "Original visual artwork",
      pt: "Obra plástica autoral",
    },
  },
  {
    id: 3,
    image: "/leo-1.jpg",
    category: "Paintings",
    categoryKey: "cat_custom",
    year: 2024,
    rotation: 7,
    title: {
      es: "Leo",
      en: "Leo",
      pt: "Leo",
    },
    description: {
      es: "Obra plástica de autor",
      en: "Original visual artwork",
      pt: "Obra plástica autoral",
    },
  },
  {
    id: 4,
    image: "/marina-3.jpg",
    category: "Paintings",
    categoryKey: "cat_custom",
    year: 2024,
    rotation: -7,
    title: {
      es: "Marina",
      en: "Marina",
      pt: "Marina",
    },
    description: {
      es: "Obra plástica de autor",
      en: "Original visual artwork",
      pt: "Obra plástica autoral",
    },
  },
  {
    id: 5,
    image: "/pajaros-3.jpg",
    category: "Paintings",
    categoryKey: "cat_custom",
    year: 2024,
    rotation: 6,
    title: {
      es: "Pájaros",
      en: "Birds",
      pt: "Pássaros",
    },
    description: {
      es: "Obra plástica de autor",
      en: "Original visual artwork",
      pt: "Obra plástica autoral",
    },
  },
  {
    id: 6,
    image: "/simpsons-1.jpg",
    category: "Paintings",
    categoryKey: "cat_custom",
    year: 2024,
    rotation: -5,
    title: {
      es: "Simpsons",
      en: "Simpsons",
      pt: "Simpsons",
    },
    description: {
      es: "Obra plástica de autor",
      en: "Original visual artwork",
      pt: "Obra plástica autoral",
    },
  },
]

export default function PaintingsGallery() {
  const { t, language } = useLanguage()
  const [lightboxItem, setLightboxItem] = useState<PaintingItem | null>(null)

  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const deckRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
    const smooth = (t: number) => t * t * (3 - 2 * t)

    const section = sectionRef.current
    const sticky = stickyRef.current
    const deck = deckRef.current
    const cards = cardRefs.current.filter((c): c is HTMLDivElement => c !== null)
    if (!section || !sticky || !deck || cards.length === 0) return

    let targets: { x: number; y: number }[] = []
    let scrubDistance = 0
    let closedY = 0

    function isVisible(_index: number) {
      return true
    }

    function sectionProgress() {
      const r = section!.getBoundingClientRect()
      if (scrubDistance <= 0) return 0
      return clamp(-r.top / scrubDistance, 0, 1)
    }

    function layout() {
      const w = window.innerWidth
      const cols = w < 768 ? 1 : w < 1024 ? 2 : 3
      const gap = w < 768 ? 20 : 32
      const availableWidth = Math.min(w * 0.92, 1216)
      const cw = Math.min(400, (availableWidth - (cols - 1) * gap) / cols)
      const ch = cw * 0.85
      const visibleCount = paintingsItems.filter((_, i) => isVisible(i)).length
      const rows = Math.max(1, Math.ceil(visibleCount / cols))

      const gw = cols * cw + (cols - 1) * gap
      const gh = rows * ch + (rows - 1) * gap

      deck!.style.height = `${gh}px`
      deck!.style.width = `${gw}px`
      closedY = ch / 2 + 80

      cards.forEach((c) => {
        c.style.width = `${cw}px`
        c.style.height = `${ch}px`
      })

      targets = Array.from({ length: visibleCount }, (_, j) => {
        const col = j % cols
        const row = Math.floor(j / cols)
        const itemsInThisRow = row === rows - 1 ? visibleCount - row * cols : cols
        const rowWidth = itemsInThisRow * cw + (itemsInThisRow - 1) * gap
        return {
          x: col * (cw + gap) - rowWidth / 2 + cw / 2,
          y: row * (ch + gap) + ch / 2,
        }
      })

      const stickyHeight = sticky!.getBoundingClientRect().height
      scrubDistance = Math.max(window.innerHeight * 1.1, stickyHeight * 0.5)
      section!.style.height = `${scrubDistance + stickyHeight}px`
    }

    function render() {
      const p = sectionProgress()
      let j = 0
      cards.forEach((c, i) => {
        const isTopCard = i === cards.length - 1
        const baseRot = Number(c.dataset.r) || 0
        const angle = ((i * 63) % 360) * (Math.PI / 180)
        const closedX = isTopCard ? 0 : Math.cos(angle) * 70
        const closedYi = isTopCard ? closedY : closedY + Math.sin(angle) * 45

        if (!isVisible(i)) {
          c.style.transform = `translate(-50%, -50%) translate(${closedX}px, ${closedYi}px) rotate(${baseRot}deg) scale(0.8)`
          c.style.opacity = "0"
          c.style.pointerEvents = "none"
          c.style.zIndex = "0"
          return
        }

        const target = targets[j] || { x: closedX, y: closedYi }
        const stagger = targets.length > 1 ? Math.min(0.04, 0.28 / (targets.length - 1)) : 0
        const cp = clamp((p - 0.05 - j * stagger) / 0.62, 0, 1)
        const e = smooth(cp)
        const tx = closedX + (target.x - closedX) * e
        const ty = closedYi + (target.y - closedYi) * e
        const rot = baseRot * (1 - e)
        const sc = 0.86 + e * 0.14
        c.style.transform = `translate(-50%, -50%) translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${sc})`
        c.style.opacity = "1"
        c.style.pointerEvents = "auto"
        c.style.zIndex = String(j)
        j++
      })
    }

    let ticking = false
    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          render()
          ticking = false
        })
        ticking = true
      }
    }
    function onResize() {
      layout()
      render()
    }

    layout()
    render()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
    }
  })

  return (
    <>
      <section ref={sectionRef} className="relative">
        <div ref={stickyRef} className="sticky top-0 overflow-hidden bg-linear-to-b from-black to-[#1A1A1A] border-t border-gray-300/10 pb-16">
          <BackToTopArrow />

          <motion.div
            className="text-center pt-28 md:pt-32 pb-6 px-6"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-heading font-light text-3xl md:text-5xl text-white mb-4">{t("paintings_gallery_title")}</h2>
            {/* <p className="text-lg md:text-xl text-[#D1D5DB] font-light">{t("paintings_gallery_subtitle")}</p> */}
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-metal-plateado text-black font-semibold text-xs tracking-wider uppercase rounded-full glow-accent hover:bg-white transition-all duration-300 hover:scale-105"
            >
              <span>{t("paintings_store_cta")}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          {/* Deck: fotos apiladas que se abren en grilla al scrollear */}
          <div ref={deckRef} className="relative mx-auto">
            {paintingsItems.map((item, i) => (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[i] = el
                }}
                data-r={item.rotation}
                onClick={() => setLightboxItem(item)}
                className="group absolute left-1/2 top-0 w-full cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_22px_55px_rgba(0,0,0,0.5)] [will-change:transform]"
              >
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.title[language]}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110 filter group-hover:brightness-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            className="keep-dark fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
          >
            <button
              className="absolute top-8 right-8 text-white hover:text-metal-plateado transition-colors"
              onClick={() => setLightboxItem(null)}
            >
              <X className="w-8 h-8" />
            </button>

            <motion.div
              className="max-w-4xl w-full"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-[74vh]">
                <Image
                  src={lightboxItem.image || "/placeholder.svg"}
                  alt={lightboxItem.title[language]}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="mt-5 flex justify-center">
                <a
                  href={STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3 bg-metal-plateado text-black font-semibold text-sm md:text-base rounded-full glow-accent hover:bg-white transition-all duration-300 hover:scale-105"
                >
                  <span>{t("paintings_buy_cta")}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
