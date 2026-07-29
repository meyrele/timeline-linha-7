# Linha do tempo SoU_Ciência - protótipo v0

Protótipo Vite/D3/SVG para uma linha do tempo interativa, data-driven e responsiva sobre universidades e Economia Solidária no Brasil.

## Instalar dependências

```bash
npm install
```

## Rodar o projeto

```bash
npm run dev
```

O Vite informará a URL local. Em geral, ela será `http://127.0.0.1:5173/`.

## Converter a planilha para JSON

Coloque a planilha `.xlsx` na raiz deste projeto ou na pasta acima (`linha7-timeline-prototype`). Também é possível informar o caminho com `--input`.

```bash
npm run convert:data
```

Ou:

```bash
node scripts/convert-xlsx-to-json.js --input "../2025 DADOS LINHA DO TEMPO_versão para equipe de dados.xlsx"
```

O script gera:

```text
public/data/timeline.json
```

Ele reconhece a linha real de cabeçalhos da planilha e mapeia colunas próximas a:

- `Ciclos`
- `Data`
- `Tipo de evento`
- `Subtipo`
- `Fato`
- `Descrição`
- `Fonte e/ou links`
- `Destacar na visualização`

Campos editoriais internos ficam fora do contrato do JSON.

## Atualizar os dados

1. Atualize a planilha original.
2. Rode `npm run convert:data`.
3. Abra o protótipo com `npm run dev`.
4. Confira avisos no console do terminal, especialmente datas ou tipos não reconhecidos.

O arquivo `public/data/timeline.json` atual foi gerado a partir da planilha real com 136 eventos.

## Tratamento de datas

O conversor entende exemplos como:

- `1993`
- `Maio de 1995`
- `Agosto de 2025`
- `Década de 1990`
- `01/05/1995`
- `1995-05-01`

Quando uma data não pode ser interpretada, o script registra aviso e usa `1900-01-01` para não quebrar o app.

## Substituir a trilha SVG do Figma

A trilha atual está em:

```text
public/assets/timeline-path.svg
```

Para substituir pelo arquivo do Figma:

1. Exporte do Figma um SVG contendo a trilha principal como um elemento `<path>`.
2. Salve o arquivo com o mesmo nome.
3. Garanta que o primeiro `<path>` do SVG seja a curva principal.
4. Mantenha um `viewBox` próximo de `0 0 1600 620`, ou ajuste `VIEWBOX` em `src/components/timeline.js`.

A distribuição dos eventos usa `getTotalLength()` e `getPointAtLength()`, então qualquer curva SVG contínua pode funcionar como base.

## Assets usados

- Ícones de tipos de evento em `public/assets/icons`.
- Texturas de ciclo em `public/assets/textures`.
- Referências visuais copiadas para `public/assets/reference`.
- Cores de ciclo aplicadas em `src/styles/tokens.css` e `src/components/timeline.js`.

## Estrutura

```text
/public/data/timeline.json
/public/assets/icons
/public/assets/textures
/public/assets/reference
/public/assets/timeline-path.svg
/src/components/timeline.js
/src/components/filters.js
/src/components/event-panel.js
/src/components/minimap.js
/src/components/mobile-list.js
/src/styles/tokens.css
/src/styles/base.css
/src/styles/timeline.css
/src/styles/responsive.css
/scripts/convert-xlsx-to-json.js
```

## Pendências sugeridas para v1

- Validar a trilha final e manchas de ciclo contra o Figma.
- Refinar colisões na visualização com os 136 eventos reais.
- Evoluir o mini mapa para indicar exatamente o trecho visível após pan/zoom.
- Ajustar escala e presença dos ícones nos pontos após revisão visual.
- Adicionar estado de URL para filtros, busca e evento selecionado.
- Criar testes de regressão visual para desktop e mobile.
