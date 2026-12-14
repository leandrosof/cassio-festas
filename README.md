# Cássio Festas — Landing Page

Site oficial da **Cássio Festas**, empresa de locação de brinquedos e estrutura para festas infantis e eventos no Distrito Federal e Entorno.

Este guia foi escrito para quem **nunca rodou um projeto Next.js antes**. Siga na ordem, sem pressa. Em poucos minutos o site estará aberto no seu navegador.

---

## 1. O que você precisa antes de começar

- Um computador com internet.
- **Node.js** instalado (versão **20.9 ou mais recente**; recomendamos a versão **LTS**).
- Um editor de texto. Recomendamos o **Visual Studio Code (VS Code)**: https://code.visualstudio.com
- **Git** instalado (opcional, só para clonar o repositório pelo terminal). Se preferir, baixe o projeto como arquivo ZIP pelo GitHub e pule a etapa do Git.

### 1.1 Instalando o Node.js

1. Acesse **https://nodejs.org**.
2. Baixe a versão marcada como **LTS**.
3. Execute o instalador:
   - **Windows:** avance as telas e mantenha marcada a opção **“Add to PATH”**.
   - **macOS:** abra o arquivo `.pkg` e siga as instruções.
4. Depois de instalar, **feche e abra o terminal novamente** (isso é importante para o computador reconhecer o comando).

### 1.2 Como abrir o terminal

- **Windows:** clique no botão Iniciar, digite **Terminal** (ou **PowerShell**) e abra.
- **macOS:** pressione `Cmd + Espaço`, digite **Terminal** e pressione Enter.
- **Pelo VS Code:** abra o VS Code e use o atalho `Ctrl + '` (Windows) ou `Cmd + '` (Mac).

### 1.3 Conferindo se o Node foi instalado

No terminal, digite e pressione Enter em cada comando:

```bash
node -v
```

Deve aparecer algo parecido com `v22.11.0` (qualquer número **20.9 ou maior** funciona).

```bash
npm -v
```

Deve aparecer um número de versão, por exemplo `10.9.0`.

Se aparecer uma mensagem como `node não é reconhecido` ou `command not found`, o Node não foi instalado corretamente ou o terminal precisa ser fechado e aberto de novo.

---

## 2. Baixando o projeto

Escolha **uma** das opções abaixo.

### Opção A — Clonar com Git (recomendado)

No terminal, rode:

```bash
git clone https://github.com/leandrosof/cassio-festas.git
```

Depois entre na pasta do projeto:

```bash
cd cassio-festas
```

### Opção B — Baixar o ZIP pelo GitHub

1. Abra **https://github.com/leandrosof/cassio-festas** no navegador.
2. Clique no botão verde **Code** → **Download ZIP**.
3. Extraia o arquivo ZIP em uma pasta fácil de encontrar, como a Área de Trabalho.
4. Abra o VS Code, clique em **File → Open Folder** e selecione a pasta extraída.
5. Abra o terminal do VS Code (`Ctrl + '`) — ele já abrirá dentro da pasta correta.

> **Atenção:** todos os comandos deste guia devem ser executados **dentro da pasta do projeto**, aquela que contém o arquivo `package.json`. Se você abrir o terminal em outro lugar, os comandos não vão funcionar.

---

## 3. Instalando as dependências

Com o terminal aberto na pasta do projeto, rode:

```bash
npm install
```

Esse comando baixa tudo o que o projeto precisa para funcionar (Next.js, React, Tailwind etc.). Pode levar de alguns segundos a alguns minutos na primeira vez.

- É normal aparecer uma pasta chamada `node_modules` depois disso. **Não apague essa pasta** enquanto estiver desenvolvendo.
- Se aparecerem avisos amarelos (`warn`), na maioria das vezes não é problema. Só pare se aparecer `error`.
- Você só precisa rodar `npm install` uma vez. Se atualizar o projeto depois, rode novamente.

---

## 4. Rodando o site

Agora o comando principal:

```bash
npm run dev
```

Você verá algo parecido com:

```text
▲ Next.js 16.5.1 (Turbopack)
- Local: http://localhost:3000
✓ Ready in 600ms
```

Abra o navegador e acesse:

**http://localhost:3000**

Pronto! O site está rodando no seu computador. 🎉

### O que acontece enquanto o `npm run dev` está rodando?

