import Image from "next/image";
import { ArrowUpRight } from "./icons";
import { site, whatsappLink } from "@/lib/site";
import styles from "./hero.module.css";

// One photograph across every viewport.
const heroPortrait = {
  src: "/images/francismara-hero.png",
  alt: "Retrato de Francismara Fianco de camisa branca segurando um copo de suco verde em uma cozinha clara",
};

export function Hero() {
  return (
    <section className={styles.hero} id="inicio" tabIndex={-1} aria-labelledby="hero-heading">
      <div className={styles.photograph}>
        <Image {...heroPortrait} fill sizes="(max-width: 700px) 100vw, 78vw" loading="eager" fetchPriority="high" />
      </div>
      <div className={styles.overlay} aria-hidden="true" />
      <svg className={styles.orbit} viewBox="0 0 600 900" fill="none" aria-hidden="true">
        <path d="M26 895V290C26 130 137 24 295 24s279 106 279 266v605" stroke="currentColor" strokeWidth=".7" pathLength="1" data-draw data-delay="600" />
      </svg>
      <div className={styles.copy}>
        <p className={styles.eyebrow} data-reveal="up" data-delay="80"><span /> FRANCISMARA FIANCO · NUTRICIONISTA EM VITÓRIA</p>
        <h1 className={styles.heading} id="hero-heading">
          <span data-reveal="line" data-delay="160">Emagrecer sem</span>{" "}
          <span data-reveal="line" data-delay="280">terrorismo</span>{" "}
          <em data-reveal="line" data-delay="400">nutricional.</em>
        </h1>
        <p className={styles.description} data-reveal="up" data-delay="520">Nutrição clínica funcional e atendimento personalizado para aprender a comer com autonomia, flexibilidade e leveza.</p>
        <a className={styles.cta} href={whatsappLink()} target="_blank" rel="noopener noreferrer" data-reveal="up" data-delay="620">
          <span>Agendar minha consulta</span><span className={styles.ctaIcon}><ArrowUpRight /></span>
        </a>
        <p className={styles.availability} data-reveal="up" data-delay="700"><span /> Vitória/ES · Agendamento pelo link de contato</p>
      </div>
      <div className={styles.bottom}>
        <a className={styles.discover} href="#filosofia"><span className={styles.scrollLine} /><span>CONHEÇA A ABORDAGEM</span></a>
        <p>{site.name} <span>{site.profession}</span></p>
        <span className={styles.edition}>NUTRIÇÃO CLÍNICA FUNCIONAL</span>
      </div>
    </section>
  );
}
