import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from './components/Navbar';
import SectionHeading from './components/SectionHeading';
import ProductCard from './components/ProductCard';
import TeamCard from './components/TeamCard';
import { Arrow } from './components/Icon';
import { categories, drivers, products, teams } from './data';
import heroImage from './assets/hero-racecar.png';
import './styles.css';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: .75, ease: [0.22, 1, 0.36, 1] } } };
export default function App() {
  const { scrollY } = useScroll(); const heroY = useTransform(scrollY, [0, 700], [0, 130]);
  return <div id="top"><Navbar /><main>
    <section className="hero"><motion.div className="hero-image" style={{ y: heroY }}><img src={heroImage} alt="A silver formula racing car on a night circuit" /></motion.div><div className="hero-sheen" />
      <motion.div className="hero-content" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: .12 } } }}><motion.p className="eyebrow" variants={fadeUp}>THE OFFICIAL EDIT</motion.p><motion.h1 variants={fadeUp}>Race Beyond<br />the Track.</motion.h1><motion.p className="hero-copy" variants={fadeUp}>Premium Formula One merchandise inspired by your favorite teams and drivers.</motion.p><motion.div className="hero-ctas" variants={fadeUp}><a className="button light" href="#shop">Shop Now <Arrow /></a><a className="button ghost" href="#teams">Explore Teams <Arrow /></a></motion.div></motion.div>
      <div className="hero-note"><span>01</span><span>EST. 2024</span><span>APEX CLUB</span></div><a className="scroll-cue" href="#teams">SCROLL TO EXPLORE <i /></a>
    </section>
    <section id="teams" className="section teams"><SectionHeading eyebrow="STARTING GRID" title="Featured teams." link="Explore all teams" /><div className="team-grid">{teams.map((team, index) => <TeamCard key={team.code} team={team} index={index} />)}</div></section>
    <section id="shop" className="section best-sellers"><SectionHeading eyebrow="THE EDIT" title="Best sellers." link="View all products" /><div className="product-grid">{products.map((product, index) => <ProductCard key={product.name} product={product} index={index} />)}</div></section>
    <section id="drivers" className="section drivers"><SectionHeading eyebrow="BEHIND THE VISOR" title="Featured drivers." link="Meet the grid" /><div className="driver-grid">{drivers.map((driver, index) => <motion.article className="driver-card" key={driver.number} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: index * .12, duration: .65 }}><img src={driver.image} alt="" /><span className="driver-number">{driver.number}</span><div><p>{driver.first}</p><h3>{driver.last}</h3></div></motion.article>)}</div></section>
    <section className="limited"><div><p className="eyebrow">LIMITED EDITION / 2024</p><h2>Designed for<br />the <em>apex.</em></h2><p>Our rarest release yet. Hand-finished technical outerwear, available in a numbered run of 250.</p><a className="text-link" href="#shop">Discover the collection <span>↗</span></a></div><div className="limited-art"><span>250</span><div className="orb" /></div></section>
    <section className="section categories"><SectionHeading eyebrow="SHOP BY" title="Find your line." /><div className="category-list">{categories.map((category, i) => <motion.a href="#shop" key={category} whileHover={{ x: 12 }}><span>0{i + 1}</span>{category}<Arrow /></motion.a>)}</div></section>
    <section id="journal" className="newsletter"><p className="eyebrow">STAY IN THE SLIPSTREAM</p><h2>News from the pit wall.</h2><p>First access to new drops, limited editions, and race-week stories.</p><form onSubmit={(e) => e.preventDefault()}><label className="sr-only" htmlFor="email">Email address</label><input id="email" type="email" placeholder="Email address" required /><button aria-label="Subscribe"><Arrow /></button></form><small>By signing up, you agree to receive APEX news and offers.</small></section>
  </main><footer><a className="brand" href="#top">APEX<span>®</span></a><p>© 2024 APEX. Engineered for the devoted.</p><div><a href="#top">Instagram</a><a href="#top">Contact</a><a href="#top">Privacy</a></div></footer></div>;
}
