# Identidade visual: Discípulos Fazendo Discípulos

> **"Um discípulo reflete outro."**
> Tudo na marca nasce do logo: a palavra **DISCÍPULOS** e o seu **reflexo**, ligados pela palavra **FAZENDO** em bordô entre dois traços.
> A ideia é a multiplicação de pessoa para pessoa (2 Timóteo 2:2). Esta é a nossa assinatura, e nenhum outro site tem.

Use este guia sempre que criar ou mudar qualquer tela. A página **Admin → Identidade visual** (`/admin/marca`) mostra todos os elementos funcionando.

---

## 1. Personalidade

| Somos | Não somos |
|---|---|
| Acolhedores, como uma família à mesa | Frios ou institucionais |
| Diretos e práticos | Rebuscados ou acadêmicos |
| Alegres e cheios de esperança | Infantis |
| Missionários: sempre "para o outro" | Centrados em nós mesmos |

**Voz:** primeira pessoa do plural ("nós", "vamos"), falando com "você". Frases curtas e verbos de ação: *aprender, viver, multiplicar*. Um toque poético nos momentos certos (manifesto, história), nunca nos botões.

---

## 2. Cores

| Nome | Token | Hex | Uso |
|---|---|---|---|
| **Azul profundo** | `--brand`, `--fg` | `#14263E` | Títulos, texto principal, botões e painéis escuros |
| **Bordô** | `--accent` | `#733B45` | Traços da marca, sobretítulos e ações de destaque |
| **Off-white** | `--bg` | `#F6F3ED` | Fundo principal e texto sobre as cores da marca |
| Azul para interação | `--brand-ink` | `#243C59` | Interações com botões e links |
| Azul claro | `--brand-soft` | `#E6EBF1` | Fundos de destaque e item ativo do menu |
| Bordô claro | `--accent-soft` | `#F2E5E7` | Selos de espera e sobretítulos sobre fundo escuro |
| Texto secundário | `--muted` | `#535B66` | Texto de apoio |
| Superfície | `--surface` | `#FFFCF7` | Cartões grandes |

O off-white predomina nos fundos. Use azul profundo para estrutura e bordô para realçar ações e detalhes da marca.

---

## 3. Tipografia

| Papel | Fonte | Estilo |
|---|---|---|
| Display (títulos) | **Nunito** 900 (`.display`) | Arredondada e pesada, conversa com as letras do logo |
| Acento editorial | **Fraunces** itálico (`<Serif>`) | Para a frase que carrega emoção: lead do hero, citações, manifesto |
| Texto | **Nunito** 400–800 | Corpo, botões (800), sobretítulos (800, caixa alta, espaçado) |

Regra de ouro: **um título display + uma frase em serifa itálica** por seção, no máximo.

---

## 4. Elementos de assinatura (`src/components/brand.tsx`)

1. **`<Reflexo>`**: a palavra com o espelho esmaecido embaixo, como no logo. Use em **um** título por página (hero, saudação do painel, título de página). Nunca em textos longos.
2. **`<Tarja>`**: dois traços bordô em volta da palavra de ação em CAIXA ALTA e letras bem espaçadas (`FAZENDO`, `CONTINUE`, `SOLI DEO GLORIA`). No máximo 1 a 3 palavras.
3. **`<Multiplica>`**: a árvore 1 → 2 → 4 → 8. O primeiro ponto é bordô (quem discipula), e os demais herdam a cor do texto. É a ilustração padrão para estados vazios, painéis e fundos.
4. **`<Eyebrow>`**: sobretítulo bordô com o traço da tarja na frente.
5. **`<Serif>`**: acento em serifa itálica.
6. **`<Monograma>`** e o favicon: um "D" com tarja e reflexo, para espaços pequenos.

**O logo dentro do hero:** a página inicial em português usa o logo sem subtítulo. Os demais idiomas exibem o título traduzido com os traços bordô. O painel de identidade visual mostra também o logo completo com subtítulo.

---

## 5. Formas e layout

- **Cantos bem redondos:** cartões `--radius-card` (1,75rem), painéis de seção 2,25rem, botões e selos em pílula (`rounded-full`).
- **Cartões grandes e "chapados"** (`.card` = superfície sem borda), inspirados no app da Bíblia (YouVersion). Use `.card-line` quando o cartão fica sobre a superfície.
- **Ritmo de seções:** hero claro → painel azul profundo → grade de trilhas → dois cartões lado a lado → chamada final em azul claro.
- **Botões:** `btn-primary` (azul profundo), `btn-accent` (bordô, só para "assistir" e "continuar"), `btn-dark`, `btn-ghost`. Sempre em pílula e com ícone de seta quando levam adiante.
- **Plataforma (área do aluno):** barra lateral à esquerda com logo, menu e, embaixo, a bandeirinha de idioma e o usuário. No celular vira uma barra de abas embaixo.

---

## 6. Idiomas

- 10 idiomas: `pt en es fr de it ru zh hi ar` (árabe da direita para a esquerda). Dicionários em `src/lib/i18n/dict/`.
- **Todo texto de interface** vai no dicionário. Nunca escreva texto solto nas telas do aluno.
- Use propriedades lógicas (`ms-`, `me-`, `ps-`, `start-`, `end-`) em vez de `ml/mr/left/right`, e `rtl:rotate-180` nas setas.
- A bandeirinha (`<LanguagePicker>`) escolhe o idioma da interface **e** destaca os cursos daquele idioma (campo `courses.language`).
- O painel de admin fica só em português.

---

## 7. Checklist antes de publicar uma tela

- [ ] Só cores dos tokens (nada de hex solto)
- [ ] No máximo um `<Reflexo>` e um acento bordô forte por área visível
- [ ] Textos vindos do dicionário (área pública e do aluno)
- [ ] Cantos redondos, botões em pílula
- [ ] Estado vazio com `<Multiplica>` e uma frase acolhedora
- [ ] Funciona no celular e em árabe (RTL)
