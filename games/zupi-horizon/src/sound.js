export class Sound{
 start(){if(this.ctx){this.ctx.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;this.ctx=new A();this.master=this.ctx.createGain();this.master.gain.value=.3;this.master.connect(this.ctx.destination);
 this.engine=this.ctx.createGain();this.engine.gain.value=0;this.engine.connect(this.master);this.oscs=[];
 for(let i=1;i<=5;i++){let osc=this.ctx.createOscillator(),gain=this.ctx.createGain();osc.type=i%2?'sawtooth':'triangle';gain.gain.value=.10/i;osc.connect(gain);gain.connect(this.engine);osc.start();this.oscs.push(osc)}
 let buffer=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate),d=buffer.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const noise=this.ctx.createBufferSource();noise.buffer=buffer;noise.loop=true;this.filter=this.ctx.createBiquadFilter();this.filter.type='bandpass';this.filter.frequency.value=1700;this.noise=this.ctx.createGain();this.noise.gain.value=0;noise.connect(this.filter);this.filter.connect(this.noise);this.noise.connect(this.master);noise.start();this.noiseSource=noise;
 this.radio=this.ctx.createGain();this.radio.gain.value=.05;this.radio.connect(this.master);this.tick=0
 }
 update(c,input,settings,paused,dt){if(!this.ctx)return;let t=this.ctx.currentTime;this.master.gain.setTargetAtTime(settings.volume??.35,t,.1);
 this.oscs.forEach((o,i)=>o.frequency.setTargetAtTime((c.spec.id==='rayo'?c.rpm/25:c.rpm/60)*(i+1),t,.045));
 this.engine.gain.setTargetAtTime(paused?0:(.13+(input.gas||0)*.20),t,.09);
 this.noise.gain.setTargetAtTime(paused?0:Math.min(.25,c.speed*.0015+Math.abs(c.slip)*.16),t,.1);
 this.radio.gain.setTargetAtTime(settings.radio||0,t,.1);
 if(!paused&&(this.tick-=dt)<=0){this.tick=.32;const notes=[48,55,60,55,50,57,62,57,45,52,57,52,43,50,55,50],n=notes[(this.note=(this.note||0)+1)%notes.length];let osc=this.ctx.createOscillator(),gain=this.ctx.createGain();osc.type='triangle';osc.frequency.value=440*2**((n-69)/12);gain.gain.setValueAtTime(.12,t);gain.gain.exponentialRampToValueAtTime(.0001,t+.55);osc.connect(gain);gain.connect(this.radio);osc.start();osc.stop(t+.6);osc.onended=()=>{osc.disconnect();gain.disconnect()}}
 }
 dispose(){this.ctx?.close()}
}
