# Identidade visual: Discípulos Fazendo Discípulos

> **"Um discípulo reflete outro."**
> Tudo na marca nasce do logo: a palavra **DISCÍPULOS** e o seu **reflexo**, ligados pela **tarja coral** do **FAZENDO**.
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
| **Roxo Discípulo** | `--brand` | `#661FFF` | Cor principal: títulos de destaque, botões primários, painéis de marca |
| Roxo Profundo | `--brand-ink` | `#4B12C8` | Hover, texto roxo sobre fundo claro |
| Roxo Névoa | `--brand-soft` | `#F1EBFF` | Fundos de destaque, item ativo do menu |
| **Coral Fazendo** | `--accent` | `#FE5250` | A tarja, sobretítulos, números, o "ponto" ativo. É a cor da ação |
| Coral Névoa | `--accent-soft` | `#FFECEB` | Selos "aguardando", fundos suaves |
| Tinta | `--fg` | `#1C1430` | Texto principal e painéis escuros (manifesto) |
| Lilás Cinza | `--muted` | `#6E6488` | Texto secundário |
| Superfície | `--surface` | `#F7F5FB` | Cartões grandes |

**Proporção:** cerca de 70% branco e superfícies, 20% roxo e 10% coral. O coral é tempero: no máximo **um** elemento coral forte por área visível.
**Nunca** use cinza frio (`#888`, `slate`); os neutros têm sempre um fundo lilás.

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
2. **`<Tarja>`**: faixa coral com palavra-ação em CAIXA ALTA e letras bem espaçadas (`FAZENDO`, `CONTINUE`, `SOLI DEO GLORIA`). No máximo 1 a 3 palavras.
3. **`<Multiplica>`**: a árvore 1 → 2 → 4 → 8. O primeiro ponto é coral (quem discipula), e os demais herdam a cor do texto. É a ilustração padrão para estados vazios, painéis e fundos.
4. **`<Eyebrow>`**: sobretítulo coral com o traço da tarja na frente.
5. **`<Serif>`**: acento em serifa itálica.
6. **`<Monograma>`** e o favicon: um "D" com tarja e reflexo, para espaços pequenos.

**O logo dentro do hero:** a página inicial escreve "Discípulos / FAZENDO / discípulos" em texto vivo, no idioma do visitante. É a nossa marca registrada.

---

## 5. Formas e layout

- **Cantos bem redondos:** cartões `--radius-card` (1,75rem), painéis de seção 2,25rem, botões e selos em pílula (`rounded-full`).
- **Cartões grandes e "chapados"** (`.card` = superfície sem borda), inspirados no app da Bíblia (YouVersion). Use `.card-line` quando o cartão fica sobre a superfície.
- **Ritmo de seções:** hero claro → painel escuro (Tinta) → grade de trilhas → dois cartões lado a lado → chamada final em Roxo Névoa.
- **Botões:** `btn-primary` (roxo), `btn-accent` (coral, só para "assistir" e "continuar"), `btn-dark`, `btn-ghost`. Sempre em pílula e com ícone de seta quando levam adiante.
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
- [ ] No máximo um `<Reflexo>` e um acento coral forte por área visível
- [ ] Textos vindos do dicionário (área pública e do aluno)
- [ ] Cantos redondos, botões em pílula
- [ ] Estado vazio com `<Multiplica>` e uma frase acolhedora
- [ ] Funciona no celular e em árabe (RTL)
