// 소리: 실제 녹음 없이 합성한다. 넓은 해변 울림을 함께 건다
let C=null,out,rev,nb;const now=()=>C.currentTime;
export const A={on:true,start(){if(C){C.resume();return}C=new (window.AudioContext||window.webkitAudioContext)();out=C.createDynamicsCompressor();out.threshold.value=-16;out.ratio.value=6;const g=C.createGain();g.gain.value=.8;out.connect(g).connect(C.destination);A.master=g;
    nb=C.createBuffer(1,C.sampleRate*3,C.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    const ir=C.createBuffer(2,C.sampleRate*2.8,C.sampleRate);for(let c=0;c<2;c++){const q=ir.getChannelData(c);let lp=0;for(let i=0;i<q.length;i++){const t=i/C.sampleRate;const e=Math.exp(-t*2.3)*(t<.03?t/.03:1)+(Math.abs(t-.19-c*.03)<.02?.6:0)+(Math.abs(t-.43+c*.02)<.03?.35:0);lp+=((Math.random()*2-1)-lp)*(.5*Math.exp(-t*1.4)+.04);q[i]=lp*e}}rev=C.createConvolver();rev.buffer=ir;const rg=C.createGain();rg.gain.value=.9;rev.connect(rg).connect(out);
    // 바다와 바람, 멀리서 울리는 함포
    const n=C.createBufferSource();n.buffer=nb;n.loop=true;const f=C.createBiquadFilter();f.type='lowpass';f.frequency.value=520;const sg=C.createGain();sg.gain.value=.10;const l=C.createOscillator(),lg=C.createGain();l.frequency.value=.13;lg.gain.value=.045;l.connect(lg).connect(sg.gain);l.start();n.connect(f).connect(sg).connect(out);n.start();A.sea=sg;
    A.eng=C.createGain();A.eng.gain.value=0;for(const h of [38,57,76.6]){const o=C.createOscillator();o.type='sawtooth';o.frequency.value=h;const ef=C.createBiquadFilter();ef.type='lowpass';ef.frequency.value=170;o.connect(ef).connect(A.eng);o.start()}A.eng.connect(out)},
  n(t,dur,type,f0,f1,g,q=1,pan=0,wet=0,rate=1,dl=0){if(!C||!A.on)return;t=now()+t+dl;const s=C.createBufferSource();s.buffer=nb;s.playbackRate.value=rate;const f=C.createBiquadFilter();f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);const a=C.createGain();a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.0006,t+dur);const p=C.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));s.connect(f).connect(a).connect(p);p.connect(out);if(wet){const w=C.createGain();w.gain.value=wet;p.connect(w).connect(rev)}s.start(t,Math.random()*1.5,dur+.05)},
  o(t,dur,f0,f1,g,type='sine',pan=0,dl=0){if(!C||!A.on)return;t=now()+t+dl;const o=C.createOscillator(),a=C.createGain(),p=C.createStereoPanner();p.pan.value=pan;o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(15,f1),t+dur);a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.0006,t+dur);o.connect(a).connect(p).connect(out);o.start(t);o.stop(t+dur+.05)},
  rifle(d=0,pan=0){if(d<3){A.n(0,.05,'highpass',2600,900,.9,.7,0,.5);A.n(0,.22,'lowpass',5200,260,1.0,.8,0,.9);A.o(0,.16,155,38,.95);A.n(.03,.9,'lowpass',900,110,.30,.5,0,.8)}else{const g=.8/(1+d*.045);A.n(0,.16,'bandpass',Math.max(420,1700-d*8),240,g,.7,pan,.7,1,d/900);A.n(.02,.7,'lowpass',600,90,g*.35,.5,pan,.6,1,d/900)}},
  mg(d,pan){const g=.75/(1+d*.012);A.n(0,.075,'bandpass',Math.max(650,1500-d*4),380,g,1.0,pan,.45);A.o(0,.06,150,60,g*.4,'triangle',pan)},
  crack(pan){A.n(0,.05,'highpass',3800,2200,.34,.9,pan,.12);A.n(.005,.16,'bandpass',2600,700,.12,3,pan)},
  hit(g=.25,pan=0){A.n(0,.12,'lowpass',1400,180,g,.8,pan)},
  ping(pan){A.o(0,.35,rnd(1900,3400),900,.10,'triangle',pan);A.n(0,.06,'highpass',4000,3000,.2,1,pan)},
  boom(d,pan=0){const g=1.5/(1+d*.035);A.n(0,.5,'lowpass',2200,60,g,.6,pan,.9,.8,d/700);A.o(0,.7,82,22,g*1.1,'sine',pan,d/700);A.n(.12,2.6,'lowpass',420,45,g*.55,.5,pan,.7,.6,d/700);if(d<16)A.n(.3,1.6,'highpass',2600,1800,.10,.6,pan)},
  far(){A.n(0,2.4,'lowpass',210,40,.34,.7,rnd(-.6,.6),.9,.5);A.o(0,1.1,48,22,.3)},
  bolt(){A.n(0,.045,'bandpass',2400,1700,.30,4);A.n(.13,.06,'bandpass',1500,1200,.30,3);A.n(.34,.06,'bandpass',1900,1500,.34,3);A.n(.47,.05,'bandpass',3000,2200,.26,5)},
  step(w){A.n(0,w?.2:.10,w?'bandpass':'lowpass',w?1100:620,w?500:150,w?.13:.17,.8,0)},
  ramp(){A.n(0,.8,'bandpass',500,260,.3,3);for(let i=0;i<9;i++)A.n(i*.07,.05,'bandpass',1700+i*40,1300,.18,6);A.n(.85,.5,'lowpass',500,60,.9,.7,0,.6);A.o(.85,.4,70,28,.7)},
  breath(){A.n(0,.5,'bandpass',700,1200,.05,2);A.n(.6,.6,'bandpass',900,500,.06,2)},heart(){A.o(0,.12,58,40,.45);A.o(.17,.12,52,36,.35)}};
const rnd=(a,b)=>a+Math.random()*(b-a);
