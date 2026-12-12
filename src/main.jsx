import { useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import ImagesScrollingAnimation from './components/ui/images-scrolling-animation.tsx'
import './tokens.css'
import './styles.css'

const asset = (name, width = 1800, height) => {
  const query = new URLSearchParams({ width: String(width) })
  if (height) query.set('height', String(height))
  return `https://framerusercontent.com/images/${name}.webp?${query.toString()}`
}

const heroImage = name => `/images/hero/${name}`

function HeroLayer({ name, className, progress, depth = 0 }) {
  const reduceMotion = useReducedMotion()
  const isCloud = className.includes('hero-clouds')
  const isPendant = className.includes('hero-lantern')
  const cloudIndex = className.includes('hero-clouds-right') ? 1 : className.includes('hero-clouds-far') ? 2 : className.includes('hero-clouds-left') ? 3 : 0
  const pendantDelay = className.includes('hero-lantern-left') ? 1.2 : 0
  const y = useTransform(progress, [0, 1], [0, reduceMotion ? 0 : depth])
  const cloudDirection = cloudIndex % 2 === 0 ? 1 : -1
  const animate = reduceMotion ? undefined : isCloud
    ? { x: [-12 * cloudDirection, 12 * cloudDirection], y: [-4 * cloudDirection, 4 * cloudDirection] }
    : isPendant ? { rotate: [-2.8, 2.8] } : undefined
  const transition = isCloud
    ? { duration: 7.8 + cloudIndex * 0.6, delay: cloudIndex * 1.1, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }
    : { duration: 8, delay: pendantDelay, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }
  return <motion.img className={className} src={heroImage(name)} alt="" style={isCloud ? undefined : { y }} animate={animate} transition={transition} />
}

const menuGroups = {
  'Dim Sum & Starters': {
    intro: 'Small bites, steamed and fried to order.',
    items: [
      ['Har Gow', '$12', 'Translucent shrimp dumplings with ginger and bamboo shoots.'],
      ['Siu Mai', '$11', 'Open-faced pork and shiitake dumplings, finished with scallion.'],
      ['Char Siu Bao', '$10', 'Soft steamed buns filled with Cantonese barbecue pork.'],
      ['Crispy Spring Rolls', '$9', 'Golden rolls with cabbage, carrot, and fragrant garlic.'],
      ['Scallion Pancakes', '$8', 'Flaky, pan-crisped layers served with black vinegar.'],
      ['Salt & Pepper Tofu', '$12', 'Crisp tofu tossed with garlic, chili, and scallions.'],
    ],
  },
  'Noodles & Rice': {
    intro: 'Wok-tossed, hand-pulled, and made for sharing.',
    items: [
      ['Beef Chow Fun', '$19', 'Wide rice noodles, tender beef, bean sprouts, and wok hei.'],
      ['Dan Dan Noodles', '$17', 'Sichuan chili oil, sesame, preserved greens, and peanuts.'],
      ['Yangzhou Fried Rice', '$18', 'Jasmine rice with shrimp, egg, peas, and scallion.'],
      ['Chicken Lo Mein', '$17', 'Soft wheat noodles tossed with chicken and market vegetables.'],
      ['Shrimp Wonton Noodles', '$19', 'Prawn wontons in a clear broth with springy egg noodles.'],
      ['Steamed Jasmine Rice', '$4', 'Fragrant long-grain rice, served warm for the table.'],
    ],
  },
  'Wok & Roast': {
    intro: 'High heat, slow roasts, and deeply savory sauces.',
    items: [
      ['Beijing Roast Duck', '$32', 'Crisp-skinned duck with pancakes, cucumber, and plum sauce.'],
      ['Char Siu Pork', '$24', 'Cantonese barbecue pork glazed with honey and five spice.'],
      ['Black Pepper Beef', '$25', 'Wok-seared beef with sweet onion and cracked pepper.'],
      ['Kung Pao Chicken', '$21', 'Chicken, dried chili, roasted peanuts, and fragrant Sichuan pepper.'],
      ['Mapo Tofu', '$19', 'Silken tofu in a warming chili-bean and garlic sauce.'],
      ['Honey Garlic Prawns', '$26', 'Quick-seared prawns finished with ginger and garlic.'],
    ],
  },
  'Vegetables & Sides': {
    intro: 'Bright greens and comforting dishes for the center of the table.',
    items: [
      ['Garlic Bok Choy', '$13', 'Baby bok choy flash-fried with fresh garlic.'],
      ['Dry-Fried Green Beans', '$15', 'Green beans with preserved vegetables and a little chili.'],
      ['Eggplant in Garlic Sauce', '$16', 'Tender eggplant with ginger, garlic, and black vinegar.'],
      ['Smashed Cucumber Salad', '$10', 'Cool cucumber with sesame, rice vinegar, and chili oil.'],
      ['Scallion Pancakes', '$8', 'Crisp, flaky pancakes with house dipping sauce.'],
      ['Seasonal Market Greens', '$14', 'Today’s greens quickly wok-tossed with garlic.'],
    ],
  },
  'Tea & Sweets': {
    intro: 'A fragrant pot of tea and a gentle finish.',
    items: [
      ['Mango Pudding', '$9', 'Silky mango pudding with fresh fruit and cream.'],
      ['Sesame Balls', '$8', 'Crisp glutinous rice with sweet red bean filling.'],
      ['Almond Tofu', '$9', 'Chilled almond custard with seasonal fruit.'],
      ['Jasmine Green Tea', '$7', 'Floral tea leaves steeped fresh by the pot.'],
      ['Tieguanyin Oolong', '$8', 'A toasted, orchid-scented tea for the table.'],
      ['Ginger Syrup Sweet Soup', '$10', 'Warm ginger broth with soft pear and jujube.'],
    ],
  },
}

const reviews = [
  ['“A welcoming table, generous plates, and the kind of warm service that makes dinner stretch into a lovely evening.”', 'Hana S.'],
  ['“Every dish was full of flavor, from the first dumpling to the last spoonful of dessert. We can’t wait to return.”', 'Daniel R.'],
  ['“A lovely room, a generous Chinese feast, and service that made the whole evening feel effortless.”', 'Mika T.'],
]

const experiences = [
  {
    image: '1be64lkhpOdbg2CSF3VwHXclYo',
    alt: 'A chef preparing a composed plate at the restaurant counter',
    detail: 'Daily · Seasonal tasting · For two or more guests',
    title: 'The Zhong Hua Tasting Table',
    copy: 'A shared progression of dumplings, wok favorites, and seasonal specialties, served at an easy pace.',
  },
  {
    image: 'OiQ6IZjfsLbD0EBu6YG6AdNDk',
    alt: 'A warm private dining room set for a group dinner',
    detail: 'Private room · 10–20 guests',
    title: 'Family-Style Banquets',
    copy: 'Gather for a generous Chinese banquet with shared center-of-table dishes and a menu shaped for your occasion.',
  },
  {
    image: 'deaiMq0cBjDweuHBQCeU1jt63y0',
    alt: 'Tea vessel and cups with small plates arranged on a wooden table',
    detail: 'Tue–Sun · 5–6:30 pm',
    title: 'Chinese Tea & Small Plates',
    copy: 'Settle in over a pot of fragrant tea, crisp bites, and a few favorites from the wok.',
  },
]

function Reveal({ children, className = '', delay = 0, as: Component = motion.div }) {
  const reduceMotion = useReducedMotion()
  return (
    <Component
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reduceMotion ? 0 : 0.62, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </Component>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [
    ['Menu', '#full-menu'],
    ['Our Story', '#our-story'],
    ['Reservations', '#reservations'],
    ['Gallery', '#gallery'],
    ['Social', '#socials'],
    ['Location', '#visit'],
  ]
  return (
    <>
      <header className="site-header">
        <a href="#top" className="brand-mark" aria-label="Zhong Hua Chinese Kitchen home">
          <img src={heroImage('zhong-hua-brand.png')} alt="Zhong Hua Chinese Kitchen" />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([name, href]) => <a key={name} href={href}>{name}</a>)}
          <a className="nav-contact" href="tel:+918424854177">Contact</a>
        </nav>
        <button className="mobile-menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </header>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <div className="mobile-nav-head">
              <img src={heroImage('zhong-hua-brand.png')} alt="Zhong Hua Chinese Kitchen" />
              <button onClick={() => setOpen(false)} aria-label="Close navigation"><span /><span /></button>
            </div>
            {links.map(([name, href], index) => (
              <motion.a key={name} href={href} onClick={() => setOpen(false)} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05, duration: 0.25 }}>
                {name}<span aria-hidden="true">↗</span>
              </motion.a>
            ))}
            <a href="tel:+918424854177" onClick={() => setOpen(false)}>Contact<span aria-hidden="true">↗</span></a>
            <p>San Francisco · Open for dinner</p>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}

