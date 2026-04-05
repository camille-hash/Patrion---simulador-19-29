"use client";

import React, { useMemo, useState } from "react";

const CARTA = [
  { credito: 260000, reduzida222: 1040, cheia222: 1625.62, reduzida202: 1116.54, cheia202: 1760.36, reduzida182: 1210.14, cheia182: 1924.73 },
  { credito: 280000, reduzida222: 1120, cheia222: 1750.67, reduzida202: 1202.43, cheia202: 1895.77, reduzida182: 1303.23, cheia182: 2072.78 },
  { credito: 300000, reduzida222: 1200, cheia222: 1875.72, reduzida202: 1288.32, cheia202: 2031.18, reduzida182: 1396.32, cheia182: 2220.84 },
  { credito: 320000, reduzida222: 1280, cheia222: 2000.77, reduzida202: 1374.21, cheia202: 2166.59, reduzida182: 1489.41, cheia182: 2368.90 },
  { credito: 340000, reduzida222: 1360, cheia222: 2125.82, reduzida202: 1460.10, cheia202: 2302.00, reduzida182: 1582.50, cheia182: 2516.95 },
  { credito: 360000, reduzida222: 1440, cheia222: 2250.86, reduzida202: 1545.99, cheia202: 2437.42, reduzida182: 1675.58, cheia182: 2665.01 },
  { credito: 380000, reduzida222: 1520, cheia222: 2375.91, reduzida202: 1631.87, cheia202: 2572.83, reduzida182: 1768.67, cheia182: 2813.06 },
  { credito: 400000, reduzida222: 1600, cheia222: 2500.96, reduzida202: 1717.76, cheia202: 2708.24, reduzida182: 1861.76, cheia182: 2961.12 },
  { credito: 420000, reduzida222: 1680, cheia222: 2626.01, reduzida202: 1803.65, cheia202: 2843.65, reduzida182: 1954.85, cheia182: 3109.18 },
  { credito: 440000, reduzida222: 1760, cheia222: 2751.06, reduzida202: 1889.54, cheia202: 2979.06, reduzida182: 2047.94, cheia182: 3257.23 },
  { credito: 460000, reduzida222: 1840, cheia222: 2876.10, reduzida202: 1975.42, cheia202: 3114.48, reduzida182: 2141.02, cheia182: 3405.29 },
  { credito: 480000, reduzida222: 1920, cheia222: 3001.15, reduzida202: 2061.31, cheia202: 3249.89, reduzida182: 2234.11, cheia182: 3553.34 },
];

const TAXA_ADM = { 222: 0.28, 202: 0.27, 182: 0.26 };
const SEGURO = 0.00038;

function brl(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

function pct(value) {
  return `${(value * 100).toFixed(2).replace(".", ",")}%`;
}

function buscarTabela(totalCartas, prazo, tipo) {
  const linha = CARTA.find((r) => r.credito === totalCartas);
  if (!linha) return 0;
  if (prazo === 222 && tipo === "reduzida") return linha.reduzida222;
  if (prazo === 222 && tipo === "cheia") return linha.cheia222;
  if (prazo === 202 && tipo === "reduzida") return linha.reduzida202;
  if (prazo === 202 && tipo === "cheia") return linha.cheia202;
  if (prazo === 182 && tipo === "reduzida") return linha.reduzida182;
  return linha.cheia182;
}

function PatrionLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{
        width: 48,
        height: 56,
        border: "1.5px solid rgba(245,215,160,0.9)",
        borderRadius: 12,
        position: "relative",
        boxSizing: "border-box",
        background: "linear-gradient(180deg, rgba(245,215,160,0.08), rgba(245,215,160,0.02))",
      }}>
        <div style={{
          position: "absolute",
          left: 14,
          top: 10,
          width: 14,
          height: 28,
          borderLeft: "4px solid #f5d7a0",
          borderTop: "4px solid #f5d7a0",
          borderBottom: "4px solid transparent",
          borderRadius: "3px 0 0 0",
        }} />
        <div style={{
          position: "absolute",
          left: 14,
          top: 10,
          width: 18,
          height: 32,
          borderRight: "4px solid #f5d7a0",
          borderTop: "4px solid #f5d7a0",
          borderRadius: "0 16px 16px 0",
        }} />
        <div style={{
          position: "absolute",
          bottom: -1,
          left: 13,
          width: 20,
          height: 20,
          borderLeft: "1.5px solid rgba(245,215,160,0.9)",
          borderBottom: "1.5px solid rgba(245,215,160,0.9)",
          transform: "rotate(-45deg)",
          background: "#07111f",
        }} />
      </div>
      <div>
        <div style={{ color: "#f5d7a0", fontSize: 28, letterSpacing: 3, fontWeight: 700 }}>PATRION</div>
        <div style={{ color: "#f5d7a0", fontSize: 12, letterSpacing: 8, marginLeft: 3 }}>ASSET</div>
      </div>
    </div>
  );
}

