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

const WHATSAPP_URL = "https://wa.me/5491160300788?text=Hola%2C%20quiero%20saber%20m%C3%A1s%20sobre%20Consessio";

const scrollToDemo = () => {
  document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
};

const openWhatsApp = () => {
  window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer");
};

type FeatureCardProps = {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
};

const PrimaryButton = ({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) => (
  <button
    onClick={onClick ?? openWhatsApp}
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

const openWhatsAppForPlan = (plan: string) => {
  const message = encodeURIComponent(`Hola, quiero saber más sobre el plan ${plan} de Consessio`);
  window.open(`https://wa.me/5491160300788?text=${message}`, "_blank", "noopener,noreferrer");
};

type PlanCardProps = {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
};

const PlanCard = ({ name, price, description, features, highlighted, cta }: PlanCardProps) => (
  <article
    className={`relative flex flex-col rounded-lg border p-6 shadow-panel ${
      highlighted
        ? "border-secondary bg-panel ring-2 ring-secondary/30"
        : "border-border bg-panel"
    }`}
  >
    {highlighted ? (
      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-md bg-secondary px-3 py-1 text-xs font-black text-secondary-foreground">
        Más popular
      </span>
    ) : null}
    <h3 className="text-xl font-black text-foreground">{name}</h3>
    <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    <div className="mt-5">
      <span className="text-4xl font-black text-foreground">{price}</span>
      <span className="text-sm text-muted-foreground">/mes</span>
    </div>
    <ul className="mt-6 flex-1 space-y-3">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
    <button
      onClick={() => openWhatsAppForPlan(name)}
      className={`mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-bold transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background ${
        highlighted
          ? "bg-secondary text-secondary-foreground shadow-panel hover:opacity-95"
          : "border border-primary/20 bg-background text-primary hover:bg-muted"
      }`}
    >
      {cta}
      <ArrowRight className="h-4 w-4" />
    </button>
  </article>
);

const Index = () => {
  const losses = [
    "Leads cargados pero sin prioridad clara.",
    "Vendedores que no saben a quién contactar primero.",
    "Supervisores detectando tarde la baja actividad.",
    "Gerencia mirando métricas sin explicación simple.",
    "Objeciones repetidas que nadie analiza para mejorar el cierre.",
  ];

  const before = ["WhatsApp por un lado.", "Excel por otro.", "Seguimientos olvidados.", "Métricas difíciles de interpretar.", "Leads calientes sin detectar.", "Gerencia pidiendo reportes manuales."];
  const after = ["Resumen diario de ventas.", "Ranking de vendedores.", "Leads calientes y abandonados detectados.", "Próximo contacto recomendado.", "Mensajes de seguimiento sugeridos.", "Métricas explicadas en lenguaje simple."];

  const flow = [
    { title: "Detecta", text: "El copiloto identifica leads calientes, abandonados y oportunidades que necesitan acción hoy según reglas de recencia y etapa del pipeline.", icon: MessageCircle },
    { title: "Prioriza", text: "Ordena la agenda comercial según score, urgencia y etapa del lead.", icon: ClipboardList },
    { title: "Recomienda", text: "Sugiere la próxima acción y un mensaje de seguimiento personalizado por nombre, vehículo y etapa.", icon: CalendarDays },
    { title: "Explica", text: "Resume métricas, ranking de vendedores y actividad comercial en lenguaje simple.", icon: BadgeCheck },
  ];

  const plans = [
    {
      name: "Starter",
      price: "USD 250",
      description: "Para concesionarios chicos que quieren dejar de depender de planillas.",
      features: [
        "CRM base con leads, stock y cotizaciones",
        "2 usuarios",
        "Resumen diario de ventas",
        "Soporte por email",
        "Actualizaciones mensuales",
      ],
      cta: "Consultar Starter",
    },
    {
      name: "Pro",
      price: "USD 600",
      description: "Para concesionarios en crecimiento que necesitan visibilidad y control comercial.",
      features: [
        "Todo lo de Starter",
        "Usuarios ilimitados",
        "Copilotos comerciales",
        "Ranking de vendedores y KPIs",
        "Soporte prioritario",
        "1 reunión mensual de optimización",
      ],
      highlighted: true,
      cta: "Consultar Pro",
    },
    {
      name: "Enterprise",
      price: "USD 1.500+",
      description: "Para grupos de concesionarios o procesos complejos que requieren integraciones.",
      features: [
        "Todo lo de Pro",
        "Implementación a medida",
        "Integraciones ERP / DMS / WhatsApp Business API",
        "Copilotos avanzados personalizados",
        "Soporte dedicado",
        "SLA garantizado",
      ],
      cta: "Consultar Enterprise",
    },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="relative overflow-hidden bg-gradient-hero text-primary-foreground">
        <div className="mx-auto grid min-h-[92vh] max-w-7xl items-center gap-12 px-6 py-10 md:grid-cols-[1.02fr_0.98fr] lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em]">
              <Car className="h-4 w-4" /> Concessio CRM con copilotos IA
            </div>
            <h1 className="text-4xl font-black leading-[1.02] md:text-6xl lg:text-7xl">
              Vendé más autos con un CRM que te dice qué lead priorizar y qué hacer después.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-primary-foreground/86 md:text-xl">
              Concessio centraliza tus leads y suma copilotos comerciales que resumen la actividad diaria, detectan oportunidades por reglas inteligentes y sugieren la próxima acción para cada vendedor.
            </p>
            <p className="mt-5 text-xl font-black text-secondary">Menos reportes manuales. Más decisiones comerciales concretas.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton>Consultar por WhatsApp</PrimaryButton>
              <SecondaryButton onClick={scrollToDemo}>Ver cómo funciona</SecondaryButton>
            </div>
            <p className="mt-4 text-sm text-primary-foreground/70">Respondemos en el día. Sin compromiso. Te mostramos cómo los copilotos ayudan a gerencia, supervisores y vendedores.</p>
          </div>

          <div className="rounded-lg border border-primary-foreground/18 bg-primary-foreground/10 p-4 shadow-panel backdrop-blur">
            <div className="rounded-md bg-panel p-4 text-foreground">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Copiloto comercial hoy</p>
                  <p className="text-2xl font-black">Resumen diario</p>
                </div>
                <span className="rounded-md bg-accent px-3 py-2 text-sm font-black text-accent-foreground">Disponible hoy</span>
              </div>
              <div className="mt-5 grid gap-3">
                {["6 leads calientes para contactar", "3 oportunidades sin respuesta", "Ranking de vendedores actualizado", "Próximo mensaje sugerido"].map((item, index) => (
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
          <SectionHeader eyebrow="El problema" title="Tener datos no alcanza si nadie sabe qué acción tomar primero." />
          <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-5 text-lg leading-8 text-muted-foreground">
              <p>En una concesionaria típica, los leads llegan por WhatsApp, campañas, ferias, formularios y bases anteriores. El CRM puede guardarlos, pero el equipo igual necesita decidir a quién llamar, cuándo insistir y qué decir.</p>
              <p className="font-bold text-foreground">El problema no es solo la falta de orden. El problema es que las oportunidades se enfrían cuando el equipo no tiene prioridades, alertas y recomendaciones claras.</p>
              <PrimaryButton>Consultar por WhatsApp</PrimaryButton>
            </div>
            <div className="grid gap-3">
              {losses.map((loss) => (
                <div key={loss} className="flex items-start gap-3 rounded-lg border border-border bg-panel p-4 shadow-panel">
                  <Clock3 className="mt-1 h-5 w-5 shrink-0 text-secondary" />
                  <p className="font-bold text-foreground">{loss}</p>
                </div>
              ))}
              <div className="rounded-lg bg-primary p-6 text-primary-foreground shadow-panel">
                <p className="text-xl font-black">Cada lead sin prioridad no es solo un dato perdido. Es una venta que necesitaba una próxima acción concreta.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-soft px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="La solución" title="Concessio une tu proceso comercial y lo potencia con copilotos IA." subtitle="Desde que entra el lead hasta el cierre, el CRM no solo muestra información: resume, prioriza, alerta y recomienda próximos pasos para que el equipo venda con más foco." />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="rounded-lg border border-border bg-panel p-6 shadow-panel">
              <h3 className="mb-5 text-2xl font-black">Antes de Concessio</h3>
              <ul className="space-y-3">{before.map((item) => <li key={item} className="flex gap-3 text-muted-foreground"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-secondary" />{item}</li>)}</ul>
            </article>
            <article className="rounded-lg border border-accent/30 bg-panel p-6 shadow-panel">
              <h3 className="mb-5 text-2xl font-black">Con Concessio + copilotos IA</h3>
              <ul className="space-y-3">{after.map((item) => <li key={item} className="flex gap-3 font-bold text-foreground"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />{item}</li>)}</ul>
            </article>
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-xl font-black text-primary">Tu equipo no necesita más reportes. Necesita un CRM que convierta datos en acciones.</p>
        </div>
      </section>

      <section id="demo" className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Demo visual" title="Así trabajan los copilotos dentro de Concessio." subtitle="Un flujo pensado para que cada vendedor, supervisor y gerente sepa qué pasó, qué importa y qué hacer después." />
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
          <div className="mt-10 text-center"><PrimaryButton>Consultar por Consessio</PrimaryButton></div>
        </div>
      </section>

      <section className="bg-primary px-6 py-24 text-primary-foreground lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center"><p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-secondary">Diferenciadores</p><h2 className="text-3xl font-black leading-tight md:text-5xl">Copilotos comerciales que ya trabajan para tu equipo.</h2></div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <FeatureCard icon={FileSpreadsheet} title="Resumen diario de ventas">El copiloto sintetiza actividad, leads nuevos, oportunidades calientes y pendientes críticos para arrancar el día con foco.</FeatureCard>
            <FeatureCard icon={Gauge} title="Ranking y score de leads">Visualizá vendedores por actividad, ventas y conversión. Detectá leads con mayor score según etapa y recencia de contacto.</FeatureCard>
            <FeatureCard icon={Car} title="Leads calientes y abandonados">El copiloto detecta contactos con señales de compra (score alto) y oportunidades activas sin contacto reciente.</FeatureCard>
            <FeatureCard icon={ClipboardList} title="Mensajes y próximos pasos">Recibí mensajes de seguimiento sugeridos, personalizados por nombre, vehículo y etapa del lead, listos para enviar.</FeatureCard>
          </div>
          <p className="mt-8 text-center text-xl font-black text-secondary">Menos intuición aislada. Más acciones comerciales basadas en datos.</p>
        </div>
      </section>

      <section className="bg-gradient-soft px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Próximamente" title="La evolución de los copilotos en Concessio." subtitle="Funcionalidades en desarrollo que van a potenciar aún más la inteligencia comercial de tu equipo." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <article className="relative rounded-lg border border-dashed border-border bg-panel p-6 shadow-panel opacity-80">
              <span className="absolute right-4 top-4 rounded-md border border-border bg-muted px-2 py-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">Próximamente</span>
              <h3 className="text-xl font-black text-foreground">Predicción de cierre</h3>
              <p className="mt-3 leading-7 text-muted-foreground">Estimación de probabilidad de cierre por oportunidad usando historial de ventas y comportamiento del lead.</p>
            </article>
            <article className="relative rounded-lg border border-dashed border-border bg-panel p-6 shadow-panel opacity-80">
              <span className="absolute right-4 top-4 rounded-md border border-border bg-muted px-2 py-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">Próximamente</span>
              <h3 className="text-xl font-black text-foreground">Análisis de objeciones con IA</h3>
              <p className="mt-3 leading-7 text-muted-foreground">Detección automática de objeciones frecuentes y sugerencias de respuesta basadas en casos similares.</p>
            </article>
            <article className="relative rounded-lg border border-dashed border-border bg-panel p-6 shadow-panel opacity-80">
              <span className="absolute right-4 top-4 rounded-md border border-border bg-muted px-2 py-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">Próximamente</span>
              <h3 className="text-xl font-black text-foreground">Mensajes redactados por LLM</h3>
              <p className="mt-3 leading-7 text-muted-foreground">Generación de mensajes de seguimiento únicos y personalizados en tiempo real para cada cliente.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Beneficios por rol" title="Cada rol recibe ayuda concreta para vender y decidir mejor." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <FeatureCard icon={TrendingUp} title="Para gerencia">Resumen diario, ranking de vendedores con métricas de actividad, ventas y revenue. Métricas explicadas en lenguaje simple para decidir sin esperar reportes.</FeatureCard>
            <FeatureCard icon={Users} title="Para supervisores">Alertas por baja actividad, leads abandonados y oportunidades sin próximo paso para intervenir antes de que se enfríen.</FeatureCard>
            <FeatureCard icon={MessageCircle} title="Para vendedoras y vendedores">Prioridades claras según score, mensajes sugeridos personalizados y recomendaciones de la próxima acción para retomar cada conversación.</FeatureCard>
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-xl font-black text-primary">Los copilotos no reemplazan al equipo comercial. Le muestran dónde está la próxima oportunidad.</p>
        </div>
      </section>

      <section className="bg-gradient-soft px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div><p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-secondary">Caso simulado</p><h2 className="text-3xl font-black leading-tight md:text-5xl">Un día de trabajo con copilotos IA en Concessio.</h2></div>
          <article className="rounded-lg border border-border bg-panel p-7 text-lg leading-8 text-muted-foreground shadow-panel">
            <p>María trabaja en ventas en una concesionaria con mucho movimiento.</p>
            <p className="mt-4">Antes, arrancaba el día revisando WhatsApp, buscando planillas y tratando de recordar a quién tenía que volver a llamar. Su supervisor recién veía los problemas cuando el lead ya se había enfriado.</p>
            <p className="mt-4">Con Concessio, María empieza con un resumen del copiloto: leads calientes con score alto, seguimientos vencidos y mensajes listos para enviar.</p>
            <p className="mt-4">Cuando un cliente duda por precio, María anota la objeción y el CRM le sugiere un mensaje de seguimiento. Si una oportunidad queda quieta, alerta al supervisor antes de perderla.</p>
            <p className="mt-4">Gerencia ve el ranking de vendedores, el resumen de actividad y una explicación simple de qué está frenando las ventas.</p>
            <p className="mt-6 rounded-md bg-primary p-5 text-xl font-black text-primary-foreground">María no vende más porque trabaja más. Vende más porque el CRM le muestra la próxima mejor acción.</p>
          </article>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="ROI y resultados" title="Resultados esperados al convertir datos en acciones." subtitle="Impactos esperados al centralizar la operación comercial y sumar copilotos que priorizan, alertan y recomiendan próximos pasos." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {["Menos leads sin seguimiento.", "Más velocidad para detectar oportunidades calientes.", "Mejor control de actividad comercial.", "Menos tiempo armando reportes manuales.", "Mensajes de seguimiento más consistentes.", "Mayor claridad sobre actividad comercial y leads que necesitan atención."].map((metric) => (
              <div key={metric} className="rounded-lg border border-border bg-panel p-6 shadow-panel"><CheckCircle2 className="mb-4 h-6 w-6 text-accent" /><p className="text-lg font-black">{metric}</p></div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-xl font-black text-primary">Si tu equipo ya genera demanda, Concessio ayuda a convertir señales comerciales en acciones concretas.</p>
          <div className="mt-8 text-center"><PrimaryButton>Consultar por Consessio</PrimaryButton></div>
        </div>
      </section>

      <section id="planes" className="bg-gradient-soft px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Planes" title="Inversión mensual para tu concesionario" subtitle="Implementación inicial + fee mensual. Sin sorpresas. Escribinos por WhatsApp y te damos el detalle exacto según tu operación." />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <PlanCard key={plan.name} {...plan} />
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-muted-foreground">Los precios son referenciales en dólares. El setup fee inicial se define según el tamaño de la operación y las integraciones requeridas.</p>
        </div>
      </section>

      <section className="bg-ink px-6 py-20 text-primary-foreground lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-7 rounded-lg border border-primary-foreground/15 bg-primary-foreground/8 p-8 shadow-panel md:flex-row md:items-center">
          <ShieldCheck className="h-14 w-14 shrink-0 text-secondary" />
          <div>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.22em] text-secondary">Garantía</p>
            <h2 className="text-3xl font-black">Implementalo con riesgo controlado.</h2>
            <p className="mt-4 leading-8 text-primary-foreground/78">Antes de empezar definimos objetivos claros de orden comercial, seguimiento, visibilidad y toma de decisiones. Si después de la implementación Concessio no cumple con lo acordado, revisamos el caso y activamos una devolución parcial de hasta el 50% del fee según las condiciones pactadas.</p>
            <p className="mt-4 font-black">La implementación tiene trabajo real detrás. Por eso la garantía busca equilibrar confianza para tu concesionaria y compromiso con el proceso.</p>
          </div>
        </div>
      </section>

      <section id="agendar-demo" className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-secondary">Consultá ahora</p>
          <h2 className="text-4xl font-black leading-tight text-foreground md:text-6xl">Hablemos de cómo Concessio puede ordenar tus ventas.</h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">Escribinos por WhatsApp y te mostramos cómo Concessio puede centralizar tus leads, explicar tus métricas y ayudar a tu equipo con copilotos IA para vender, seguir y decidir mejor.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <PrimaryButton>Consultar por WhatsApp</PrimaryButton>
            <SecondaryButton onClick={scrollToDemo}>Ver cómo funciona</SecondaryButton>
          </div>
          <p className="mt-5 text-sm font-bold text-muted-foreground">Respondemos en el día. Sin compromiso. En pocos minutos vas a ver si aplica para tu concesionaria.</p>
        </div>
      </section>

      <footer className="border-t border-border/60 px-6 py-8 text-center text-sm text-muted-foreground lg:px-8">
        <p>
          Desarrollado por{" "}
          <a href="#" className="font-semibold text-foreground hover:text-primary-glow transition-colors">
            QL Software Studio
          </a>
          . Especialistas en sistemas de gestión para pymes.
        </p>
      </footer>
    </main>
  );
};

export default Index;