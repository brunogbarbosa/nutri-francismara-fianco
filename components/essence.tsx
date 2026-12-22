import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Emagrecimento sem terrorismo", detail: "Emagrecer sem terrorismo nutricional: sem listas de proibidos e sem culpa, com escolhas que fazem sentido para a sua vida.", Icon: LeafIcon },
  { title: "Aprender a comer", detail: "Autonomia para fazer escolhas no dia a dia — no almoço fora, no aniversário, na semana corrida — sem depender de uma rotina perfeita.", Icon: MotionIcon },
  { title: "Atendimento personalizado", detail: "Um acompanhamento pensado para você: sua rotina, suas dificuldades e o seu ritmo, com nutrição clínica funcional.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Leveza,<br />não <em>terrorismo.</em></h2>
          <p className={styles.note} data-reveal>Emagrecer não precisa ser uma sequência de proibições. É sobre aprender a comer de um jeito que caiba na sua rotina e que você consiga sustentar.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como agendar <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
