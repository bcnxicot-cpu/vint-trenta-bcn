import Image from "next/image";

const PHONE = "tel:+34619358417";
const WHATSAPP =
  "https://wa.me/34619358417?text=Hola%2C%20os%20escribo%20para%20pedir%20una%20valoración.%20Tengo%20una%20pieza%20que%20me%20gustaría%20restaurar%20y%20puedo%20enviaros%20fotos%20y%20medidas.";
const MAP = "https://www.google.com/maps?cid=3439002941586692239";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 5.5h14v10H9l-4 3v-13z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Vint-Trenta, inicio">
          <span>VINT</span>
          <i aria-hidden="true" />
          <span>TRENTA</span>
        </a>
        <nav aria-label="Navegación principal">
          <a href="#trabajos">Trabajos</a>
          <a href="#taller">El taller</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <a className="header-contact" href={WHATSAPP} target="_blank" rel="noreferrer">
          Valorar una pieza
          <ChatIcon />
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow">Restauración de muebles y objetos · Barcelona</p>
          <h1>
            Hay cosas
            <span>que no se</span>
            reemplazan.
          </h1>
          <div className="hero-bottom">
            <p>
              Antes de despedirte de una pieza, enséñanosla. Recuperamos su uso y su belleza
              sin borrar lo que la hace irrepetible.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href={WHATSAPP} target="_blank" rel="noreferrer">
                Enviar fotos por WhatsApp
                <ArrowIcon />
              </a>
              <a className="text-link" href={PHONE}>
                O llámanos al 619 358 417
              </a>
            </div>
          </div>
        </div>
        <figure className="hero-image">
          <Image
            src="/images/hero-chair.jpg"
            alt="Proceso completo de restauración de una silla, desde su estado original hasta el acabado final"
            fill
            priority
            sizes="(max-width: 820px) 100vw, 43vw"
          />
          <figcaption>
            <span>01</span>
            Una silla, cuatro momentos
          </figcaption>
        </figure>
      </section>

      <section className="trust-strip" aria-label="Valoración y especialidades">
        <a href={MAP} target="_blank" rel="noreferrer" className="rating">
          <strong>5,0</strong>
          <span>★★★★★</span>
          <small>12 reseñas en Google</small>
        </a>
        <p>Evaluación inicial de la pieza</p>
        <p>Intervención respetuosa</p>
        <p>Más de un oficio bajo el mismo techo</p>
      </section>

      <section className="manifesto" id="taller">
        <div className="section-index">02 / EL CRITERIO</div>
        <div className="manifesto-copy">
          <p className="lead">
            Restaurar no es dejar algo como nuevo. Es devolverle estabilidad, lectura y uso
            <em> sin hacerle perder su historia.</em>
          </p>
          <div className="manifesto-notes">
            <p>
              Una cómoda puede reunir madera, marquetería, metal, dorado y pintura. Por eso
              cada pieza se estudia completa antes de intervenir.
            </p>
            <p>
              Trabajamos con procedimientos tradicionales y artesanales, escogiendo para cada
              material el tratamiento que necesita.
            </p>
          </div>
        </div>
      </section>

      <section className="case-study" id="trabajos">
        <div className="case-heading">
          <div>
            <span className="case-number">03</span>
            <p>Antes / durante / después</p>
          </div>
          <h2>El trabajo se entiende cuando se ve.</h2>
        </div>

        <div className="case-grid">
          <figure className="case-large">
            <Image
              src="/images/desk.png"
              alt="Antes y después de la restauración de un escritorio de madera"
              fill
              sizes="(max-width: 760px) 100vw, 62vw"
            />
            <figcaption>
              <span>Escritorio de madera</span>
              <small>Recuperación estructural y acabado</small>
            </figcaption>
          </figure>
          <div className="case-stack">
            <figure>
              <Image
                src="/images/detail.png"
                alt="Detalle de herraje y superficie de madera antes y después de la restauración"
                fill
                sizes="(max-width: 760px) 100vw, 30vw"
              />
              <figcaption>
                <span>La diferencia está en el detalle</span>
                <small>Madera · metal · marquetería</small>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="before-after">
          <div className="ba-copy">
            <p className="eyebrow">Restauración de metales</p>
            <h3>La pátina puede quedarse. El deterioro, no.</h3>
            <p>
              Limpiamos, consolidamos y recuperamos cada objeto según su material, su estado y
              el uso que volverá a tener.
            </p>
          </div>
          <figure>
            <div className="ba-image">
              <Image
                src="/images/metal-before.jpg"
                alt="Recipiente de cobre antes de la restauración"
                fill
                sizes="(max-width: 760px) 50vw, 25vw"
              />
              <span>Antes</span>
            </div>
            <div className="ba-image">
              <Image
                src="/images/metal-after.jpg"
                alt="Recipiente de cobre después de la restauración"
                fill
                sizes="(max-width: 760px) 50vw, 25vw"
              />
              <span>Después</span>
            </div>
          </figure>
        </div>
      </section>

      <section className="services">
        <div className="services-title">
          <span className="section-index">04 / ESPECIALIDADES</span>
          <h2>Una pieza.<br />Todos sus materiales.</h2>
        </div>
        <div className="service-list">
          {[
            ["01", "Muebles y madera", "Estructura, chapa, marquetería y acabados"],
            ["02", "Metales", "Bronce, latón, hierro, cobre y otros metales"],
            ["03", "Lámparas", "Estructura, ornamentación y actualización eléctrica"],
            ["04", "Pintura y policromía", "Limpieza, consolidación y reintegración"],
            ["05", "Porcelana y cristal", "Uniones, pérdidas y recuperación de lectura"],
            ["06", "Dorados", "Conservación y restitución de superficies"],
          ].map(([number, title, copy]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="lamp-feature">
        <div className="lamp-image">
          <Image
            src="/images/lamp.jpg"
            alt="Lámpara de bronce antes y después de la restauración"
            fill
            sizes="(max-width: 760px) 100vw, 60vw"
          />
        </div>
        <blockquote>
          <span>05 / OFICIO COMPARTIDO</span>
          <p>“Cada material pide una mano distinta. La pieza exige que todas trabajen juntas.”</p>
        </blockquote>
      </section>

      <section className="process">
        <div>
          <span className="section-index">06 / PRIMER PASO</span>
          <h2>Cuéntanos qué pieza tienes entre manos.</h2>
        </div>
        <ol>
          <li>
            <span>1</span>
            <div>
              <h3>Envíanos varias fotos por WhatsApp</h3>
              <p>Una vista completa, los desperfectos y cualquier detalle que te preocupe.</p>
            </div>
          </li>
          <li>
            <span>2</span>
            <div>
              <h3>La vemos en el taller</h3>
              <p>Confirmamos materiales, estado y posibilidades antes de presupuestar.</p>
            </div>
          </li>
          <li>
            <span>3</span>
            <div>
              <h3>Decidimos contigo</h3>
              <p>Te explicamos la intervención, el coste y el tiempo antes de empezar.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="contact" id="contacto">
        <div className="contact-main">
          <p className="eyebrow">Taller de restauración · Barcelona</p>
          <h2>Quizá no esté perdido.</h2>
          <p>
            Mándanos unas fotos y dinos qué le ocurre. Te responderemos con el siguiente paso.
          </p>
          <a className="button button-paper" href={WHATSAPP} target="_blank" rel="noreferrer">
            Enviar fotos por WhatsApp
            <ArrowIcon />
          </a>
        </div>
        <address>
          <div>
            <span>VISÍTANOS</span>
            <a href={MAP} target="_blank" rel="noreferrer">
              Carrer de Saragossa, 123 bis<br />08006 Barcelona
            </a>
          </div>
          <div>
            <span>CONTACTO</span>
            <a href={PHONE}>619 358 417</a>
            <a href="mailto:info@vinttrenta.com">info@vinttrenta.com</a>
          </div>
          <small>Atención con cita previa</small>
        </address>
      </section>

      <footer>
        <a className="wordmark wordmark-light" href="#inicio">
          <span>VINT</span><i aria-hidden="true" /><span>TRENTA</span>
        </a>
        <p>Restauración de muebles y objetos · Barcelona</p>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </main>
  );
}
