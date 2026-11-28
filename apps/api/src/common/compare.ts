// A ordem de dois textos pelas unidades UTF-16, a mesma do `sort()` sem função de comparação: não depende do idioma da máquina (o
// `localeCompare` depende) e é a das chaves do JSON canônico (RFC 8785), que entra no hash do briefing. Tickers, datas ISO e ULIDs saem na
// ordem de sempre. O SonarCloud pede a função explícita no `sort()` (regra S2871).
export const compare = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
