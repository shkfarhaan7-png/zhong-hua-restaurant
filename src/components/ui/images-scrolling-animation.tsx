import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

function StickyImageCard({ item, index, count, progress }) {
  const reduceMotion = useReducedMotion()
  const start = Math.min(index * 0.18, 0.82)
  const targetScale = 1 - (count - index) * 0.035
  const scale = useTransform(progress, [start, 1], [1, targetScale])

  return (
    <motion.article
      className="images-scroll-card"
      style={{ scale: reduceMotion ? 1 : scale, top: `calc(104px + ${index * 16}px)`, zIndex: index + 1 }}
      aria-label={item.title}
    >
      <figure className="images-scroll-card-image">
        <img src={`/images/gallery/${item.image}`} alt={item.alt} loading={index < 2 ? 'eager' : 'lazy'} />
        <figcaption>
          <span>{item.label}</span>
          <h3>{item.title}</h3>
        </figcaption>
      </figure>
    </motion.article>
  )
}

export default function ImagesScrollingAnimation({ items }) {
  const container = useRef(null)
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  })

  return (
    <div className="images-scroll-animation" ref={container}>
      {items.map((item, index) => (
        <StickyImageCard key={item.title} item={item} index={index} count={items.length} progress={scrollYProgress} />
      ))}
    </div>
  )
}
