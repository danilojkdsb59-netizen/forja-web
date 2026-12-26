---
name: deploy-gratuito
description: Publicar o site em hospedagem gratuita sem faixa de plataforma (Cloudflare Pages, Netlify ou GitHub Pages) e testar a URL pública.
---

# Deploy gratuito

Site publicado fora de plataformas que colocam faixa no topo, em hospedagem
gratuita, com URL limpa para enviar ao cliente.

## Opções (nesta ordem de preferência)
1. **Cloudflare Pages** — rápido, HTTPS automático, deploy por pasta ou git.
2. **Netlify** — arrastar a pasta ou conectar o repositório.
3. **GitHub Pages** — quando o site já vive num repositório GitHub.

## Passo a passo genérico
1. Pasta final só com o necessário: `index.html`, CSS/JS, imagens otimizadas.
   Nada de briefing, credencial ou arquivo interno junto.
2. Conferir caminhos relativos (funciona em subpasta e domínio próprio).
3. Publicar e abrir a **URL pública** (não só o arquivo local): hero, fontes,
   imagens, movimento e 3D carregando.
4. Clicar no CTA de WhatsApp a partir da URL pública.
5. Testar a URL no celular (viewport real ou emulação) e compartilhar o link
   final com o cliente.
6. Domínio próprio (quando o cliente tiver): apontar DNS conforme o provedor
   e aguardar HTTPS; domínio fica no nome do cliente.

## Regras
- Nenhuma credencial no código ou no repositório (token de deploy vive no
  provedor/ambiente, nunca em arquivo versionado).
- Não declarar "no ar" sem abrir a URL pública e testar.
- Se o deploy travar (aprovação, login, limite), diga exatamente onde travou
  e qual é o próximo passo — sem fingir que subiu.

## Saída
URL pública testada + registro do provedor usado.
