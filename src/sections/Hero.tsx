import { Asterisk } from '../components/Asterisk'
import { Link } from 'react-router-dom'
import { FiArrowDown } from 'react-icons/fi'
import Plate from './Plate'
export default function Hero({ en }: { en: boolean }) {
  return (
    <section className="cover wrap relative grid grid-cols-[49%_51%] grid-rows-[1fr_50px] gap-y-[30px] pt-[clamp(32px,3.5vw,62px)] pb-[30px] max-[701px]:flex max-[701px]:flex-col max-[701px]:pt-5 max-[701px]:gap-[18px]">
      <div className="title self-center pl-[2vw] z-1 max-[701px]:contents">
        <div className="edition font-mono leading-[1.4] uppercase tracking-[.045em] flex items-center gap-[15px] text-[14px] max-[701px]:text-[11px] max-[356px]:gap-[7px]">
          {en ? 'Portfolio' : 'Portafolio'}{' '}
          <em className="h-px w-[70px] bg-current max-[701px]:w-11 max-[356px]:w-[18px]" />{' '}
          {new Date().getFullYear()}
        </div>
        <h1 className="text-[min(14.85vw,244px)] leading-[.98] tracking-[-.028em] whitespace-nowrap mt-[2.3vw] mb-[1.6vw] -ml-[.024em] max-[701px]:text-[18.1vw] max-[701px]:m-0 max-[701px]:flex max-[701px]:items-center max-[701px]:justify-between">
          Jaime
          <Asterisk className="size-[.43em] align-top mt-[.045em] ml-[.075em] max-[701px]:size-[.51em] max-[701px]:m-0" />{' '}
          <br className="max-[701px]:hidden" />
          Prada
        </h1>
        <div className="specialty max-[701px]:order-1 max-[701px]:border-t max-[701px]:border-line max-[701px]:pt-3.5">
          <p className="text-[clamp(22px,2.35vw,40px)] font-[550] tracking-[-.05em] max-[701px]:text-[clamp(23px,6.7vw,34px)] max-[701px]:leading-[1.2]">
            {en ? 'Full Stack Developer' : 'Desarrollador Full Stack'}
          </p>
          <Link
            className="focus mt-[5px] font-mono text-[13px] leading-[1.5] tracking-[.04em] uppercase [&_svg]:text-accent max-[701px]:text-[12px]"
            to="/#work"
          >
            {en ? 'Automation & AI agents' : 'Automatización y agentes de IA'}{' '}
            <FiArrowDown />
          </Link>
        </div>
      </div>
      <Plate en={en} />
      <Link
        className="down caption h-[50px] border-t border-line pt-4 gap-[18px] pl-[2vw] [&_svg]:text-accent [&_svg]:text-[25px] max-[701px]:absolute max-[701px]:z-2 max-[701px]:top-5 max-[701px]:right-0 max-[701px]:p-0 max-[701px]:h-auto max-[701px]:border-0 max-[701px]:gap-1.5 max-[701px]:text-[11px] max-[701px]:[&_svg]:text-[15px]"
        to="/#work"
      >
        <FiArrowDown />
        {en ? 'View services' : 'Ver servicios'}
      </Link>
    </section>
  )
}
