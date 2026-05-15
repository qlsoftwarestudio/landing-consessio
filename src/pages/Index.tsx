import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Car,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock3,
  FileSpreadsheet,
  Gauge,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";

const scrollToDemo = () => {
  document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
};

const scrollToFinalCta = () => {
  document.getElementById("agendar-demo")?.scrollIntoView({ behavior: "smooth" });
};

type FeatureCardProps = {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
};

const PrimaryButton = ({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) => (
  <button
    onClick={onClick ?? scrollToFinalCta}
    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-secondary px-6 py-3 text-sm font-bold text-secondary-foreground shadow-panel transition hover:-translate-y-0.5 hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
  >
    {children}
    <ArrowRight className="h-4 w-4" />
  </button>
);

const SecondaryButton = ({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) => (
  <button
    onClick={onClick ?? scrollToDemo}
    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-primary/20 bg-panel px-6 py-3 text-sm font-bold text-primary transition hover:-translate-y-0.5 hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
  >
    {children}
    <ChevronRight className="h-4 w-4" />
  </button>
);

const SectionHeader = ({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) => (
  <div className="mx-auto max-w-3xl text-center">
    <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-secondary">{eyebrow}</p>
    <h2 className="text-3xl font-black leading-tight text-foreground md:text-5xl">{title}</h2>
    {subtitle ? <p className="mt-5 text-lg leading-8 text-muted-foreground">{subtitle}</p> : null}
  </div>
);

const FeatureCard = ({ icon: Icon, title, children }: FeatureCardProps) => (
  <article className="rounded-lg border border-border bg-panel p-6 shadow-panel">
    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-md bg-primary text-primary-foreground">
      <Icon className="h-5 w-5" />
    </div>
    <h3 className="text-xl font-black text-foreground">{title}</h3>
    <p className="mt-3 leading-7 text-muted-foreground">{children}</p>
  </article>
);

const Index = () => {
  const losses = [
    "Leads que quedan sin responder.",
    "Vendedores copiando datos de un lugar a otro.",
    "Cotizaciones que tardan horas o días.",
    "Supervisores sin visibilidad del pipeline.",
    "Clientes calientes que se enfrían por falta de seguimiento.",
  ];

  const before = ["WhatsApp por un lado.", "Excel por otro.", "Cotizaciones manuales.", "Seguimientos olvidados.", "Pipeline desordenado.", "Gerencia sin datos claros."];
  const after = ["Todos los leads centralizados.", "Cotizaciones en 5 minutos.", "Seguimientos automáticos.", "Test drives agendados.", "Pipeline completo y visible.", "Decisiones con información real."];

  const flow = [
    { title: "Lead", text: "Centralizá contactos de WhatsApp, Excel, ferias, campañas y formularios.", icon: MessageCircle },
    { title: "Cotización", text: "Armá una propuesta en minutos: contado, financiado o plan.", icon: ClipboardList },
    { title: "Test drive", text: "Agendá la visita, asigná vendedor y evitá cruces de horarios.", icon: CalendarDays },
    { title: "Cierre", text: "Mové la oportunidad por el pipeline y seguí cada avance hasta la venta.", icon: BadgeCheck },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="relative overflow-hidden bg-gradient-hero text-primary-foreground">
        <div className="mx-auto grid min-h-[92vh] max-w-7xl items-center gap-12 px-6 py-10 md:grid-cols-[1.02fr_0.98fr] lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em]">
              <Car className="h-4 w-4" /> Concessio CRM para concesionarias
            </div>
            <h1 className="text-4xl font-black leading-[1.02] md:text-6xl lg:text-7xl">
              Vendé más autos sin perder leads en WhatsApp, Excel o sistemas sueltos.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-primary-foreground/86 md:text-xl">
              Concessio centraliza tus leads, arma cotizaciones en minutos y automatiza el seguimiento para que tu equipo cierre más operaciones sin contratar más vendedores.
            </p>
            <p className="mt-5 text-xl font-black text-secondary">Menos caos operativo. Más test drives. Más cierres.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton>Agendar demo</PrimaryButton>
              <SecondaryButton onClick={scrollToDemo}>Ver cómo funciona</SecondaryButton>
            </div>
            <p className="mt-4 text-sm text-primary-foreground/70">Demo corta, sin compromiso. Te mostramos el flujo completo con ejemplos reales de concesionaria.</p>
          </div>

          <div className="rounded-lg border border-primary-foreground/18 bg-primary-foreground/10 p-4 shadow-panel backdrop-blur">
            <div className="rounded-md bg-panel p-4 text-foreground">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Pipeline hoy</p>
                  <p className="text-2xl font-black">47 oportunidades</p>
                </div>
                <span className="rounded-md bg-accent px-3 py-2 text-sm font-black text-accent-foreground">+40% test drives</span>
              </div>
              <div className="mt-5 grid gap-3">
                {["Lead WhatsApp", "Cotización lista", "Test drive agendado", "Cierre pendiente"].map((item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-md border border-border bg-muted/45 p-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-black text-primary-foreground">{index + 1}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-black">{item}</p>
                      <div className="mt-2 h-2 rounded-full bg-line"><div className="h-2 rounded-full bg-secondary" style={{ width: `${48 + index * 13}%` }} /></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="El problema" title="Hoy tus ventas se pierden entre planillas, mensajes y sistemas que no hablan entre sí." />
          <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-5 text-lg leading-8 text-muted-foreground">
              <p>En una concesionaria típica, un lead entra por WhatsApp, otro queda en Excel, otro viene de una feria y otro se carga tarde en el CRM.</p>
              <p className="font-bold text-foreground">El problema no es la falta de interesados. El problema es que nadie tiene una vista clara de qué hacer con cada uno.</p>
              <PrimaryButton>Quiero ordenar mi proceso comercial</PrimaryButton>
            </div>
            <div className="grid gap-3">
              {losses.map((loss) => (
                <div key={loss} className="flex items-start gap-3 rounded-lg border border-border bg-panel p-4 shadow-panel">
                  <Clock3 className="mt-1 h-5 w-5 shrink-0 text-secondary" />
                  <p className="font-bold text-foreground">{loss}</p>
                </div>
              ))}
              <div className="rounded-lg bg-primary p-6 text-primary-foreground shadow-panel">
                <p className="text-xl font-black">Cada lead perdido no es solo un contacto menos. Es una venta que pudo haber entrado este mes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-soft px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="La solución" title="Concessio une todo el proceso comercial en una sola pantalla." subtitle="Desde que entra el lead hasta que se agenda el test drive, se cotiza la operación y se avanza al cierre. Sin copiar datos. Sin perseguir vendedores. Sin perder oportunidades." />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="rounded-lg border border-border bg-panel p-6 shadow-panel">
              <h3 className="mb-5 text-2xl font-black">Antes de Concessio</h3>
              <ul className="space-y-3">{before.map((item) => <li key={item} className="flex gap-3 text-muted-foreground"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-secondary" />{item}</li>)}</ul>
            </article>
            <article className="rounded-lg border border-accent/30 bg-panel p-6 shadow-panel">
              <h3 className="mb-5 text-2xl font-black">Después de Concessio</h3>
              <ul className="space-y-3">{after.map((item) => <li key={item} className="flex gap-3 font-bold text-foreground"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />{item}</li>)}</ul>
            </article>
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-xl font-black text-primary">Tu equipo no necesita trabajar más horas. Necesita trabajar con menos fricción.</p>
        </div>
      </section>

      <section id="demo" className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Demo visual" title="Así fluye una venta dentro de Concessio." subtitle="Un proceso simple, pensado para la operación diaria de una concesionaria." />
          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {flow.map(({ title, text, icon: Icon }, index) => (
              <article key={title} className="relative rounded-lg border border-border bg-panel p-5 shadow-panel">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary text-primary-foreground"><Icon className="h-5 w-5" /></div>
                  <span className="text-3xl font-black text-muted">0{index + 1}</span>
                </div>
                <h3 className="text-xl font-black">{title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center"><PrimaryButton>Agendar una demo del flujo completo</PrimaryButton></div>
        </div>
      </section>

      <section className="bg-primary px-6 py-24 text-primary-foreground lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center"><p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-secondary">Diferenciadores</p><h2 className="text-3xl font-black leading-tight md:text-5xl">Lo que hace que Concessio sea distinto.</h2></div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <FeatureCard icon={FileSpreadsheet} title="Carga masiva desde Excel">Importá bases completas sin cargar contacto por contacto. Ideal para recuperar leads viejos, campañas anteriores o listados de ferias.</FeatureCard>
            <FeatureCard icon={Gauge} title="Cotizador 3 en 1">Cotizá contado, financiado y plan desde el mismo lugar. Menos idas y vueltas. Más velocidad para responder.</FeatureCard>
            <FeatureCard icon={Car} title="Stock en tiempo real">Mostrá opciones disponibles sin depender de mensajes internos o planillas desactualizadas.</FeatureCard>
            <FeatureCard icon={ClipboardList} title="Todo en una sola pantalla">Lead, historial, cotización, agenda, seguimiento y estado comercial en el mismo lugar.</FeatureCard>
          </div>
          <p className="mt-8 text-center text-xl font-black text-secondary">Menos pestañas abiertas. Menos errores. Más foco en vender.</p>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Beneficios por rol" title="Cada rol gana algo concreto." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <FeatureCard icon={TrendingUp} title="Para gerencia">Visibilidad del pipeline completo, métricas claras por vendedor, más ventas sin ampliar el equipo y decisiones basadas en datos.</FeatureCard>
            <FeatureCard icon={Users} title="Para supervisores">Seguimiento en tiempo real, alertas sobre leads sin acción, control de test drives y menos reuniones de estado.</FeatureCard>
            <FeatureCard icon={MessageCircle} title="Para vendedoras y vendedores">Menos carga manual, cotizaciones rápidas, recordatorios y toda la información del cliente en un solo lugar.</FeatureCard>
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-xl font-black text-primary">Cuando el proceso está ordenado, vender deja de depender de la memoria de cada persona.</p>
        </div>
      </section>

      <section className="bg-gradient-soft px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div><p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-secondary">Caso simulado</p><h2 className="text-3xl font-black leading-tight md:text-5xl">Un día de trabajo antes y después de Concessio.</h2></div>
          <article className="rounded-lg border border-border bg-panel p-7 text-lg leading-8 text-muted-foreground shadow-panel">
            <p>María trabaja en ventas en una concesionaria con mucho movimiento.</p>
            <p className="mt-4">Antes, arrancaba el día revisando WhatsApp, buscando planillas, preguntando por stock y tratando de recordar a quién tenía que volver a llamar.</p>
            <p className="mt-4">Un cliente pedía una cotización. María abría una planilla, copiaba datos, consultaba condiciones y esperaba confirmación. Cuando respondía, muchas veces el cliente ya estaba hablando con otra concesionaria.</p>
            <p className="mt-4">Con Concessio, María empieza el día con una lista clara de oportunidades. Ve qué leads están calientes, quién espera cotización y qué test drives tiene agendados.</p>
            <p className="mt-4">Carga o importa contactos, cotiza en minutos y deja seguimientos programados.</p>
            <p className="mt-6 rounded-md bg-primary p-5 text-xl font-black text-primary-foreground">María no vende más porque trabaja más. Vende más porque pierde menos oportunidades.</p>
          </article>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="ROI y resultados" title="Resultados esperados al ordenar tu proceso comercial." subtitle="Métricas estimadas según el impacto habitual de centralizar leads, acelerar cotizaciones y automatizar seguimiento." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {["Hasta +40% más test drives agendados.", "Recuperación de leads que hoy quedan sin seguimiento.", "Cotizaciones listas en aproximadamente 5 minutos.", "Menos tiempo operativo copiando datos.", "Más oportunidades activas por vendedor.", "Mayor control sobre el pipeline de ventas."].map((metric) => (
              <div key={metric} className="rounded-lg border border-border bg-panel p-6 shadow-panel"><CheckCircle2 className="mb-4 h-6 w-6 text-accent" /><p className="text-lg font-black">{metric}</p></div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-xl font-black text-primary">Si tu equipo ya genera demanda, Concessio ayuda a que menos oportunidades se escapen.</p>
          <div className="mt-8 text-center"><PrimaryButton>Calcular oportunidad de mejora en mi concesionaria</PrimaryButton></div>
        </div>
      </section>

      <section className="bg-ink px-6 py-20 text-primary-foreground lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-7 rounded-lg border border-primary-foreground/15 bg-primary-foreground/8 p-8 shadow-panel md:flex-row md:items-center">
          <ShieldCheck className="h-14 w-14 shrink-0 text-secondary" />
          <div>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.22em] text-secondary">Garantía</p>
            <h2 className="text-3xl font-black">Probalo con tranquilidad.</h2>
            <p className="mt-4 leading-8 text-primary-foreground/78">Si después de implementar Concessio no ves mejoras claras en orden comercial, seguimiento o velocidad de respuesta, activamos la garantía de devolución según las condiciones acordadas.</p>
            <p className="mt-4 font-black">El riesgo no debería estar en probar una solución. El riesgo está en seguir perdiendo leads todos los días.</p>
          </div>
        </div>
      </section>

      <section id="agendar-demo" className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-secondary">Agendá una demo</p>
          <h2 className="text-4xl font-black leading-tight text-foreground md:text-6xl">Dejá de perder ventas por falta de seguimiento.</h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">Agendá una demo y mirá cómo Concessio puede ordenar tus leads, acelerar tus cotizaciones y darle visibilidad real a todo tu proceso comercial.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <PrimaryButton>Agendar demo</PrimaryButton>
            <SecondaryButton onClick={scrollToDemo}>Quiero ver el sistema en acción</SecondaryButton>
          </div>
          <p className="mt-5 text-sm font-bold text-muted-foreground">Sin compromiso. Sin vueltas. En pocos minutos vas a ver si aplica para tu concesionaria.</p>
        </div>
      </section>
    </main>
  );
};

export default Index;