function Field({ label, children, hint }) {
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <label style={{ fontSize: 13, fontWeight: 700, color: "#e7eef9", letterSpacing: 0.2 }}>{label}</label>
      {children}
      {hint ? <div style={{ fontSize: 12, color: "#8fa5c3" }}>{hint}</div> : null}
    </div>
  );
}

function Panel({ title, subtitle, children }) {
  return (
    <section style={{
      background: "linear-gradient(180deg, rgba(12,21,39,0.96), rgba(7,14,27,0.96))",
      border: "1px solid rgba(255,255,255,0.06)",
      borderRadius: 24,
      padding: 24,
      boxShadow: "0 25px 60px rgba(0,0,0,0.28)",
    }}>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#f8fafc" }}>{title}</div>
        {subtitle ? <div style={{ marginTop: 6, color: "#91a7c4", fontSize: 14, lineHeight: 1.5 }}>{subtitle}</div> : null}
      </div>
      {children}
    </section>
  );
}

function Metric({ label, value, positive, featured }) {
  return (
    <div style={{
      background: featured
        ? "linear-gradient(180deg, rgba(19,31,54,0.96), rgba(10,20,38,0.98))"
        : "#09111f",
      border: featured
        ? "1px solid rgba(245,215,160,0.24)"
        : "1px solid rgba(148,163,184,0.14)",
      borderRadius: 18,
      padding: 18,
      boxShadow: featured ? "0 12px 30px rgba(245,215,160,0.08)" : "none",
    }}>
      <div style={{ fontSize: 12, color: "#8fa5c3", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.9 }}>
        {label}
      </div>
      <div style={{
        fontSize: featured ? 30 : 24,
        fontWeight: 900,
        color: positive === undefined ? "#f8fafc" : positive ? "#86efac" : "#fda4af",
        lineHeight: 1.1
      }}>
        {value}
      </div>
    </div>
  );
}

