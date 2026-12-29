const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const src=fs.readFileSync('m.html','utf8');
await Promise.all([['tall',780,1688],['wide',1600,900]].map(async([n,w,h])=>{let s=src;
if(n=='wide')s=s.replaceAll('c.width=780;c.height=1688;const g=c.getContext(\'webgl\'','c.width=1600;c.height=900;const g=c.getContext(\'webgl\'').replace('y<1688;y+=60','y<900;y+=60').replace('g.scissor(0,y,780,60)','g.scissor(0,y,1600,60)').replace('vec2(gl_FragCoord.x,1688.-gl_FragCoord.y)/2.','vec2(gl_FragCoord.x-755.,900.-gl_FragCoord.y+30.)');
fs.writeFileSync(n+'.html',s);const p=await b.newPage();await p.goto('file://'+__dirname+'/'+n+'.html');await p.evaluate(()=>draw('B'));
const d=await p.evaluate(()=>document.querySelector('#B canvas').toDataURL('image/webp',.82));fs.writeFileSync('title_'+n+'.webp',Buffer.from(d.split(',')[1],'base64'));fs.writeFileSync(n+'.png',Buffer.from((await p.evaluate(()=>document.querySelector('#B canvas').toDataURL())).split(',')[1],'base64'))}));await b.close()})()