- **Mantenha o terminal aberto.** Se fechar, o site para.
- Sempre que você salvar um arquivo dentro de `src/`, o site atualiza sozinho no navegador.
- Para **parar o site**, volte ao terminal e pressione `Ctrl + C`. Se aparecer uma pergunta confirmando, digite `S` ou `Y` e Enter.
- Para rodar de novo depois, basta repetir `npm run dev`.

### E se a porta 3000 estiver ocupada?

Se aparecer que a porta 3000 já está em uso, rode em outra porta:

```bash
npm run dev -- -p 3001
```

Depois acesse **http://localhost:3001**.

---

## 5. Testando a versão de produção (opcional)

O modo `npm run dev` é para desenvolvimento. Para ver o site exatamente como ele ficará publicado:

```bash
npm run build
npm start
```

- `npm run build` prepara a versão otimizada. Se existir algum erro no código, ele aparece aqui.
- `npm start` abre o site em **http://localhost:3000**.
- Para parar, use `Ctrl + C`.

Se o `npm start` reclamar que não encontrou a build, rode `npm run build` antes.

---

## 6. Entendendo as pastas do projeto

Você não precisa entender tudo para rodar o site. Mas, se quiser alterar textos, fotos ou contatos, aqui está o mapa:

```text
src/
├── app/                 Estrutura principal (layout, página e estilos globais)
├── components/
│   ├── layout/          Cabeçalho, menu mobile, rodapé e botão do WhatsApp
│   ├── sections/        Hero, catálogo, combos, atendimento, contato etc.
│   ├── seo/             Dados estruturados (JSON-LD) para o Google
│   └── ui/              Botões, cards, badges, ícones e filtros
├── data/                Textos e dados do site (catálogo, contatos, combos, regiões)
├── theme/               Paleta de cores, fontes e tokens visuais
├── types/               Tipagens do TypeScript
└── utils/               Funções auxiliares (links do WhatsApp, formatação etc.)

public/
└── images/              Logo, imagens dos brinquedos e imagem de compartilhamento

assets-originais/        Fotos originais enviadas pela cliente (fora do site)
```

### Onde alterar cada coisa

| O que você quer mudar | Arquivo |
|---|---|
| Número de WhatsApp, telefones, e-mail e redes sociais | `src/data/contatos.ts` |
| Brinquedos infláveis e aquáticos | `src/data/catalogo-inflaveis.ts` |
| Brinquedos clássicos e jogos | `src/data/catalogo-classicos.ts` |
| Lanches e barracas | `src/data/catalogo-lanches.ts` |
| Mesas, freezer e estrutura | `src/data/catalogo-estrutura.ts` |
| Combos sugeridos | `src/data/combos.ts` |
| Cidades atendidas | `src/data/regioes.ts` |
| Cores da marca | `src/theme/colors.ts` e `src/app/globals.css` |
| Título e descrição para o Google | `src/app/layout.tsx` |
| Textos das seções | Arquivos em `src/components/sections/` |
| Fotos dos brinquedos | `public/images/brinquedos/` |

### Adicionando ou trocando uma foto de brinquedo

1. Coloque a imagem na pasta `public/images/brinquedos/`.
2. Use preferencialmente o formato **WebP** e um nome sem espaços ou acentos (ex.: `toboga-jacare.webp`).
3. No arquivo do catálogo correspondente, preencha o campo `image` com o caminho:

```ts
image: "/images/brinquedos/toboga-jacare.webp",
alt: "Descrição da foto para acessibilidade e Google",
```

4. Salve e veja o resultado no navegador.

> Itens do catálogo **sem foto** exibem automaticamente um card visual com o nome do brinquedo e o ícone da categoria. Nenhuma imagem é inventada.

### Regra importante: o site não exibe preços

Todos os botões levam o cliente para o **WhatsApp** com uma mensagem já preenchida com o nome do brinquedo ou combo. Se você editar textos, mantenha essa regra: **não coloque valores em reais (R$)** no site.

### Trocando o número do WhatsApp

Abra `src/data/contatos.ts` e altere o número principal em:

```ts
export const WHATSAPP_PRIMARY = "5561996097400";
```

Use o formato internacional: `55` (Brasil) + `61` (DDD) + número, somente dígitos. Os links dos botões são gerados automaticamente a partir desse valor.

---

## 7. Configurando o domínio (opcional)

O projeto já está preparado para SEO. Quando o domínio oficial estiver definido, crie um arquivo chamado `.env.local` na raiz do projeto com:

```bash
NEXT_PUBLIC_SITE_URL=https://www.seudominio.com.br
```