function Hero() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  return (
    <section className="hero" id="top" ref={ref} aria-labelledby="hero-title">
      <div className="hero-paper" aria-hidden="true" />
      <Header />
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.78, ease: [0.23, 1, 0.32, 1] }}>
        <h1 id="hero-title"><span>Chinese Dining,</span> <span>Reimagined</span></h1>
        <p className="hero-kicker">Modern Chinese cuisine<br />Rooted in tradition</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#full-menu">View Menu</a>
          <a className="button button-outline" href="#order-online">Order Online</a>
        </div>
      </motion.div>
      <div className="hero-scene" aria-hidden="true">
        <motion.div
          className="hero-sun-occlusion"
          initial={reduceMotion ? false : { y: 118, opacity: 0.35 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.9, ease: [0.23, 1, 0.32, 1], delay: 0.12 }}
        >
          <HeroLayer name="red_sun-transparent.png" className="hero-sun" progress={scrollYProgress} depth={4} />
        </motion.div>
        <HeroLayer name="Gemini_Generated_Image_8uf4fh8uf4fh8uf4-cleaned.png" className="hero-landscape" progress={scrollYProgress} depth={-1.5} />
        <HeroLayer name="auspicious_cloud-transparent.png" className="hero-clouds" progress={scrollYProgress} depth={-7} />
        <HeroLayer name="auspicious_cloud-transparent.png" className="hero-clouds hero-clouds-right" progress={scrollYProgress} depth={-6} />
        <HeroLayer name="auspicious_cloud-transparent.png" className="hero-clouds hero-clouds-far" progress={scrollYProgress} depth={-5} />
        <HeroLayer name="auspicious_cloud-transparent.png" className="hero-clouds hero-clouds-left" progress={scrollYProgress} depth={-8} />
        <HeroLayer name="lantern-left.png" className="hero-lantern hero-lantern-left" progress={scrollYProgress} depth={-3} />
        <div className="hero-lantern-anchor hero-lantern-anchor-left" aria-hidden="true">
          <HeroLayer name="lantern-right.png" className="hero-lantern hero-lantern-secondary" progress={scrollYProgress} depth={-3} />
        </div>
      </div>
      <svg className="hero-wave-transition" viewBox="0 0 390 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 18 C42 37 83 39 126 21 C169 3 208 9 251 27 C296 45 341 39 390 17 V80 H0Z" fill="var(--paper-deep)" />
        <path d="M0 33 C44 48 86 48 129 34 C173 20 211 24 255 41 C298 57 344 52 390 34 V80 H0Z" fill="var(--paper)" />
      </svg>
    </section>
  )
}

