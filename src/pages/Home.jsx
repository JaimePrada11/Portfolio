import Technologies from '../components/Technologies'
import Hero from '../components/Hero'
import About from '../components/About'
import Gallery from '../components/Gallery'
import { Services } from '../components/Services'
export default function Home({ en }) {
  return (
    <>
      <Hero en={en} />
      <section id="work" className="paper">
        <div className="wrap">
          <Services en={en} />
        </div>
      </section>
      <Gallery en={en} />
      <Technologies en={en} />
      <About en={en} />
    </>
  )
}
