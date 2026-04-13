import { motion } from "framer-motion";

export function FooterSection({ brand = "Brand", description, links, piva }: { brand?: string; description?: string; links: Record<string, string[]>; piva?: string }) {
  return (
    <footer className="border-t border-white/10 bg-slate-950 py-16 px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-lg font-bold text-white mb-4">{brand}</h3>
          {description && <p className="text-sm text-slate-400">{description}</p>}
          {piva && <p className="mt-4 text-xs text-slate-500">P.IVA: {piva}</p>}
        </div>
        {Object.entries(links).map(([title, items]) => (
          <div key={title}>
            <h4 className="text-sm font-semibold text-white mb-4">{title}</h4>
            <ul className="space-y-2">{items.map(item => <li key={item}><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">{item}</a></li>)}</ul>
          </div>
        ))}
      </motion.div>
      <div className="mt-12 pt-8 border-t border-white/10 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-slate-500">© 2026 {brand}. Tutti i diritti riservati.</p>
      </div>
    </footer>
  );
}
