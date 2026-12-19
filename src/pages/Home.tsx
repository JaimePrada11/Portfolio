import Technologies from '../sections/Technologies'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Gallery from '../sections/Gallery'
import { Services } from '../sections/Services'
export default function Home({ en }: { en: boolean }) {
  return (
    <>
      <Hero en={en} />
      <Services en={en} />
      <Gallery en={en} />
      <Technologies en={en} />
      <About en={en} />
    </>
  )
}
