import { ArrowUpRight } from 'lucide-react'
import { ExpandLink } from '../Expand'

export default function Hidden() {
  return <aside aria-labelledby="ruang-lain" className="wrap pt-28">
    <div data-reveal className="-translate-y-7 ml-auto grid max-w-3xl items-center gap-6 rounded-[2rem] rounded-br-md border border-dashed border-paper/25 p-6 sm:grid-cols-[1fr_auto] md:p-10">
      <div><h2 id="ruang-lain" className="text-2xl font-bold">Ada satu ruang lagi.</h2><p className="mt-2 max-w-md text-paper/70">Catatan perjalanan saya membangun bot WhatsApp, beserta komunitasnya.</p></div>
      <ExpandLink to="/bots" id="open-bots" className="press inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-paper px-7 font-semibold text-ink">Masuk ke arsip <ArrowUpRight size={18}/></ExpandLink>
    </div>
  </aside>
}
