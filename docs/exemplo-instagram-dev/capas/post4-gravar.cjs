// Grava a rolagem dos modelos do portfólio (repo tiago-dev) para o Reels do post 4: quadro a quadro, 390×585 em 2,77x = 1080×1620.
// Depois: faixa verde-escura de 300 px com o ramo em cima, abertura e fim (capas/post4-*.html), ffmpeg 30 qps + áudio mudo.
const { chromium } = require('playwright');const fs=require('fs');
const CLIPS=['restaurante-2','clinica-2','loja','tatuagem-2','evento','imobiliaria-2'];
(async()=>{const b=await chromium.launch();let k=0;fs.rmSync('/tmp/p4/f',{recursive:true,force:true});fs.mkdirSync('/tmp/p4/f');
for(const dir of CLIPS){
 const p=await b.newPage({viewport:{width:390,height:585},deviceScaleFactor:1080/390});
 await p.goto(`file:///home/user/tiago-dev/modelos/${dir}/index.html`);await p.waitForTimeout(2200);
 for(let i=0;i<84;i++){const y=i<24?0:(i-24)*15;await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(16);
  await p.screenshot({path:`/tmp/p4/f/${String(k++).padStart(4,'0')}.jpg`,type:'jpeg',quality:90});}
 await p.close();}
await b.close();console.log(k);})();
