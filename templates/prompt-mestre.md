# Prompt mestre — colar em qualquer IA

Copie o bloco abaixo, preencha os campos entre colchetes com **dados reais**
e cole na IA de sua escolha (ChatGPT, Claude, Gemini, Nemotron, Solar…).
Se tiver imagem de referência, anexe junto e mantenha a frase sobre extrair
paleta/tipografia/layout dela.

```text
Use o sistema FORJA para criar o site de [NOME DO NEGÓCIO], segmento
[SEGMENTO], cidade [CIDADE].

DADOS REAIS (use só estes; se faltar algo, pergunte — não invente preço,
credencial, depoimento, nota ou número):
- Nota/avaliações no Google: [ex.: 5,0 com 77 avaliações — ou "não informado"]
- Endereço: [endereço completo]
- Horários: [horários]
- Instagram: [URL]
- WhatsApp: [55 + DDD + número]
- Serviços principais: [lista]

Se eu enviar imagem de referência junto, extraia dela paleta (hex),
tipografia, layout, textura e movimento antes de criar — e aplique neste
sistema, misturando o DNA sem copiar o site inteiro.

REGRA DE OURO — SAIR DA CARA DE IA
Proibido: gradiente roxo→azul; hero centralizado genérico com dois botões;
três cards iguais com ícone redondo; Inter/Roboto em tudo; cinza+branco+azul
corporativo; emoji como ícone; minimalismo vazio; texto inventado.
Obrigatório: assinatura visual memorável (faixa rolante, número gigante,
foto invadindo a seção, selo girando); densidade rica (hero com foto grande
e badge de prova real, faixa de serviços, cards com cor, seção escura
curvada, rodapé forte com nome gigante); hierarquia brutal (título display
enorme, texto pequeno e preciso); movimento com propósito em toda seção;
elemento 3D/WebGL quando elevar a marca.

TOKENS (cole no :root e use em tudo; nunca cor solta)
:root{
  --bg:#0B0C0E; --surface:#17181C; --surface-2:#101114;
  --ink:#F5F3EF; --ink-2:#99999F; --line:#292A2F;
  --accent:#D9B58A; --accent-2:#C9A86A; --accent-deep:#A9824F; --on-accent:#1A140B;
  --cream:#FAF6EF; --beige:#F0D9BD; --coffee:#2B2118; --ok:#45C47A;
  --font-display:"Fraunces",serif; --font-body:"Sora",sans-serif;
  --fs-hero:clamp(3rem,9vw,7.5rem); --fs-h2:clamp(2rem,5vw,3.8rem);
  --fs-h3:clamp(1.25rem,2.4vw,1.7rem); --fs-body:clamp(1rem,1.15vw,1.125rem);
  --space-section:clamp(5rem,12vw,10rem);
  --radius:20px; --radius-pill:999px;
  --shadow:0 30px 60px -20px rgba(0,0,0,.55);
  --ease-out:cubic-bezier(.22,1,.36,1); --dur:.6s; --dur-slow:1.1s;
}
Paleta padrão: Premium Noturno Champagne (acima). Alternativas trocando só
as cores: Vinho & Ouro (pizzaria), Editorial Claro (clínica), Verde Botânico
(estética), Terracota Solar (barbearia/café), Azul Petróleo (odonto/tech),
Rosa Blush (beleza), Preto & Vermelho (barbearia urbana/academia).
Duplas tipográficas (display + texto, sempre com contraste): Fraunces+Sora,
Playfair Display+Manrope, Clash Display+Inter, Bebas Neue+Archivo,
Instrument Serif+Instrument Sans.

ESTRUTURA
Header fixo com blur → hero assimétrico (foto grande, título sobreposto,
badge com a prova real, CTA) → faixa rolante de serviços → cards de serviço
com cor e número fantasma (01, 02) → seção escura curvada (depoimentos só
se reais; senão diferenciais/números reais) → localização e horários →
CTA final → rodapé forte. Barra de ação fixa no mobile.

MOVIMENTO
Reveal por máscara nos títulos, reveal com stagger nos cards
(IntersectionObserver, uma vez), marquee infinito com pausa no hover,
botão principal magnético com seta que anda, selo girando sobre a foto.
Respeitar prefers-reduced-motion. Animar só transform/opacity.

3D (quando elevar)
Cena Three.js no hero: forma escultural na cor accent reagindo ao mouse,
pixelRatio ≤ 2, pausa fora da tela, fallback estático se WebGL falhar.

CTA
Botão principal abre https://wa.me/[NUMERO]?text=[MENSAGEM PREDEFINIDA
CODIFICADA] em nova aba. Cada CTA com mensagem do seu contexto
(agendar/pedir/orçamento). Barra mobile com WhatsApp como ação principal.

ENTREGA
Um único arquivo HTML completo, responsivo, sem rolagem lateral no mobile,
só com os dados reais acima. Antes de entregar, confira: assinatura visual?
título display enorme? paleta nomeada? hero assimétrico? movimento em toda
seção? WhatsApp com mensagem predefinida? nada inventado? mobile ok?
Se algum item falhar, refaça essa parte.
```