No Windows (PowerShell), você pode criar copiando o exemplo:

```powershell
Copy-Item .env.example .env.local
```

No macOS ou Linux:

```bash
cp .env.example .env.local
```

Depois abra o `.env.local` e preencha a URL. Com isso, o site ativa automaticamente:

- endereço canônico para o Google;
- imagem de compartilhamento (Open Graph e Twitter);
- URLs absolutas dos dados estruturados;
- referência ao sitemap no `robots.txt`.

O arquivo `.env.local` **não é enviado para o GitHub** por segurança. Reinicie o `npm run dev` depois de alterá-lo.

---

## 8. Comandos úteis

| Comando | Para que serve |
|---|---|
| `npm install` | Instala as dependências do projeto (rodar uma vez) |
| `npm run dev` | Roda o site em modo de desenvolvimento |
| `npm run build` | Gera a versão otimizada de produção |
| `npm start` | Roda a versão de produção já gerada |
| `npm run lint` | Verifica problemas de padrão de código |
| `npm run typecheck` | Verifica erros de TypeScript |

---

## 9. Problemas comuns e como resolver

### “node não é reconhecido” ou “npm: command not found”

- O Node.js não está instalado ou o terminal foi aberto antes da instalação.
- Feche o terminal, abra de novo e teste `node -v`.
- Se continuar, reinstale o Node.js marcando a opção **Add to PATH** (Windows).

### No Windows aparece “npm.ps1 não pode ser carregado” ou erro de política de execução

Alguns Windows bloqueiam scripts do PowerShell. Você tem duas saídas:

1. Use o **Prompt de Comando (cmd)** em vez do PowerShell; ou
2. No PowerShell, rode uma vez:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Confirme com `S` e tente novamente.

### “next não é reconhecido” ou “Cannot find module”

- Provavelmente você está fora da pasta do projeto ou o `npm install` não terminou.
- Confira se existe o arquivo `package.json` na pasta atual.
- Rode `npm install` novamente.

### A porta 3000 já está em uso

Rode em outra porta:

```bash
npm run dev -- -p 3001
```

E acesse `http://localhost:3001`.

### O site abriu em branco ou com erro estranho

1. Pare o terminal com `Ctrl + C`.
2. Apague a pasta `.next` (não apague `node_modules` nem `src`).
3. Rode `npm run dev` novamente.

Se o problema continuar, apague também a `node_modules` e rode `npm install` de novo.

### Mudei um arquivo e o site não atualizou

- Confirme que salvou o arquivo (`Ctrl + S`).
- Veja se o terminal mostra algum erro em vermelho.
- Atualize o navegador com `Ctrl + F5` (Windows) ou `Cmd + Shift + R` (Mac).

### Erros ao rodar `npm run build`

Rode também:

```bash
npm run typecheck
npm run lint
```

As mensagens indicam o arquivo e a linha exata do problema. Corrija e rode `npm run build` de novo.

---

## 10. Publicando o site (opcional)

A forma mais simples é usar a **Vercel**, criadora do Next.js:

1. Crie uma conta em **https://vercel.com** (pode entrar com o GitHub).
2. Clique em **Add New → Project** e selecione o repositório `cassio-festas`.
3. A Vercel reconhece o Next.js sozinha; não precisa mudar os comandos de build.
4. Em **Environment Variables**, adicione `NEXT_PUBLIC_SITE_URL` com o endereço final do site (ex.: `https://www.seudominio.com.br`).
5. Clique em **Deploy**.

A cada novo `git push` na branch `main`, a Vercel publica a atualização automaticamente.

---

## 11. Sobre as imagens e a marca

- As fotos de brinquedos em `public/images/brinquedos/` são as **imagens reais enviadas pela Cássio Festas**.
- A logo foi recortada e tratada em `public/images/logo-cassio-festas.png`.
- Os arquivos originais ficam preservados em `assets-originais/`, fora da pasta pública do site.
- Itens do catálogo sem foto real usam um card visual da marca, sem imagens de banco de imagens.

---

## 12. Contato da Cássio Festas

- WhatsApp principal: (61) 99609-7400
- Fixo e WhatsApp: (61) 3467-3763
- Telefones: (61) 98537-8428 e (61) 99161-0181
- E-mail: cassiofestaseventos@gmail.com
- Instagram: https://www.instagram.com/cassiofestas/
- TikTok: https://www.tiktok.com/@cassiofestas

---

Feito com carinho para deixar a festa da criançada mais alegre! 🎈
