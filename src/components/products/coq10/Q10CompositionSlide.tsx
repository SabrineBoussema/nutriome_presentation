import { nrvPercent, toMg } from '../../../data/nrv'
import type { Product } from '../../../data/types'
import { useI18n } from '../../../i18n'
import { Eyebrow } from '../../ui/Badges'
import { Reveal } from '../../ui/Reveal'
import { SlideShell, SlideTitle } from '../../ui/SlideShell'
import { Packshot } from '../Packshot'

/** New BioQ10+ formula: the CoQ10 dose next to the pack, then the B vitamins. Every figure comes from the product registry. */
export function Q10CompositionSlide({ product }: { product: Product }) {
  const { l, n, t } = useI18n()
  const coq10 = product.ingredients.find((i) => !i.nrvKey)
  const vitamins = product.ingredients.filter((i) => i.nrvKey && i.quantity !== undefined)
  return (
    <SlideShell product={product} headerPackshot={false}>
      <Reveal>
        <Eyebrow color={product.accent}>
          {product.name} · {t.common.composition}
        </Eyebrow>
      </Reveal>
      <Reveal delay={0.08}>
        <SlideTitle className="mt-3 text-navy">{t.coq10.compositionTitle}</SlideTitle>
      </Reveal>

      <div className="mt-6 grid flex-1 gap-5 @4xl:mt-4 @4xl:min-h-0 @4xl:grid-cols-[0.82fr_1.18fr] @4xl:gap-8">
        <Reveal
          delay={0.15}
          className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-[linear-gradient(150deg,#7a4ba8,#5b2e86_45%,#3e1a63)] p-6 text-white @4xl:px-8 @4xl:py-6"
        >
          <div>
            <div className="flex items-baseline gap-3 font-serif leading-none">
              <span className="text-7xl @4xl:text-[104px]">{coq10?.quantity !== undefined ? n(coq10.quantity) : '—'}</span>
              <span className="text-3xl text-[#ffc48a] @4xl:text-[52px]">{coq10?.unit}</span>
            </div>
            <p className="mt-2 text-2xl font-semibold @4xl:mt-0 @4xl:text-[32px]">{coq10 && l(coq10.name)}</p>
            <p className="mt-1 text-base text-white/85 @4xl:mt-0 @4xl:text-[22px]">{coq10?.role && l(coq10.role)}</p>
          </div>
          <Packshot product={product} className="mx-auto mt-5 w-full max-w-[300px] @4xl:-mb-8 @4xl:-mt-2 @4xl:max-w-[350px]" float={false} fill eager />
        </Reveal>

        <div className="flex flex-col">
          <Reveal delay={0.2}>
            <p className="text-lg font-bold text-[#a85a10] @4xl:text-[25px]">{t.coq10.plusVitamins}</p>
          </Reveal>
          <ul className="mt-3 flex flex-1 flex-col gap-2 @4xl:mt-2">
            {vitamins.map((ing, i) => {
              // B9 (5-MTHF) and B12 carry the homocysteine argument of the new formula
              const key = ing.nrvKey === 'B9' || ing.nrvKey === 'B12'
              const mg = toMg(ing.quantity!, ing.unit)
              return (
                <Reveal key={ing.nrvKey} delay={0.25 + i * 0.07} x={24} y={0} className="flex-1">
                  <li
                    className={`flex h-full items-center gap-3 rounded-2xl border px-3 py-2.5 @4xl:gap-5 @4xl:px-5 @4xl:py-0 ${
                      key ? 'border-[#6db33f]/50 bg-[#eff7e9]' : 'border-navy/[0.06] bg-white'
                    }`}
                  >
                    <span
                      className="flex size-11 shrink-0 items-center justify-center rounded-full text-base font-bold text-white @4xl:size-12 @4xl:text-[19px]"
                      style={{ background: key ? '#2e6b30' : product.accent }}
                    >
                      {ing.nrvKey}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-semibold leading-tight text-ink @4xl:text-[25px]">{l(ing.name)}</span>
                      <span className="block text-sm leading-snug text-slate @4xl:text-[19px]">{ing.role && l(ing.role)}</span>
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="block font-serif text-2xl leading-none text-navy tabular-nums @4xl:text-[32px]">
                        {n(ing.quantity!)} <span className="font-sans text-base text-slate @4xl:text-[20px]">{ing.unit}</span>
                      </span>
                      {mg !== undefined && (
                        <span className="mt-1 block text-xs font-semibold tabular-nums text-slate @4xl:mt-0 @4xl:text-[17px] @4xl:leading-tight">
                          {n(nrvPercent(ing.nrvKey!, mg))} % {t.common.nrv}
                        </span>
                      )}
                    </span>
                  </li>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>

      <Reveal delay={0.6} className="pt-4 text-xs @4xl:pt-3 leading-snug text-slate @4xl:text-[17px]">
        {product.excipients && <p>{l(product.excipients)}</p>}
        <p>{t.common.nrvNote}</p>
      </Reveal>
    </SlideShell>
  )
}
