import { motion } from 'framer-motion'

// Recursive org chart — HTML/CSS murni, responsive di mobile.
function OrgNode({ node, depth = 0 }) {
  const hasChildren = node.children && node.children.length > 0

  return (
    <div className="flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, delay: depth * 0.1 }}
        whileHover={{ y: -4 }}
        className="relative z-10 min-w-[130px] rounded-2xl border border-leaf/25 bg-white px-5 py-3 text-center shadow-card"
      >
        <p className="font-extrabold text-pine">{node.name}</p>
        <p className="text-xs text-ink/50">{node.title}</p>
      </motion.div>

      {hasChildren && (
        <>
          <div className="org-vline" />
          <div className="relative flex flex-col items-center gap-6 md:flex-row md:gap-10">
            <div className="org-hline" />
            {node.children.map((child) => (
              <div key={child.name} className="flex flex-col items-center">
                <div className="org-vline" />
                <OrgNode node={child} depth={depth + 1} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default function OrgChart({ data }) {
  return (
    <div className="overflow-x-auto py-6">
      <div className="flex min-w-max justify-center md:min-w-0">
        <OrgNode node={data} />
      </div>
    </div>
  )
}
