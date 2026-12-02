import { ArrowRight, CheckCircle2, Compass, Layers, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import auraLogo from "@/assets/aura-logo.jpg";

const capabilities = [
  "Organiza dúvidas, objeções e reclamações recorrentes por tema.",
  "Identifica as emoções expressas nos comentários, considerando o contexto das mensagens.",
  "Mostra exemplos reais de comentários que sustentam cada resultado, para o creator conferir.",
  "Sugere ideias de vídeos-resposta e respostas aos comentários, ligadas aos temas encontrados.",
  "Destaca sinais de interesse ou rejeição quando há evidência suficiente nos comentários.",
];

const workflowSteps = [
  {
    step: 1,
    title: "Comentários",
    description: "o creator fornece os comentários de um vídeo.",
  },
  {
    step: 2,
    title: "Análise",
    description: "o AURA processa e organiza o conteúdo.",
  },
  {
    step: 3,
    title: "Emoções",
    description: "mostra o que o público sente, com exemplos.",
  },
  {
    step: 4,
    title: "Dúvidas e objeções",
    description: "agrupa os temas que mais se repetem.",
  },
  {
    step: 5,
    title: "Insights",
    description: "relaciona emoções e temas.",
  },
  {
    step: 6,
    title: "Sugestões",
    description: "propõe respostas e ideias de conteúdo.",
  },
  {
    step: 7,
    title: "Decisão",
    description: "o creator escolhe o que responder, produzir ou investigar.",
  },
];

const differentials = [
  "Feito para o português do Brasil: considera tom, gírias, emojis e ironia nos comentários.",
  "Resultados verificáveis: cada análise é acompanhada de comentários reais de origem.",
  "Do dado à ação: transforma comentários em sugestões práticas de resposta e conteúdo.",
  "Pensado para o porte do creator, e não para grandes operações de monitoramento de marcas.",
];

const nextSteps = [
  "Entrevistas com creators e afiliados de beleza",
  "Testes com comentários de vídeos reais",
  "Definição do formato de entrada dos comentários",
  "Construção e avaliação do MVP",
];

const plannedEvolution = [
  "Painéis de insights",
  "Integração via API",
  "Alertas de reclamações recorrentes",
];

const marketContext = [
  "O Brasil foi o 3º maior mercado consumidor de beleza e cuidados pessoais do mundo em 2024, com cerca de US$ 37,4 bilhões. Fonte: ABIHPEC.",
  "O país tem cerca de 238 mil influenciadores da área de beleza. Fonte: Influency.me (fev/2026).",
];

export function AuraSection() {
  return (
    <section id="aura" className="scroll-mt-20 bg-secondary/50 py-20">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        {/* Abertura do Projeto AURA */}
        <div className="grid items-center gap-8 rounded-3xl bg-card p-6 shadow-elevated sm:gap-10 sm:p-10 lg:grid-cols-[280px_1fr] lg:p-12">
          <ScrollReveal
            direction="right"
            className="mx-auto w-full max-w-[240px] rounded-2xl bg-background p-5 shadow-card sm:max-w-[260px]"
          >
            <img src={auraLogo} alt="Logo do projeto AURA" className="w-full rounded-xl" />
          </ScrollReveal>
          <div>
            <ScrollReveal direction="left">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-green">
                Projeto aprovado no Centelha PI
              </span>
              <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
                AURA — Affective Understanding &amp; Response Analysis
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                O AURA é a plataforma de inteligência artificial da NextiBR que transforma os
                comentários do público em informação útil para decidir. O primeiro foco é o TikTok
                Shop no Brasil, com creators e afiliados do segmento de beleza (skincare e
                maquiagem).
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* Sub-bloco A — O problema */}
        <ScrollReveal>
          <div className="rounded-3xl bg-card p-6 shadow-card sm:p-8 lg:p-10">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-brand-green">
                <Layers className="size-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-navy sm:text-2xl">O problema</h3>
            </div>
            <p className="mt-4 max-w-4xl text-base leading-relaxed text-muted-foreground">
              Vídeos de produtos de beleza podem acumular centenas de comentários. Ler tudo
              manualmente consome tempo de produção, e dúvidas, objeções e reclamações do público
              podem passar despercebidas. Isso dificulta responder ao público, planejar novos
              conteúdos e decidir quais produtos continuar divulgando.
            </p>
          </div>
        </ScrollReveal>

        {/* Sub-bloco B — O que o AURA faz */}
        <ScrollReveal>
          <div className="rounded-3xl bg-card p-6 shadow-card sm:p-8 lg:p-10">
            <h3 className="text-xl font-bold text-navy sm:text-2xl">O que o AURA faz</h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {capabilities.map((item, index) => (
                <li
                  key={item}
                  className={`flex items-start gap-3 rounded-2xl border border-border/70 bg-secondary/40 p-4 text-sm leading-relaxed text-navy ${
                    index === capabilities.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-brand-green"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              As sugestões e sinais são apoio à decisão e não garantem compra ou aumento de vendas.
            </p>
          </div>
        </ScrollReveal>

        {/* Sub-bloco C — Como funciona */}
        <ScrollReveal>
          <div className="rounded-3xl bg-card p-6 shadow-card sm:p-8 lg:p-10">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-brand-green">
                <Compass className="size-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-navy sm:text-2xl">Como funciona</h3>
            </div>

            <ol className="relative mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
              {workflowSteps.map((item, index) => (
                <li
                  key={item.step}
                  className={`flex items-start gap-3.5 rounded-2xl border border-border/80 bg-background p-4 shadow-xs lg:flex-col lg:gap-3 ${
                    index < 4 ? "lg:col-span-3" : "lg:col-span-4"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="gradient-brand flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-primary-foreground shadow-xs"
                  >
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-navy">
                      <span className="sr-only">Passo {item.step}: </span>
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              Fluxo de uso previsto para o MVP, em validação com creators.
            </p>
          </div>
        </ScrollReveal>

        {/* Sub-bloco D — Para quem & Sub-bloco E — Diferenciais */}
        <div className="grid gap-6 lg:grid-cols-12">
          <ScrollReveal className="h-full lg:col-span-4">
            <div className="flex h-full flex-col rounded-3xl bg-card p-6 shadow-card sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-brand-green">
                  <Users className="size-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-navy sm:text-2xl">Para quem</h3>
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Creators e afiliados de beleza de pequeno e médio porte que vendem e divulgam
                produtos no TikTok Shop Brasil — autônomos, MEI ou microempresas.
              </p>
              <div className="gradient-brand mt-6 h-1 w-12 rounded-full" />
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="h-full lg:col-span-8">
            <div className="flex h-full flex-col rounded-3xl bg-card p-6 shadow-card sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-brand-green">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-navy sm:text-2xl">Diferenciais</h3>
              </div>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {differentials.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-2xl border border-border/70 bg-secondary/40 p-4 text-sm leading-relaxed text-navy"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-2 shrink-0 rounded-full bg-brand-yellow"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>

        {/* Sub-bloco F — Status do projeto */}
        <ScrollReveal>
          <div className="rounded-3xl bg-card p-6 shadow-card sm:p-8 lg:p-10">
            <h3 className="text-xl font-bold text-navy sm:text-2xl">Status do projeto</h3>
            <p className="mt-4 max-w-4xl text-base leading-relaxed text-muted-foreground">
              O AURA está em desenvolvimento, na fase de modelagem e validação com creators. O
              primeiro caso de uso do MVP é a análise inteligente de comentários de um vídeo:
              dúvidas, objeções, emoções e sugestões de conteúdo.
            </p>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-brand-green/20 bg-secondary/50 p-5">
                <h4 className="text-sm font-bold uppercase tracking-[0.12em] text-brand-green">
                  Próximos passos
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {nextSteps.map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-sm text-navy">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-2 shrink-0 rounded-full bg-brand-green"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-dashed border-border bg-muted/40 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-bold uppercase tracking-[0.12em] text-muted-foreground">
                    Em evolução
                  </h4>
                  <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Previsto
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {plannedEvolution.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-2 shrink-0 rounded-full bg-muted-foreground/50"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* CTA do bloco */}
        <ScrollReveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-brand-green/25 bg-background p-6 shadow-card sm:p-8 lg:flex-row lg:items-center lg:p-10">
            <div className="max-w-2xl">
              <h3 className="text-xl font-bold text-navy sm:text-2xl">
                Você é creator ou afiliado de beleza no TikTok Shop?
              </h3>
              <p className="mt-2 text-base text-muted-foreground">
                Estamos conversando com creators para validar o AURA. Fale com a gente.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="gradient-brand shrink-0 rounded-full px-7 font-semibold shadow-card"
            >
              <a href="#contato" className="inline-flex items-center gap-2">
                Quero participar
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </ScrollReveal>

        {/* Sub-bloco G — Contexto de mercado */}
        <ScrollReveal>
          <div className="rounded-2xl border border-border/80 bg-background/70 p-6 sm:p-7">
            <h3 className="text-base font-bold text-navy sm:text-lg">Contexto de mercado</h3>
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {marketContext.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-green/70"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
