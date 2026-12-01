# Tecnologia de movimento, 3D e vídeo (estado em 01/12/2026)

Lido nas páginas oficiais em 01/12/2026. Versões mudam: confira antes de fixar uma.

## Animação na web
- **CSS primeiro.** Animações ligadas à rolagem (`animation-timeline: scroll()/view()`, `animation-range`) e
  View Transitions estão no Interop 2026. Transições na mesma página: Chrome/Edge 111, Firefox 144, Safari 18.
  Entre páginas (`@view-transition`): Chrome/Edge 126, Safari 18.2, Firefox parcial desde 144; ~90% de uso global (caniuse, out/2026).
- **GSAP 3.15**: 100% gratuito, com todos os plugins (ScrollTrigger, SplitText, ScrollSmoother, DrawSVG, MorphSVG,
  MotionPath, Flip...), inclusive uso comercial, desde que a Webflow apoiou. Licença própria "sem custo", não MIT.
  Melhor para linhas do tempo, sequências na rolagem, SVG e texto. Hook `useGSAP` para React.
- **Motion** (antigo Framer Motion) 14.x: aberto e gratuito; React, JS e Vue; layout, gestos, molas, rolagem com
  ScrollTimeline nativo; a partir de 3,2 kb. Motion+ é pago.
- **Lenis** (darkroom): rolagem suave em menos de 5 kb. Em 2026 os próprios autores usam rolagem nativa no toque.
- **Barba.js / Taxi.js**: transição entre páginas em JS; hoje compare com View Transitions nativas antes.
- **Theatre.js**: editor visual de linha do tempo para cenas 3D e HTML (projeto mais lento; conferir atividade).

## 3D e sombreadores
- **Three.js r187** (out/2026). `WebGPURenderer` em `three/webgpu`, volta sozinho para WebGL 2; **TSL** escreve
  sombreador uma vez para WGSL e GLSL. Não aceita `ShaderMaterial`, `onBeforeCompile` nem `EffectComposer`
  (usar a pilha de nós). r183 renomeou PostProcessing para RenderPipeline e trocou Clock por Timer.
- **React Three Fiber 9** (React 19) + drei; v10 em alfa com WebGPU.
- **OGL**: WebGL mínimo (~8 kb), domínio público. Bom para um sombreador só.
- **Spline**: editor 3D no navegador, com estados e física; runtime web WebGPU/WebGL; servidor MCP.
- **Unicorn Studio**: fundos de sombreador sem código, MCP para agentes; SaaS pago.
- Regra dos estúdios: WebGL é **guarnição**, um momento de herói; o resto é HTML rápido.

## Animação vetorial
- **Rive**: máquina de estados, runtimes MIT sem royalties; a própria Rive diz que "para muitas páginas, HTML puro ainda é a escolha certa".
- **Lottie / dotLottie** (MIT): exportação do After Effects, ícones e ilustrações simples.
- Regra prática: Lottie para ilustração feita por designer; Rive para interface com estados; CSS para micro-interação.
- Ferramentas novas: Figma Motion (beta desde jun/2026), Cavalry gratuito para pessoa física (comprado pela Canva).

## Vídeo feito com código
- **Remotion** (React): grátis para pessoa física e empresas de até 3 pessoas; Creators US$ 25/mês por assento;
  Automators US$ 0,01 por render (mínimo US$ 100/mês); "source-available", telemetria no render do cliente.
- **HyperFrames** (HeyGen): composição em HTML/CSS/JS/GSAP/WebGL vira MP4, MOV, WebM, GIF ou PNG, determinístico,
  local ou na nuvem. Bom para agente montar vídeo com o mesmo código do site.

## Geração por IA (imagem, vídeo, 3D)
- Vídeo: Veo 3.1 (Google; 8 s com extensão, áudio nativo, até 4K), Runway Gen-4.5, FLUX 3 Video (até 20 s com áudio), Kling.
- Imagem: Nano Banana (Google), FLUX 3, Midjourney.
- 3D: Meshy (texto/imagem para 3D, GLB/USDZ, rigging), Hunyuan3D 2.1 (aberto, 6–16 GB de VRAM).
- Regra do diretor: IA gera **material** (textura, fundo, plano de corte), nunca a ideia. Sempre conferir licença
  de uso comercial e nunca gerar pessoa real, marca de terceiros ou estilo de artista vivo nomeado.

## Pilhas dos estúdios premiados
- basement: Next.js + WebGL + GSAP. darkroom: Next.js, R3F, Three.js, GSAP, Lenis, Sanity.
- Bruno Simon: Three.js + TSL (WebGPU), Rapier, Howler. Locomotive: sem framework de front quando dá.
- Astro 7 (ilhas, zero JS por padrão, View Transitions) para site de conteúdo; Next.js 16 para app.

Fontes: gsap.com, github.com/greensock/GSAP, motion.dev, lenis.dev, threejs.org/manual/en/webgpurenderer,
utsubo.com/blog/threejs-2026-what-changed, r3f.docs.pmnd.rs, rive.app, dotlottie.io, spline.design,
unicorn.studio, remotion.dev/license, developers.heygen.com/hyperframes-overview,
developer.chrome.com/blog/view-transitions-in-2025, caniuse.com/cross-document-view-transitions,
hacks.mozilla.org/2026/02/launching-interop-2026, lottiefiles.com (blog de ferramentas), pkgpulse.com (Lottie x Rive x CSS),
deepmind.google/models/veo, runway.com, bfl.ai, meshy.ai, github.com/Tencent-Hunyuan/Hunyuan3D-2,
basement.studio/faq, darkroom.engineering, bruno-simon.com, astro.build, nextjs.org.
