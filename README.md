# VÉRTICE — Site institucional

Site one-page da **Vértice Projetos Visuais**, feito em Next.js 15, React 19, TypeScript e Tailwind CSS. Os ícones são do Lucide.

Seções: Header fixo · Hero · Especialidades · Projetos (galeria + visualização ampliada) · Diferencial · Processo · Chamada comercial · Contato/Orçamento · Footer · WhatsApp flutuante.

---

## 1. Rodar no computador

Requisito: **Node.js 18.18 ou superior** (recomendado 20 ou 22).

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

Em desenvolvimento, um aviso no canto inferior esquerdo mostra o que ainda falta preencher na configuração. Esse aviso não aparece no site publicado.

Para testar a versão final:

```bash
npm run build
npm start
```

---

## 2. Configuração central — `src/config/site.ts`

Tudo o que muda com frequência fica nesse arquivo: WhatsApp, Instagram, e-mail, telefone, endereço, cidade/UF, área de atendimento, horários, URL do site e vídeo do hero.

**Regra:** campo vazio = item oculto. Nenhum botão fica sem função. Exemplos:
- sem WhatsApp, o botão flutuante e os links de WhatsApp não aparecem;
- sem e-mail, o e-mail não aparece no rodapé.

Também alimentam o SEO local: cidade, UF, área de atendimento e endereço entram no título da página, nas palavras-chave e nos dados estruturados do Google. **Só o que você preencher é publicado; nada é inventado.**

---

## 3. Textos

| O quê | Arquivo |
|---|---|
| Hero, títulos, diferenciais, processo, chamada, rodapé | `src/content/sections.ts` |
| Especialidades e opções do formulário | `src/content/services.ts` |
| Portfólio / projetos | `src/content/projects.ts` |

---

## 4. Imagens

Hoje o site usa **imagens ilustrativas de demonstração** (arquivos SVG com o selo "Imagem demonstrativa"). No portfólio, cada item aparece marcado como **Demonstração**. Nenhum cliente ou projeto foi inventado.

### Como trocar pelas fotos reais

1. Exporte as fotos em **JPG ou WebP**, com no máximo ~2400 px no lado maior. O Next.js gera versões otimizadas (AVIF/WebP) automaticamente.
2. Coloque os arquivos nas pastas:
   - `public/images/hero/`: foto principal, horizontal (ideal 2400×1350)
   - `public/images/servicos/`: 4 fotos, proporção 4:3
   - `public/images/projetos/`: fotos dos projetos
3. Atualize os caminhos:
   - foto do hero: `src/content/sections.ts` → `hero.image`
   - especialidades: `src/content/services.ts` → `image`
   - projetos: `src/content/projects.ts` → `images`, com `demo: false`
4. Escreva um `alt` descritivo para cada foto. Ele ajuda na acessibilidade e no Google Imagens.

**Vídeo no hero (opcional):** coloque um MP4 curto e leve (até ~5 MB, sem áudio) em `public/videos/` e preencha `heroVideo: "/videos/arquivo.mp4"` em `site.ts`.

**Logotipo:** o símbolo está em `src/components/ui/Logo.tsx`. Para usar o arquivo oficial, troque o `<svg>` pelo SVG da marca. O favicon fica em `src/app/icon.svg`.

---

## 5. Formulário de orçamento — o que configurar

O formulário valida os campos obrigatórios, aceita até 5 anexos (4 MB no total) e envia para a rota `src/app/api/orcamento/route.ts`.

> ⚠️ **Sem integração configurada, o formulário NÃO envia.** O visitante vê o aviso "O envio pelo formulário ainda não está ativo. Sua solicitação NÃO foi enviada." Se o WhatsApp ou o e-mail estiverem configurados, a mensagem também mostra esses contatos como alternativa. O site nunca simula um envio bem-sucedido.

Escolha **uma** das opções e cadastre as variáveis. Em desenvolvimento, use o arquivo `.env.local` (copie de `.env.example`). Na Vercel, cadastre em *Project › Settings › Environment Variables*.

### Opção A — Receber por e-mail (Resend) · recomendado

1. Crie uma conta em https://resend.com e verifique o seu domínio.
2. Gere uma API key.
3. Configure:

```
RESEND_API_KEY=re_xxxxxxxx
CONTACT_TO_EMAIL=contato.verticecv@gmail.com
CONTACT_FROM_EMAIL=Site Vértice <site@verticeprojetosvisuais.com.br>
```

Cada solicitação chega por e-mail com os dados, a descrição e os anexos. O "Responder" já vai para o e-mail do cliente.

### Opção B — Webhook (Make, Zapier, n8n, Supabase, ERP próprio)