export default function Home() {
  const [valorCarta, setValorCarta] = useState(400000);
  const [quantidadeCotas, setQuantidadeCotas] = useState(1);
  const [prazo, setPrazo] = useState(222);
  const [inccAnual, setInccAnual] = useState(0.06);
  const [mesContemplacao, setMesContemplacao] = useState(13);
  const [percVendaCarta, setPercVendaCarta] = useState(0.20);
  const [lanceDinheiro, setLanceDinheiro] = useState(0);
  const [percLanceEmbutido, setPercLanceEmbutido] = useState(30);

  const totalCartas = valorCarta * quantidadeCotas;
  const taxaAdmPct = TAXA_ADM[prazo];
  const taxaAdmValor = totalCartas * taxaAdmPct;
  const seguroInicial = totalCartas * SEGURO;
  const lanceEmbutido = totalCartas * (percLanceEmbutido / 100);
  const saldoDevedorPosLance = totalCartas - lanceDinheiro - lanceEmbutido;

  const parcelaReduzida = buscarTabela(totalCartas, prazo, "reduzida");
  const parcelaCheia = buscarTabela(totalCartas, prazo, "cheia");

  const saidas = useMemo(() => {
    if (!parcelaReduzida || !parcelaCheia || mesContemplacao < 1) {
      return {
        parcelaMesContemplacao: 0,
        creditoReceber: 0,
        valorInvestido: 0,
        parcelaPosContemplacao: 0,
        anosComIncc: 0,
        valorVendaCarta: 0,
        ganhoVenda: 0,
        ganhoVendaPct: 0,
        rendaTradicional: 0,
        rendaTemporada: 0,
        alavancagemMultiplicador: 0,
        alavancagemMonetaria: 0,
      };
    }

    let valorMaisIncc = parcelaReduzida;
    let cheiaMaisIncc = parcelaCheia;
    let creditoCorrigido = totalCartas;
    let valorInvestido = 0;
    let diferencaAcumulada = 0;
    const anosComIncc = Math.floor((mesContemplacao - 1) / 12);

    for (let mes = 1; mes <= prazo; mes++) {
      const aplicarIncc = mes > 1 && (mes - 1) % 12 === 0;

      if (aplicarIncc) {
        valorMaisIncc = valorMaisIncc * (1 + inccAnual);
        cheiaMaisIncc = cheiaMaisIncc * (1 + inccAnual);
        creditoCorrigido = creditoCorrigido * (1 + inccAnual);
      }

      valorInvestido += valorMaisIncc;
      diferencaAcumulada += (cheiaMaisIncc - valorMaisIncc);

      const parcelaPosContemplacao =
        mes < prazo
          ? cheiaMaisIncc + diferencaAcumulada / Math.max(1, prazo - mes)
          : cheiaMaisIncc;

      if (mes === mesContemplacao) {
        const valorInvestidoTotal = valorInvestido + lanceDinheiro + lanceEmbutido;
        const valorVendaCarta = creditoCorrigido * percVendaCarta;
        const ganhoVenda = valorVendaCarta - valorInvestidoTotal;
        const ganhoVendaPct =
          valorInvestidoTotal > 0 ? ganhoVenda / valorInvestidoTotal : 0;

        const rendaTradicional = creditoCorrigido * 0.004;
        const rendaTemporada = creditoCorrigido * 0.01;

        const alavancagemMultiplicador =
          valorInvestidoTotal > 0 ? creditoCorrigido / valorInvestidoTotal : 0;

        const alavancagemMonetaria = creditoCorrigido - valorInvestidoTotal;

        return {
          parcelaMesContemplacao: valorMaisIncc,
          creditoReceber: creditoCorrigido,
          valorInvestido: valorInvestidoTotal,
          parcelaPosContemplacao,
          anosComIncc,
          valorVendaCarta,
          ganhoVenda,
          ganhoVendaPct,
          rendaTradicional,
          rendaTemporada,
          alavancagemMultiplicador,
          alavancagemMonetaria,
        };
      }
    }

    return {
      parcelaMesContemplacao: 0,
      creditoReceber: 0,
      valorInvestido: 0,
      parcelaPosContemplacao: 0,
      anosComIncc: 0,
      valorVendaCarta: 0,
      ganhoVenda: 0,
      ganhoVendaPct: 0,
      rendaTradicional: 0,
      rendaTemporada: 0,
      alavancagemMultiplicador: 0,
      alavancagemMonetaria: 0,
    };
  }, [
    parcelaReduzida,
    parcelaCheia,
    mesContemplacao,
    prazo,
    inccAnual,
    totalCartas,
    percVendaCarta,
    lanceDinheiro,
    lanceEmbutido,
  ]);

  const inputStyle = {
    width: "100%",
    background: "#09111f",
    color: "#f8fafc",
    border: "1px solid rgba(148,163,184,0.16)",
    borderRadius: 14,
    padding: "13px 14px",
    fontSize: 15,
    outline: "none",
    boxSizing: "border-box",
  };

  return (
    <main style={{
      minHeight: "100vh",
      background: "radial-gradient(circle at top, #16233d 0%, #0b1323 48%, #07111f 100%)",
      color: "#fff",
      fontFamily: "Inter, Arial, sans-serif",
      padding: 24
    }}>
      <div style={{ maxWidth: 1360, margin: "0 auto", display: "grid", gap: 24 }}>
        <section style={{
          border: "1px solid rgba(245,215,160,0.16)",
          borderRadius: 28,
          padding: 28,
          background: "linear-gradient(135deg, rgba(16,27,48,0.96), rgba(7,13,25,0.98))",
          boxShadow: "0 30px 80px rgba(0,0,0,0.30)"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 20, alignItems: "flex-start", flexWrap: "wrap" }}>
            <div style={{ maxWidth: 840, display: "grid", gap: 18 }}>
              <PatrionLogo />
              <div style={{ display: "inline-flex", gap: 10, flexWrap: "wrap" }}>
                <span style={{
                  background: "rgba(245,215,160,0.10)",
                  color: "#f5d7a0",
                  border: "1px solid rgba(245,215,160,0.22)",
                  borderRadius: 999,
                  padding: "8px 12px",
                  fontSize: 12,
                  fontWeight: 800
                }}>
                  BLOCO 1 • VISUAL PREMIUM
                </span>
                <span style={{
                  background: "rgba(125,211,252,0.08)",
                  color: "#7dd3fc",
                  border: "1px solid rgba(125,211,252,0.18)",
                  borderRadius: 999,
                  padding: "8px 12px",
                  fontSize: 12,
                  fontWeight: 800
                }}>
                  Cálculos preservados
                </span>
              </div>
              <h1 style={{ margin: 0, fontSize: 46, lineHeight: 1.04, color: "#f8fafc" }}>
                Visual premium aplicado sem mexer nos cálculos.
              </h1>
              <p style={{ margin: 0, color: "#b5c7df", fontSize: 18, lineHeight: 1.65 }}>
                Esta etapa melhora a leitura visual, a hierarquia das informações e a percepção de valor do simulador,
                mantendo intacta a lógica já validada no bloco 3.
              </p>
            </div>

            <div style={{
              minWidth: 280,
              maxWidth: 340,
              background: "rgba(8,16,31,0.92)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 22,
              padding: 18
            }}>
              <div style={{ color: "#f5d7a0", fontSize: 12, fontWeight: 800, letterSpacing: 1, textTransform: "uppercase" }}>
                Destaque do cenário
              </div>
              <div style={{ color: "#f8fafc", fontSize: 22, fontWeight: 900, marginTop: 8 }}>
                {brl(saidas.creditoReceber)}
              </div>
              <div style={{ color: "#9ab0cd", fontSize: 14, marginTop: 8, lineHeight: 1.6 }}>
                Crédito a receber no mês da contemplação, com destaque visual para facilitar a condução comercial.
              </div>
            </div>
          </div>
        </section>

        <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 24 }}>
          <Panel title="Entradas da simulação" subtitle="Mesma base do bloco anterior, com visual mais limpo e premium.">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Field label="Valor da carta">
                <input style={inputStyle} type="number" value={valorCarta} onChange={(e) => setValorCarta(Number(e.target.value || 0))} />
              </Field>

              <Field label="Quantidade de cotas">
                <input style={inputStyle} type="number" value={quantidadeCotas} onChange={(e) => setQuantidadeCotas(Number(e.target.value || 0))} />
              </Field>

              <Field label="Prazo">
                <select style={inputStyle} value={prazo} onChange={(e) => setPrazo(Number(e.target.value))}>
                  <option value={222}>222 meses</option>
                  <option value={202}>202 meses</option>
                  <option value={182}>182 meses</option>
                </select>
              </Field>

              <Field label="Correção INCC anual" hint="Ex.: 0,06 = 6% ao ano">
                <input style={inputStyle} type="number" step="0.01" value={inccAnual} onChange={(e) => setInccAnual(Number(e.target.value || 0))} />
              </Field>

              <Field label="Mês da contemplação">
                <input style={inputStyle} type="number" value={mesContemplacao} onChange={(e) => setMesContemplacao(Number(e.target.value || 0))} />
              </Field>

              <Field label="% venda da carta">
                <input style={inputStyle} type="number" step="0.01" value={percVendaCarta} onChange={(e) => setPercVendaCarta(Number(e.target.value || 0))} />
              </Field>

              <Field label="Lance ofertado em dinheiro (R$)">
                <input style={inputStyle} type="number" value={lanceDinheiro} onChange={(e) => setLanceDinheiro(Number(e.target.value || 0))} />
              </Field>

              <Field label="Lance embutido (%)" hint="Digite 30 para 30%">
                <input style={inputStyle} type="number" step="0.01" value={percLanceEmbutido} onChange={(e) => setPercLanceEmbutido(Number(e.target.value || 0))} />
              </Field>
            </div>
          </Panel>

          <Panel title="Resumo executivo" subtitle="Leitura principal para apresentação e fechamento.">
            <div style={{ display: "grid", gap: 14 }}>
              <Metric label="Crédito a receber" value={brl(saidas.creditoReceber)} featured />
              <Metric label="Valor investido" value={brl(saidas.valorInvestido)} />
              <Metric label="Parcela no mês da contemplação" value={brl(saidas.parcelaMesContemplacao)} />
              <Metric label="Parcela pós contemplação" value={brl(saidas.parcelaPosContemplacao)} />
              <Metric label="Ganho na venda" value={brl(saidas.ganhoVenda)} positive={saidas.ganhoVenda >= 0} featured />
              <Metric label="% de ganho na venda" value={pct(saidas.ganhoVendaPct)} positive={saidas.ganhoVendaPct >= 0} />
            </div>
          </Panel>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
          <Metric label="Parcela reduzida" value={brl(parcelaReduzida)} />
          <Metric label="Parcela cheia" value={brl(parcelaCheia)} />
          <Metric label="Lance embutido" value={brl(lanceEmbutido)} />
          <Metric label="Saldo devedor após lance" value={brl(saldoDevedorPosLance)} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
          <Panel title="Venda da carta" subtitle="Núcleo de fechamento com mais destaque visual.">
            <div style={{ display: "grid", gap: 14 }}>
              <Metric label="Valor estimado de venda" value={brl(saidas.valorVendaCarta)} featured />
              <Metric label="Ganho monetário" value={brl(saidas.ganhoVenda)} positive={saidas.ganhoVenda >= 0} />
              <Metric label="Ganho percentual" value={pct(saidas.ganhoVendaPct)} positive={saidas.ganhoVendaPct >= 0} />
            </div>
          </Panel>

          <Panel title="Rendas projetadas" subtitle="Comparação rápida entre operação tradicional e temporada.">
            <div style={{ display: "grid", gap: 14 }}>
              <Metric label="Locação tradicional" value={brl(saidas.rendaTradicional)} positive />
              <Metric label="Locação por temporada" value={brl(saidas.rendaTemporada)} positive />
            </div>
          </Panel>

          <Panel title="Alavancagem patrimonial" subtitle="Leitura forte para argumento comercial.">
            <div style={{ display: "grid", gap: 14 }}>
              <Metric label="Multiplicador" value={`${saidas.alavancagemMultiplicador.toFixed(1).replace(".", ",")}x`} positive featured />
              <Metric label="Alavancagem monetária" value={brl(saidas.alavancagemMonetaria)} positive={saidas.alavancagemMonetaria >= 0} />
            </div>
          </Panel>
        </div>

        <Panel title="Controle técnico" subtitle="Mantido para conferência, com visual mais limpo.">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 16 }}>
            <Metric label="Taxa adm (%)" value={pct(taxaAdmPct)} />
            <Metric label="Taxa adm (R$)" value={brl(taxaAdmValor)} />
            <Metric label="Seguro inicial" value={brl(seguroInicial)} />
            <Metric label="Blocos de INCC" value={String(saidas.anosComIncc)} />
          </div>
        </Panel>
      </div>
    </main>
  );
}