function Story() {
  const desktopArt = ['pdCfUnA0IBtW4NSwBJV9nzd6oYs', 'iOos5NA1LsGcyP4XFmbUqBm6Sk', '1dHeZ5WFCWxeuoDy8vWl6NIDFE4', 'Yb3DEaSdQc9EONnkPFXVe7bamw', 'w9ULJSa8gSO7Qh7JAHH7InO6A4s', 'wP7y3QGk71hNTIeoxkdm6e7rSM']
  const mobileArt = ['Ryi6P1MNbwNMQBDetwLhktxLLf4', 'BNIBmbglChexwb1zPHnU7ytHPbI', '744LdNdBmJsg1KuVlYkkbjtQp50', 'jDmH4ZiLU6iSZatmnr5su52KyMY', 'dfu8AXsQ8ocO8Iaras4FUg026cg', 'w3fW9tHUu5Z8yvilvjKKmCFZFw']
  return (
    <section className="story section-art" id="our-story">
      <picture className="art-base" aria-hidden="true">
        <source media="(max-width: 600px)" srcSet={asset('eIdaVjT68G89E0VheSQHf3Of36s', 1686, 1866)} />
        <img src={asset('r5bYPrn9tnud4qlOAw9Q5fkoo', 1877, 932)} alt="" />
      </picture>
      <div className="story-art-layers" aria-hidden="true">
        {desktopArt.map((name, index) => <img className={`story-art-desktop-layer layer-${index + 1}`} key={name} src={asset(name, 1877)} alt="" />)}
      </div>
      <div className="story-art-mobile" aria-hidden="true">
        {mobileArt.map((name, index) => <img className={`story-art-mobile-layer layer-${index + 1}`} key={name} src={asset(name)} alt="" />)}
      </div>
      <div className="story-content">
        <Reveal className="story-copy">
          <p className="eyebrow">Our Story</p>
          <h2>A Modern Take on<br className="desktop-break" /> Chinese Tradition</h2>
          <p className="story-description">Zhong Hua brings the timeless spirit of Chinese cuisine into a modern dining experience. We honor traditional techniques, exceptional ingredients, and warm hospitality while crafting bold, contemporary flavors for today.</p>
        </Reveal>
      </div>
    </section>
  )
}

