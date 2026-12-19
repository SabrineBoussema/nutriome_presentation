import { Activity, Share2, Zap } from 'lucide-react'
import { motion } from 'motion/react'
import lifestyleImg from '../../../assets/products/bio-q10-plus-lifestyle.jpg'
import { presentationConfig } from '../../../data/presentation'
import type { Product } from '../../../data/types'
import { useI18n } from '../../../i18n'
import { useSlide } from '../../presentation/SlideContext'
import { Eyebrow, PendingBadge } from '../../ui/Badges'
import { Logo } from '../../ui/Logo'
import { Reveal } from '../../ui/Reveal'
import { Packshot } from '../Packshot'

/** Scene 1 — product reveal, in the identity of the 2026 flyer (purple, orange and green curve, new pack). */
export function Q10RevealSlide({ product }: { product: Product }) {
  const { l, n, t } = useI18n()
  const { isPrint } = useSlide()
  const coq10 = product.ingredients.find((i) => !i.nrvKey)
  const otherVitamins = product.ingredients.filter((i) => i.nrvKey && i.nrvKey !== 'B9').map((i) => i.nrvKey)
  const pillars = [
    { icon: Zap, color: '#c96f17', label: t.coq10.pillarEnergy, sub: coq10?.quantity !== undefined ? `${l(coq10.name)} ${n(coq10.quantity)} ${coq10.unit}` : '' },
    { icon: Share2, color: '#2e6b30', label: t.coq10.pillarHomocysteine, sub: t.coq10.pillarHomocysteineSub },
    { icon: Activity, color: product.accent, label: t.coq10.pillarVitamins, sub: otherVitamins.join(' · ') },
  ]
  return (
    <section className="relative flex min-h-full w-full flex-col overflow-hidden bg-ivory grain @4xl:h-full">
      {/* photo panel: banner on narrow screens, curved right half on the canvas */}
      <div className="relative h-72 w-full shrink-0 overflow-hidden @4xl:absolute @4xl:inset-y-0 @4xl:right-0 @4xl:h-full @4xl:w-[820px] @4xl:[clip-path:path('M150_0_C20_250_40_560_210_900_L820_900_L820_0_Z')]">
        <img src={lifestyleImg} alt="" className="size-full object-cover object-[50%_20%]" draggable={false} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(62_26_99/0.25),transparent_30%,transparent_50%,rgb(62_26_99/0.92)_88%)]" />
      </div>
      <svg className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[820px] @4xl:block" viewBox="0 0 820 900" fill="none" aria-hidden>
        <path d="M150 0C20 250 40 560 210 900" stroke="#e8892f" strokeWidth="12" />
        <path d="M132 0C2 250 22 560 192 900" stroke="#6db33f" strokeWidth="5" />
      </svg>

      <header className="absolute left-6 top-5 z-10 rounded-2xl bg-ivory/90 px-3 py-2 @4xl:left-20 @4xl:top-7 @4xl:bg-transparent @4xl:p-0">
        <Logo className="h-12 w-auto @4xl:h-20" />
      </header>

      <div className="relative z-10 mx-auto -mt-36 w-[300px] @4xl:absolute @4xl:bottom-[84px] @4xl:right-[70px] @4xl:mt-0 @4xl:w-[560px]">
        {isPrint ? (
          <Packshot product={product} float={false} fill eager />
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.86, x: 60 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <Packshot product={product} fill eager />
          </motion.div>
        )}
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-center px-6 pb-28 pt-4 @4xl:w-[820px] @4xl:pb-24 @4xl:pl-20 @4xl:pr-0 @4xl:pt-28">
        <Reveal>
          <Eyebrow color={product.accent}>
            {t.coq10.launch} · {product.name}
          </Eyebrow>
        </Reveal>
        <Reveal delay={0.12}>
          <h1 className="mt-4 font-serif text-5xl leading-[0.98] tracking-[-0.02em] text-navy @4xl:text-[92px]">{t.coq10.revealTitle}</h1>
        </Reveal>
        <Reveal delay={0.24}>
          <p className="mt-4 font-serif text-2xl italic @4xl:text-[40px]" style={{ color: product.accent }}>
            {t.coq10.slogan}
          </p>
        </Reveal>
        <ul className="mt-7 flex flex-col gap-4 @4xl:mt-9 @4xl:gap-5">
          {pillars.map(({ icon: Icon, color, label, sub }, i) => (
            <Reveal key={label} delay={0.36 + i * 0.1} x={-24} y={0}>
              <li className="flex items-center gap-4 @4xl:gap-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full text-white @4xl:size-16" style={{ background: color }}>
                  <Icon className="size-5 @4xl:size-7" aria-hidden />
                </span>
                <span>
                  <span className="block text-lg font-bold leading-tight text-ink @4xl:text-[30px]">{label}</span>
                  <span className="block text-base leading-snug text-slate @4xl:text-[25px]">{sub}</span>
                </span>
              </li>
            </Reveal>
          ))}
        </ul>
        {presentationConfig.showValidationBadges && (
          <Reveal delay={0.7} className="mt-6">
            <PendingBadge />
          </Reveal>
        )}
      </div>
    </section>
  )
}