```
FORM_WEBHOOK_URL=https://...
FORM_WEBHOOK_SECRET=um-segredo-opcional
```

O site envia um `POST` em JSON com estes campos:
- `nome`, `empresa`, `telefone`, `email`
- `tipo` e `tipoLabel`
- `descricao`
- `origem` e `recebidoEm`
- `anexos[]`: cada anexo com `filename`, `contentType` e `content` em base64

O segredo vai no cabeçalho `x-webhook-secret`. Essa opção serve para lançar a solicitação direto no seu ERP, por exemplo numa tabela do Supabase via Edge Function.

**Limite de anexos:** a Vercel aceita ~4,5 MB por requisição, por isso o limite total é 4 MB. Para arquivos maiores, o caminho é upload direto para um storage (ex.: Supabase Storage), que pode ser adicionado depois.

Proteção contra spam: há um campo-isca invisível. Se precisar de mais, dá para adicionar Cloudflare Turnstile.

---

## 6. Publicar (Vercel — recomendado)

1. Suba esta pasta para um repositório no GitHub.
2. Em https://vercel.com, clique em **Add New › Project** e importe o repositório. O framework é detectado como Next.js; não precisa mudar nada.
3. Em **Environment Variables**, adicione as variáveis do formulário (seção 5).
4. Clique em **Deploy**.
5. Em **Settings › Domains**, adicione o seu domínio e ajuste o DNS conforme a Vercel indicar.
6. Atualize `url` em `src/config/site.ts` para o domínio final. Isso é importante para o SEO e o Open Graph.

Pela linha de comando: `npx vercel` (pré-visualização) e `npx vercel --prod` (produção).

O site também roda em qualquer hospedagem Node.js (`npm run build && npm start`). Ele **não** funciona como site estático puro, porque o formulário precisa da rota de servidor.

---

## 7. SEO — checklist depois de publicar

- [ ] `url`, cidade, UF e área de atendimento preenchidos em `site.ts`
- [ ] Cadastrar o site no **Google Search Console** e enviar `https://verticeprojetosvisuais.com.br/sitemap.xml`
- [ ] Criar/atualizar o **Perfil da Empresa no Google** com o mesmo nome, telefone e endereço do site
- [ ] Trocar as imagens demonstrativas por fotos reais, com `alt` descritivo
- [ ] Testar o compartilhamento do link no WhatsApp (imagem gerada em `/opengraph-image`)

Já incluído:
- título e descrição com palavras-chave de comunicação visual, letras caixa, fachadas e impressão 3D (com a cidade, quando configurada)
- Open Graph e Twitter Card
- dados estruturados `LocalBusiness` (schema.org)
- `sitemap.xml`, `robots.txt`, manifest e favicon
- HTML semântico, com um único `h1`

---

## 8. Acessibilidade e desempenho

- Navegação completa por teclado, foco visível e link "Pular para o conteúdo".
- Modais com `<dialog>` nativo: prendem o foco e fecham com Esc ou clique fora. Na galeria, as setas do teclado trocam as imagens.
- Formulário com rótulos, mensagens de erro associadas aos campos e anúncio de status para leitores de tela.
- Contraste conforme a WCAG AA.
- Animações discretas, desligadas automaticamente quando o sistema pede **redução de movimento**.
- Fontes auto-hospedadas (Montserrat 700/800 e Inter), sem requisições ao Google Fonts.
- JavaScript inicial de ~124 KB. A página é pré-renderizada como estática e as imagens têm carregamento sob demanda.

---

## 9. Estrutura de pastas

```
src/
  app/
    layout.tsx           metadados, SEO, JSON-LD
    page.tsx             monta as seções
    globals.css          estilos base, animações, reduced-motion
    api/orcamento/       recebimento do formulário
    sitemap.ts · robots.ts · manifest.ts · opengraph-image.tsx · icon.svg
  config/site.ts         ← CONFIGURAÇÃO CENTRAL
  content/               ← TEXTOS, SERVIÇOS E PROJETOS
  components/
    layout/              Header, Footer, WhatsAppFloat, aviso de configuração
    sections/            Hero, Specialties, Projects, Differentials, Process, CallToAction, Contact, ContactForm
    ui/                  Logo, Button, Dialog, Reveal, Media, SectionHeading, BrandIcons
  lib/                   contato, SEO, validação do formulário
public/images/           hero, servicos, projetos (substituíveis)
```

Paleta (em `tailwind.config.ts`):
- Preto `#0B0B0B` (`ink`)
- Laranja `#FF6A00` (`brand`)
- Cinza técnico `#8A8A8A` (`tech`)
- Branco