const highlightDishes = [
  { title: 'Cantonese Seafood Platter', price: '$28', description: 'Seasonal seafood and fragrant rice, arranged for a generous first course.', image: 'JqjQ3si19V4y3VriLuUAT3Es0eU', alt: 'A colorful seafood assortment with rice on a dark serving plate' },
  { title: 'Sichuan Noodle Bowl', price: '$18', description: 'A warming bowl with slow-cooked broth, tender meat, greens, and chili.', image: 'HqO5zh3AS0scAyvj8LR7Vh2x6g', alt: 'A bowl of noodles with sliced meat, egg, greens, and broth' },
  { title: 'Cumin Charcoal Skewers', price: '$26', description: 'Charcoal-grilled skewers with warming spice and seasonal vegetables.', image: 'E9URuvxu7GVsB8wC6pMPcrzq0Y', alt: 'Charcoal-grilled meat skewers served on a dark plate' },
]

function Highlights() {
  return (
    <section className="highlights section-art" id="menu">
      <img className="highlights-art" src={asset('W30zlHwT2P63Roz4NlKyPkzbc', 1635, 879)} alt="" aria-hidden="true" />
      <img className="highlights-edge" src={asset('7TK0K9NVEy21rxRtkTncBPHVVFk', 1635, 17)} alt="" aria-hidden="true" />
      <img className="highlights-cloud highlights-cloud-left" src="/images/reservations/cloud.png" alt="" aria-hidden="true" />
      <img className="highlights-cloud highlights-cloud-right" src="/images/reservations/cloud.png" alt="" aria-hidden="true" />
      <Reveal className="section-heading highlights-heading">
        <p className="eyebrow">Menu Highlights</p>
        <h2>Guest Favorites</h2>
        <p className="section-subtitle">Chinese specialties made for the center of the table</p>
      </Reveal>
      <div className="dish-grid">
        {highlightDishes.map((dish, i) => (
          <Reveal key={dish.title} className="dish-card" delay={i * 0.06}>
            <div className="dish-art">
              <img className="dish-paper" src={asset('AkPKMg1SWyal8oMxVIG5Kilsf0', 499, 453)} alt="" aria-hidden="true" />
              <img className="dish-sun" src={asset('83H90EzQB3JviIjr7Gqsr0UaQ6E', 263, 263)} alt="" aria-hidden="true" />
              <img className="dish-photo" src={asset(dish.image, 404, 272)} alt={dish.alt} />
            </div>
            <div className="dish-copy">
              <div className="dish-title-row"><h3>{dish.title}</h3><span>{dish.price}</span></div>
              <p>{dish.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function GuestStories() {
  const [active, setActive] = useState(0)
  const moveReview = direction => setActive(index => (index + direction + reviews.length) % reviews.length)
  return (
    <section className="guest-stories section-art" id="guest-stories" aria-labelledby="guest-title">
      <picture className="art-base" aria-hidden="true">
        <img src={asset('11IR0lgPP9770ffRaYxByn8mj0', 1686, 657)} alt="" />
      </picture>
      <img className="guest-wave-desktop" src={asset('JhUjt9miuFKXueS9QcuCixi2WrQ', 2178, 722)} alt="" aria-hidden="true" />
      <img className="guest-wave-art" src={asset('lPDquB6zSTuRuVEeFNLckpo0nk', 2178, 433)} alt="" aria-hidden="true" />
      <div className="highlights-action">
        <a href="#full-menu" className="button button-primary">View Full Menu</a>
      </div>
      <Reveal className="review-content">
        <p className="eyebrow">At Our Table</p>
        <h2 id="guest-title">A little Zhong Hua warmth.</h2>
        <p className="stars" aria-label="5 out of 5 stars">★★★★★</p>
        <div className="review-quote" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.blockquote key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}>
              {reviews[active][0]}
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <p className="review-name">{reviews[active][1]}</p>
        <div className="review-controls" role="group" aria-label="Browse guest reviews">
          <button type="button" className="review-arrow" onClick={() => moveReview(-1)} aria-label="Previous guest review">←</button>
          <div className="review-dots" role="group" aria-label="Choose a guest review">
            {reviews.map(([_, name], index) => (
              <button type="button" key={name} className={active === index ? 'is-active' : ''} onClick={() => setActive(index)} aria-label={`Show review by ${name}`} aria-pressed={active === index} />
            ))}
          </div>
          <button type="button" className="review-arrow" onClick={() => moveReview(1)} aria-label="Next guest review">→</button>
        </div>
      </Reveal>
    </section>
  )
}

function MenuList() {
  const [active, setActive] = useState('Dim Sum & Starters')
  const group = menuGroups[active]
  return (
    <div className="menu-list-wrap">
      <div className="menu-heading">
        <p className="eyebrow">Explore the Menu</p>
        <h2>A taste of Zhong Hua.</h2>
      </div>
      <div className="menu-tabs" role="tablist" aria-label="Menu categories">
        {Object.keys(menuGroups).map(name => (
          <button key={name} role="tab" aria-selected={active === name} className={active === name ? 'menu-tab active' : 'menu-tab'} onClick={() => setActive(name)}>
            {name}
          </button>
        ))}
      </div>
      <p className="menu-intro" aria-live="polite">{group.intro}</p>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div className="menu-items" key={active} role="tabpanel" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2, ease: [0.44, 0, 0.56, 1] }}>
          {group.items.map(([title, price, description]) => (
            <article className="menu-item" key={title}>
              <div className="menu-item-title"><h3>{title}</h3><span>{price}</span></div>
              <p>{description}</p>
            </article>
          ))}
        </motion.div>
      </AnimatePresence>
      <p className="menu-note">Made fresh, inspired by the season. All prices in USD.</p>
    </div>
  )
}

function Experiences() {
  return (
    <div className="experiences" id="experiences">
      <img className="experience-cloud experience-cloud-top" src="/images/reservations/cloud.png" alt="" aria-hidden="true" />
      <img className="experience-cloud experience-cloud-bottom" src="/images/reservations/cloud.png" alt="" aria-hidden="true" />
      <Reveal className="experiences-heading">
        <p className="eyebrow">Experiences</p>
        <h2>More ways to gather.</h2>
      </Reveal>
      <div className="experience-grid">
        {experiences.map((experience, index) => (
          <Reveal className="experience-card" key={experience.title} delay={index * 0.05}>
            <div className="experience-photo"><img src={asset(experience.image, 900, 900)} alt={experience.alt} /></div>
            <p className="experience-detail">{experience.detail}</p>
            <h3>{experience.title}</h3>
            <p className="experience-copy">{experience.copy}</p>
          </Reveal>
        ))}
      </div>
      <a className="button button-primary" href="tel:+918424854177">Enquire</a>
    </div>
  )
}

function FullMenu() {
  return (
    <section className="full-menu section-art" id="full-menu">
      <img className="full-menu-art" src={asset('lMZfKLFjkzw1Pxfby1tdMR7x4rU', 1743, 1942)} alt="" aria-hidden="true" />
      <img className="full-menu-crest" src={asset('pzxdye44UmsILg7DmrSDouonhn4', 1635, 131)} alt="" aria-hidden="true" />
      <img className="full-menu-sun" src={asset('aMLoGSI3EX64xoMXQJA7LmG7u0', 880, 904)} alt="" aria-hidden="true" />
      <img className="full-menu-blossom-left" src={asset('os1oU4IsArBY6QrDZInGU3eCADc', 1743, 868)} alt="" aria-hidden="true" />
      <MenuList />
      <Experiences />
    </section>
  )
}

const galleryItems = [
  { image: 'nigiri.webp', alt: 'A colorful seafood assortment arranged for sharing', label: 'From the kitchen', title: 'A table set to share' },
  { image: 'ramen.webp', alt: 'A warming noodle bowl with meat, egg, greens, and broth', label: 'Slow-simmered', title: 'Comfort in a bowl' },
  { image: 'robata.webp', alt: 'Charcoal-grilled skewers served hot from the grill', label: 'Over the flame', title: 'A little smoke' },
  { image: 'omakase.webp', alt: 'A chef finishing a composed plate at the counter', label: 'At the counter', title: 'From our kitchen' },
  { image: 'private-dining.webp', alt: 'A warm private dining room set for guests', label: 'Around the table', title: 'Room for everyone' },
  { image: 'sake.webp', alt: 'Tea vessel and cups set beside small plates on a wooden table', label: 'A good pairing', title: 'Tea at the table' },
]

function Gallery() {
  return (
    <section className="gallery-section" id="gallery" aria-labelledby="gallery-title">
      <div className="gallery-inner">
        <Reveal className="gallery-heading">
          <div>
            <p className="eyebrow">A place at Zhong Hua</p>
            <h2 id="gallery-title">Gather around.</h2>
          </div>
          <p className="gallery-intro">A few moments from the counter, the kitchen, and the table. Best enjoyed slowly, and shared with good company.</p>
        </Reveal>
        <ImagesScrollingAnimation items={galleryItems} />
      </div>
    </section>
  )
}

function OrderOnline() {
  return (
    <section className="order-online" id="order-online" aria-labelledby="order-online-title">
      <div className="order-online-inner">
        <div className="order-online-heading">
          <p className="eyebrow">Zhong Hua, At Home</p>
          <h2 id="order-online-title">A little closer to your table.</h2>
          <p>Bring the evening home with our signature Chinese plates, prepared fresh and packed with care.</p>
          <a className="order-menu-link" href="#full-menu">Explore the menu <span aria-hidden="true">↗</span></a>
        </div>
        <div className="order-online-options" aria-label="Choose a delivery partner">
          <a className="order-platform-card" href="https://www.zomato.com/" target="_blank" rel="noopener noreferrer">
            <span className="order-platform-kicker">Delivery partner</span>
            <span className="order-platform-brand order-brand-zomato"><img className="order-platform-logo order-zomato-logo" src="/images/brands/zomato-logo.svg" alt="Zomato" /></span>
            <span className="order-platform-action">Order with Zomato <span aria-hidden="true">↗</span></span>
          </a>
          <a className="order-platform-card" href="https://www.swiggy.com/" target="_blank" rel="noopener noreferrer">
            <span className="order-platform-kicker">Delivery partner</span>
            <span className="order-platform-brand order-brand-swiggy"><img className="order-platform-logo order-swiggy-logo" src="/images/brands/swiggy-logo.jpg" alt="" /><span className="order-platform-name">Swiggy</span></span>
            <span className="order-platform-action">Order with Swiggy <span aria-hidden="true">↗</span></span>
          </a>
          <p className="order-delivery-hours">Available for delivery Tue–Sun · 5–10 pm</p>
        </div>
      </div>
    </section>
  )
}

function Reservations() {
  return (
    <section className="reservations section-art" id="reservations">
      <div className="reservation-art-layers" aria-hidden="true">
        <img className="reservations-art" src="/images/reservations/paper-base.webp" alt="" />
        <img className="reservation-mountains" src="/images/reservations/ridge.png" alt="" />
        <img className="reservation-blossom" src="/images/reservations/blossom.png" alt="" />
      </div>
      <Reveal className="reservation-copy">
        <p className="eyebrow">Reservations</p>
        <h2>Dine With Us</h2>
        <p>Join us for an unforgettable dining experience.<br className="desktop-break" /> Reserve your table today.</p>
        <a className="button button-primary" href="tel:+918424854177">Reserve a Table</a>
      </Reveal>
    </section>
  )
}

function Visit() {
  return (
    <section className="visit-section" id="visit" aria-labelledby="visit-title">
      <div className="visit-inner">
        <div className="visit-copy">
          <p className="eyebrow">Find Your Way</p>
          <h2 id="visit-title">A seat is waiting.</h2>
          <p className="visit-intro">Join us in the heart of the Mission for regional Chinese cooking, warm hospitality, and a table worth lingering at.</p>
          <address className="visit-address">247 Valencia Street<br />San Francisco, CA 94103</address>
          <div className="visit-hours" aria-label="Dining hours">
            <p><span>Tue–Thu</span><span>5–10 pm</span></p>
            <p><span>Fri–Sat</span><span>5–11 pm</span></p>
            <p><span>Sunday</span><span>5–9 pm</span></p>
            <p><span>Monday</span><span>Closed</span></p>
          </div>
          <div className="visit-actions">
            <a className="button button-primary" href="https://www.google.com/maps/dir/?api=1&destination=247+Valencia+Street%2C+San+Francisco%2C+CA+94103" target="_blank" rel="noopener noreferrer">Get Directions</a>
          </div>
        </div>
        <div className="visit-map-frame">
          <iframe
            title="Map to Zhong Hua Chinese Kitchen at 247 Valencia Street, San Francisco"
            src="https://maps.google.com/maps?q=247%20Valencia%20Street%2C%20San%20Francisco%2C%20CA%2094103&z=15&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="visit-map-caption"><span>247 Valencia Street · San Francisco</span></div>
        </div>
      </div>
    </section>
  )
}

function Socials() {
  return (
    <section className="socials-section" id="socials" aria-labelledby="socials-title">
      <div className="socials-inner">
        <div className="socials-copy">
          <p className="eyebrow">Around the Table</p>
          <h2 id="socials-title">A little more Zhong Hua.</h2>
        </div>
        <p className="socials-note">Follow along for seasonal plates, kitchen moments, and gatherings worth sharing.</p>
        <nav className="socials-links" aria-label="Social media">
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="instagram-icon-dot" cx="18" cy="6" r="1" /></svg> Instagram <span className="socials-arrow" aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer section-art">
      <div className="footer-grid">
        <div className="footer-brand">
          <a href="#top" aria-label="Zhong Hua Chinese Kitchen home"><img src={heroImage('zhong-hua-brand.png')} alt="Zhong Hua Chinese Kitchen" /></a>
          <p>Modern Chinese cuisine.<br />Made for good company.</p>
        </div>
        <div className="footer-column">
          <p className="footer-label">Explore</p>
          <a href="#full-menu">Our Menu</a>
          <a href="#our-story">Our Story</a>
          <a href="#experiences">Experiences</a>
          <a href="#guest-stories">Guest Stories</a>
          <a href="#reservations">Reservations</a>
          <a href="tel:+918424854177">Contact</a>
        </div>
        <div className="footer-column">
          <p className="footer-label">Find Us</p>
          <p>Mission District<br />San Francisco, California</p>
          <a href="tel:+918424854177">+91 84248 54177</a>
        </div>
        <div className="footer-column hours-column">
          <p className="footer-label">Opening Hours</p>
          <p><span>Tue–Thu</span><span>5–10 pm</span></p>
          <p><span>Fri–Sat</span><span>5–11 pm</span></p>
          <p><span>Sunday</span><span>5–9 pm</span></p>
          <p><span>Monday</span><span>Closed</span></p>
        </div>
      </div>
      <div className="footer-bottom"><span>© 2026 Zhong Hua Chinese Kitchen</span><a href="#top">Back to top ↑</a></div>
    </footer>
  )
}

function App() {
  return (
    <main>
      <Hero />
      <Story />
      <Highlights />
      <GuestStories />
      <FullMenu />
      <Gallery />
      <OrderOnline />
      <Reservations />
      <Visit />
      <Socials />
      <Footer />
    </main>
  )
}

export default App

createRoot(document.getElementById('root')).render(<App />)
