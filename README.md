# Cássio Festas — Landing Page

Landing page de alta conversão para locação de brinquedos e estrutura para festas infantis e eventos no Distrito Federal e Entorno.

## Stack

- Next.js 16 (App Router) + TypeScript `strict`
- Tailwind CSS 4 com tokens em `src/theme/`
- `next/font/google` (Fredoka e Plus Jakarta Sans)
- `next/image` com `images.unoptimized: true`
- Metadata API, Open Graph/Twitter e JSON-LD (`LocalBusiness` + `PartyEquipmentRental`)

## Rodar o projeto

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm start
```

## Domínio e SEO

O canonical absoluto, a imagem Open Graph e as URLs absolutas do Schema.org são ativados quando a variável abaixo está definida:

```bash
NEXT_PUBLIC_SITE_URL=https://www.seudominio.com.br
```

Copie `.env.example` para `.env.local` e preencha a URL. Sem essa variável, o site continua funcionando e a metadata usa apenas caminhos relativos.

## Imagens

As fotos de brinquedos em `public/images/brinquedos/` são as imagens reais enviadas pela Cássio Festas. Itens do catálogo sem foto real usam um card visual da marca, sem imagens de banco de imagens.

Os arquivos originais ficam preservados em `assets-originais/` (fora de `public/`) e a logo tratada está em `public/images/logo-cassio-festas.png`.

## Contato

- WhatsApp principal: (61) 99609-7400
- Fixo e WhatsApp: (61) 3467-3763
- Telefones: (61) 98537-8428 e (61) 99161-0181
- E-mail: cassiofestaseventos@gmail.com
- Instagram: https://www.instagram.com/cassiofestas/
- TikTok: https://www.tiktok.com/@cassiofestas

## Regra de conteúdo

Nenhum preço é exibido no site. Todos os CTAs direcionam para o WhatsApp com mensagem personalizada por brinquedo ou combo.
