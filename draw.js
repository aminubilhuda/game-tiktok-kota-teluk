
function startFlatGame(){
 window.flatGame=true
 document.getElementById('world')?.remove()
 try{(()=>{var L=document.querySelector("canvas");L.classList.add("flat");function V(){let f=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a=Math.max(1,Math.round(Math.min(1920,Math.sqrt(1920*1080/f),3840/f))),i=Math.max(1,Math.round(a*f));(L.width!==i||L.height!==a)&&(L.width=i,L.height=a);let n=Math.min(i/540,a/960),c=Math.max(0,(i/n-540)/2),d=Math.max(0,(a/n-960)/2);if(o.setTransform(n,0,0,n,c*n,d*n),d>0){t(0,-d-1,540,d+2,"#70d5ee"),t(0,959,540,d+2,"#f3ba74");for(let s=0;s<=d/32;s++)t(0,985+s*32,540,3,"#d99962")}for(let s=0;s<Math.ceil(c/584);s++)for(let h of[-584*(s+1),540+584*s]){t(h,0,584,266,"#70d5ee"),t(h,266,584,124,"#2eb7c3"),t(h,390,584,570,"#eeb97b");for(let e=0;e<7;e++){let l=62+e*31%112,u=h+e*84;t(u,292-l,84,l,[T,y,j,z][e%4]),t(u,282-l,84,12,b);for(let r=305-l;r<280;r+=26)for(let x=0;x<3;x++)t(u+10+x*24,r,14,17,b)}for(let e=0;e<15;e++)t(h+e*42,357,12,44,"#874c36");t(h,358,584,10,"#6d4036");for(let e=0;e<14;e++)t(h,390+e*42,584,3,"#d99962");C(h+137,503,1.35),C(h+403,744,1.8)}}function C(f,a,i){K(f,a,i,()=>{for(let n=0;n<10;n++)t(n*2,-n*15,16,16,n%2?"#994d33":"#bb6742");for(let n of[-1,1])for(let c=0;c<3;c++)for(let d=0;d<8;d++)t(22+n*d*10,-138-c*11+Math.round((d-3)**2)*3-d*c,14,17,["#137461","#16a265","#8bcf47"][c])})}function tt(f){t(0,0,540,960,"#70d5ee"),t(0,188,540,130,"#abebef");for(let a=0;a<5;a++)K((a*163+f*4)%810-150,158+a%3*27,1,()=>{t(0,0,138,17,y),t(32,-20,62,22,y),t(83,-9,34,11,y)});t(0,266,540,178,"#2eb7c3");for(let a=0;a<65;a++)t((a*71+Math.sin(f+a)*9)%540,270+a*17%155,24,4,"#8bede3");K(185+Math.sin(f*.4)*36,308+Math.sin(f*2)*3,1,()=>{t(-34,0,68,8,j),t(-27,8,54,6,b),t(-2,-51,4,52,b);for(let a=1;a<8;a++)t(2,-49+a*6,4*a,6,y)});for(let a=0;a<10;a++){let i=38+a*23%77,n=a*43+256;t(n,298-i,43,i,["#ffb56d","#fff4cf","#ff8871"][a%3]),t(n,291-i,43,9,b);for(let c=12;c<i-6;c+=20)for(let d of[6,23])t(n+d,298-i+c,11,13,z)}for(let a=0;a<6;a++)t(67+a*3,315-a*19,64-a*6,20,a%2?y:j);t(76,180,46,22,b),t(84,184,30,13,T),t(68,171,62,10,j),t(84,161,30,10,j),t(0,326,160,34,z),t(0,390,540,570,"#d99962");for(let a=0;a<19;a++)for(let i=-1;i<7;i++)t(i*99+a%2*48,391+a*32,96,29,["#f8c884","#f3ba74","#ffcf8e"][(i+a*7+3)%3],4);for(let a=0;a<12;a++)t(a*51,349,13,52,"#96513b");t(0,358,540,10,"#6d4036"),C(-14,405,1.15),C(486,389,.89)}function et(f){let a="#fff197",i="#ed930d";t(-37,-150,74,22,b,3),t(-35,-148,70,18,T),t(-34,-144,68,9,"#952040");for(let d of[-1,1])t(d*29-5,-162,10,15,i),t(d*29-4,-166,8,8,a),t(d*22-3,-143,6,6,"#48f9e2");t(-7,-165,14,18,i),t(-36,-150,72,4,a),K(0,-165,1,()=>{o.rotate(.785),t(-6,-6,12,12,a)}),K(0,-141,1,()=>{o.rotate(.785),t(-10,-10,20,20,a),t(-7,-7,14,14,"#e01047"),t(-5,-4,4,4,y)});let n=9*Math.sin(f*Math.PI)**6,c=f%2<1?-29:29;t(c-1,-166-n,2,n*2,"#fff"),t(c-n,-167,2*n,2,"#fff")}function G(f,a,i,n,c=0,d=!1,s=0){K(a,i,n,()=>{let h=f.id,e=["#cc7950","#ffbc80","#995439","#f7a96b"][h%4],l=d?z:[j,"#815ada","#3380ce","#ed7b35","#0ba789","#d34b80"][h%6],u=["#492630","#292038","#8e4327"][h%3];f.hanging||t(-41,-9,85,17,"#773a3544",10);for(let r of[-1,1]){let x=Math.max(0,r*c*10);t(r*13-10,-42-x,20,35,b),t(r*13-12,-12-x,23,12,"#482e32"),t(r*13-12,-4-x,23,4,y),t(r*32-8,-70,16,23,l),t(r*32-8,-50+r*c*6,16,18,e)}t(-25,-77,50,44,l),t(-25,-43,50,10,"#0002"),t(-4,-73,8,12,y),t(11,-61,9,7,T),t(-32,-132,64,59,e),t(-38,-102,76,16,e),t(-33,-136,67,19,u),t(-26,-142,51,9,u),t(-33,-119,10,21,u),t(24,-119,10,17,u),t(-24,-120,28,8,u);for(let r of[-1,1])t(r*14-5,-104,7,11,b),t(r*14-5,-104,3,3,y);t(-7,-85,12,4,b),t(5,-89,4,5,b),f.crowned?et(s*.84+h*.37):d&&(t(-34,-150,68,24,b),t(-41,-130,82,7,b),t(-34,-135,68,5,T),t(-6,-145,12,12,T))})}var Y=[[262,482],[336,432],[393,401],[433,367],[462,333],[490,302],[412,283],[342,276],[270,268],[194,264],[118,264]];function X(f,a,i,n,c){var e;typeof V=="function"&&V(),tt(a),D.length=0;let d=Math.min(1,Math.max(0,1-i/1.15));for(let l=f.queue.length-1;l>=0;l--){let u=f.queue[l],r=l===0&&!u.effect&&!u.ride?Math.max(0,i-(u.chat?7.6:9)):0,[x,m]=Y[l].map((k,A)=>k+(Y[l+1][A]-k)*d),g=Math.max(.68,1.16-.098*(l+d)),M=l===0?Q(u,i):null;if(M){M.phase?K(x+M.dx*100,661-M.dy*100,1,()=>{let E=M.phase==="bones";o.scale(1,Math.max(.001,1-M.ash)),o.rotate(-M.roll),t(-43,-185,86,83,b),t(-30,-105,60,64,b);for(let p of[-1,1])t(16*p-12,-50,24,50,b),t(40*p-10,-113,20,51,b),E?(t(16*p-4,-50,8,47,y),t(40*p-4,-110,8,45,y)):(t(p*18-11,-155,22,29,y),t(p*18-4,-149,8,16,b));if(E){t(-4,-114,8,69,y);for(let p=0;p<4;p++)t(-21,-94+p*14,42,6,y);v("\u2620",0,-143,72,y)}else for(let p=-3;p<=3;p++)t(p*12,-202+9*Math.sin(p*3),9,32,b)}):K(x+100*M.dx,570-100*M.dy,M.scale,()=>{o.rotate(-M.roll),G(u,0,87,g,Math.sin(a*24),!1,a)});let k={ghost:"\u{1F47B}",rocket:"\u{1F680}",kick:"\u{1F97E}",zap:"\u26C8\uFE0F",ufo:"\u{1F6F8}"}[M.kind],A=x,w=337;M.kind==="ghost"&&(A+=100*M.dx,w=427-100*M.dy),M.kind==="rocket"&&(A+=100*M.dx-62,w=566-100*M.dy),M.kind==="kick"&&(A=184-600*Math.abs(M.u-.24),w=562),(M.kind!=="zap"||M.u<.52)&&(M.kind!=="ufo"||M.u<.8)&&v(k,A,w,91);continue}G(u,x-r*420,m+162*g-65*r,g,Math.sin(a*15)*(d||r?1:.08),!1,a),r||D.unshift({x,y:m-(u.crowned?31*g:0),r:33*g,index:l,name:u.name,priority:u.priority})}let s=c-((e=f.gesture)==null?void 0:e.time)<3e3?f.gesture.kind:null;G({id:5,crowned:f.mayorCrowned},119,669+(s==="laugh"?7*Math.sin(a*17):0),1.1,0,!0,a),s&&v({wave:"\u{1F44B}",laugh:"\u{1F606}",desk:"\u{1F4A5}"}[s],60,540+7*Math.sin(a*12),43),D.push({x:119,y:f.mayorCrowned?456:484,r:38,mayor:!0,name:"Wali Kota \u2022 "+f.mayor}),t(36,678,302,95,"#754035"),t(21,631,332,64,"#502f30"),t(21,621,332,57,"#b65c35"),t(21,616,332,13,"#ffb65e"),t(181,623,88,36,y);for(let l=0;l<3;l++)t(190,630+l*8,50,3,"#c4ac9e");if(t(284,642,48,14,j),t(296,618,24,24,b,5),I("KANTOR WARGA",168,705,218,31,z,y,19),(n==null?void 0:n.label)==="Parade untuk"||(n==null?void 0:n.kind)==="parade")for(let l=0;l<6;l++)G({name:"Hore!",id:l},(c-n.time)*.27-90*l,862,.6,Math.sin(a*14));let h=rt(f.follow,c);h&&K(h.x,h.y,1,()=>{K(0,12,1,()=>{o.rotate(h.sway);for(let l of[-1,1])t(l*24-2,0,4,100,b);G({id:h.id,hanging:!0,crowned:f.follow.crowned},0,f.follow.crowned?138:122,.73,h.kick,!1,a)}),t(-44,-41,88,42,"#29d6ec",15),t(-31,-36,40,8,y,4),t(-86,-11,172,24,"#7650ce",10),t(-53,11,106,6,"#69fff6");for(let l=-3;l<=3;l++)t(l*22-5,-4,10,9,l%2?T:y,2)})}var o=L.getContext("2d");o.scale(2,2);var b="#222440",y="#fff9df",T="#ffcf49",j="#e54b42",z="#087a78";function t(f,a,i,n,c,d=0){if(o.fillStyle=c,!d)return o.fillRect(f,a,i,n);o.beginPath(),o.roundRect(f,a,i,n,d),o.fill()}function v(f,a,i,n,c=b,d=510){o.textAlign="center",o.textBaseline="middle",o.font="900 "+n+'px "Segoe UI",sans-serif',o.fillStyle=c,o.fillText(f,a,i,d)}function I(f,a,i,n,c,d=y,s=b,h=17){t(a-n/2-2,i-c/2-2,n+4,c+7,b,9),t(a-n/2,i-c/2,n,c,d,7),v(f,a,i-1,h,s,n-12)}function K(f,a,i,n){o.save(),o.translate(f,a),o.scale(i,i),n(),o.restore()}function ot(f){let a=["#be7142","#ffb57d","#884727","#e99964"][Math.floor(f/5)%4],i=["#43231d","#26192b","#9b4825"][f%3],n=["#d93732","#8051d4","#218ad2","#e87920","#00a57d","#d14c80"][f%6],c=Math.floor(f/17)%4;t(-2,-2,72,78,b,5),t(0,0,68,74,"#88d8ef",3),t(0,44,68,30,"#239eaa"),t(3,21,19,4,y),t(7,17,9,4,y),t(53,29,14,4,y),t(4,51,13,3,"#79eeee"),t(50,56,14,2,"#79eeee"),t(9,61,50,13,n),t(15,57,38,17,n);for(let d of[20,45])t(d,57,3,17,y);t(29,57,10,7,a),t(31,64,6,4,y),t(14,16,40,41,a),t(10,34,48,10,a),t(14,52,40,5,"#48281926"),t(48,26,6,26,"#48281924"),t(12,13,44,15,i),t(17,10,33,4,i),t(12,25,5,11,i),t(51,25,5,11,i),t(17,27,14,4,i);for(let d of[23,42])t(d-2,33,8,2,i),t(d,37,4,6,b),t(d,37,2,2,y);if(t(30,48,8,2,i),t(38,46,2,3,i),c===0)t(11,10,46,12,n),t(8,21,52,5,n),t(29,12,10,7,y);else if(c===1)t(23,3,22,8,i),t(22,10,24,4,n),t(45,25,7,7,T);else if(c===2){o.strokeStyle=b,o.lineWidth=2;for(let d of[18,37])o.strokeRect(d,35,15,10);t(33,38,4,2,b)}else t(16,6,36,16,T),t(15,15,38,5,j),t(8,20,52,5,T)}var N=new Map;function nt(f){let a=new Set(f.map(i=>i.photo).filter(Boolean));for(let i of N.keys())a.has(i)||N.delete(i);for(let i of a)if(!N.has(i)){let n=new Image;n.referrerPolicy="no-referrer",N.set(i,n),n.src=i}}function J(f,a,i,n,c,d){let s=N.get(f.photo),h=(s==null?void 0:s.complete)&&s.naturalWidth&&s.naturalHeight;if(o.save(),o.beginPath(),o.roundRect(a,i,n,c,d),o.clip(),h){let e=Math.min(s.naturalWidth,s.naturalHeight);o.drawImage(s,(s.naturalWidth-e)/2,(s.naturalHeight-e)/2,e,e,a,i,n,c)}else K(a,i,n/68,()=>ot(f.id));o.restore()}function it(f,a,i){let n=[],c="";for(let l of a.split(/\s+/)){c&&c.length+1+l.length>21&&(n.push(c),c="");let u=Array.from(l);for(;u.length>21;)n.push(u.splice(0,21).join(""));c+=(c?" ":"")+u.join("")}c&&n.push(c);let d=Math.max(0,Math.min(.999,(i-(f.readAt||0))/(f.commentMs||2700))),s=Math.floor(d*Math.ceil(n.length/3)),h=n.slice(3*s,3*s+3),e=390-(62+h.length*20)/2;I("",116,390,210,62+h.length*20),t(20,e+7,40,40,z,20),J(f,22,e+9,36,36,18),v(f.name,138,e+27,16,z,144),h.forEach((l,u)=>v(l,116,e+61+u*20,16,b,191))}function at(f,a){let i=f.gift==="heart"?"#ad2854":f.gift==="rose"?"#a53241":z,n=383+Math.sin(a*4)*2;I("",116,n,209,121,y),t(12,n-60,208,29,i,8),t(12,n-43,208,12,i),v("TERIMA KASIH!",116,n-46,16,y),t(23,n-18,62,62,i,31),J(f,25,n-16,58,58,29),v(f.name,151,n-3,16,b,122),v(f.giftName+(f.amount>1?" \xD7"+f.amount:""),151,n+23,15,i,121);let c={rose:["0220220","2222222","2121212","0211120","0022200","3003003","0333330","0003000"],heart:["0220220","2422222","2222222","0222220","0022200","0002000"],parade:["0005000","0055500","5555555","0555550","0055500","0550550"],thanks:["0020200","0002000","5552555","4442444","0552550","0552550","0552550"]}[f.gift];for(let d=0;d<6;d++){let s=(a*.65+d*.37)%1,h=64+d*82+8*Math.sin(7*s+d);K(h,298-125*s,Math.sin(s*Math.PI)*(.68+d%2*.35),()=>{o.rotate(.18*Math.sin(a*5+d)),c.forEach((e,l)=>[...e].forEach((u,r)=>{u!=="0"&&t(4*r-14,4*l-14,4.1,4.1,["","#9b1742","#fa395c","#128853",y,T][u])}))})}}function st(f,a,i){let n=Math.min(1,(i-6.7)/.28,(9-i)/.17),c=i-7.65,d=c>0?3*Math.sin(c*38)*Math.exp(-c*12):0,s="#fff7de",h=f.effect?"#883344":"#095d60",e=f.effect?"#c7332b":"#09775c";K(121,378+d,1-.22*(1-n)**3,()=>{o.translate(-111,-79),t(-3,0,228,164,"#21233899",13),t(-2,-2,226,162,b,12),t(0,0,222,158,s,10),t(0,0,222,33,h,10),t(0,18,222,14,h),t(0,31,222,3,T),t(10,20,18,4,T),t(14,11,10,10,y),t(14,14,10,3,j),t(11,8,16,3,T),t(16,5,6,3,T),t(7,24,24,2,"#6ae2d2"),v(f.effect?"PERMOHONAN":f.spotlight?"WARGA BONUS +2":"KARTU WARGA",109,15,f.spotlight?16:19,f.spotlight?T:y,142);for(let r=0;r<3;r++)t(189+r*9,8,5,15,r===1?T:"#4aa7a1");t(8,42,72,76,b,6),J(f,10,44,68,72,4);function l(r,x,m,g,M){if(o.font="900 10px Segoe UI,sans-serif",o.fillStyle=h,o.textBaseline="middle",o.textAlign="left",o.fillText(x,88,m,126),o.font="900 "+g+'px "Segoe UI",sans-serif',o.fillStyle=M,x==="NAMA"&&o.measureText(r).width>165){let k=typeof Intl.Segmenter=="function"?Array.from(new Intl.Segmenter("id").segment(r),w=>w.segment):Array.from(r),A=Math.ceil(k.length/2);o.font='900 12px "Segoe UI",sans-serif',o.fillText(k.slice(0,A).join(""),88,m+11,126),o.fillText(k.slice(A).join(""),88,m+23,126)}else o.fillText(r,88,m+17,126)}l(f.name,"NAMA",47,18,b),t(88,77,123,1,"#d8c8a4"),l(f.job.replace(/\b[a-z]/g,r=>r.toUpperCase()),"PROFESI",87,18,h);for(let r=9;r<215;r+=7)t(r,123,4,1,"#ccb889");let u=f.effect?"REG-"+String(f.id).padStart(5,"0"):"KT-"+String(a).padStart(4,"0");for(let r=0;r<24;r++)t(9+r*3,128,1+((a+r*r+r*3)%7>3?1:0),10,b);if(v(u,44,148,12,b,71),c<0?v("KOTA TELUK",156,141,14,"#988a6c",111):K(153,139,1,()=>{o.rotate(-.062),t(-61,-15,122,30,s,3),o.strokeStyle=e,o.lineWidth=2.5,o.strokeRect(-60,-14,120,28),o.lineWidth=1,o.strokeRect(-57,-11,114,22),v(f.effect?"DITOLAK":"DITERIMA",0,-1,18,e,91);for(let r of[-50,50])t(r-2,-2,4,4,e)}),c>-.32&&c<.15){let r=Math.abs(c)/(c<0?.32:.15);K(153,139-45*r,1-.23*r,()=>{o.globalAlpha=1-r*r,t(-60,-13,120,28,b,4),t(-57,-14,114,23,j,4),t(-51,-11,102,5,"#ff7b4e",2),t(-10,-34,20,25,"#733320"),t(-22,-52,44,26,"#953f23",6),t(-18,-49,36,7,"#e89449",3)})}})}function ft(f,a){let{u:i,kind:n}=f,c=Math.max(0,(i-.24)/.76);function d(s,h,e){o.beginPath();for(let[l,u]of s)o.lineTo(l,u);o.strokeStyle=h,o.lineWidth=e,o.stroke()}if(n==="zap"&&i>.09&&i<.5){let s=[[261,354],[236,421],[274,410],[249,485],[291,397],[256,406],[284,354]];o.beginPath();for(let[h,e]of s)o.lineTo(h,e);o.closePath(),o.strokeStyle="#3e77db",o.lineWidth=6,o.stroke(),o.fillStyle="#fff471",o.fill();for(let h of[-1,1]){let e=260+h*67;d([[e,506],[e+h*19,542],[e+4,536],[e+h*(30+8*Math.sin(33*i)),593]],b,8),d([[e,506],[e+h*19,542],[e+4,536],[e+h*(30+8*Math.sin(33*i)),593]],T,4)}}if(f.phase==="soot"){o.save();for(let s=0;s<9;s++){let h=(i*3.2+s*.27)%1,e=7+15*h;o.globalAlpha=Math.min(1,(i-.5)*10)*(1-h)*(1-f.ash),t(248+19*Math.sin(s*2+h*3)-e/2,480-128*h+125*f.ash,e,e,s%2?"#565169":"#d8cfcb",4)}if(f.ash>0){for(let s=0;s<46;s++){let h=262+Math.sin(42*s)*(36+87*f.ash),e=479+147*f.ash+Math.sin(s*31)*42*(1-f.ash)-Math.sin(f.ash*Math.PI)*s;o.globalAlpha=1-f.ash*.8,t(h,e,4+s%6,5+s%5,s%5===0?"#ff943a":s%2?"#45404c":"#221f28")}o.globalAlpha=f.ash;for(let s=0;s<3;s++)t(204+s*12,643-s*7,116-24*s,9,s%2?"#615964":"#302c3b",4)}o.restore()}if(n==="ufo"&&i>.12&&i<.77){o.beginPath(),o.moveTo(224,342),o.lineTo(296,342),o.lineTo(361,646),o.lineTo(158,646),o.closePath(),o.fillStyle="#50ffe848",o.fill();for(let s=0;s<3;s++){let h=(s+3-i*4)%1;o.beginPath(),o.ellipse(260,358+278*h,39+54*h,7+10*h,0,0,7),o.lineWidth=3,o.strokeStyle="#b8fffa",o.stroke()}}if(n==="ghost"||n==="rocket")for(let s=0;s<17;s++){let h=(i*2.6+s*.367)%1,e=586-Math.min(450,f.dy*98)+177*h,l=n==="rocket"?194+103*f.dx+Math.sin(s*32)*h*45:261+Math.cos(s*42+i*6)*89,u=(1-h)*13;t(l,e,u,u,n==="ghost"?"#8fffff":s%2?T:"#ff853a")}if(n==="kick"&&c>0&&c<.52)for(let s=0;s<12;s++){let h=s*Math.PI/6,e=Math.cos(h),l=Math.sin(h),u=20+220*c;d([[236+u*e,566+u*l],[236+(u+40)*e,566+(u+40)*l]],s%2?T:y,6)}if(n==="tornado"&&i>.08){o.save();for(let s=0;s<5;s++){let h=615-s*64-i*120,e=42+s*22;o.beginPath(),o.ellipse(262+Math.sin(i*16+s)*22,h,e,11+s*2,0,0,7),o.lineWidth=3.5,o.strokeStyle=s%2?"#99f6ff":"#ffffffcc",o.stroke()}o.restore()}if(n==="balloon"&&i>.1)for(let s=0;s<12;s++){let h=(i*2.2+s*.31)%1,e=260+Math.sin(s*17+i*5)*90,l=540-Math.min(420,f.dy*85)+h*95;t(e,l,(1-h)*9,(1-h)*9,[T,"#ff6699","#6bf2ff",y][s%4],4)}if(n==="trapdoor"&&i>.14&&i<.82){o.save();for(let s=0;s<12;s++){let h=s*Math.PI/6,e=18+i*105;o.globalAlpha=Math.max(0,1-i*1.2),t(262+Math.cos(h)*e,610+Math.sin(h)*e*.38-i*35,10,10,s%2?"#efe4c4":"#bfa67a",5)}o.restore()}a.ride&&i>.17?I({ufo:"Dijemput UFO!",rocket:"Meluncur ke Bulan!",ghost:"Dijemput hantu!"}[n],270,163,290,39,b,y,21):i>.17&&(I("DITOLAK  \u2022  "+a.title,270,163,360,39,"#a22c44",y,21),i>(n==="zap"?.88:.59)&&I("Coba daftar lagi!",320,n==="zap"?561:625,224,38,y,b,20))}function B(f,a,i){return Math.min(i,Math.max(a,f))}function Q(f,a){let i=(f==null?void 0:f.ride)||(f==null?void 0:f.effect);if(!i||a<8.16)return null;let n=Math.min(1,(a-8.16)/(i==="zap"?2.74:1.78)),c=Math.max(0,(n-.24)/.76),d=0,s=0,h=0,e=0,l=0,u=1;if(i==="ghost")s=9*c*c,d=.34*Math.sin(c*9),e=d*.64;else if(i==="kick")s=15*c-6*c*c,d=2*c,e=-c*11,l=c*4;else if(i==="zap"){let r=n<.105?null:n<.5?"bones":"soot",x=B((n-.8)/.18,0,1);return r==="bones"?(d=.048*Math.sin(n*118),s=.91+.066*Math.sin(n*72),e=.049*Math.sin(n*92)):r==="soot"&&(s=Math.max(0,.91-(n-.5)*9)),{kind:i,u:n,dx:d,dy:s,dz:h,roll:e,spin:l,scale:u,arms:2.2,phase:r,ash:x}}else if(i==="ufo"){let r=Math.min(1,c*1.55);s=3*r,u=1-r*r,l=c*15}else if(i==="rocket")s=11*c*c,d=-1.17*c*c,e=.12*c;else if(i==="tornado")s=11.5*c*c,d=Math.sin(c*22)*(.35+1.7*c),e=.45*Math.sin(c*18),l=c*24;else if(i==="balloon")s=9.8*c*c,d=.52*Math.sin(c*7),e=.14*Math.sin(c*8);else if(i==="trapdoor"){let r=Math.max(0,(n-.28)/.72);s=-8.5*r*r,u=Math.max(.001,1-r*.95),e=r*.4}return{kind:i,u:n,dx:d,dy:s,dz:h,roll:e,spin:l,scale:Math.max(.001,u),arms:Math.min(2.45,n*12)}}function rt(f,a){if(!f||a>=f.end)return null;let i=(a-f.time)/1e3,n=Math.max(0,1-i/.75),c=Math.max(0,1-(f.end-a)/700);return{id:f.id,x:270+28*Math.sin(i*2)-115*n**2+115*c**2,y:62+5*Math.sin(i*4)-250*(n**2+c**2),sway:.13*Math.sin(i*4-.8)+.18*(n-c),kick:Math.sin(i*6)}}var D=[];function lt(f){let a=[],i=[{x:121,y:378,w:228,h:164}];f&&i.push({x:270,y:139,w:355,h:260});for(let n of D)i.push({head:n,x:n.x,y:n.y+n.r*1.23,w:n.r*1.58,h:n.r*1.74});for(let n of D){let c=n.mayor||n.index===0?16:n.index<4?14:13;o.font="900 "+c+'px "Segoe UI",sans-serif';let d=Math.min(n.mayor?173:n.index===0?144:112,Math.max(46,Math.ceil(o.measureText(n.name).width)+16)),s=c+8,h=n.y-(n.mayor?4:n.index===0?-3:7),e,l=1/0;for(let u=0;u<=h-147&&u<=l;u+=4){let r=h-u,x=[[d/2+5,535-d/2]];for(let m of i){if(m.head===n||Math.abs(r-m.y)>=(s+m.h)/2+8)continue;let g=m.x-(d+m.w)/2-6,M=m.x+(d+m.w)/2+6;for(let k=x.length-1;k>=0;k--){let[A,w]=x[k];w<=g||A>=M||(x.splice(k,1),A<g&&x.push([A,g]),w>M&&x.push([M,w]))}}for(let[m,g]of x){let M=B(n.x,m,g),k=u+Math.abs(M-n.x)*.66;k<l&&(e={x:M,y:r,w:d,h:s,size:c,p:n},l=k)}}e&&(a.push(e),i.push(e))}for(let{x:n,y:c,w:d,p:s}of a){let h=B(s.x,n-d/2+8,n+d/2-8);o.beginPath(),o.moveTo(h,c),o.lineTo(s.x,s.y+6),o.strokeStyle=b,o.lineWidth=4,o.stroke(),o.strokeStyle=y,o.lineWidth=1.6,o.stroke()}for(let{x:n,y:c,w:d,h:s,size:h,p:e}of a){let l=e.mayor?"#ad342f":e.index===0?z:e.priority?"#ffa51e":T;I(e.name,n,c,d,s,l,e.mayor||e.index===0?y:b,h)}}var S,$=0;if(typeof window.startWalk=="function")startExplorer();else if(typeof window.startFilm=="function"){let f;typeof setFlat2DMode=="function"&&setFlat2DMode(!1),window.startFilm((a,i,n,c)=>{if(typeof renderer>"u")throw Error("Aktifkan WebGL 2 untuk Studio cerita.");return typeof setSkyMood=="function"&&setSkyMood(a.moodSky||"day"),a.motion&&stageMotion(a,a.motion.shot,a.motion.u,a.motion.models),(renderer.domElement.width!==1080||renderer.domElement.height!==1920)&&renderer.setSize(1080,1920,!1),camera.aspect=9/16,camera.zoom=1,camera.updateProjectionMatrix(),a.shot&&(camera.position.set(...a.shot.eye),camera.lookAt(...a.shot.target)),a.explore&&!f&&(f=makeIsland(!0)),f==null||f.update(a.explore||(a.inCity?{x:0,z:0}:null),i),X(a,i,n,c,i*1e3),renderer.domElement})}else{let a=function(e,l){var u;if(l<((u=e.hostReply)==null?void 0:u.until)){let r=e.hostReply.text.match(/.{1,32}(?:\s|$)|.{1,32}/gu)||[],x=160;I("",270,x+r.length*11,462,36+r.length*22,b),v("HOST",270,x-2,15,T),r.forEach((m,g)=>v(m,270,x+22+g*22,18,y,440))}l<e.hostUntil&&I("\u25CF  Mikrofon host",270,870,192,34,z,y,17);for(let r of["like","share"]){let x=e[r];if(!x)continue;let m=(l-x.time)/3200;if(m<0||m>=1)continue;let g=r==="like",M=g?856:903;o.save(),o.globalAlpha=Math.min(1,(1-m)*6);let k=g?"\u2665  +"+x.amount+" like":"\u27A4  Membagikan LIVE";I(k+"  \u2022  "+x.name,270,M+12*(1-m)**18,415,37,g?"#b82457":"#126082",y,18);for(let A=0;A<(g?9:3);A++){let w=m*1.6-A*(g?.074:.21);if(w<0||w>1)continue;o.globalAlpha=Math.min(1,(1-w)*4);let E=g?40+A%2*460+16*Math.sin(8*w+A):34+470*w;K(E,M-28-(g?295:63)*w-12*Math.sin(5*w),.8+.2*Math.sin(w*5),()=>{g||o.rotate(-.34),v(g?"\u2665":"\u27A4",0,0,32,b),v(g?"\u2665":"\u27A4",0,-1,27,g?"#ff527c":"#8bfaff")})}o.restore()}},i=function(e){o.save(),o.strokeStyle="rgba(222,246,255,0.44)",o.lineWidth=1.5;for(let l=0;l<56;l++){let u=(l*97.3+e*110)%580-20,r=(l*131.7+e*(540+l%5*45))%980-20;o.beginPath(),o.moveTo(u,r),o.lineTo(u-7,r+24),o.stroke()}o.fillStyle="rgba(218,244,255,0.28)";for(let l=0;l<14;l++){let u=(e*2.4+l*.37)%1,r=32+l*79%476,x=640+l*43%210;o.fillRect(r-u*8,x,u*16,1.6)}o.restore()},n=function(e,l){let u=["#ffcf49","#49f2d0","#ff5c8a","#89d8ff","#fff7d6","#ff9c42"],r=[{x:108,y:200,delay:0},{x:432,y:215,delay:.55},{x:270,y:178,delay:1.15},{x:165,y:265,delay:1.75},{x:378,y:255,delay:2.35},{x:270,y:225,delay:3}],x=(l-e.time)/1e3;o.save();for(let m=0;m<r.length;m++){let g=x-r[m].delay;if(g<0||g>1.55)continue;let M=g/1.55,k=Math.max(0,1-M*M),A=18+98*(1-(1-M)**3),w=r[m].x,E=r[m].y+18*M*M;o.globalAlpha=k;for(let p=0;p<18;p++){let P=p*Math.PI/9+m*.3,U=w+Math.cos(P)*A*(.78+p%3*.14),R=E+Math.sin(P)*A*(.78+p%3*.14),W=Math.max(2,6.5*(1-M*.7));t(U-W/2,R-W/2,W,W,u[(p+m)%u.length],2)}}o.restore()},c=function(e){let l=e.city||{level:1,name:"Desa Teluk",target:5,prevTarget:0};if(e.cleanHud){I("KOTA TELUK  \u2022  Lv."+l.level+" "+l.name+"  \u2022  "+e.count+" warga",270,46,374,28,"#13263cd6",y,14);return}o.lineWidth=8,o.lineJoin="round",o.font='900 40px "Segoe UI", sans-serif',o.textAlign="center",o.textBaseline="middle",o.strokeStyle=b,o.strokeText("KOTA TELUK",270,48),v("KOTA TELUK",270,45,40,y),I("Lv."+l.level+" "+l.name+"  \u2022  "+e.count+" warga  \u2022  "+e.waiting+" antre",270,85,326,25,"#15253ce0",y,13.5);let u=Math.max(1,l.target-l.prevTarget),r=e.count>=l.target?1:Math.max(0,Math.min(1,(e.count-l.prevTarget)/u)),x=292,m=18,g=270-x/2,M=104;t(g-1,M-1,x+2,m+3,"#101a2ed9",10),t(g,M,x,m,"#1c324ad9",9),r>0&&t(g+2,M+2,Math.max(10,(x-4)*r),m-4,r>=1?T:"#22cfa8",7);let k=(e.likeTotal||0)%100,A=e.count>=l.target?"\u2605 KOTA MAKSIMAL":"Target Lv."+(l.level+1)+": "+e.count+"/"+l.target;v(A+"  \u2022  \u2665 "+k+"/100",270,M+m/2,11,y,x-12)},d=function(e,l){if(!e||l>=e.until)return;let[u,r]=e.votes||[0,0],x=u+r,m=x?Math.round(u*100/x):50,g=100-m,M=x?Math.max(.22,Math.min(.78,u/x)):.5,k=474,A=62,w=270-k/2,E=594;t(w-2,E-2,k+4,A+6,b,12),t(w,E,k,A,"#13263cf2",10),t(w,E,k,3,T,2);let p=Math.max(0,Math.ceil((e.endsAt-l)/1e3)),P=e.active?"\u{1F5F3}\uFE0F "+e.question:"\u{1F3C6} PEMENANG: "+e.options[e.winner||0];o.textAlign="left",o.textBaseline="middle",o.font='900 13px "Segoe UI",sans-serif',o.fillStyle=e.active?y:T,o.fillText(P,w+12,E+16,k-88);let U=e.active?p+"d":"SELESAI";t(w+k-68,E+6,58,19,e.active?T:"#18a885",9),v(U,w+k-39,E+16,11.5,b,54);let R=w+12,W=E+31,F=k-24,q=23,O=Math.round(F*M),H=F-O,Z=!e.active&&e.winner===0?T:"#0e9b8a",_=!e.active&&e.winner===1?T:"#d9476a";t(R,W,O-1,q,Z,6),t(R+O+1,W,H-1,q,_,6),v("1 \xB7 "+e.options[0]+" ("+m+"%)",R+O/2,W+q/2,12,!e.active&&e.winner===0?b:y,Math.max(60,O-8)),v("2 \xB7 "+e.options[1]+" ("+g+"%)",R+O+H/2,W+q/2,12,!e.active&&e.winner===1?b:y,Math.max(60,H-8))},s=function(e,l,u){var k,A,w,E;let r=!!((k=e.poll)!=null&&k.active||e.spotlightJob);if(e.cleanHud&&!((A=e.poll)!=null&&A.active))return;let x=1;if(!r){let p=u%16;if(p>6.6)return;x=p<.5?p/.5:p>6?(6.6-p)/.6:1}let m=[];(w=e.poll)!=null&&w.active&&m.push({c:"#124e66e6",f:T,msg:"\u{1F5F3}\uFE0F VOTING LIVE: Ketik 1 atau 2 di kolom komentar sekarang!"}),e.spotlightJob&&m.push({c:"#663c08e6",f:"#ffe173",msg:'\u2605 LOWONGAN: Ketik "'+e.spotlightJob.toUpperCase()+'" \u2192 100% Diterima & +2 Warga!'}),(E=e.topGifters)!=null&&E.length&&m.push({c:"#4b1d52e6",f:"#ffe27a",msg:"\u{1F451} Sultan Sesi: "+e.topGifters[0].name+" ("+e.topGifters[0].coins+" koin)"}),m.push({c:"#14293ed6",f:"#dff7ff",msg:"\u{1F339} Mawar = Salip Antrean  \u2022  \u{1FAF0} Finger Heart = Jadi Wali Kota"}),m.push({c:"#14293ed6",f:"#dff7ff",msg:"\u2665 Tap-tap layar! Tiap 100 Like = Kembang Api Kota"}),e.topJob&&m.push({c:"#14293ed6",f:"#89f0d8",msg:"\u{1F525} Profesi Terfavorit Sesi Ini: "+e.topJob.toUpperCase()});let g=r?Math.floor(u/4.5)%m.length:Math.floor(u/16)%m.length,M=m[g];o.save(),o.globalAlpha=x,I(M.msg,270,796,486,26,M.c,M.f,12.5),o.restore()},h=function(){var e,l,u;if(!S){requestAnimationFrame(h);return}try{let r=Date.now()+$,x=r/1e3,m=(r-S.start)/1e3,g=S.queue[0],M=S.fx&&r-S.fx.time<4e3?S.fx:null,k=S.fireworks&&r<S.fireworks.until?S.fireworks:null,A=Math.max(0,Math.ceil(((S.partyUntil||0)-r)/1e3));if(typeof setSkyMood=="function"){let p=typeof resolveSky=="function"?resolveSky(S.sky||"day",x):"day";setSkyMood(p,S.weather==="rain")}typeof setFlat2DMode=="function"&&setFlat2DMode(S.renderMode!=="3d"),g!=null&&g.extra&&m>5&&(m=Math.max(5,m-g.extra/1e3)),m>1.45&&(m=Math.max(1.45,m-((g==null?void 0:g.delay)||0)/1e3)),!M&&(g==null?void 0:g.gift)==="parade"&&m>=0&&m<4&&(M={name:g.name,label:"Parade untuk",time:S.start});let w=r<((e=S.follow)==null?void 0:e.end)?S.follow:null;if(X(r<((l=S.previewMayor)==null?void 0:l.until)?{...S,mayor:S.previewMayor.name,mayorCrowned:!0}:S,x,m,M,r),S.weather==="rain"&&i(x),k&&n(k,r),w||M||k||A>0||g&&!g.chat&&!g.effect&&m>7.65&&m<9.7)for(let p=0;p<(A>0&&!M&&!k?34:74);p++)t(p*157%540,(x*210+p*67)%810,8,12,[T,y,j,z][p%4]);if(o.lineWidth=8,o.lineJoin="round",o.font='900 43px "Segoe UI", sans-serif',o.textAlign="center",o.textBaseline="middle",o.strokeStyle=b,w)I("Terima kasih sudah follow!",270,234,314,40,b,T,21),I(w.name+(w.count>1?" +"+(w.count-1)+" lainnya":""),270,271,292,35,z,y,21);else if(c(S),g){if(m<2.7&&g.gift)at(g,Math.max(0,m));else if(m<2.7)it(g,S.commentText||g.testComment||(g.chat?"Halo, Wali Kota!":"Aku mau jadi "+g.job+"!"),r-S.start);else if(m<6.7||g.chat&&m<7.55){let p=[""];for(let R of g.line.split(" "))(p[p.length-1]+R).length>21&&p[p.length-1]&&p.push(""),p[p.length-1]+=R+" ";let P=Math.min(23,102/p.length),U=p.length*P+24;I("",111,390,201,U),p.forEach((R,W)=>v(R.trim(),111,390+(W-(p.length-1)/2)*P,Math.min(17,P-2),b,188)),t(81,392+U/2,22,12,y),t(81,403+U/2,10,9,y)}}else{let p=r<(((u=S.idlePrompt)==null?void 0:u.until)||0)?S.idlePrompt.text:null;if(p){let P=[""];for(let W of p.split(" "))(P[P.length-1]+W).length>21&&P[P.length-1]&&P.push(""),P[P.length-1]+=W+" ";let U=Math.min(22,96/P.length),R=P.length*U+24;I("",116,390,210,R),P.forEach((W,F)=>v(W.trim(),116,390+(F-(P.length-1)/2)*U,Math.min(16.5,U-2),b,194)),t(86,392+R/2,22,12,y),t(86,403+R/2,10,9,y)}else I("Siapa warga pertama?",152,391,269,61)}g&&!g.chat&&m>=6.7&&m<(g.effect?8.48:9)&&st(g,S.count+1,m);let E=Q(g,m);E&&ft(E,g),lt(w),S.poll&&!w&&d(S.poll,r),M?I(M.label+" \u2022 "+M.name+(M.combo>1?" \xD7"+M.combo:""),270,687,441,48,j,y,23):k&&I("\u{1F386}  "+k.reason,270,687,420,44,"#144d56",T,21),A>0?I("\u{1F389} PESTA WARGA \xB7 100% DITERIMA ("+A+"d)",270,748,430,45,"#0c7d68",T,20):I("Kamu mau jadi apa?",342,748,310,47,T,b,26),s(S,r,x),a(S,r),typeof window<"u"&&window.gameReady&&window.gameReady(),requestAnimationFrame(h)}catch(r){if(typeof window>"u")throw r;window.flatGame?window.gameFailed():(f.close(),location.replace("/game#ringan"),location.reload())}};ct=a,ht=i,dt=n,ut=c,mt=d,gt=s,Mt=h;let f=window.gameStream||new EventSource("/events");f.addEventListener("message",e=>{var r;let l=JSON.parse(e.data);if(l.gameVersion&&window.gameVersion&&l.gameVersion!==window.gameVersion){f.close(),location.reload();return}nt(l.queue);let u=l.queue[1];u&&((r=l.fx)==null?void 0:r.label)==="Giliran berikutnya"&&u.name===l.fx.name&&l.now-l.fx.time<4e3&&(u.priority=!0);for(let x of l.queue)S!=null&&S.queue.some(m=>m.priority&&m.name===x.name&&m.id===x.id)&&(x.priority=!0);S=l,$=S.now-Date.now()}),h()}var ct,ht,dt,ut,mt,gt,Mt;})();
}catch(error){window.gameFailed()}
}
if(location.hash==='#ringan')startFlatGame()
else try{
 (()=>{var Yc=0,_l=1,Zc=2;var yl=1,To=2,Gn=3,sn=0,Qe=1,Wn=2,si=0,Fi=1,vl=2,Ml=3,Sl=4,Jc=5,_i=100,$c=101,Kc=102,jc=103,Qc=104,th=200,eh=201,nh=202,ih=203,to=204,eo=205,sh=206,rh=207,oh=208,ah=209,lh=210,ch=211,hh=212,uh=213,fh=214,Eo=0,Ao=1,Co=2,Oi=3,Ro=4,Io=5,Po=6,Lo=7,Do=0,dh=1,ph=2,ri=0,mh=1,gh=2,xh=3,Uo=4,_h=5,yh=6,vh=7;var bl=300,Vi=301,Hi=302,No=303,Fo=304,vr=306,no=1e3,xi=1001,io=1002,rn=1003,Mh=1004;var Mr=1005;var Tn=1006,Oo=1007;var wi=1008;var Cn=1009,wl=1010,Tl=1011,ws=1012,Bo=1013,Ti=1014,Rn=1015,Ts=1016,ko=1017,zo=1018,Es=1020,El=35902,Al=35899,Cl=1021,Rl=1022,yn=1023,gs=1026,As=1027,Vo=1028,Ho=1029,Il=1030,Go=1031;var Wo=1033,Sr=33776,br=33777,wr=33778,Tr=33779,Xo=35840,qo=35841,Yo=35842,Zo=35843,Jo=36196,$o=37492,Ko=37496,jo=37808,Qo=37809,ta=37810,ea=37811,na=37812,ia=37813,sa=37814,ra=37815,oa=37816,aa=37817,la=37818,ca=37819,ha=37820,ua=37821,fa=36492,da=36494,pa=36495,ma=36283,ga=36284,xa=36285,_a=36286;var $s=2300,so=2301,Qr=2302,hl=2400,ul=2401,fl=2402;var Sh=3200,bh=3201;var ya=0,wh=1,oi="",ke="srgb",Bi="srgb-linear",Ks="linear",de="srgb";var Ni=7680;var dl=519,Th=512,Eh=513,Ah=514,Pl=515,Ch=516,Rh=517,Ih=518,Ph=519,pl=35044,va=35048;var Ll="300 es",wn=2e3,js=2001;var ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tc=1234567,Zs=Math.PI/180,xs=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function Dl(i,t){return(i%t+t)%t}function Cu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ru(i,t,e){return i!==t?(e-i)/(t-i):0}function Js(i,t,e){return(1-e)*i+e*t}function Iu(i,t,e,n){return Js(i,t,1-Math.exp(-e*n))}function Pu(i,t=1){return t-Math.abs(Dl(i,t*2)-t)}function Lu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Du(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Uu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Nu(i,t){return i+Math.random()*(t-i)}function Fu(i){return i*(.5-Math.random())}function Ou(i){i!==void 0&&(Tc=i);let t=Tc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bu(i){return i*Zs}function ku(i){return i*xs}function zu(i){return(i&i-1)===0&&i!==0}function Vu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gu(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),f=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*f,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*f,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*f,a*c);break;case"XZX":i.set(a*f,l*g,l*u,a*c);break;case"YXY":i.set(l*u,a*f,l*g,a*c);break;case"ZYZ":i.set(l*g,l*u,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ps(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var In={DEG2RAD:Zs,RAD2DEG:xs,generateUUID:Cs,clamp:se,euclideanModulo:Dl,mapLinear:Cu,inverseLerp:Ru,lerp:Js,damp:Iu,pingpong:Pu,smoothstep:Lu,smootherstep:Du,randInt:Uu,randFloat:Nu,randFloatSpread:Fu,seededRandom:Ou,degToRad:Bu,radToDeg:ku,isPowerOfTwo:zu,ceilPowerOfTwo:Vu,floorPowerOfTwo:Hu,setQuaternionFromProperEuler:Gu,normalize:Ke,denormalize:ps},le=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3],d=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==d||c!==u||f!==g){let m=1-a,p=l*d+c*u+f*g+h*x,_=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let R=Math.sqrt(T),E=Math.atan2(R,p*_);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}let y=a*_;if(l=l*m+d*y,c=c*m+u*y,f=f*m+g*y,h=h*m+x*y,m===1-a){let R=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=R,c*=R,f*=R,h*=R}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+f*h+l*u-c*d,t[e+1]=l*g+f*d+c*h-a*u,t[e+2]=c*g+f*u+a*d-l*h,t[e+3]=f*g-a*h-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),h=a(r/2),d=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*f*h+c*u*g,this._y=c*u*h-d*f*g,this._z=c*f*g+d*u*h,this._w=c*f*h-d*u*g;break;case"YXZ":this._x=d*f*h+c*u*g,this._y=c*u*h-d*f*g,this._z=c*f*g-d*u*h,this._w=c*f*h+d*u*g;break;case"ZXY":this._x=d*f*h-c*u*g,this._y=c*u*h+d*f*g,this._z=c*f*g+d*u*h,this._w=c*f*h-d*u*g;break;case"ZYX":this._x=d*f*h-c*u*g,this._y=c*u*h+d*f*g,this._z=c*f*g-d*u*h,this._w=c*f*h+d*u*g;break;case"YZX":this._x=d*f*h+c*u*g,this._y=c*u*h+d*f*g,this._z=c*f*g-d*u*h,this._w=c*f*h-d*u*g;break;case"XZY":this._x=d*f*h-c*u*g,this._y=c*u*h-d*f*g,this._z=c*f*g+d*u*h,this._w=c*f*h+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],h=e[10],d=n+a+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(f-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-e)*f)/c,d=Math.sin(e*f)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ec.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ec.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*f,this.y=n+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ha.copy(this).projectOnVector(t),this.sub(Ha)}reflect(t){return this.sub(Ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ha=new G,Ec=new En,$t=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],h=n[7],d=n[2],u=n[5],g=n[8],x=s[0],m=s[3],p=s[6],_=s[1],T=s[4],y=s[7],R=s[2],E=s[5],L=s[8];return r[0]=o*x+a*_+l*R,r[3]=o*m+a*T+l*E,r[6]=o*p+a*y+l*L,r[1]=c*x+f*_+h*R,r[4]=c*m+f*T+h*E,r[7]=c*p+f*y+h*L,r[2]=d*x+u*_+g*R,r[5]=d*m+u*T+g*E,r[8]=d*p+u*y+g*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=f*o-a*c,d=a*l-f*r,u=c*r-o*l,g=e*h+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(s*c-f*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(f*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ga.makeScale(t,e)),this}rotate(t){return this.premultiply(Ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ga=new $t;function Ul(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lh(){let i=Qs("canvas");return i.style.display="block",i}var Ac={};function _s(i){i in Ac||(Ac[i]=!0,console.warn(i))}function Dh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cc=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wu(){let i={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?Ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _s("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _s("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bi]:{primaries:t,whitePoint:n,transfer:Ks,toXYZ:Cc,fromXYZ:Rc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Cc,fromXYZ:Rc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}var ce=Wu();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var es,ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{es===void 0&&(es=Qs("canvas")),es.width=t.width,es.height=t.height;let s=es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xu=0,ys=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wa(s[o].image)):r.push(Wa(s[o]))}else r=Wa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qu=0,Xa=new G,je=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=Tn,o=wi,a=yn,l=Cn,c=i.DEFAULT_ANISOTROPY,f=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Cs(),this.name="",this.source=new ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xa).x}get height(){return this.source.getSize(Xa).y}get depth(){return this.source.getSize(Xa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case no:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case no:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=bl;je.DEFAULT_ANISOTROPY=1;var we=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],d=l[1],u=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,y=(u+1)/2,R=(p+1)/2,E=(f+d)/4,L=(h+x)/4,N=(g+m)/4;return T>y&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=L/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=N/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=L/r,s=N/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-f)*(d-f));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-x)/_,this.z=(d-f)/_,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oo=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new je(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ys(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},tr=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ao=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Nr.subVectors(this.max,Hs),ns.subVectors(t.a,Hs),is.subVectors(t.b,Hs),ss.subVectors(t.c,Hs),hi.subVectors(is,ns),ui.subVectors(ss,is),Pi.subVectors(ns,ss);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Pi.z,Pi.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Pi.z,0,-Pi.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Pi.y,Pi.x,0];return!qa(e,ns,is,ss,Nr)||(e=[1,0,0,0,1,0,0,0,1],!qa(e,ns,is,ss,Nr))?!1:(Fr.crossVectors(hi,ui),e=[Fr.x,Fr.y,Fr.z],qa(e,ns,is,ss,Nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zn=[new G,new G,new G,new G,new G,new G,new G,new G],Mn=new G,Ur=new un,ns=new G,is=new G,ss=new G,hi=new G,ui=new G,Pi=new G,Hs=new G,Nr=new G,Fr=new G,Li=new G;function qa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Li.fromArray(i,r);let a=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=t.dot(Li),c=e.dot(Li),f=n.dot(Li);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var Yu=new un,Gs=new G,Ya=new G,Hn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(Ya)),this.expandByPoint(Gs.copy(t.center).sub(Ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jn=new G,Za=new G,Or=new G,fi=new G,Ja=new G,Br=new G,$a=new G,lo=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Za.copy(t).add(e).multiplyScalar(.5),Or.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(Za);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Or),a=fi.dot(this.direction),l=-fi.dot(Or),c=fi.lengthSq(),f=Math.abs(1-o*o),h,d,u,g;if(f>0)if(h=o*l-a,d=o*a-l,g=r*f,h>=0)if(d>=-g)if(d<=g){let x=1/f;h*=x,d*=x,u=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),u=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),u=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Za).addScaledVector(Or,d),u}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){Ja.subVectors(e,t),Br.subVectors(n,t),$a.crossVectors(Ja,Br);let o=this.direction.dot($a),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,t);let l=a*this.direction.dot(Br.crossVectors(fi,Br));if(l<0)return null;let c=a*this.direction.dot(Ja.cross(fi));if(c<0||l+c>o)return null;let f=-a*fi.dot($a);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,o,a,l,c,f,h,d,u,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,h,d,u,g,x,m)}set(t,e,n,s,r,o,a,l,c,f,h,d,u,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=d,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),o=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*f,u=o*h,g=a*f,x=a*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=u+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*f,u=l*h,g=c*f,x=c*h;e[0]=d+x*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=u*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*f,u=l*h,g=c*f,x=c*h;e[0]=d-x*a,e[4]=-o*h,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*f,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*f,u=o*h,g=a*f,x=a*h;e[0]=l*f,e[4]=g*c-u,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*f,e[4]=x-d*h,e[8]=g*h+u,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=u*h+g,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=d*h+x,e[5]=o*f,e[9]=u*h-g,e[2]=g*h-u,e[6]=a*f,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zu,t,Ju)}lookAt(t,e,n){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),di.crossVectors(n,cn),di.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),di.crossVectors(n,cn)),di.normalize(),kr.crossVectors(cn,di),s[0]=di.x,s[4]=kr.x,s[8]=cn.x,s[1]=di.y,s[5]=kr.y,s[9]=cn.y,s[2]=di.z,s[6]=kr.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],h=n[5],d=n[9],u=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],T=n[7],y=n[11],R=n[15],E=s[0],L=s[4],N=s[8],w=s[12],S=s[1],D=s[5],M=s[9],I=s[13],F=s[2],Z=s[6],B=s[10],Q=s[14],W=s[3],ot=s[7],at=s[11],vt=s[15];return r[0]=o*E+a*S+l*F+c*W,r[4]=o*L+a*D+l*Z+c*ot,r[8]=o*N+a*M+l*B+c*at,r[12]=o*w+a*I+l*Q+c*vt,r[1]=f*E+h*S+d*F+u*W,r[5]=f*L+h*D+d*Z+u*ot,r[9]=f*N+h*M+d*B+u*at,r[13]=f*w+h*I+d*Q+u*vt,r[2]=g*E+x*S+m*F+p*W,r[6]=g*L+x*D+m*Z+p*ot,r[10]=g*N+x*M+m*B+p*at,r[14]=g*w+x*I+m*Q+p*vt,r[3]=_*E+T*S+y*F+R*W,r[7]=_*L+T*D+y*Z+R*ot,r[11]=_*N+T*M+y*B+R*at,r[15]=_*w+T*I+y*Q+R*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],h=t[6],d=t[10],u=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*u-n*l*u)+x*(+e*l*u-e*c*d+r*o*d-s*o*u+s*c*f-r*l*f)+m*(+e*c*h-e*a*u-r*o*h+n*o*u+r*a*f-n*c*f)+p*(-s*a*f-e*l*h+e*a*d+s*o*h-n*o*d+n*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=t[9],d=t[10],u=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=h*m*c-x*d*c+x*l*u-a*m*u-h*l*p+a*d*p,T=g*d*c-f*m*c-g*l*u+o*m*u+f*l*p-o*d*p,y=f*x*c-g*h*c+g*a*u-o*x*u-f*a*p+o*h*p,R=g*h*l-f*x*l-g*a*d+o*x*d+f*a*m-o*h*m,E=e*_+n*T+s*y+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/E;return t[0]=_*L,t[1]=(x*d*r-h*m*r-x*s*u+n*m*u+h*s*p-n*d*p)*L,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*L,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*u-n*l*u)*L,t[4]=T*L,t[5]=(f*m*r-g*d*r+g*s*u-e*m*u-f*s*p+e*d*p)*L,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*L,t[7]=(o*d*r-f*l*r+f*s*c-e*d*c-o*s*u+e*l*u)*L,t[8]=y*L,t[9]=(g*h*r-f*x*r-g*n*u+e*x*u+f*n*p-e*h*p)*L,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*L,t[11]=(f*a*r-o*h*r-f*n*c+e*h*c+o*n*u-e*a*u)*L,t[12]=R*L,t[13]=(f*x*s-g*h*s+g*n*d-e*x*d-f*n*m+e*h*m)*L,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*L,t[15]=(o*h*s-f*a*s+f*n*l-e*h*l-o*n*d+e*a*d)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,h=a+a,d=r*c,u=r*f,g=r*h,x=o*f,m=o*h,p=a*h,_=l*c,T=l*f,y=l*h,R=n.x,E=n.y,L=n.z;return s[0]=(1-(x+p))*R,s[1]=(u+y)*R,s[2]=(g-T)*R,s[3]=0,s[4]=(u-y)*E,s[5]=(1-(d+p))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(g+T)*L,s[9]=(m-_)*L,s[10]=(1-(d+x))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),a=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Sn.copy(this);let c=1/r,f=1/o,h=1/a;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=f,Sn.elements[5]*=f,Sn.elements[6]*=f,Sn.elements[8]*=h,Sn.elements[9]*=h,Sn.elements[10]*=h,e.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=wn,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===wn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===js)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=wn,l=!1){let c=this.elements,f=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===wn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===js)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rs=new G,Sn=new ge,Zu=new G(0,0,0),Ju=new G(1,1,1),di=new G,kr=new G,cn=new G,Ic=new ge,Pc=new En,xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ic.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ic,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$u=0,Lc=new G,os=new En,$n=new ge,zr=new G,Ws=new G,Ku=new G,ju=new En,Dc=new G(1,0,0),Uc=new G(0,1,0),Nc=new G(0,0,1),Fc={type:"added"},Qu={type:"removed"},as={type:"childadded",child:null},Ka={type:"childremoved",child:null},Pe=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new xn,n=new En,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new $t}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(Dc,t)}rotateY(t){return this.rotateOnAxis(Uc,t)}rotateZ(t){return this.rotateOnAxis(Nc,t)}translateOnAxis(t,e){return Lc.copy(t).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dc,t)}translateY(t){return this.translateOnAxis(Uc,t)}translateZ(t){return this.translateOnAxis(Nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Ws,zr,this.up):$n.lookAt(zr,Ws,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),os.setFromRotationMatrix($n),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fc),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qu),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fc),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,Ku),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,ju,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),h=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Pe.DEFAULT_UP=new G(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new G,Kn=new G,ja=new G,jn=new G,ls=new G,cs=new G,Oc=new G,Qa=new G,tl=new G,el=new G,nl=new we,il=new we,sl=new we,gi=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Kn.subVectors(n,e),ja.subVectors(t,e);let o=bn.dot(bn),a=bn.dot(Kn),l=bn.dot(ja),c=Kn.dot(Kn),f=Kn.dot(ja),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(c*l-a*f)*d,g=(o*f-a*l)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(o,jn.y),l.addScaledVector(a,jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return nl.setScalar(0),il.setScalar(0),sl.setScalar(0),nl.fromBufferAttribute(t,e),il.fromBufferAttribute(t,n),sl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(nl,r.x),o.addScaledVector(il,r.y),o.addScaledVector(sl,r.z),o}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Kn.subVectors(t,e),bn.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),bn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ls.subVectors(s,n),cs.subVectors(r,n),Qa.subVectors(t,n);let l=ls.dot(Qa),c=cs.dot(Qa);if(l<=0&&c<=0)return e.copy(n);tl.subVectors(t,s);let f=ls.dot(tl),h=cs.dot(tl);if(f>=0&&h<=f)return e.copy(s);let d=l*h-f*c;if(d<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(ls,o);el.subVectors(t,r);let u=ls.dot(el),g=cs.dot(el);if(g>=0&&u<=g)return e.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(cs,a);let m=f*g-u*h;if(m<=0&&h-f>=0&&u-g>=0)return Oc.subVectors(r,s),a=(h-f)/(h-f+(u-g)),e.copy(s).addScaledVector(Oc,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(ls,o).addScaledVector(cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function rl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=Dl(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=rl(o,r,t+1/3),this.g=rl(o,r,t),this.b=rl(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=Uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ce.workingToColorSpace(Ve.copy(this),t),Math.round(se(Ve.r*255,0,255))*65536+Math.round(se(Ve.g*255,0,255))*256+Math.round(se(Ve.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=ke){ce.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(Vr);let n=Js(pi.h,Vr.h,e),s=Js(pi.s,Vr.s,e),r=Js(pi.l,Vr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Wt;Wt.NAMES=Uh;var tf=0,ei=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=Fi,this.side=sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=eo,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(n.blending=this.blending),this.side!==sn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==to&&(n.blendSrc=this.blendSrc),this.blendDst!==eo&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yi=class extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new G,Hr=new le,ef=0,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ef++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ps(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array),r=Ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pl&&(t.usage=this.usage),t}};var nr=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ir=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},nf=0,gn=new ge,ol=new Pe,hs=new G,hn=new un,Xs=new un,Fe=new G,_n=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ul(t)?ir:nr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return ol.lookAt(t),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(hn.min,Xs.min),hn.expandByPoint(Fe),Fe.addVectors(hn.max,Xs.max),hn.expandByPoint(Fe)):(hn.expandByPoint(Xs.min),hn.expandByPoint(Xs.max))}hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Fe.fromBufferAttribute(a,c),l&&(hs.fromBufferAttribute(t,c),Fe.add(hs)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new G,l[N]=new G;let c=new G,f=new G,h=new G,d=new le,u=new le,g=new le,x=new G,m=new G;function p(N,w,S){c.fromBufferAttribute(n,N),f.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),d.fromBufferAttribute(r,N),u.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),f.sub(c),h.sub(c),u.sub(d),g.sub(d);let D=1/(u.x*g.y-g.x*u.y);isFinite(D)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(h,-u.y).multiplyScalar(D),m.copy(h).multiplyScalar(u.x).addScaledVector(f,-g.x).multiplyScalar(D),a[N].add(x),a[w].add(x),a[S].add(x),l[N].add(m),l[w].add(m),l[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let N=0,w=_.length;N<w;++N){let S=_[N],D=S.start,M=S.count;for(let I=D,F=D+M;I<F;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let T=new G,y=new G,R=new G,E=new G;function L(N){R.fromBufferAttribute(s,N),E.copy(R);let w=a[N];T.copy(w),T.sub(R.multiplyScalar(R.dot(w))).normalize(),y.crossVectors(E,w);let D=y.dot(l[N])<0?-1:1;o.setXYZW(N,T.x,T.y,T.z,D)}for(let N=0,w=_.length;N<w;++N){let S=_[N],D=S.start,M=S.count;for(let I=D,F=D+M;I<F;I+=3)L(t.getX(I+0)),L(t.getX(I+1)),L(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,f=new G,h=new G;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,h=a.normalized,d=new c.constructor(l.length*f),u=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*f;for(let p=0;p<f;p++)d[g++]=c[u++]}return new nn(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){let d=c[f],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,d=c.length;h<d;h++){let u=c[h];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let d=0,u=h.length;d<u;d++)f.push(h[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bc=new ge,Di=new lo,Gr=new Hn,kc=new G,Wr=new G,Xr=new G,qr=new G,al=new G,Yr=new G,zc=new G,Zr=new G,Le=class extends Pe{constructor(t=new _n,e=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],h=r[l];f!==0&&(al.fromBufferAttribute(h,t),o?Yr.addScaledVector(al,f):Yr.addScaledVector(al.sub(e),f))}e.add(Yr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Gr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Gr,kc)===null||Di.origin.distanceToSquared(kc)>(t.far-t.near)**2))&&(Bc.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,u.start),T=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,R=T;y<R;y+=3){let E=a.getX(y),L=a.getX(y+1),N=a.getX(y+2);s=Jr(this,p,t,n,c,f,h,E,L,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),T=a.getX(m+1),y=a.getX(m+2);s=Jr(this,o,t,n,c,f,h,_,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,u.start),T=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,R=T;y<R;y+=3){let E=y,L=y+1,N=y+2;s=Jr(this,p,t,n,c,f,h,E,L,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let _=m,T=m+1,y=m+2;s=Jr(this,o,t,n,c,f,h,_,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function sf(i,t,e,n,s,r,o,a){let l;if(t.side===Qe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===sn,a),l===null)return null;Zr.copy(a),Zr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Zr);return c<e.near||c>e.far?null:{distance:c,point:Zr.clone(),object:i}}function Jr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Wr),i.getVertexPosition(l,Xr),i.getVertexPosition(c,qr);let f=sf(i,t,e,n,Wr,Xr,qr,zc);if(f){let h=new G;gi.getBarycoord(zc,Wr,Xr,qr,h),s&&(f.uv=gi.getInterpolatedAttribute(s,a,l,c,h,new le)),r&&(f.uv1=gi.getInterpolatedAttribute(r,a,l,c,h,new le)),o&&(f.normal=gi.getInterpolatedAttribute(o,a,l,c,h,new G),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};gi.getNormal(Wr,Xr,qr,d.normal),f.face=d,f.barycoord=h}return f}var ni=class i extends _n{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],h=[],d=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(h,2));function g(x,m,p,_,T,y,R,E,L,N,w){let S=y/L,D=R/N,M=y/2,I=R/2,F=E/2,Z=L+1,B=N+1,Q=0,W=0,ot=new G;for(let at=0;at<B;at++){let vt=at*D-I;for(let Ft=0;Ft<Z;Ft++){let zt=Ft*S-M;ot[x]=zt*_,ot[m]=vt*T,ot[p]=F,c.push(ot.x,ot.y,ot.z),ot[x]=0,ot[m]=0,ot[p]=E>0?1:-1,f.push(ot.x,ot.y,ot.z),h.push(Ft/L),h.push(1-at/N),Q+=1}}for(let at=0;at<N;at++)for(let vt=0;vt<L;vt++){let Ft=d+vt+Z*at,zt=d+vt+Z*(at+1),jt=d+(vt+1)+Z*(at+1),qt=d+(vt+1)+Z*at;l.push(Ft,zt,qt),l.push(zt,jt,qt),W+=6}a.addGroup(u,W,w),u+=W,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){let t={};for(let e=0;e<i.length;e++){let n=Gi(i[e]);for(let s in n)t[s]=n[s]}return t}function rf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Nh={clone:Gi,merge:Ge},of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=of,this.fragmentShader=af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},sr=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new G,Vc=new le,Hc=new le,He=class extends sr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Vc,Hc),e.subVectors(Hc,Vc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},us=-90,fs=1,co=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(us,fs,t,e);s.layers=this.layers,this.add(s);let r=new He(us,fs,t,e);r.layers=this.layers,this.add(r);let o=new He(us,fs,t,e);o.layers=this.layers,this.add(o);let a=new He(us,fs,t,e);a.layers=this.layers,this.add(a);let l=new He(us,fs,t,e);l.layers=this.layers,this.add(l);let c=new He(us,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(h,d,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},rr=class extends je{constructor(t=[],e=Vi,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ho=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new rr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ni(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:si});r.uniforms.tEquirect.value=e;let o=new Le(s,r),a=e.minFilter;return e.minFilter===wi&&(e.minFilter=Tn),new co(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},zn=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},lf={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=f.position.distanceTo(h.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var or=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ar=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var uo=class extends je{constructor(t=null,e=1,n=1,s,r,o,a,l,c=rn,f=rn,h,d){super(null,o,a,l,c,f,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ds=new ge,Gc=new ge,$r=[],Wc=new un,cf=new ge,qs=new Le,Ys=new Hn,ki=class extends Le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Wc.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(Wc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Ys.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),Gc.multiplyMatrices(n,ds),qs.matrixWorld=Gc,qs.raycast(t,$r);for(let o=0,a=$r.length;o<a;o++){let l=$r[o];l.instanceId=r,l.object=this,e.push(l)}$r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(s*this.count),s,this.count,Vo,Rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ll=new G,hf=new G,uf=new $t,kn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ll.subVectors(n,e).cross(hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ll),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||uf.getNormalMatrix(t),s=this.coplanarPoint(ll).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new Hn,ff=new le(.5,.5),Kr=new G,vi=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,o=new kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],h=r[5],d=r[6],u=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],T=r[13],y=r[14],R=r[15];if(s[0].setComponents(c-o,u-f,p-g,R-_).normalize(),s[1].setComponents(c+o,u+f,p+g,R+_).normalize(),s[2].setComponents(c+a,u+h,p+x,R+T).normalize(),s[3].setComponents(c-a,u-h,p-x,R-T).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,u-d,p-m,R-y).normalize();else if(s[4].setComponents(c-l,u-d,p-m,R-y).normalize(),e===wn)s[5].setComponents(c+l,u+d,p+m,R+y).normalize();else if(e===js)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){Ui.center.set(0,0,0);let e=ff.distanceTo(t.center);return Ui.radius=.7071067811865476+e,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Kr.x=s.normal.x>0?t.max.x:t.min.x,Kr.y=s.normal.y>0?t.max.y:t.min.y,Kr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ms=class extends je{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cr=class extends je{constructor(t,e,n=Ti,s,r,o,a=rn,l=rn,c,f=gs,h=1){if(f!==gs&&f!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},hr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ur=class i extends _n{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new G,f=new le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let u=n+h/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ss=class i extends _n{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],d=[],u=[],g=0,x=[],m=n/2,p=0;_(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(u,2));function _(){let y=new G,R=new G,E=0,L=(e-t)/n;for(let N=0;N<=r;N++){let w=[],S=N/r,D=S*(e-t)+t;for(let M=0;M<=s;M++){let I=M/s,F=I*l+a,Z=Math.sin(F),B=Math.cos(F);R.x=D*Z,R.y=-S*n+m,R.z=D*B,h.push(R.x,R.y,R.z),y.set(Z,L,B).normalize(),d.push(y.x,y.y,y.z),u.push(I,1-S),w.push(g++)}x.push(w)}for(let N=0;N<s;N++)for(let w=0;w<r;w++){let S=x[w][N],D=x[w+1][N],M=x[w+1][N+1],I=x[w][N+1];(t>0||w!==0)&&(f.push(S,D,I),E+=3),(e>0||w!==r-1)&&(f.push(D,M,I),E+=3)}c.addGroup(p,E,0),p+=E}function T(y){let R=g,E=new le,L=new G,N=0,w=y===!0?t:e,S=y===!0?1:-1;for(let M=1;M<=s;M++)h.push(0,m*S,0),d.push(0,S,0),u.push(.5,.5),g++;let D=g;for(let M=0;M<=s;M++){let F=M/s*l+a,Z=Math.cos(F),B=Math.sin(F);L.x=w*B,L.y=m*S,L.z=w*Z,h.push(L.x,L.y,L.z),d.push(0,S,0),E.x=Z*.5+.5,E.y=B*.5*S+.5,u.push(E.x,E.y),g++}for(let M=0;M<s;M++){let I=R+M,F=D+M;y===!0?f.push(F,F+1,I):f.push(F+1,F,I),N+=3}c.addGroup(p,N,y===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fr=class i extends Ss{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ii=class i extends _n{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,h=t/a,d=e/l,u=[],g=[],x=[],m=[];for(let p=0;p<f;p++){let _=p*d-o;for(let T=0;T<c;T++){let y=T*h-r;g.push(y,-_,0),x.push(0,0,1),m.push(T/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let T=_+c*p,y=_+c*(p+1),R=_+1+c*(p+1),E=_+1+c*p;u.push(T,y,E),u.push(y,R,E)}this.setIndex(u),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var dr=class i extends _n{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],h=new G,d=new G,u=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],T=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){let E=R/e;h.x=-t*Math.cos(s+E*r)*Math.sin(o+T*a),h.y=t*Math.cos(o+T*a),h.z=t*Math.sin(s+E*r)*Math.sin(o+T*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(E+y,1-T),_.push(c++)}f.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let T=f[p][_+1],y=f[p][_],R=f[p+1][_],E=f[p+1][_+1];(p!==0||o>0)&&u.push(T,y,E),(p!==n-1||l<Math.PI)&&u.push(y,R,E)}this.setIndex(u),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pr=class i extends _n{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],f=new G,h=new G,d=new G;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let x=g/s*r,m=u/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),d.subVectors(h,f).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let x=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,_=(s+1)*u+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var mr=class extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Mi=class extends ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fo=class extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},po=class extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function jr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function df(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mo=class extends zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hl,endingEnd:hl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ul:r=t,a=2*e-n;break;case fl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ul:o=t,l=2*n-e;break;case fl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,T=(-1-u)*m+(1.5+u)*x+.5*g,y=u*m-u*x;for(let R=0;R!==a;++R)r[R]=p*o[f+R]+_*o[c+R]+T*o[l+R]+y*o[h+R];return r}},go=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),h=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*f;return r}},xo=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jr(e,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jr(t.times,Array),values:jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $s:e=this.InterpolantFactoryMethodDiscrete;break;case so:e=this.InterpolantFactoryMethodLinear;break;case Qr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return Qr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&df(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,u=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[d+g]||x!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=so;var Si=class extends fn{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=$s;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};_o.prototype.ValueTypeName="color";var yo=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="number";var vo=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)En.slerpFlat(r,0,o,c-a,o,c,l);return r}},gr=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends fn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=$s;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Mo.prototype.ValueTypeName="vector";var So=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=c.length;h<d;h+=2){let u=c[h],g=c[h+1];if(u.global&&(u.lastIndex=0),u.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Fh=new So,bo=class{constructor(t){this.manager=t!==void 0?t:Fh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},_r=class extends xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cl=new ge,Xc=new G,qc=new G,ml=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vi,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xc),qc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qc),e.updateMatrixWorld(),cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var yr=class extends sr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gl=class extends ml{constructor(){super(new yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new gl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wo=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Fl="\\[\\]\\.:\\/",pf=new RegExp("["+Fl+"]","g"),Ol="[^"+Fl+"]",mf="[^"+Fl.replace("\\.","")+"]",gf=/((?:WC+[\/:])*)/.source.replace("WC",Ol),xf=/(WCOD+)?/.source.replace("WCOD",mf),_f=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),vf=new RegExp("^"+gf+xf+_f+yf+"$"),Mf=["material","materials","bones","map"],xl=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pf,"")}static parseTrackName(t){let e=vf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=xl;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Eg=new Float32Array(1);function Bl(i,t,e,n){let s=Sf(n);switch(e){case Cl:return i*t;case Vo:return i*t/s.components*s.byteLength;case Ho:return i*t/s.components*s.byteLength;case Il:return i*t*2/s.components*s.byteLength;case Go:return i*t*2/s.components*s.byteLength;case Rl:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case Wo:return i*t*4/s.components*s.byteLength;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:case Zo:return Math.max(i,16)*Math.max(t,8)/4;case Xo:case Yo:return Math.max(i,8)*Math.max(t,8)/2;case Jo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ta:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ea:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case na:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ia:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ra:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case oa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case la:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ca:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ha:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ua:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fa:case da:case pa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ma:case ga:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xa:case _a:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sf(i){switch(i){case Cn:case wl:return{byteLength:1,components:1};case ws:case Tl:case Ts:return{byteLength:2,components:1};case ko:case zo:return{byteLength:2,components:4};case Ti:case Bo:case Rn:return{byteLength:4,components:1};case El:case Al:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ou(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wf(i){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,f),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let f=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,f);else{h.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<h.length;u++){let g=h[d],x=h[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let u=0,g=h.length;u<g;u++){let x=h[u];i.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ef=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,If=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Df=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Of=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Bf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,kf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Jf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$f=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,td=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",nd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,id=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,sd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ad=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ld=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,md=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,xd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,_d=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Md=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,bd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Td=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ed=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ad=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Id=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ud=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Od=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$d=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,cp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,up=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,_p=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Pp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Dp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Np=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Op=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,kp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Gp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Xp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$p=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Qp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,em=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,im=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:Tf,alphahash_pars_fragment:Ef,alphamap_fragment:Af,alphamap_pars_fragment:Cf,alphatest_fragment:Rf,alphatest_pars_fragment:If,aomap_fragment:Pf,aomap_pars_fragment:Lf,batching_pars_vertex:Df,batching_vertex:Uf,begin_vertex:Nf,beginnormal_vertex:Ff,bsdfs:Of,iridescence_fragment:Bf,bumpmap_pars_fragment:kf,clipping_planes_fragment:zf,clipping_planes_pars_fragment:Vf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Gf,color_fragment:Wf,color_pars_fragment:Xf,color_pars_vertex:qf,color_vertex:Yf,common:Zf,cube_uv_reflection_fragment:Jf,defaultnormal_vertex:$f,displacementmap_pars_vertex:Kf,displacementmap_vertex:jf,emissivemap_fragment:Qf,emissivemap_pars_fragment:td,colorspace_fragment:ed,colorspace_pars_fragment:nd,envmap_fragment:id,envmap_common_pars_fragment:sd,envmap_pars_fragment:rd,envmap_pars_vertex:od,envmap_physical_pars_fragment:xd,envmap_vertex:ad,fog_vertex:ld,fog_pars_vertex:cd,fog_fragment:hd,fog_pars_fragment:ud,gradientmap_pars_fragment:fd,lightmap_pars_fragment:dd,lights_lambert_fragment:pd,lights_lambert_pars_fragment:md,lights_pars_begin:gd,lights_toon_fragment:_d,lights_toon_pars_fragment:yd,lights_phong_fragment:vd,lights_phong_pars_fragment:Md,lights_physical_fragment:Sd,lights_physical_pars_fragment:bd,lights_fragment_begin:wd,lights_fragment_maps:Td,lights_fragment_end:Ed,logdepthbuf_fragment:Ad,logdepthbuf_pars_fragment:Cd,logdepthbuf_pars_vertex:Rd,logdepthbuf_vertex:Id,map_fragment:Pd,map_pars_fragment:Ld,map_particle_fragment:Dd,map_particle_pars_fragment:Ud,metalnessmap_fragment:Nd,metalnessmap_pars_fragment:Fd,morphinstance_vertex:Od,morphcolor_vertex:Bd,morphnormal_vertex:kd,morphtarget_pars_vertex:zd,morphtarget_vertex:Vd,normal_fragment_begin:Hd,normal_fragment_maps:Gd,normal_pars_fragment:Wd,normal_pars_vertex:Xd,normal_vertex:qd,normalmap_pars_fragment:Yd,clearcoat_normal_fragment_begin:Zd,clearcoat_normal_fragment_maps:Jd,clearcoat_pars_fragment:$d,iridescence_pars_fragment:Kd,opaque_fragment:jd,packing:Qd,premultiplied_alpha_fragment:tp,project_vertex:ep,dithering_fragment:np,dithering_pars_fragment:ip,roughnessmap_fragment:sp,roughnessmap_pars_fragment:rp,shadowmap_pars_fragment:op,shadowmap_pars_vertex:ap,shadowmap_vertex:lp,shadowmask_pars_fragment:cp,skinbase_vertex:hp,skinning_pars_vertex:up,skinning_vertex:fp,skinnormal_vertex:dp,specularmap_fragment:pp,specularmap_pars_fragment:mp,tonemapping_fragment:gp,tonemapping_pars_fragment:xp,transmission_fragment:_p,transmission_pars_fragment:yp,uv_pars_fragment:vp,uv_pars_vertex:Mp,uv_vertex:Sp,worldpos_vertex:bp,background_vert:wp,background_frag:Tp,backgroundCube_vert:Ep,backgroundCube_frag:Ap,cube_vert:Cp,cube_frag:Rp,depth_vert:Ip,depth_frag:Pp,distanceRGBA_vert:Lp,distanceRGBA_frag:Dp,equirect_vert:Up,equirect_frag:Np,linedashed_vert:Fp,linedashed_frag:Op,meshbasic_vert:Bp,meshbasic_frag:kp,meshlambert_vert:zp,meshlambert_frag:Vp,meshmatcap_vert:Hp,meshmatcap_frag:Gp,meshnormal_vert:Wp,meshnormal_frag:Xp,meshphong_vert:qp,meshphong_frag:Yp,meshphysical_vert:Zp,meshphysical_frag:Jp,meshtoon_vert:$p,meshtoon_frag:Kp,points_vert:jp,points_frag:Qp,shadow_vert:tm,shadow_frag:em,sprite_vert:nm,sprite_frag:im},Mt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Xn={basic:{uniforms:Ge([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ge([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ge([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ge([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ge([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ge([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ge([Mt.points,Mt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ge([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ge([Mt.common,Mt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ge([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ge([Mt.sprite,Mt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Ge([Mt.common,Mt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Ge([Mt.lights,Mt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Xn.physical={uniforms:Ge([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Ma={r:0,b:0,g:0},Wi=new xn,sm=new ge;function rm(i,t,e,n,s,r,o){let a=new Wt(0),l=r===!0?0:1,c,f,h=null,d=0,u=null;function g(T){let y=T.isScene===!0?T.background:null;return y&&y.isTexture&&(y=(T.backgroundBlurriness>0?e:t).get(y)),y}function x(T){let y=!1,R=g(T);R===null?p(a,l):R&&R.isColor&&(p(R,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,y){let R=g(y);R&&(R.isCubeTexture||R.mapping===vr)?(f===void 0&&(f=new Le(new ni(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Gi(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,L,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Wi.copy(y.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),f.material.uniforms.envMap.value=R,f.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(sm.makeRotationFromEuler(Wi)),f.material.toneMapped=ce.getTransfer(R.colorSpace)!==de,(h!==R||d!==R.version||u!==i.toneMapping)&&(f.material.needsUpdate=!0,h=R,d=R.version,u=i.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Le(new ii(2,2),new An({name:"BackgroundMaterial",uniforms:Gi(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ce.getTransfer(R.colorSpace)!==de,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||d!==R.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=R,d=R.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,y){T.getRGB(Ma,Nl(i)),n.buffers.color.setClear(Ma.r,Ma.g,Ma.b,y,o)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(a,l)},render:x,addToRenderList:m,dispose:_}}function om(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,D,M,I,F){let Z=!1,B=h(I,M,D);r!==B&&(r=B,c(r.object)),Z=u(S,I,M,F),Z&&g(S,I,M,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(S,D,M,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function f(S){return i.deleteVertexArray(S)}function h(S,D,M){let I=M.wireframe===!0,F=n[S.id];F===void 0&&(F={},n[S.id]=F);let Z=F[D.id];Z===void 0&&(Z={},F[D.id]=Z);let B=Z[I];return B===void 0&&(B=d(l()),Z[I]=B),B}function d(S){let D=[],M=[],I=[];for(let F=0;F<e;F++)D[F]=0,M[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:M,attributeDivisors:I,object:S,attributes:{},index:null}}function u(S,D,M,I){let F=r.attributes,Z=D.attributes,B=0,Q=M.getAttributes();for(let W in Q)if(Q[W].location>=0){let at=F[W],vt=Z[W];if(vt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),at===void 0||at.attribute!==vt||vt&&at.data!==vt.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function g(S,D,M,I){let F={},Z=D.attributes,B=0,Q=M.getAttributes();for(let W in Q)if(Q[W].location>=0){let at=Z[W];at===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(at=S.instanceColor));let vt={};vt.attribute=at,at&&at.data&&(vt.data=at.data),F[W]=vt,B++}r.attributes=F,r.attributesNum=B,r.index=I}function x(){let S=r.newAttributes;for(let D=0,M=S.length;D<M;D++)S[D]=0}function m(S){p(S,0)}function p(S,D){let M=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;M[S]=1,I[S]===0&&(i.enableVertexAttribArray(S),I[S]=1),F[S]!==D&&(i.vertexAttribDivisor(S,D),F[S]=D)}function _(){let S=r.newAttributes,D=r.enabledAttributes;for(let M=0,I=D.length;M<I;M++)D[M]!==S[M]&&(i.disableVertexAttribArray(M),D[M]=0)}function T(S,D,M,I,F,Z,B){B===!0?i.vertexAttribIPointer(S,D,M,F,Z):i.vertexAttribPointer(S,D,M,I,F,Z)}function y(S,D,M,I){x();let F=I.attributes,Z=M.getAttributes(),B=D.defaultAttributeValues;for(let Q in Z){let W=Z[Q];if(W.location>=0){let ot=F[Q];if(ot===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor)),ot!==void 0){let at=ot.normalized,vt=ot.itemSize,Ft=t.get(ot);if(Ft===void 0)continue;let zt=Ft.buffer,jt=Ft.type,qt=Ft.bytesPerElement,et=jt===i.INT||jt===i.UNSIGNED_INT||ot.gpuType===Bo;if(ot.isInterleavedBufferAttribute){let st=ot.data,Et=st.stride,Bt=ot.offset;if(st.isInstancedInterleavedBuffer){for(let U=0;U<W.locationSize;U++)p(W.location+U,st.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let U=0;U<W.locationSize;U++)m(W.location+U);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let U=0;U<W.locationSize;U++)T(W.location+U,vt/W.locationSize,jt,at,Et*qt,(Bt+vt/W.locationSize*U)*qt,et)}else{if(ot.isInstancedBufferAttribute){for(let st=0;st<W.locationSize;st++)p(W.location+st,ot.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let st=0;st<W.locationSize;st++)m(W.location+st);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let st=0;st<W.locationSize;st++)T(W.location+st,vt/W.locationSize,jt,at,vt*qt,vt/W.locationSize*st*qt,et)}}else if(B!==void 0){let at=B[Q];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(W.location,at);break;case 3:i.vertexAttrib3fv(W.location,at);break;case 4:i.vertexAttrib4fv(W.location,at);break;default:i.vertexAttrib1fv(W.location,at)}}}}_()}function R(){N();for(let S in n){let D=n[S];for(let M in D){let I=D[M];for(let F in I)f(I[F].object),delete I[F];delete D[M]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;let D=n[S.id];for(let M in D){let I=D[M];for(let F in I)f(I[F].object),delete I[F];delete D[M]}delete n[S.id]}function L(S){for(let D in n){let M=n[D];if(M[S.id]===void 0)continue;let I=M[S.id];for(let F in I)f(I[F].object),delete I[F];delete M[S.id]}}function N(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function am(i,t,e){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),e.update(f,n,1)}function o(c,f,h){h!==0&&(i.drawArraysInstanced(n,c,f,h),e.update(f,n,h))}function a(c,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,h);let u=0;for(let g=0;g<h;g++)u+=f[g];e.update(u,n,1)}function l(c,f,h,d){if(h===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],f[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,f,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=f[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function lm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==yn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let N=L===Ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Cn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Rn&&!N)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:R,maxSamples:E}}function cm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new kn,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||s;return s=d,n=h.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=f(h,d,0)},this.setState=function(h,d,u){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{let _=r?0:n,T=_*4,y=p.clippingState||null;l.value=y,y=f(g,d,T,u);for(let R=0;R!==T;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,d,u,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=u+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,y=u;T!==x;++T,y+=4)o.copy(h[T]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function hm(i){let t=new WeakMap;function e(o,a){return a===No?o.mapping=Vi:a===Fo&&(o.mapping=Hi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===No||a===Fo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ho(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Is=4,Oh=[.125,.215,.35,.446,.526,.582],Yi=20,kl=new yr,Bh=new Wt,zl=null,Vl=0,Hl=0,Gl=!1,qi=(1+Math.sqrt(5))/2,Rs=1/qi,kh=[new G(-qi,Rs,0),new G(qi,Rs,0),new G(-Rs,0,qi),new G(Rs,0,qi),new G(0,qi,-Rs),new G(0,qi,Rs),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],um=new G,wa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=um}=r;zl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zl,Vl,Hl),this._renderer.xr.enabled=Gl,t.scissorTest=!1,Sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vi||t.mapping===Hi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Ts,format:yn,colorSpace:Bi,depthBuffer:!1},s=zh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fm(r)),this._blurMaterial=dm(r,t,e)}return s}_compileMaterial(t){let e=new Le(this._lodPlanes[0],t);this._renderer.compile(e,kl)}_sceneToCubeUV(t,e,n,s,r){let l=new He(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Bh),h.toneMapping=ri,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new yi({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),m=new Le(new ni,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(Bh),p=!0);for(let T=0;T<6;T++){let y=T%3;y===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[T],r.y,r.z)):y===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[T]));let R=this._cubeSize;Sa(s,y*R,T>2?R:0,R,R),h.setRenderTarget(s),p&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Vi||t.mapping===Hi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Sa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,kl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kh[(s-r-1)%kh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new Le(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Yi-1),x=r/g,m=isFinite(r)?1+Math.floor(f*x):Yi;m>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);let p=[],_=0;for(let L=0;L<Yi;++L){let N=L/x,w=Math.exp(-N*N/2);p.push(w),L===0?_+=w:L<m&&(_+=2*w)}for(let L=0;L<p.length;L++)p[L]=p[L]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;let y=this._sizeLods[s],R=3*y*(s>T-Is?s-T+Is:0),E=4*(this._cubeSize-y);Sa(e,R,E,3*y,2*y),l.setRenderTarget(e),l.render(h,kl)}};function fm(i){let t=[],e=[],n=[],s=i,r=i-Is+1+Oh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Is?l=Oh[o-i+Is-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),f=-c,h=1+c,d=[f,f,h,f,h,h,f,f,h,h,f,h],u=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*u),T=new Float32Array(m*g*u),y=new Float32Array(p*g*u);for(let E=0;E<u;E++){let L=E%3*2/3-1,N=E>2?0:-1,w=[L,N,0,L+2/3,N,0,L+2/3,N+1,0,L,N,0,L+2/3,N+1,0,L,N+1,0];_.set(w,x*g*E),T.set(d,m*g*E);let S=[E,E,E,E,E,E];y.set(S,p*g*E)}let R=new _n;R.setAttribute("position",new nn(_,x)),R.setAttribute("uv",new nn(T,m)),R.setAttribute("faceIndex",new nn(y,p)),t.push(R),s>Is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zh(i,t,e){let n=new Vn(i,t,e);return n.texture.mapping=vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function dm(i,t,e){let n=new Float32Array(Yi),s=new G(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Vh(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Hh(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Ql(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function pm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===No||l===Fo,f=l===Vi||l===Hi;if(c||f){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new wa(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let u=a.image;return c&&u&&u.height>0||f&&u&&s(u)?(e===null&&(e=new wa(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function mm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gm(i,t,e,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let u in d)t.update(d[u],i.ARRAY_BUFFER)}function c(h){let d=[],u=h.index,g=h.attributes.position,x=0;if(u!==null){let _=u.array;x=u.version;for(let T=0,y=_.length;T<y;T+=3){let R=_[T+0],E=_[T+1],L=_[T+2];d.push(R,E,E,L,L,R)}}else if(g!==void 0){let _=g.array;x=g.version;for(let T=0,y=_.length/3-1;T<y;T+=3){let R=T+0,E=T+1,L=T+2;d.push(R,E,E,L,L,R)}}else return;let m=new(Ul(d)?ir:nr)(d,1);m.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function f(h){let d=r.get(h);if(d){let u=h.index;u!==null&&d.version<u.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function xm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,d*o,g),e.update(u,n,g))}function f(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function h(d,u,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=u[_]*x[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function _m(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ym(i,t,e){let n=new WeakMap,s=new we;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==h){let w=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],T=0;u===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let y=a.attributes.position.count*T,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*R*4*h),L=new tr(E,y,R,h);L.type=Rn,L.needsUpdate=!0;let N=T*4;for(let S=0;S<h;S++){let D=m[S],M=p[S],I=_[S],F=y*R*4*S;for(let Z=0;Z<D.count;Z++){let B=Z*N;u===!0&&(s.fromBufferAttribute(D,Z),E[F+B+0]=s.x,E[F+B+1]=s.y,E[F+B+2]=s.z,E[F+B+3]=0),g===!0&&(s.fromBufferAttribute(M,Z),E[F+B+4]=s.x,E[F+B+5]=s.y,E[F+B+6]=s.z,E[F+B+7]=0),x===!0&&(s.fromBufferAttribute(I,Z),E[F+B+8]=s.x,E[F+B+9]=s.y,E[F+B+10]=s.z,E[F+B+11]=I.itemSize===4?s.w:1)}}d={count:h,texture:L,size:new le(y,R)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function vm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,f=l.geometry,h=t.get(l,f);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var au=new je,Gh=new cr(1,1),lu=new tr,cu=new ao,hu=new rr,Wh=[],Xh=[],qh=new Float32Array(16),Yh=new Float32Array(9),Zh=new Float32Array(4);function Ls(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wh[s];if(r===void 0&&(r=new Float32Array(s),Wh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ea(i,t){let e=Xh[t];e===void 0&&(e=new Int32Array(t),Xh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function Tm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Zh.set(n),i.uniformMatrix2fv(this.addr,!1,Zh),Ue(e,n)}}function Em(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Yh.set(n),i.uniformMatrix3fv(this.addr,!1,Yh),Ue(e,n)}}function Am(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;qh.set(n),i.uniformMatrix4fv(this.addr,!1,qh),Ue(e,n)}}function Cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function Lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function Fm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gh.compareFunction=Pl,r=Gh):r=au,e.setTexture2D(t||r,s)}function Om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cu,s)}function Bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||hu,s)}function km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lu,s)}function zm(i){switch(i){case 5126:return Mm;case 35664:return Sm;case 35665:return bm;case 35666:return wm;case 35674:return Tm;case 35675:return Em;case 35676:return Am;case 5124:case 35670:return Cm;case 35667:case 35671:return Rm;case 35668:case 35672:return Im;case 35669:case 35673:return Pm;case 5125:return Lm;case 36294:return Dm;case 36295:return Um;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return km}}function Vm(i,t){i.uniform1fv(this.addr,t)}function Hm(i,t){let e=Ls(t,this.size,2);i.uniform2fv(this.addr,e)}function Gm(i,t){let e=Ls(t,this.size,3);i.uniform3fv(this.addr,e)}function Wm(i,t){let e=Ls(t,this.size,4);i.uniform4fv(this.addr,e)}function Xm(i,t){let e=Ls(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qm(i,t){let e=Ls(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ym(i,t){let e=Ls(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zm(i,t){i.uniform1iv(this.addr,t)}function Jm(i,t){i.uniform2iv(this.addr,t)}function $m(i,t){i.uniform3iv(this.addr,t)}function Km(i,t){i.uniform4iv(this.addr,t)}function jm(i,t){i.uniform1uiv(this.addr,t)}function Qm(i,t){i.uniform2uiv(this.addr,t)}function t0(i,t){i.uniform3uiv(this.addr,t)}function e0(i,t){i.uniform4uiv(this.addr,t)}function n0(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||au,r[o])}function i0(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cu,r[o])}function s0(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||hu,r[o])}function r0(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||lu,r[o])}function o0(i){switch(i){case 5126:return Vm;case 35664:return Hm;case 35665:return Gm;case 35666:return Wm;case 35674:return Xm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return Zm;case 35667:case 35671:return Jm;case 35668:case 35672:return $m;case 35669:case 35673:return Km;case 5125:return jm;case 36294:return Qm;case 36295:return t0;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return r0}}var Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zm(e.type)}},ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=o0(e.type)}},Yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function Jh(i,t){i.seq.push(t),i.map[t.id]=t}function a0(i,t,e){let n=i.name,s=n.length;for(Wl.lastIndex=0;;){let r=Wl.exec(n),o=Wl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jh(e,c===void 0?new Xl(a,i,t):new ql(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Yl(a),Jh(e,h)),e=h}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);a0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $h(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var l0=37297,c0=0;function h0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Kh=new $t;function u0(i){ce._getMatrix(Kh,ce.workingColorSpace,i);let t=`mat3( ${Kh.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Ks:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+h0(i.getShaderSource(t),a)}else return r}function f0(i,t){let e=u0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function d0(i,t){let e;switch(t){case mh:e="Linear";break;case gh:e="Reinhard";break;case xh:e="Cineon";break;case Uo:e="ACESFilmic";break;case yh:e="AgX";break;case vh:e="Neutral";break;case _h:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ba=new G;function p0(){ce.getLuminanceCoefficients(ba);let i=ba.x.toFixed(4),t=ba.y.toFixed(4),e=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function g0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function x0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Er(i){return i!==""}function Qh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(_0,v0)}var y0=new Map;function v0(i,t){let e=te[t];if(e===void 0){let n=y0.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zl(e)}var M0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(i){return i.replace(M0,S0)}function S0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function b0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===To?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function w0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vi:case Hi:t="ENVMAP_TYPE_CUBE";break;case vr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function T0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Hi&&(t="ENVMAP_MODE_REFRACTION"),t}function E0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Do:t="ENVMAP_BLENDING_MULTIPLY";break;case dh:t="ENVMAP_BLENDING_MIX";break;case ph:t="ENVMAP_BLENDING_ADD";break}return t}function A0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function C0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=b0(e),c=w0(e),f=T0(e),h=E0(e),d=A0(e),u=m0(e),g=g0(r),x=s.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Er).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Er).join(`
`),p.length>0&&(p+=`
`)):(m=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),p=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?te.tonemapping_pars_fragment:"",e.toneMapping!==ri?d0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,f0("linearToOutputTexel",e.outputColorSpace),p0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),o=Zl(o),o=Qh(o,e),o=tu(o,e),a=Zl(a),a=Qh(a,e),a=tu(a,e),o=eu(o),a=eu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=_+m+o,y=_+p+a,R=$h(s,s.VERTEX_SHADER,T),E=$h(s,s.FRAGMENT_SHADER,y);s.attachShader(x,R),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(D){if(i.debug.checkShaderErrors){let M=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(R)||"",F=s.getShaderInfoLog(E)||"",Z=M.trim(),B=I.trim(),Q=F.trim(),W=!0,ot=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,E);else{let at=jh(s,R,"vertex"),vt=jh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Z+`
`+at+`
`+vt)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(B===""||Q==="")&&(ot=!1);ot&&(D.diagnostics={runnable:W,programLog:Z,vertexShader:{log:B,prefix:m},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(R),s.deleteShader(E),N=new Ps(s,x),w=x0(s,x)}let N;this.getUniforms=function(){return N===void 0&&L(this),N};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,l0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=c0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=E,this}var R0=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $l(t),e.set(t,n)),n}},$l=class{constructor(t){this.id=R0++,this.code=t,this.usedTimes=0}};function I0(i,t,e,n,s,r,o){let a=new er,l=new Jl,c=new Set,f=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,D,M,I){let F=M.fog,Z=I.geometry,B=w.isMeshStandardMaterial?M.environment:null,Q=(w.isMeshStandardMaterial?e:t).get(w.envMap||B),W=Q&&Q.mapping===vr?Q.image.height:null,ot=g[w.type];w.precision!==null&&(u=s.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let at=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vt=at!==void 0?at.length:0,Ft=0;Z.morphAttributes.position!==void 0&&(Ft=1),Z.morphAttributes.normal!==void 0&&(Ft=2),Z.morphAttributes.color!==void 0&&(Ft=3);let zt,jt,qt,et;if(ot){let fe=Xn[ot];zt=fe.vertexShader,jt=fe.fragmentShader}else zt=w.vertexShader,jt=w.fragmentShader,l.update(w),qt=l.getVertexShaderID(w),et=l.getFragmentShaderID(w);let st=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Bt=I.isInstancedMesh===!0,U=I.isBatchedMesh===!0,O=!!w.map,Y=!!w.matcap,C=!!Q,rt=!!w.aoMap,ht=!!w.lightMap,gt=!!w.bumpMap,k=!!w.normalMap,X=!!w.displacementMap,J=!!w.emissiveMap,ct=!!w.metalnessMap,Gt=!!w.roughnessMap,ae=w.anisotropy>0,P=w.clearcoat>0,v=w.dispersion>0,q=w.iridescence>0,nt=w.sheen>0,lt=w.transmission>0,tt=ae&&!!w.anisotropyMap,Ut=P&&!!w.clearcoatMap,xt=P&&!!w.clearcoatNormalMap,Pt=P&&!!w.clearcoatRoughnessMap,Lt=q&&!!w.iridescenceMap,pt=q&&!!w.iridescenceThicknessMap,Tt=nt&&!!w.sheenColorMap,Vt=nt&&!!w.sheenRoughnessMap,Dt=!!w.specularMap,bt=!!w.specularColorMap,Qt=!!w.specularIntensityMap,z=lt&&!!w.transmissionMap,mt=lt&&!!w.thicknessMap,yt=!!w.gradientMap,Ct=!!w.alphaMap,ut=w.alphaTest>0,it=!!w.alphaHash,It=!!w.extensions,Yt=ri;w.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Yt=i.toneMapping);let ye={shaderID:ot,shaderType:w.type,shaderName:w.name,vertexShader:zt,fragmentShader:jt,defines:w.defines,customVertexShaderID:qt,customFragmentShaderID:et,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:U,batchingColor:U&&I._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&I.instanceColor!==null,instancingMorph:Bt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Bi,alphaToCoverage:!!w.alphaToCoverage,map:O,matcap:Y,envMap:C,envMapMode:C&&Q.mapping,envMapCubeUVHeight:W,aoMap:rt,lightMap:ht,bumpMap:gt,normalMap:k,displacementMap:d&&X,emissiveMap:J,normalMapObjectSpace:k&&w.normalMapType===wh,normalMapTangentSpace:k&&w.normalMapType===ya,metalnessMap:ct,roughnessMap:Gt,anisotropy:ae,anisotropyMap:tt,clearcoat:P,clearcoatMap:Ut,clearcoatNormalMap:xt,clearcoatRoughnessMap:Pt,dispersion:v,iridescence:q,iridescenceMap:Lt,iridescenceThicknessMap:pt,sheen:nt,sheenColorMap:Tt,sheenRoughnessMap:Vt,specularMap:Dt,specularColorMap:bt,specularIntensityMap:Qt,transmission:lt,transmissionMap:z,thicknessMap:mt,gradientMap:yt,opaque:w.transparent===!1&&w.blending===Fi&&w.alphaToCoverage===!1,alphaMap:Ct,alphaTest:ut,alphaHash:it,combine:w.combine,mapUv:O&&x(w.map.channel),aoMapUv:rt&&x(w.aoMap.channel),lightMapUv:ht&&x(w.lightMap.channel),bumpMapUv:gt&&x(w.bumpMap.channel),normalMapUv:k&&x(w.normalMap.channel),displacementMapUv:X&&x(w.displacementMap.channel),emissiveMapUv:J&&x(w.emissiveMap.channel),metalnessMapUv:ct&&x(w.metalnessMap.channel),roughnessMapUv:Gt&&x(w.roughnessMap.channel),anisotropyMapUv:tt&&x(w.anisotropyMap.channel),clearcoatMapUv:Ut&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:xt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(w.sheenRoughnessMap.channel),specularMapUv:Dt&&x(w.specularMap.channel),specularColorMapUv:bt&&x(w.specularColorMap.channel),specularIntensityMapUv:Qt&&x(w.specularIntensityMap.channel),transmissionMapUv:z&&x(w.transmissionMap.channel),thicknessMapUv:mt&&x(w.thicknessMap.channel),alphaMapUv:Ct&&x(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(k||ae),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!Z.attributes.uv&&(O||Ct),fog:!!F,useFog:w.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Et,skinning:I.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Ft,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:O&&w.map.isVideoTexture===!0&&ce.getTransfer(w.map.colorSpace)===de,decodeVideoTextureEmissive:J&&w.emissiveMap.isVideoTexture===!0&&ce.getTransfer(w.emissiveMap.colorSpace)===de,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Wn,flipSided:w.side===Qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:It&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&w.extensions.multiDraw===!0||U)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ye.vertexUv1s=c.has(1),ye.vertexUv2s=c.has(2),ye.vertexUv3s=c.has(3),c.clear(),ye}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)S.push(D),S.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(_(S,w),T(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function _(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function T(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let S=g[w.type],D;if(S){let M=Xn[S];D=Nh.clone(M.uniforms)}else D=w.uniforms;return D}function R(w,S){let D;for(let M=0,I=f.length;M<I;M++){let F=f[M];if(F.cacheKey===S){D=F,++D.usedTimes;break}}return D===void 0&&(D=new C0(i,S,w,r),f.push(D)),D}function E(w){if(--w.usedTimes===0){let S=f.indexOf(w);f[S]=f[f.length-1],f.pop(),w.destroy()}}function L(w){l.remove(w)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:E,releaseShaderCache:L,programs:f,dispose:N}}function P0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function L0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function iu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function su(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,u,g,x,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:u,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),t++,p}function a(h,d,u,g,x,m){let p=o(h,d,u,g,x,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(h,d,u,g,x,m){let p=o(h,d,u,g,x,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||L0),n.length>1&&n.sort(d||iu),s.length>1&&s.sort(d||iu)}function f(){for(let h=t,d=i.length;h<d;h++){let u=i[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function D0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new su,i.set(n,[o])):s>=r.length?(o=new su,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function U0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Wt};break;case"SpotLight":e={position:new G,direction:new G,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function N0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var F0=0;function O0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function B0(i){let t=new U0,e=N0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new ge,o=new ge;function a(c){let f=0,h=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,_=0,T=0,y=0,R=0,E=0,L=0;c.sort(O0);for(let w=0,S=c.length;w<S;w++){let D=c[w],M=D.color,I=D.intensity,F=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=M.r*I,h+=M.g*I,d+=M.b*I;else if(D.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(D.sh.coefficients[B],I);L++}else if(D.isDirectionalLight){let B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Q=D.shadow,W=e.get(D);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[u]=W,n.directionalShadowMap[u]=Z,n.directionalShadowMatrix[u]=D.shadow.matrix,_++}n.directional[u]=B,u++}else if(D.isSpotLight){let B=t.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(M).multiplyScalar(I),B.distance=F,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,n.spot[x]=B;let Q=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,Q.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[x]=Q.matrix,D.castShadow){let W=e.get(D);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=Z,y++}x++}else if(D.isRectAreaLight){let B=t.get(D);B.color.copy(M).multiplyScalar(I),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=B,m++}else if(D.isPointLight){let B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){let Q=D.shadow,W=e.get(D);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=D.shadow.matrix,T++}n.point[g]=B,g++}else if(D.isHemisphereLight){let B=t.get(D);B.skyColor.copy(D.color).multiplyScalar(I),B.groundColor.copy(D.groundColor).multiplyScalar(I),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==u||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==_||N.numPointShadows!==T||N.numSpotShadows!==y||N.numSpotMaps!==R||N.numLightProbes!==L)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=y+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=L,N.directionalLength=u,N.pointLength=g,N.spotLength=x,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=_,N.numPointShadows=T,N.numSpotShadows=y,N.numSpotMaps=R,N.numLightProbes=L,n.version=F0++)}function l(c,f){let h=0,d=0,u=0,g=0,x=0,m=f.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let T=c[p];if(T.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(T.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(T.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function ru(i){let t=new B0(i),e=[],n=[];function s(f){c.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function k0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ru(i),t.set(s,[a])):r>=o.length?(a=new ru(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function H0(i,t,e){let n=new vi,s=new le,r=new le,o=new we,a=new fo({depthPacking:bh}),l=new po,c={},f=e.maxTextureSize,h={[sn]:Qe,[Qe]:sn,[Wn]:Wn},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:z0,fragmentShader:V0}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new _n;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Le(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yl;let p=this.type;this.render=function(E,L,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),M=i.state;M.setBlending(si),M.buffers.depth.getReversed()===!0?M.buffers.color.setClear(0,0,0,0):M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let I=p!==Gn&&this.type===Gn,F=p===Gn&&this.type!==Gn;for(let Z=0,B=E.length;Z<B;Z++){let Q=E[Z],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ot=W.getFrameExtents();if(s.multiply(ot),r.copy(W.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ot.x),s.x=r.x*ot.x,W.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ot.y),s.y=r.y*ot.y,W.mapSize.y=r.y)),W.map===null||I===!0||F===!0){let vt=this.type!==Gn?{minFilter:rn,magFilter:rn}:{};W.map!==null&&W.map.dispose(),W.map=new Vn(s.x,s.y,vt),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let at=W.getViewportCount();for(let vt=0;vt<at;vt++){let Ft=W.getViewport(vt);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),M.viewport(o),W.updateMatrices(Q,vt),n=W.getFrustum(),y(L,N,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===Gn&&_(W,N),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,S,D)};function _(E,L){let N=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Vn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(L,null,N,d,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(L,null,N,u,x,null)}function T(E,L,N,w){let S=null,D=N.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)S=D;else if(S=N.isPointLight===!0?l:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let M=S.uuid,I=L.uuid,F=c[M];F===void 0&&(F={},c[M]=F);let Z=F[I];Z===void 0&&(Z=S.clone(),F[I]=Z,L.addEventListener("dispose",R)),S=Z}if(S.visible=L.visible,S.wireframe=L.wireframe,w===Gn?S.side=L.shadowSide!==null?L.shadowSide:L.side:S.side=L.shadowSide!==null?L.shadowSide:h[L.side],S.alphaMap=L.alphaMap,S.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,S.map=L.map,S.clipShadows=L.clipShadows,S.clippingPlanes=L.clippingPlanes,S.clipIntersection=L.clipIntersection,S.displacementMap=L.displacementMap,S.displacementScale=L.displacementScale,S.displacementBias=L.displacementBias,S.wireframeLinewidth=L.wireframeLinewidth,S.linewidth=L.linewidth,N.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let M=i.properties.get(S);M.light=N}return S}function y(E,L,N,w,S){if(E.visible===!1)return;if(E.layers.test(L.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Gn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,E.matrixWorld);let I=t.update(E),F=E.material;if(Array.isArray(F)){let Z=I.groups;for(let B=0,Q=Z.length;B<Q;B++){let W=Z[B],ot=F[W.materialIndex];if(ot&&ot.visible){let at=T(E,ot,w,S);E.onBeforeShadow(i,E,L,N,I,at,W),i.renderBufferDirect(N,null,I,at,E,W),E.onAfterShadow(i,E,L,N,I,at,W)}}}else if(F.visible){let Z=T(E,F,w,S);E.onBeforeShadow(i,E,L,N,I,Z,null),i.renderBufferDirect(N,null,I,Z,E,null),E.onAfterShadow(i,E,L,N,I,Z,null)}}let M=E.children;for(let I=0,F=M.length;I<F;I++)y(M[I],L,N,w,S)}function R(E){E.target.removeEventListener("dispose",R);for(let N in c){let w=c[N],S=E.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var G0={[Eo]:Ao,[Co]:Po,[Ro]:Lo,[Oi]:Io,[Ao]:Eo,[Po]:Co,[Lo]:Ro,[Io]:Oi};function W0(i,t){function e(){let z=!1,mt=new we,yt=null,Ct=new we(0,0,0,0);return{setMask:function(ut){yt!==ut&&!z&&(i.colorMask(ut,ut,ut,ut),yt=ut)},setLocked:function(ut){z=ut},setClear:function(ut,it,It,Yt,ye){ye===!0&&(ut*=Yt,it*=Yt,It*=Yt),mt.set(ut,it,It,Yt),Ct.equals(mt)===!1&&(i.clearColor(ut,it,It,Yt),Ct.copy(mt))},reset:function(){z=!1,yt=null,Ct.set(-1,0,0,0)}}}function n(){let z=!1,mt=!1,yt=null,Ct=null,ut=null;return{setReversed:function(it){if(mt!==it){let It=t.get("EXT_clip_control");it?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),mt=it;let Yt=ut;ut=null,this.setClear(Yt)}},getReversed:function(){return mt},setTest:function(it){it?st(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(it){yt!==it&&!z&&(i.depthMask(it),yt=it)},setFunc:function(it){if(mt&&(it=G0[it]),Ct!==it){switch(it){case Eo:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case Oi:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Io:i.depthFunc(i.GEQUAL);break;case Po:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=it}},setLocked:function(it){z=it},setClear:function(it){ut!==it&&(mt&&(it=1-it),i.clearDepth(it),ut=it)},reset:function(){z=!1,yt=null,Ct=null,ut=null,mt=!1}}}function s(){let z=!1,mt=null,yt=null,Ct=null,ut=null,it=null,It=null,Yt=null,ye=null;return{setTest:function(fe){z||(fe?st(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(fe){mt!==fe&&!z&&(i.stencilMask(fe),mt=fe)},setFunc:function(fe,Yn,Bn){(yt!==fe||Ct!==Yn||ut!==Bn)&&(i.stencilFunc(fe,Yn,Bn),yt=fe,Ct=Yn,ut=Bn)},setOp:function(fe,Yn,Bn){(it!==fe||It!==Yn||Yt!==Bn)&&(i.stencilOp(fe,Yn,Bn),it=fe,It=Yn,Yt=Bn)},setLocked:function(fe){z=fe},setClear:function(fe){ye!==fe&&(i.clearStencil(fe),ye=fe)},reset:function(){z=!1,mt=null,yt=null,Ct=null,ut=null,it=null,It=null,Yt=null,ye=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,f={},h={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,_=null,T=null,y=null,R=null,E=null,L=new Wt(0,0,0),N=0,w=!1,S=null,D=null,M=null,I=null,F=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=Q>=2);let ot=null,at={},vt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),zt=new we().fromArray(vt),jt=new we().fromArray(Ft);function qt(z,mt,yt,Ct){let ut=new Uint8Array(4),it=i.createTexture();i.bindTexture(z,it),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<yt;It++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(mt+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return it}let et={};et[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(Oi),gt(!1),k(_l),st(i.CULL_FACE),rt(si);function st(z){f[z]!==!0&&(i.enable(z),f[z]=!0)}function Et(z){f[z]!==!1&&(i.disable(z),f[z]=!1)}function Bt(z,mt){return h[z]!==mt?(i.bindFramebuffer(z,mt),h[z]=mt,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=mt),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function U(z,mt){let yt=u,Ct=!1;if(z){yt=d.get(mt),yt===void 0&&(yt=[],d.set(mt,yt));let ut=z.textures;if(yt.length!==ut.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let it=0,It=ut.length;it<It;it++)yt[it]=i.COLOR_ATTACHMENT0+it;yt.length=ut.length,Ct=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(yt)}function O(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let Y={[_i]:i.FUNC_ADD,[$c]:i.FUNC_SUBTRACT,[Kc]:i.FUNC_REVERSE_SUBTRACT};Y[jc]=i.MIN,Y[Qc]=i.MAX;let C={[th]:i.ZERO,[eh]:i.ONE,[nh]:i.SRC_COLOR,[to]:i.SRC_ALPHA,[lh]:i.SRC_ALPHA_SATURATE,[oh]:i.DST_COLOR,[sh]:i.DST_ALPHA,[ih]:i.ONE_MINUS_SRC_COLOR,[eo]:i.ONE_MINUS_SRC_ALPHA,[ah]:i.ONE_MINUS_DST_COLOR,[rh]:i.ONE_MINUS_DST_ALPHA,[ch]:i.CONSTANT_COLOR,[hh]:i.ONE_MINUS_CONSTANT_COLOR,[uh]:i.CONSTANT_ALPHA,[fh]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(z,mt,yt,Ct,ut,it,It,Yt,ye,fe){if(z===si){x===!0&&(Et(i.BLEND),x=!1);return}if(x===!1&&(st(i.BLEND),x=!0),z!==Jc){if(z!==m||fe!==w){if((p!==_i||y!==_i)&&(i.blendEquation(i.FUNC_ADD),p=_i,y=_i),fe)switch(z){case Fi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vl:i.blendFunc(i.ONE,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ml:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,T=null,R=null,E=null,L.set(0,0,0),N=0,m=z,w=fe}return}ut=ut||mt,it=it||yt,It=It||Ct,(mt!==p||ut!==y)&&(i.blendEquationSeparate(Y[mt],Y[ut]),p=mt,y=ut),(yt!==_||Ct!==T||it!==R||It!==E)&&(i.blendFuncSeparate(C[yt],C[Ct],C[it],C[It]),_=yt,T=Ct,R=it,E=It),(Yt.equals(L)===!1||ye!==N)&&(i.blendColor(Yt.r,Yt.g,Yt.b,ye),L.copy(Yt),N=ye),m=z,w=!1}function ht(z,mt){z.side===Wn?Et(i.CULL_FACE):st(i.CULL_FACE);let yt=z.side===Qe;mt&&(yt=!yt),gt(yt),z.blending===Fi&&z.transparent===!1?rt(si):rt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ct=z.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),J(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(z){S!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),S=z)}function k(z){z!==Yc?(st(i.CULL_FACE),z!==D&&(z===_l?i.cullFace(i.BACK):z===Zc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),D=z}function X(z){z!==M&&(B&&i.lineWidth(z),M=z)}function J(z,mt,yt){z?(st(i.POLYGON_OFFSET_FILL),(I!==mt||F!==yt)&&(i.polygonOffset(mt,yt),I=mt,F=yt)):Et(i.POLYGON_OFFSET_FILL)}function ct(z){z?st(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function Gt(z){z===void 0&&(z=i.TEXTURE0+Z-1),ot!==z&&(i.activeTexture(z),ot=z)}function ae(z,mt,yt){yt===void 0&&(ot===null?yt=i.TEXTURE0+Z-1:yt=ot);let Ct=at[yt];Ct===void 0&&(Ct={type:void 0,texture:void 0},at[yt]=Ct),(Ct.type!==z||Ct.texture!==mt)&&(ot!==yt&&(i.activeTexture(yt),ot=yt),i.bindTexture(z,mt||et[z]),Ct.type=z,Ct.texture=mt)}function P(){let z=at[ot];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pt(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(z){zt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),zt.copy(z))}function Vt(z){jt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),jt.copy(z))}function Dt(z,mt){let yt=c.get(mt);yt===void 0&&(yt=new WeakMap,c.set(mt,yt));let Ct=yt.get(z);Ct===void 0&&(Ct=i.getUniformBlockIndex(mt,z.name),yt.set(z,Ct))}function bt(z,mt){let Ct=c.get(mt).get(z);l.get(mt)!==Ct&&(i.uniformBlockBinding(mt,Ct,z.__bindingPointIndex),l.set(mt,Ct))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ot=null,at={},h={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,_=null,T=null,y=null,R=null,E=null,L=new Wt(0,0,0),N=0,w=!1,S=null,D=null,M=null,I=null,F=null,zt.set(0,0,i.canvas.width,i.canvas.height),jt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Et,bindFramebuffer:Bt,drawBuffers:U,useProgram:O,setBlending:rt,setMaterial:ht,setFlipSided:gt,setCullFace:k,setLineWidth:X,setPolygonOffset:J,setScissorTest:ct,activeTexture:Gt,bindTexture:ae,unbindTexture:P,compressedTexImage2D:v,compressedTexImage3D:q,texImage2D:Lt,texImage3D:pt,updateUBOMapping:Dt,uniformBlockBinding:bt,texStorage2D:xt,texStorage3D:Pt,texSubImage2D:nt,texSubImage3D:lt,compressedTexSubImage2D:tt,compressedTexSubImage3D:Ut,scissor:Tt,viewport:Vt,reset:Qt}}function X0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,f=new WeakMap,h,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,v){return u?new OffscreenCanvas(P,v):Qs("canvas")}function x(P,v,q){let nt=1,lt=ae(P);if((lt.width>q||lt.height>q)&&(nt=q/Math.max(lt.width,lt.height)),nt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let tt=Math.floor(nt*lt.width),Ut=Math.floor(nt*lt.height);h===void 0&&(h=g(tt,Ut));let xt=v?g(tt,Ut):h;return xt.width=tt,xt.height=Ut,xt.getContext("2d").drawImage(P,0,0,tt,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+tt+"x"+Ut+")."),xt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,v,q,nt,lt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let tt=v;if(v===i.RED&&(q===i.FLOAT&&(tt=i.R32F),q===i.HALF_FLOAT&&(tt=i.R16F),q===i.UNSIGNED_BYTE&&(tt=i.R8)),v===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.R8UI),q===i.UNSIGNED_SHORT&&(tt=i.R16UI),q===i.UNSIGNED_INT&&(tt=i.R32UI),q===i.BYTE&&(tt=i.R8I),q===i.SHORT&&(tt=i.R16I),q===i.INT&&(tt=i.R32I)),v===i.RG&&(q===i.FLOAT&&(tt=i.RG32F),q===i.HALF_FLOAT&&(tt=i.RG16F),q===i.UNSIGNED_BYTE&&(tt=i.RG8)),v===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RG8UI),q===i.UNSIGNED_SHORT&&(tt=i.RG16UI),q===i.UNSIGNED_INT&&(tt=i.RG32UI),q===i.BYTE&&(tt=i.RG8I),q===i.SHORT&&(tt=i.RG16I),q===i.INT&&(tt=i.RG32I)),v===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),q===i.UNSIGNED_INT&&(tt=i.RGB32UI),q===i.BYTE&&(tt=i.RGB8I),q===i.SHORT&&(tt=i.RGB16I),q===i.INT&&(tt=i.RGB32I)),v===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),q===i.UNSIGNED_INT&&(tt=i.RGBA32UI),q===i.BYTE&&(tt=i.RGBA8I),q===i.SHORT&&(tt=i.RGBA16I),q===i.INT&&(tt=i.RGBA32I)),v===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),v===i.RGBA){let Ut=lt?Ks:ce.getTransfer(nt);q===i.FLOAT&&(tt=i.RGBA32F),q===i.HALF_FLOAT&&(tt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(tt=Ut===de?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(P,v){let q;return P?v===null||v===Ti||v===Es?q=i.DEPTH24_STENCIL8:v===Rn?q=i.DEPTH32F_STENCIL8:v===ws&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ti||v===Es?q=i.DEPTH_COMPONENT24:v===Rn?q=i.DEPTH_COMPONENT32F:v===ws&&(q=i.DEPTH_COMPONENT16),q}function R(P,v){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==rn&&P.minFilter!==Tn?Math.log2(Math.max(v.width,v.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?v.mipmaps.length:1}function E(P){let v=P.target;v.removeEventListener("dispose",E),N(v),v.isVideoTexture&&f.delete(v)}function L(P){let v=P.target;v.removeEventListener("dispose",L),S(v)}function N(P){let v=n.get(P);if(v.__webglInit===void 0)return;let q=P.source,nt=d.get(q);if(nt){let lt=nt[v.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&w(P),Object.keys(nt).length===0&&d.delete(q)}n.remove(P)}function w(P){let v=n.get(P);i.deleteTexture(v.__webglTexture);let q=P.source,nt=d.get(q);delete nt[v.__cacheKey],o.memory.textures--}function S(P){let v=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(v.__webglFramebuffer[nt]))for(let lt=0;lt<v.__webglFramebuffer[nt].length;lt++)i.deleteFramebuffer(v.__webglFramebuffer[nt][lt]);else i.deleteFramebuffer(v.__webglFramebuffer[nt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[nt])}else{if(Array.isArray(v.__webglFramebuffer))for(let nt=0;nt<v.__webglFramebuffer.length;nt++)i.deleteFramebuffer(v.__webglFramebuffer[nt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let nt=0;nt<v.__webglColorRenderbuffer.length;nt++)v.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[nt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let q=P.textures;for(let nt=0,lt=q.length;nt<lt;nt++){let tt=n.get(q[nt]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(q[nt])}n.remove(P)}let D=0;function M(){D=0}function I(){let P=D;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function F(P){let v=[];return v.push(P.wrapS),v.push(P.wrapT),v.push(P.wrapR||0),v.push(P.magFilter),v.push(P.minFilter),v.push(P.anisotropy),v.push(P.internalFormat),v.push(P.format),v.push(P.type),v.push(P.generateMipmaps),v.push(P.premultiplyAlpha),v.push(P.flipY),v.push(P.unpackAlignment),v.push(P.colorSpace),v.join()}function Z(P,v){let q=n.get(P);if(P.isVideoTexture&&ct(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let nt=P.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(q,P,v);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+v)}function B(P,v){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){et(q,P,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+v)}function Q(P,v){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){et(q,P,v);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+v)}function W(P,v){let q=n.get(P);if(P.version>0&&q.__version!==P.version){st(q,P,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+v)}let ot={[no]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},at={[rn]:i.NEAREST,[Mh]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[Oo]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},vt={[Th]:i.NEVER,[Ph]:i.ALWAYS,[Eh]:i.LESS,[Pl]:i.LEQUAL,[Ah]:i.EQUAL,[Ih]:i.GEQUAL,[Ch]:i.GREATER,[Rh]:i.NOTEQUAL};function Ft(P,v){if(v.type===Rn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Tn||v.magFilter===Oo||v.magFilter===Mr||v.magFilter===wi||v.minFilter===Tn||v.minFilter===Oo||v.minFilter===Mr||v.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ot[v.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ot[v.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ot[v.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,at[v.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,at[v.minFilter]),v.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,vt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===rn||v.minFilter!==Mr&&v.minFilter!==wi||v.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function zt(P,v){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,v.addEventListener("dispose",E));let nt=v.source,lt=d.get(nt);lt===void 0&&(lt={},d.set(nt,lt));let tt=F(v);if(tt!==P.__cacheKey){lt[tt]===void 0&&(lt[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),lt[tt].usedTimes++;let Ut=lt[P.__cacheKey];Ut!==void 0&&(lt[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&w(v)),P.__cacheKey=tt,P.__webglTexture=lt[tt].texture}return q}function jt(P,v,q){return Math.floor(Math.floor(P/q)/v)}function qt(P,v,q,nt){let tt=P.updateRanges;if(tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,q,nt,v.data);else{tt.sort((pt,Tt)=>pt.start-Tt.start);let Ut=0;for(let pt=1;pt<tt.length;pt++){let Tt=tt[Ut],Vt=tt[pt],Dt=Tt.start+Tt.count,bt=jt(Vt.start,v.width,4),Qt=jt(Tt.start,v.width,4);Vt.start<=Dt+1&&bt===Qt&&jt(Vt.start+Vt.count-1,v.width,4)===bt?Tt.count=Math.max(Tt.count,Vt.start+Vt.count-Tt.start):(++Ut,tt[Ut]=Vt)}tt.length=Ut+1;let xt=i.getParameter(i.UNPACK_ROW_LENGTH),Pt=i.getParameter(i.UNPACK_SKIP_PIXELS),Lt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let pt=0,Tt=tt.length;pt<Tt;pt++){let Vt=tt[pt],Dt=Math.floor(Vt.start/4),bt=Math.ceil(Vt.count/4),Qt=Dt%v.width,z=Math.floor(Dt/v.width),mt=bt,yt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Qt,z,mt,yt,q,nt,v.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function et(P,v,q){let nt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(nt=i.TEXTURE_3D);let lt=zt(P,v),tt=v.source;e.bindTexture(nt,P.__webglTexture,i.TEXTURE0+q);let Ut=n.get(tt);if(tt.version!==Ut.__version||lt===!0){e.activeTexture(i.TEXTURE0+q);let xt=ce.getPrimaries(ce.workingColorSpace),Pt=v.colorSpace===oi?null:ce.getPrimaries(v.colorSpace),Lt=v.colorSpace===oi||xt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let pt=x(v.image,!1,s.maxTextureSize);pt=Gt(v,pt);let Tt=r.convert(v.format,v.colorSpace),Vt=r.convert(v.type),Dt=T(v.internalFormat,Tt,Vt,v.colorSpace,v.isVideoTexture);Ft(nt,v);let bt,Qt=v.mipmaps,z=v.isVideoTexture!==!0,mt=Ut.__version===void 0||lt===!0,yt=tt.dataReady,Ct=R(v,pt);if(v.isDepthTexture)Dt=y(v.format===As,v.type),mt&&(z?e.texStorage2D(i.TEXTURE_2D,1,Dt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,pt.width,pt.height,0,Tt,Vt,null));else if(v.isDataTexture)if(Qt.length>0){z&&mt&&e.texStorage2D(i.TEXTURE_2D,Ct,Dt,Qt[0].width,Qt[0].height);for(let ut=0,it=Qt.length;ut<it;ut++)bt=Qt[ut],z?yt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,bt.width,bt.height,Tt,Vt,bt.data):e.texImage2D(i.TEXTURE_2D,ut,Dt,bt.width,bt.height,0,Tt,Vt,bt.data);v.generateMipmaps=!1}else z?(mt&&e.texStorage2D(i.TEXTURE_2D,Ct,Dt,pt.width,pt.height),yt&&qt(v,pt,Tt,Vt)):e.texImage2D(i.TEXTURE_2D,0,Dt,pt.width,pt.height,0,Tt,Vt,pt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){z&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Dt,Qt[0].width,Qt[0].height,pt.depth);for(let ut=0,it=Qt.length;ut<it;ut++)if(bt=Qt[ut],v.format!==yn)if(Tt!==null)if(z){if(yt)if(v.layerUpdates.size>0){let It=Bl(bt.width,bt.height,v.format,v.type);for(let Yt of v.layerUpdates){let ye=bt.data.subarray(Yt*It/bt.data.BYTES_PER_ELEMENT,(Yt+1)*It/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Yt,bt.width,bt.height,1,Tt,ye)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,bt.width,bt.height,pt.depth,Tt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,Dt,bt.width,bt.height,pt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,bt.width,bt.height,pt.depth,Tt,Vt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,Dt,bt.width,bt.height,pt.depth,0,Tt,Vt,bt.data)}else{z&&mt&&e.texStorage2D(i.TEXTURE_2D,Ct,Dt,Qt[0].width,Qt[0].height);for(let ut=0,it=Qt.length;ut<it;ut++)bt=Qt[ut],v.format!==yn?Tt!==null?z?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,bt.width,bt.height,Tt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,Dt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?yt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,bt.width,bt.height,Tt,Vt,bt.data):e.texImage2D(i.TEXTURE_2D,ut,Dt,bt.width,bt.height,0,Tt,Vt,bt.data)}else if(v.isDataArrayTexture)if(z){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Dt,pt.width,pt.height,pt.depth),yt)if(v.layerUpdates.size>0){let ut=Bl(pt.width,pt.height,v.format,v.type);for(let it of v.layerUpdates){let It=pt.data.subarray(it*ut/pt.data.BYTES_PER_ELEMENT,(it+1)*ut/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,pt.width,pt.height,1,Tt,Vt,It)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Tt,Vt,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,pt.width,pt.height,pt.depth,0,Tt,Vt,pt.data);else if(v.isData3DTexture)z?(mt&&e.texStorage3D(i.TEXTURE_3D,Ct,Dt,pt.width,pt.height,pt.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Tt,Vt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,pt.width,pt.height,pt.depth,0,Tt,Vt,pt.data);else if(v.isFramebufferTexture){if(mt)if(z)e.texStorage2D(i.TEXTURE_2D,Ct,Dt,pt.width,pt.height);else{let ut=pt.width,it=pt.height;for(let It=0;It<Ct;It++)e.texImage2D(i.TEXTURE_2D,It,Dt,ut,it,0,Tt,Vt,null),ut>>=1,it>>=1}}else if(Qt.length>0){if(z&&mt){let ut=ae(Qt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,Dt,ut.width,ut.height)}for(let ut=0,it=Qt.length;ut<it;ut++)bt=Qt[ut],z?yt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Tt,Vt,bt):e.texImage2D(i.TEXTURE_2D,ut,Dt,Tt,Vt,bt);v.generateMipmaps=!1}else if(z){if(mt){let ut=ae(pt);e.texStorage2D(i.TEXTURE_2D,Ct,Dt,ut.width,ut.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Vt,pt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,Tt,Vt,pt);m(v)&&p(nt),Ut.__version=tt.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function st(P,v,q){if(v.image.length!==6)return;let nt=zt(P,v),lt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let tt=n.get(lt);if(lt.version!==tt.__version||nt===!0){e.activeTexture(i.TEXTURE0+q);let Ut=ce.getPrimaries(ce.workingColorSpace),xt=v.colorSpace===oi?null:ce.getPrimaries(v.colorSpace),Pt=v.colorSpace===oi||Ut===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Lt=v.isCompressedTexture||v.image[0].isCompressedTexture,pt=v.image[0]&&v.image[0].isDataTexture,Tt=[];for(let it=0;it<6;it++)!Lt&&!pt?Tt[it]=x(v.image[it],!0,s.maxCubemapSize):Tt[it]=pt?v.image[it].image:v.image[it],Tt[it]=Gt(v,Tt[it]);let Vt=Tt[0],Dt=r.convert(v.format,v.colorSpace),bt=r.convert(v.type),Qt=T(v.internalFormat,Dt,bt,v.colorSpace),z=v.isVideoTexture!==!0,mt=tt.__version===void 0||nt===!0,yt=lt.dataReady,Ct=R(v,Vt);Ft(i.TEXTURE_CUBE_MAP,v);let ut;if(Lt){z&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Qt,Vt.width,Vt.height);for(let it=0;it<6;it++){ut=Tt[it].mipmaps;for(let It=0;It<ut.length;It++){let Yt=ut[It];v.format!==yn?Dt!==null?z?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It,0,0,Yt.width,Yt.height,Dt,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It,Qt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It,0,0,Yt.width,Yt.height,Dt,bt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It,Qt,Yt.width,Yt.height,0,Dt,bt,Yt.data)}}}else{if(ut=v.mipmaps,z&&mt){ut.length>0&&Ct++;let it=ae(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Qt,it.width,it.height)}for(let it=0;it<6;it++)if(pt){z?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Tt[it].width,Tt[it].height,Dt,bt,Tt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Qt,Tt[it].width,Tt[it].height,0,Dt,bt,Tt[it].data);for(let It=0;It<ut.length;It++){let ye=ut[It].image[it].image;z?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It+1,0,0,ye.width,ye.height,Dt,bt,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It+1,Qt,ye.width,ye.height,0,Dt,bt,ye.data)}}else{z?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Dt,bt,Tt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Qt,Dt,bt,Tt[it]);for(let It=0;It<ut.length;It++){let Yt=ut[It];z?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It+1,0,0,Dt,bt,Yt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It+1,Qt,Dt,bt,Yt.image[it])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),tt.__version=lt.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function Et(P,v,q,nt,lt,tt){let Ut=r.convert(q.format,q.colorSpace),xt=r.convert(q.type),Pt=T(q.internalFormat,Ut,xt,q.colorSpace),Lt=n.get(v),pt=n.get(q);if(pt.__renderTarget=v,!Lt.__hasExternalTextures){let Tt=Math.max(1,v.width>>tt),Vt=Math.max(1,v.height>>tt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,tt,Pt,Tt,Vt,v.depth,0,Ut,xt,null):e.texImage2D(lt,tt,Pt,Tt,Vt,0,Ut,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),J(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,lt,pt.__webglTexture,0,X(v)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,lt,pt.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(P,v,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),v.depthBuffer){let nt=v.depthTexture,lt=nt&&nt.isDepthTexture?nt.type:null,tt=y(v.stencilBuffer,lt),Ut=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=X(v);J(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,tt,v.width,v.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,tt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,tt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,P)}else{let nt=v.textures;for(let lt=0;lt<nt.length;lt++){let tt=nt[lt],Ut=r.convert(tt.format,tt.colorSpace),xt=r.convert(tt.type),Pt=T(tt.internalFormat,Ut,xt,tt.colorSpace),Lt=X(v);q&&J(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,Pt,v.width,v.height):J(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,Pt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function U(P,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(v.depthTexture);nt.__renderTarget=v,(!nt.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);let lt=nt.__webglTexture,tt=X(v);if(v.depthTexture.format===gs)J(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(v.depthTexture.format===As)J(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function O(P){let v=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==P.depthTexture){let nt=P.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),nt){let lt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,nt.removeEventListener("dispose",lt)};nt.addEventListener("dispose",lt),v.__depthDisposeCallback=lt}v.__boundDepthTexture=nt}if(P.depthTexture&&!v.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let nt=P.texture.mipmaps;nt&&nt.length>0?U(v.__webglFramebuffer[0],P):U(v.__webglFramebuffer,P)}else if(q){v.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[nt]),v.__webglDepthbuffer[nt]===void 0)v.__webglDepthbuffer[nt]=i.createRenderbuffer(),Bt(v.__webglDepthbuffer[nt],P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=v.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,tt)}}else{let nt=P.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Bt(v.__webglDepthbuffer,P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(P,v,q){let nt=n.get(P);v!==void 0&&Et(nt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&O(P)}function C(P){let v=P.texture,q=n.get(P),nt=n.get(v);P.addEventListener("dispose",L);let lt=P.textures,tt=P.isWebGLCubeRenderTarget===!0,Ut=lt.length>1;if(Ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=v.version,o.memory.textures++),tt){q.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(v.mipmaps&&v.mipmaps.length>0){q.__webglFramebuffer[xt]=[];for(let Pt=0;Pt<v.mipmaps.length;Pt++)q.__webglFramebuffer[xt][Pt]=i.createFramebuffer()}else q.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){q.__webglFramebuffer=[];for(let xt=0;xt<v.mipmaps.length;xt++)q.__webglFramebuffer[xt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let xt=0,Pt=lt.length;xt<Pt;xt++){let Lt=n.get(lt[xt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&J(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let xt=0;xt<lt.length;xt++){let Pt=lt[xt];q.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[xt]);let Lt=r.convert(Pt.format,Pt.colorSpace),pt=r.convert(Pt.type),Tt=T(Pt.internalFormat,Lt,pt,Pt.colorSpace,P.isXRRenderTarget===!0),Vt=X(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Tt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,q.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Bt(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,v);for(let xt=0;xt<6;xt++)if(v.mipmaps&&v.mipmaps.length>0)for(let Pt=0;Pt<v.mipmaps.length;Pt++)Et(q.__webglFramebuffer[xt][Pt],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Pt);else Et(q.__webglFramebuffer[xt],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let xt=0,Pt=lt.length;xt<Pt;xt++){let Lt=lt[xt],pt=n.get(Lt),Tt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Tt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,pt.__webglTexture),Ft(Tt,Lt),Et(q.__webglFramebuffer,P,Lt,i.COLOR_ATTACHMENT0+xt,Tt,0),m(Lt)&&p(Tt)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(xt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,nt.__webglTexture),Ft(xt,v),v.mipmaps&&v.mipmaps.length>0)for(let Pt=0;Pt<v.mipmaps.length;Pt++)Et(q.__webglFramebuffer[Pt],P,v,i.COLOR_ATTACHMENT0,xt,Pt);else Et(q.__webglFramebuffer,P,v,i.COLOR_ATTACHMENT0,xt,0);m(v)&&p(xt),e.unbindTexture()}P.depthBuffer&&O(P)}function rt(P){let v=P.textures;for(let q=0,nt=v.length;q<nt;q++){let lt=v[q];if(m(lt)){let tt=_(P),Ut=n.get(lt).__webglTexture;e.bindTexture(tt,Ut),p(tt),e.unbindTexture()}}}let ht=[],gt=[];function k(P){if(P.samples>0){if(J(P)===!1){let v=P.textures,q=P.width,nt=P.height,lt=i.COLOR_BUFFER_BIT,tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(P),xt=v.length>1;if(xt)for(let Lt=0;Lt<v.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);let Pt=P.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Lt=0;Lt<v.length;Lt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);let pt=n.get(v[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,q,nt,0,0,q,nt,lt,i.NEAREST),l===!0&&(ht.length=0,gt.length=0,ht.push(i.COLOR_ATTACHMENT0+Lt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ht.push(tt),gt.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,gt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Lt=0;Lt<v.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);let pt=n.get(v[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let v=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function X(P){return Math.min(s.maxSamples,P.samples)}function J(P){let v=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ct(P){let v=o.render.frame;f.get(P)!==v&&(f.set(P,v),P.update())}function Gt(P,v){let q=P.colorSpace,nt=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Bi&&q!==oi&&(ce.getTransfer(q)===de?(nt!==yn||lt!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),v}function ae(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=M,this.setTexture2D=Z,this.setTexture2DArray=B,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=Y,this.setupRenderTarget=C,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=k,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=J}function q0(i,t){function e(n,s=oi){let r,o=ce.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===El)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Al)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wl)return i.BYTE;if(n===Tl)return i.SHORT;if(n===ws)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Ts)return i.HALF_FLOAT;if(n===Cl)return i.ALPHA;if(n===Rl)return i.RGB;if(n===yn)return i.RGBA;if(n===gs)return i.DEPTH_COMPONENT;if(n===As)return i.DEPTH_STENCIL;if(n===Vo)return i.RED;if(n===Ho)return i.RED_INTEGER;if(n===Il)return i.RG;if(n===Go)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===Sr||n===br||n===wr||n===Tr)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===qo||n===Yo||n===Zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jo||n===$o||n===Ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jo||n===$o)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ko)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jo||n===Qo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ta)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ea)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===na)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ia)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ra)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===aa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===la)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ca)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ha)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ua)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fa||n===da||n===pa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fa)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ma||n===ga||n===xa||n===_a)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ma)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Y0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new An({vertexShader:Y0,fragmentShader:Z0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jl=class extends ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,d=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new Kl,p={},_=e.getContextAttributes(),T=null,y=null,R=[],E=[],L=new le,N=null,w=new He;w.viewport=new we;let S=new He;S.viewport=new we;let D=[w,S],M=new wo,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let st=R[et];return st===void 0&&(st=new vs,R[et]=st),st.getTargetRaySpace()},this.getControllerGrip=function(et){let st=R[et];return st===void 0&&(st=new vs,R[et]=st),st.getGripSpace()},this.getHand=function(et){let st=R[et];return st===void 0&&(st=new vs,R[et]=st),st.getHandSpace()};function Z(et){let st=E.indexOf(et.inputSource);if(st===-1)return;let Et=R[st];Et!==void 0&&(Et.update(et.inputSource,et.frame,c||o),Et.dispatchEvent({type:et.type,data:et.inputSource}))}function B(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Q);for(let et=0;et<R.length;et++){let st=E[et];st!==null&&(E[et]=null,R[et].disconnect(st))}I=null,F=null,m.reset();for(let et in p)delete p[et];t.setRenderTarget(T),u=null,d=null,h=null,s=null,y=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Bt=null,U=null;_.depth&&(U=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=_.stencil?As:gs,Bt=_.stencil?Es:Ti);let O={colorFormat:e.RGBA8,depthFormat:U,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(O),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Vn(d.textureWidth,d.textureHeight,{format:yn,type:Cn,depthTexture:new cr(d.textureWidth,d.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Et={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Vn(u.framebufferWidth,u.framebufferHeight,{format:yn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(et){for(let st=0;st<et.removed.length;st++){let Et=et.removed[st],Bt=E.indexOf(Et);Bt>=0&&(E[Bt]=null,R[Bt].disconnect(Et))}for(let st=0;st<et.added.length;st++){let Et=et.added[st],Bt=E.indexOf(Et);if(Bt===-1){for(let O=0;O<R.length;O++)if(O>=E.length){E.push(Et),Bt=O;break}else if(E[O]===null){E[O]=Et,Bt=O;break}if(Bt===-1)break}let U=R[Bt];U&&U.connect(Et)}}let W=new G,ot=new G;function at(et,st,Et){W.setFromMatrixPosition(st.matrixWorld),ot.setFromMatrixPosition(Et.matrixWorld);let Bt=W.distanceTo(ot),U=st.projectionMatrix.elements,O=Et.projectionMatrix.elements,Y=U[14]/(U[10]-1),C=U[14]/(U[10]+1),rt=(U[9]+1)/U[5],ht=(U[9]-1)/U[5],gt=(U[8]-1)/U[0],k=(O[8]+1)/O[0],X=Y*gt,J=Y*k,ct=Bt/(-gt+k),Gt=ct*-gt;if(st.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Gt),et.translateZ(ct),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),U[10]===-1)et.projectionMatrix.copy(st.projectionMatrix),et.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let ae=Y+ct,P=C+ct,v=X-Gt,q=J+(Bt-Gt),nt=rt*C/P*ae,lt=ht*C/P*ae;et.projectionMatrix.makePerspective(v,q,nt,lt,ae,P),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function vt(et,st){st===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(st.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let st=et.near,Et=et.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),M.near=S.near=w.near=st,M.far=S.far=w.far=Et,(I!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,F=M.far),M.layers.mask=et.layers.mask|6,w.layers.mask=M.layers.mask&3,S.layers.mask=M.layers.mask&5;let Bt=et.parent,U=M.cameras;vt(M,Bt);for(let O=0;O<U.length;O++)vt(U[O],Bt);U.length===2?at(M,w,S):M.projectionMatrix.copy(w.projectionMatrix),Ft(et,M,Bt)};function Ft(et,st,Et){Et===null?et.matrix.copy(st.matrixWorld):(et.matrix.copy(Et.matrixWorld),et.matrix.invert(),et.matrix.multiply(st.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(st.projectionMatrix),et.projectionMatrixInverse.copy(st.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=xs*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(M)},this.getCameraTexture=function(et){return p[et]};let zt=null;function jt(et,st){if(f=st.getViewerPose(c||o),g=st,f!==null){let Et=f.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let Bt=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,Bt=!0);for(let C=0;C<Et.length;C++){let rt=Et[C],ht=null;if(u!==null)ht=u.getViewport(rt);else{let k=h.getViewSubImage(d,rt);ht=k.viewport,C===0&&(t.setRenderTargetTextures(y,k.colorTexture,k.depthStencilTexture),t.setRenderTarget(y))}let gt=D[C];gt===void 0&&(gt=new He,gt.layers.enable(C),gt.viewport=new we,D[C]=gt),gt.matrix.fromArray(rt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(rt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(ht.x,ht.y,ht.width,ht.height),C===0&&(M.matrix.copy(gt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Bt===!0&&M.cameras.push(gt)}let U=s.enabledFeatures;if(U&&U.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let C=h.getDepthInformation(Et[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(U&&U.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let C=0;C<Et.length;C++){let rt=Et[C].camera;if(rt){let ht=p[rt];ht||(ht=new hr,p[rt]=ht);let gt=h.getCameraImage(rt);ht.sourceTexture=gt}}}}for(let Et=0;Et<R.length;Et++){let Bt=E[Et],U=R[Et];Bt!==null&&U!==void 0&&U.update(Bt,st,c||o)}zt&&zt(et,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let qt=new ou;qt.setAnimationLoop(jt),this.setAnimationLoop=function(et){zt=et},this.dispose=function(){}}},Xi=new xn,J0=new ge;function $0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Nl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,T,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),T=_.envMap,y=_.envMapRotation;T&&(m.envMap.value=T,Xi.copy(y),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),m.envMapRotation.value.setFromMatrix4(J0.makeRotationFromEuler(Xi)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function K0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,T){let y=T.program;n.uniformBlockBinding(_,y)}function c(_,T){let y=s[_.id];y===void 0&&(g(_),y=f(_),s[_.id]=y,_.addEventListener("dispose",m));let R=T.program;n.updateUBOMapping(_,R);let E=t.render.frame;r[_.id]!==E&&(d(_),r[_.id]=E)}function f(_){let T=h();_.__bindingPointIndex=T;let y=i.createBuffer(),R=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,y),y}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let T=s[_.id],y=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,L=y.length;E<L;E++){let N=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,S=N.length;w<S;w++){let D=N[w];if(u(D,E,w,R)===!0){let M=D.__offset,I=Array.isArray(D.value)?D.value:[D.value],F=0;for(let Z=0;Z<I.length;Z++){let B=I[Z],Q=x(B);typeof B=="number"||typeof B=="boolean"?(D.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,M+F,D.__data)):B.isMatrix3?(D.__data[0]=B.elements[0],D.__data[1]=B.elements[1],D.__data[2]=B.elements[2],D.__data[3]=0,D.__data[4]=B.elements[3],D.__data[5]=B.elements[4],D.__data[6]=B.elements[5],D.__data[7]=0,D.__data[8]=B.elements[6],D.__data[9]=B.elements[7],D.__data[10]=B.elements[8],D.__data[11]=0):(B.toArray(D.__data,F),F+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,M,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,T,y,R){let E=_.value,L=T+"_"+y;if(R[L]===void 0)return typeof E=="number"||typeof E=="boolean"?R[L]=E:R[L]=E.clone(),!0;{let N=R[L];if(typeof E=="number"||typeof E=="boolean"){if(N!==E)return R[L]=E,!0}else if(N.equals(E)===!1)return N.copy(E),!0}return!1}function g(_){let T=_.uniforms,y=0,R=16;for(let L=0,N=T.length;L<N;L++){let w=Array.isArray(T[L])?T[L]:[T[L]];for(let S=0,D=w.length;S<D;S++){let M=w[S],I=Array.isArray(M.value)?M.value:[M.value];for(let F=0,Z=I.length;F<Z;F++){let B=I[F],Q=x(B),W=y%R,ot=W%Q.boundary,at=W+ot;y+=ot,at!==0&&R-at<Q.storage&&(y+=R-at),M.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),M.__offset=y,y+=Q.storage}}}let E=y%R;return E>0&&(y+=R-E),_.__size=y,_.__cache={},this}function x(_){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=48,T.storage=48):_.isMatrix4?(T.boundary=64,T.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),T}function m(_){let T=_.target;T.removeEventListener("dispose",m);let y=o.indexOf(T.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ta=class{constructor(t={}){let{canvas:e=Lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1;this._outputColorSpace=ke;let E=0,L=0,N=null,w=-1,S=null,D=new we,M=new we,I=null,F=new Wt(0),Z=0,B=e.width,Q=e.height,W=1,ot=null,at=null,vt=new we(0,0,B,Q),Ft=new we(0,0,B,Q),zt=!1,jt=new vi,qt=!1,et=!1,st=new ge,Et=new G,Bt=new we,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function Y(){return N===null?W:1}let C=n;function rt(b,V){return e.getContext(b,V)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",ut,!1),C===null){let V="webgl2";if(C=rt(V,b),C===null)throw rt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ht,gt,k,X,J,ct,Gt,ae,P,v,q,nt,lt,tt,Ut,xt,Pt,Lt,pt,Tt,Vt,Dt,bt,Qt;function z(){ht=new mm(C),ht.init(),Dt=new q0(C,ht),gt=new lm(C,ht,t,Dt),k=new W0(C,ht),gt.reversedDepthBuffer&&d&&k.buffers.depth.setReversed(!0),X=new _m(C),J=new P0,ct=new X0(C,ht,k,J,gt,Dt,X),Gt=new hm(y),ae=new pm(y),P=new wf(C),bt=new om(C,P),v=new gm(C,P,X,bt),q=new vm(C,v,P,X),pt=new ym(C,gt,ct),xt=new cm(J),nt=new I0(y,Gt,ae,ht,gt,bt,xt),lt=new $0(y,J),tt=new D0,Ut=new k0(ht),Lt=new rm(y,Gt,ae,k,q,u,l),Pt=new H0(y,q,gt),Qt=new K0(C,X,gt,k),Tt=new am(C,ht,X),Vt=new xm(C,ht,X),X.programs=nt.programs,y.capabilities=gt,y.extensions=ht,y.properties=J,y.renderLists=tt,y.shadowMap=Pt,y.state=k,y.info=X}z();let mt=new jl(y,C);this.xr=mt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let b=ht.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ht.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(B,Q,!1))},this.getSize=function(b){return b.set(B,Q)},this.setSize=function(b,V,$=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=b,Q=V,e.width=Math.floor(b*W),e.height=Math.floor(V*W),$===!0&&(e.style.width=b+"px",e.style.height=V+"px"),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(B*W,Q*W).floor()},this.setDrawingBufferSize=function(b,V,$){B=b,Q=V,W=$,e.width=Math.floor(b*$),e.height=Math.floor(V*$),this.setViewport(0,0,b,V)},this.getCurrentViewport=function(b){return b.copy(D)},this.getViewport=function(b){return b.copy(vt)},this.setViewport=function(b,V,$,K){b.isVector4?vt.set(b.x,b.y,b.z,b.w):vt.set(b,V,$,K),k.viewport(D.copy(vt).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(Ft)},this.setScissor=function(b,V,$,K){b.isVector4?Ft.set(b.x,b.y,b.z,b.w):Ft.set(b,V,$,K),k.scissor(M.copy(Ft).multiplyScalar(W).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(b){k.setScissorTest(zt=b)},this.setOpaqueSort=function(b){ot=b},this.setTransparentSort=function(b){at=b},this.getClearColor=function(b){return b.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(b=!0,V=!0,$=!0){let K=0;if(b){let H=!1;if(N!==null){let ft=N.texture.format;H=ft===Wo||ft===Go||ft===Ho}if(H){let ft=N.texture.type,wt=ft===Cn||ft===Ti||ft===ws||ft===Es||ft===ko||ft===zo,Rt=Lt.getClearColor(),At=Lt.getClearAlpha(),kt=Rt.r,Ht=Rt.g,Nt=Rt.b;wt?(g[0]=kt,g[1]=Ht,g[2]=Nt,g[3]=At,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=kt,x[1]=Ht,x[2]=Nt,x[3]=At,C.clearBufferiv(C.COLOR,0,x))}else K|=C.COLOR_BUFFER_BIT}V&&(K|=C.DEPTH_BUFFER_BIT),$&&(K|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Lt.dispose(),tt.dispose(),Ut.dispose(),J.dispose(),Gt.dispose(),ae.dispose(),q.dispose(),bt.dispose(),Qt.dispose(),nt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Bn),mt.removeEventListener("sessionend",yc),Ri.stop()};function yt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let b=X.autoReset,V=Pt.enabled,$=Pt.autoUpdate,K=Pt.needsUpdate,H=Pt.type;z(),X.autoReset=b,Pt.enabled=V,Pt.autoUpdate=$,Pt.needsUpdate=K,Pt.type=H}function ut(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function it(b){let V=b.target;V.removeEventListener("dispose",it),It(V)}function It(b){Yt(b),J.remove(b)}function Yt(b){let V=J.get(b).programs;V!==void 0&&(V.forEach(function($){nt.releaseProgram($)}),b.isShaderMaterial&&nt.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,$,K,H,ft){V===null&&(V=U);let wt=H.isMesh&&H.matrixWorld.determinant()<0,Rt=Su(b,V,$,K,H);k.setMaterial(K,wt);let At=$.index,kt=1;if(K.wireframe===!0){if(At=v.getWireframeAttribute($),At===void 0)return;kt=2}let Ht=$.drawRange,Nt=$.attributes.position,ie=Ht.start*kt,me=(Ht.start+Ht.count)*kt;ft!==null&&(ie=Math.max(ie,ft.start*kt),me=Math.min(me,(ft.start+ft.count)*kt)),At!==null?(ie=Math.max(ie,0),me=Math.min(me,At.count)):Nt!=null&&(ie=Math.max(ie,0),me=Math.min(me,Nt.count));let Te=me-ie;if(Te<0||Te===1/0)return;bt.setup(H,K,Rt,$,At);let ve,_e=Tt;if(At!==null&&(ve=P.get(At),_e=Vt,_e.setIndex(ve)),H.isMesh)K.wireframe===!0?(k.setLineWidth(K.wireframeLinewidth*Y()),_e.setMode(C.LINES)):_e.setMode(C.TRIANGLES);else if(H.isLine){let Ot=K.linewidth;Ot===void 0&&(Ot=1),k.setLineWidth(Ot*Y()),H.isLineSegments?_e.setMode(C.LINES):H.isLineLoop?_e.setMode(C.LINE_LOOP):_e.setMode(C.LINE_STRIP)}else H.isPoints?_e.setMode(C.POINTS):H.isSprite&&_e.setMode(C.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)_s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))_e.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ot=H._multiDrawStarts,Se=H._multiDrawCounts,he=H._multiDrawCount,an=At?P.get(At).bytesPerElement:1,ts=J.get(K).currentProgram.getUniforms();for(let ln=0;ln<he;ln++)ts.setValue(C,"_gl_DrawID",ln),_e.render(Ot[ln]/an,Se[ln])}else if(H.isInstancedMesh)_e.renderInstances(ie,Te,H.count);else if($.isInstancedBufferGeometry){let Ot=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Se=Math.min($.instanceCount,Ot);_e.renderInstances(ie,Te,Se)}else _e.render(ie,Te)};function ye(b,V,$){b.transparent===!0&&b.side===Wn&&b.forceSinglePass===!1?(b.side=Qe,b.needsUpdate=!0,Dr(b,V,$),b.side=sn,b.needsUpdate=!0,Dr(b,V,$),b.side=Wn):Dr(b,V,$)}this.compile=function(b,V,$=null){$===null&&($=b),p=Ut.get($),p.init(V),T.push(p),$.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),b!==$&&b.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let K=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ft=H.material;if(ft)if(Array.isArray(ft))for(let wt=0;wt<ft.length;wt++){let Rt=ft[wt];ye(Rt,$,H),K.add(Rt)}else ye(ft,$,H),K.add(ft)}),p=T.pop(),K},this.compileAsync=function(b,V,$=null){let K=this.compile(b,V,$);return new Promise(H=>{function ft(){if(K.forEach(function(wt){J.get(wt).currentProgram.isReady()&&K.delete(wt)}),K.size===0){H(b);return}setTimeout(ft,10)}ht.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let fe=null;function Yn(b){fe&&fe(b)}function Bn(){Ri.stop()}function yc(){Ri.start()}let Ri=new ou;Ri.setAnimationLoop(Yn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(b){fe=b,mt.setAnimationLoop(b),b===null?Ri.stop():Ri.start()},mt.addEventListener("sessionstart",Bn),mt.addEventListener("sessionend",yc),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(V),V=mt.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,V,N),p=Ut.get(b,T.length),p.init(V),T.push(p),st.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),jt.setFromProjectionMatrix(st,wn,V.reversedDepth),et=this.localClippingEnabled,qt=xt.init(this.clippingPlanes,et),m=tt.get(b,_.length),m.init(),_.push(m),mt.enabled===!0&&mt.isPresenting===!0){let ft=y.xr.getDepthSensingMesh();ft!==null&&za(ft,V,-1/0,y.sortObjects)}za(b,V,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ot,at),O=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,O&&Lt.addToRenderList(m,b),this.info.render.frame++,qt===!0&&xt.beginShadows();let $=p.state.shadowsArray;Pt.render($,b,V),qt===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){let ft=V.cameras;if(H.length>0)for(let wt=0,Rt=ft.length;wt<Rt;wt++){let At=ft[wt];Mc(K,H,b,At)}O&&Lt.render(b);for(let wt=0,Rt=ft.length;wt<Rt;wt++){let At=ft[wt];vc(m,b,At,At.viewport)}}else H.length>0&&Mc(K,H,b,V),O&&Lt.render(b),vc(m,b,V);N!==null&&L===0&&(ct.updateMultisampleRenderTarget(N),ct.updateRenderTargetMipmap(N)),b.isScene===!0&&b.onAfterRender(y,b,V),bt.resetDefaultState(),w=-1,S=null,T.pop(),T.length>0?(p=T[T.length-1],qt===!0&&xt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function za(b,V,$,K){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||jt.intersectsSprite(b)){K&&Bt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(st);let wt=q.update(b),Rt=b.material;Rt.visible&&m.push(b,wt,Rt,$,Bt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||jt.intersectsObject(b))){let wt=q.update(b),Rt=b.material;if(K&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Bt.copy(b.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Bt.copy(wt.boundingSphere.center)),Bt.applyMatrix4(b.matrixWorld).applyMatrix4(st)),Array.isArray(Rt)){let At=wt.groups;for(let kt=0,Ht=At.length;kt<Ht;kt++){let Nt=At[kt],ie=Rt[Nt.materialIndex];ie&&ie.visible&&m.push(b,wt,ie,$,Bt.z,Nt)}}else Rt.visible&&m.push(b,wt,Rt,$,Bt.z,null)}}let ft=b.children;for(let wt=0,Rt=ft.length;wt<Rt;wt++)za(ft[wt],V,$,K)}function vc(b,V,$,K){let H=b.opaque,ft=b.transmissive,wt=b.transparent;p.setupLightsView($),qt===!0&&xt.setGlobalState(y.clippingPlanes,$),K&&k.viewport(D.copy(K)),H.length>0&&Lr(H,V,$),ft.length>0&&Lr(ft,V,$),wt.length>0&&Lr(wt,V,$),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function Mc(b,V,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Vn(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Ts:Cn,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let ft=p.state.transmissionRenderTarget[K.id],wt=K.viewport||D;ft.setSize(wt.z*y.transmissionResolutionScale,wt.w*y.transmissionResolutionScale);let Rt=y.getRenderTarget(),At=y.getActiveCubeFace(),kt=y.getActiveMipmapLevel();y.setRenderTarget(ft),y.getClearColor(F),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),O&&Lt.render($);let Ht=y.toneMapping;y.toneMapping=ri;let Nt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),qt===!0&&xt.setGlobalState(y.clippingPlanes,K),Lr(b,$,K),ct.updateMultisampleRenderTarget(ft),ct.updateRenderTargetMipmap(ft),ht.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let me=0,Te=V.length;me<Te;me++){let ve=V[me],_e=ve.object,Ot=ve.geometry,Se=ve.material,he=ve.group;if(Se.side===Wn&&_e.layers.test(K.layers)){let an=Se.side;Se.side=Qe,Se.needsUpdate=!0,Sc(_e,$,K,Ot,Se,he),Se.side=an,Se.needsUpdate=!0,ie=!0}}ie===!0&&(ct.updateMultisampleRenderTarget(ft),ct.updateRenderTargetMipmap(ft))}y.setRenderTarget(Rt,At,kt),y.setClearColor(F,Z),Nt!==void 0&&(K.viewport=Nt),y.toneMapping=Ht}function Lr(b,V,$){let K=V.isScene===!0?V.overrideMaterial:null;for(let H=0,ft=b.length;H<ft;H++){let wt=b[H],Rt=wt.object,At=wt.geometry,kt=wt.group,Ht=wt.material;Ht.allowOverride===!0&&K!==null&&(Ht=K),Rt.layers.test($.layers)&&Sc(Rt,V,$,At,Ht,kt)}}function Sc(b,V,$,K,H,ft){b.onBeforeRender(y,V,$,K,H,ft),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(y,V,$,K,b,ft),H.transparent===!0&&H.side===Wn&&H.forceSinglePass===!1?(H.side=Qe,H.needsUpdate=!0,y.renderBufferDirect($,V,K,H,b,ft),H.side=sn,H.needsUpdate=!0,y.renderBufferDirect($,V,K,H,b,ft),H.side=Wn):y.renderBufferDirect($,V,K,H,b,ft),b.onAfterRender(y,V,$,K,H,ft)}function Dr(b,V,$){V.isScene!==!0&&(V=U);let K=J.get(b),H=p.state.lights,ft=p.state.shadowsArray,wt=H.state.version,Rt=nt.getParameters(b,H.state,ft,V,$),At=nt.getProgramCacheKey(Rt),kt=K.programs;K.environment=b.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(b.isMeshStandardMaterial?ae:Gt).get(b.envMap||K.environment),K.envMapRotation=K.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,kt===void 0&&(b.addEventListener("dispose",it),kt=new Map,K.programs=kt);let Ht=kt.get(At);if(Ht!==void 0){if(K.currentProgram===Ht&&K.lightsStateVersion===wt)return wc(b,Rt),Ht}else Rt.uniforms=nt.getUniforms(b),b.onBeforeCompile(Rt,y),Ht=nt.acquireProgram(Rt,At),kt.set(At,Ht),K.uniforms=Rt.uniforms;let Nt=K.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Nt.clippingPlanes=xt.uniform),wc(b,Rt),K.needsLights=wu(b),K.lightsStateVersion=wt,K.needsLights&&(Nt.ambientLightColor.value=H.state.ambient,Nt.lightProbe.value=H.state.probe,Nt.directionalLights.value=H.state.directional,Nt.directionalLightShadows.value=H.state.directionalShadow,Nt.spotLights.value=H.state.spot,Nt.spotLightShadows.value=H.state.spotShadow,Nt.rectAreaLights.value=H.state.rectArea,Nt.ltc_1.value=H.state.rectAreaLTC1,Nt.ltc_2.value=H.state.rectAreaLTC2,Nt.pointLights.value=H.state.point,Nt.pointLightShadows.value=H.state.pointShadow,Nt.hemisphereLights.value=H.state.hemi,Nt.directionalShadowMap.value=H.state.directionalShadowMap,Nt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Nt.spotShadowMap.value=H.state.spotShadowMap,Nt.spotLightMatrix.value=H.state.spotLightMatrix,Nt.spotLightMap.value=H.state.spotLightMap,Nt.pointShadowMap.value=H.state.pointShadowMap,Nt.pointShadowMatrix.value=H.state.pointShadowMatrix),K.currentProgram=Ht,K.uniformsList=null,Ht}function bc(b){if(b.uniformsList===null){let V=b.currentProgram.getUniforms();b.uniformsList=Ps.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function wc(b,V){let $=J.get(b);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function Su(b,V,$,K,H){V.isScene!==!0&&(V=U),ct.resetTextureUnits();let ft=V.fog,wt=K.isMeshStandardMaterial?V.environment:null,Rt=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Bi,At=(K.isMeshStandardMaterial?ae:Gt).get(K.envMap||wt),kt=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ht=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Nt=!!$.morphAttributes.position,ie=!!$.morphAttributes.normal,me=!!$.morphAttributes.color,Te=ri;K.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Te=y.toneMapping);let ve=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_e=ve!==void 0?ve.length:0,Ot=J.get(K),Se=p.state.lights;if(qt===!0&&(et===!0||b!==S)){let $e=b===S&&K.id===w;xt.setState(K,b,$e)}let he=!1;K.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Se.state.version||Ot.outputColorSpace!==Rt||H.isBatchedMesh&&Ot.batching===!1||!H.isBatchedMesh&&Ot.batching===!0||H.isBatchedMesh&&Ot.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ot.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ot.instancing===!1||!H.isInstancedMesh&&Ot.instancing===!0||H.isSkinnedMesh&&Ot.skinning===!1||!H.isSkinnedMesh&&Ot.skinning===!0||H.isInstancedMesh&&Ot.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ot.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ot.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ot.instancingMorph===!1&&H.morphTexture!==null||Ot.envMap!==At||K.fog===!0&&Ot.fog!==ft||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==xt.numPlanes||Ot.numIntersection!==xt.numIntersection)||Ot.vertexAlphas!==kt||Ot.vertexTangents!==Ht||Ot.morphTargets!==Nt||Ot.morphNormals!==ie||Ot.morphColors!==me||Ot.toneMapping!==Te||Ot.morphTargetsCount!==_e)&&(he=!0):(he=!0,Ot.__version=K.version);let an=Ot.currentProgram;he===!0&&(an=Dr(K,V,H));let ts=!1,ln=!1,Vs=!1,be=an.getUniforms(),pn=Ot.uniforms;if(k.useProgram(an.program)&&(ts=!0,ln=!0,Vs=!0),K.id!==w&&(w=K.id,ln=!0),ts||S!==b){k.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),be.setValue(C,"projectionMatrix",b.projectionMatrix),be.setValue(C,"viewMatrix",b.matrixWorldInverse);let en=be.map.cameraPosition;en!==void 0&&en.setValue(C,Et.setFromMatrixPosition(b.matrixWorld)),gt.logarithmicDepthBuffer&&be.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&be.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,ln=!0,Vs=!0)}if(H.isSkinnedMesh){be.setOptional(C,H,"bindMatrix"),be.setOptional(C,H,"bindMatrixInverse");let $e=H.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),be.setValue(C,"boneTexture",$e.boneTexture,ct))}H.isBatchedMesh&&(be.setOptional(C,H,"batchingTexture"),be.setValue(C,"batchingTexture",H._matricesTexture,ct),be.setOptional(C,H,"batchingIdTexture"),be.setValue(C,"batchingIdTexture",H._indirectTexture,ct),be.setOptional(C,H,"batchingColorTexture"),H._colorsTexture!==null&&be.setValue(C,"batchingColorTexture",H._colorsTexture,ct));let mn=$.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&pt.update(H,$,an),(ln||Ot.receiveShadow!==H.receiveShadow)&&(Ot.receiveShadow=H.receiveShadow,be.setValue(C,"receiveShadow",H.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(pn.envMap.value=At,pn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(pn.envMapIntensity.value=V.environmentIntensity),ln&&(be.setValue(C,"toneMappingExposure",y.toneMappingExposure),Ot.needsLights&&bu(pn,Vs),ft&&K.fog===!0&&lt.refreshFogUniforms(pn,ft),lt.refreshMaterialUniforms(pn,K,W,Q,p.state.transmissionRenderTarget[b.id]),Ps.upload(C,bc(Ot),pn,ct)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ps.upload(C,bc(Ot),pn,ct),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&be.setValue(C,"center",H.center),be.setValue(C,"modelViewMatrix",H.modelViewMatrix),be.setValue(C,"normalMatrix",H.normalMatrix),be.setValue(C,"modelMatrix",H.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let $e=K.uniformsGroups;for(let en=0,Va=$e.length;en<Va;en++){let Ii=$e[en];Qt.update(Ii,an),Qt.bind(Ii,an)}}return an}function bu(b,V){b.ambientLightColor.needsUpdate=V,b.lightProbe.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function wu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(b,V,$){let K=J.get(b);K.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),J.get(b.texture).__webglTexture=V,J.get(b.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:$,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,V){let $=J.get(b);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};let Tu=C.createFramebuffer();this.setRenderTarget=function(b,V=0,$=0){N=b,E=V,L=$;let K=!0,H=null,ft=!1,wt=!1;if(b){let At=J.get(b);if(At.__useDefaultFramebuffer!==void 0)k.bindFramebuffer(C.FRAMEBUFFER,null),K=!1;else if(At.__webglFramebuffer===void 0)ct.setupRenderTarget(b);else if(At.__hasExternalTextures)ct.rebindTextures(b,J.get(b.texture).__webglTexture,J.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Nt=b.depthTexture;if(At.__boundDepthTexture!==Nt){if(Nt!==null&&J.has(Nt)&&(b.width!==Nt.image.width||b.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(b)}}let kt=b.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(wt=!0);let Ht=J.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ht[V])?H=Ht[V][$]:H=Ht[V],ft=!0):b.samples>0&&ct.useMultisampledRTT(b)===!1?H=J.get(b).__webglMultisampledFramebuffer:Array.isArray(Ht)?H=Ht[$]:H=Ht,D.copy(b.viewport),M.copy(b.scissor),I=b.scissorTest}else D.copy(vt).multiplyScalar(W).floor(),M.copy(Ft).multiplyScalar(W).floor(),I=zt;if($!==0&&(H=Tu),k.bindFramebuffer(C.FRAMEBUFFER,H)&&K&&k.drawBuffers(b,H),k.viewport(D),k.scissor(M),k.setScissorTest(I),ft){let At=J.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+V,At.__webglTexture,$)}else if(wt){let At=V;for(let kt=0;kt<b.textures.length;kt++){let Ht=J.get(b.textures[kt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+kt,Ht.__webglTexture,$,At)}}else if(b!==null&&$!==0){let At=J.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,At.__webglTexture,$)}w=-1},this.readRenderTargetPixels=function(b,V,$,K,H,ft,wt,Rt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=J.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&wt!==void 0&&(At=At[wt]),At){k.bindFramebuffer(C.FRAMEBUFFER,At);try{let kt=b.textures[Rt],Ht=kt.format,Nt=kt.type;if(!gt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-K&&$>=0&&$<=b.height-H&&(b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Rt),C.readPixels(V,$,K,H,Dt.convert(Ht),Dt.convert(Nt),ft))}finally{let kt=N!==null?J.get(N).__webglFramebuffer:null;k.bindFramebuffer(C.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(b,V,$,K,H,ft,wt,Rt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=J.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&wt!==void 0&&(At=At[wt]),At)if(V>=0&&V<=b.width-K&&$>=0&&$<=b.height-H){k.bindFramebuffer(C.FRAMEBUFFER,At);let kt=b.textures[Rt],Ht=kt.format,Nt=kt.type;if(!gt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ie),C.bufferData(C.PIXEL_PACK_BUFFER,ft.byteLength,C.STREAM_READ),b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Rt),C.readPixels(V,$,K,H,Dt.convert(Ht),Dt.convert(Nt),0);let me=N!==null?J.get(N).__webglFramebuffer:null;k.bindFramebuffer(C.FRAMEBUFFER,me);let Te=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Dh(C,Te,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ie),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ft),C.deleteBuffer(ie),C.deleteSync(Te),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,V=null,$=0){let K=Math.pow(2,-$),H=Math.floor(b.image.width*K),ft=Math.floor(b.image.height*K),wt=V!==null?V.x:0,Rt=V!==null?V.y:0;ct.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,$,0,0,wt,Rt,H,ft),k.unbindTexture()};let Eu=C.createFramebuffer(),Au=C.createFramebuffer();this.copyTextureToTexture=function(b,V,$=null,K=null,H=0,ft=null){ft===null&&(H!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=H,H=0):ft=0);let wt,Rt,At,kt,Ht,Nt,ie,me,Te,ve=b.isCompressedTexture?b.mipmaps[ft]:b.image;if($!==null)wt=$.max.x-$.min.x,Rt=$.max.y-$.min.y,At=$.isBox3?$.max.z-$.min.z:1,kt=$.min.x,Ht=$.min.y,Nt=$.isBox3?$.min.z:0;else{let mn=Math.pow(2,-H);wt=Math.floor(ve.width*mn),Rt=Math.floor(ve.height*mn),b.isDataArrayTexture?At=ve.depth:b.isData3DTexture?At=Math.floor(ve.depth*mn):At=1,kt=0,Ht=0,Nt=0}K!==null?(ie=K.x,me=K.y,Te=K.z):(ie=0,me=0,Te=0);let _e=Dt.convert(V.format),Ot=Dt.convert(V.type),Se;V.isData3DTexture?(ct.setTexture3D(V,0),Se=C.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ct.setTexture2DArray(V,0),Se=C.TEXTURE_2D_ARRAY):(ct.setTexture2D(V,0),Se=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,V.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,V.unpackAlignment);let he=C.getParameter(C.UNPACK_ROW_LENGTH),an=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ts=C.getParameter(C.UNPACK_SKIP_PIXELS),ln=C.getParameter(C.UNPACK_SKIP_ROWS),Vs=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ve.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ve.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,kt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ht),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Nt);let be=b.isDataArrayTexture||b.isData3DTexture,pn=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){let mn=J.get(b),$e=J.get(V),en=J.get(mn.__renderTarget),Va=J.get($e.__renderTarget);k.bindFramebuffer(C.READ_FRAMEBUFFER,en.__webglFramebuffer),k.bindFramebuffer(C.DRAW_FRAMEBUFFER,Va.__webglFramebuffer);for(let Ii=0;Ii<At;Ii++)be&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,J.get(b).__webglTexture,H,Nt+Ii),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,J.get(V).__webglTexture,ft,Te+Ii)),C.blitFramebuffer(kt,Ht,wt,Rt,ie,me,wt,Rt,C.DEPTH_BUFFER_BIT,C.NEAREST);k.bindFramebuffer(C.READ_FRAMEBUFFER,null),k.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||J.has(b)){let mn=J.get(b),$e=J.get(V);k.bindFramebuffer(C.READ_FRAMEBUFFER,Eu),k.bindFramebuffer(C.DRAW_FRAMEBUFFER,Au);for(let en=0;en<At;en++)be?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,mn.__webglTexture,H,Nt+en):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,mn.__webglTexture,H),pn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,$e.__webglTexture,ft,Te+en):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,$e.__webglTexture,ft),H!==0?C.blitFramebuffer(kt,Ht,wt,Rt,ie,me,wt,Rt,C.COLOR_BUFFER_BIT,C.NEAREST):pn?C.copyTexSubImage3D(Se,ft,ie,me,Te+en,kt,Ht,wt,Rt):C.copyTexSubImage2D(Se,ft,ie,me,kt,Ht,wt,Rt);k.bindFramebuffer(C.READ_FRAMEBUFFER,null),k.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else pn?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(Se,ft,ie,me,Te,wt,Rt,At,_e,Ot,ve.data):V.isCompressedArrayTexture?C.compressedTexSubImage3D(Se,ft,ie,me,Te,wt,Rt,At,_e,ve.data):C.texSubImage3D(Se,ft,ie,me,Te,wt,Rt,At,_e,Ot,ve):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ft,ie,me,wt,Rt,_e,Ot,ve.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ft,ie,me,ve.width,ve.height,_e,ve.data):C.texSubImage2D(C.TEXTURE_2D,ft,ie,me,wt,Rt,_e,Ot,ve);C.pixelStorei(C.UNPACK_ROW_LENGTH,he),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,an),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ts),C.pixelStorei(C.UNPACK_SKIP_ROWS,ln),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Vs),ft===0&&V.generateMipmaps&&C.generateMipmap(Se),k.unbindTexture()},this.initRenderTarget=function(b){J.get(b).__webglFramebuffer===void 0&&ct.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ct.setTextureCube(b,0):b.isData3DTexture?ct.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ct.setTexture2DArray(b,0):ct.setTexture2D(b,0),k.unbindTexture()},this.resetState=function(){E=0,L=0,N=null,k.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var tc=[["kantor","Kantor Wali Kota",0,6,"Pusat kota",""],["pantai","Pantai Mutiara",-72,3,"Pesisir","pantai|surf|liburan|berenang|penjaga pantai|lifeguard"],["pasar","Pasar Ikan",-32,3,"Pesisir","pedagang|jualan|pasar|penjual|lapak|toko|sembako|londri|laundry|baju|cucian"],["marina","Marina Layar",32,3,"Pesisir","nahkoda|nakhoda|pelayaran|kapten|kapal|marina|perahu|dermaga"],["pelabuhan","Pelabuhan Timur",72,3,"Pesisir","pelabuhan|nelayan|memancing|ikan|pelaut"],["kebun","Kebun Angin",-72,36,"Barat","petani|kebun|bertani|sawah|bunga|sawit|kebun sawit|panen|tukang bersih|bersih bersih|kebersihan"],["klinik","Rumah Sakit Teluk",-24,36,"Pusat kota","dokter|perawat|medis|sakit|bidan"],["wahana","Taman Bianglala",24,36,"Pusat kota","wahana|bianglala|hiburan|badut|bermain"],["stadion","Stadion Garuda",72,36,"Timur","sepak bola|bola|atlet|stadion|olahraga|voli|volley|badminton|basket|renang"],["sekolah","Sekolah Bahari",-72,72,"Barat","guru|murid|sekolah|pelajar|belajar|dosen"],["kafe","Kedai Senja",-24,72,"Pusat kota","bakso|koki|chef|makan|barista|kopi|masak|warung|kafe|cafe|mie ayam|mi ayam|nasi goreng|es teh|cilok|minuman|penjual kopi|tukang kopi"],["kota","Menara Niaga",24,72,"Pusat kota","programmer|pengusaha|arsitek|bisnis|direktur|gedung|kantoran|ceo|boss|bos muda|sultan|miliader|miliarder|tukang pos|kurir|supir|sopir|driver|angkot"],["seni","Panggung Warna",72,72,"Timur","penyanyi|penari|pelukis|seniman|musik|konser|panggung|aktor|artis|pengamen|gitar|lagu|lukis|melukis"],["bandara","Bandara Samudra",-72,108,"Selatan","pilot|pesawat|bandara|pramugari|penerbang"],["damkar","Pos Pemadam",-24,108,"Selatan","pemadam|damkar|kebakaran|api"],["polisi","Markas Polisi",24,108,"Selatan","polisi|satpam|tentara|detektif|polwan|keamanan"],["bengkel","Garasi Balap",72,108,"Selatan","mekanik|montir|bengkel|pembalap|mobil|motor"]].map(([i,t,e,n,s,r])=>({id:i,name:t,x:e,z:n,area:s,words:r}));var mu=document.querySelector("canvas"),Be=new Ta({antialias:!0,alpha:!1});Be.shadowMap.enabled=!1;Be.shadowMap.type=To;Be.toneMapping=Uo;Be.toneMappingExposure=1.08;Be.outputColorSpace=ke;var Q0=mu.parentElement;Be.domElement.id="world";Q0.prepend(Be.domElement);function cc(){let i=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight);ee.aspect=i,ee.zoom=Math.min(1,i/(9/16)),ee.updateProjectionMatrix();let t=Math.min(1920,Math.sqrt(1920*1080/i),3840/i);Be.setSize(Math.max(1,Math.round(t*i)),Math.max(1,Math.round(t)),!1)}window.addEventListener("gamefit",cc);var Kt=new ar,ee=new He(49,9/16,.1,100);typeof cc=="function"&&cc();Kt.background=new Wt("#88dcfb");Kt.fog=new or("#bfeaff",23,68);ee.position.set(0,6.85,10);ee.rotation.x=-.401;var Je=new bs(16773588,2.45);Je.position.set(-8,14,3);Je.castShadow=!0;Je.shadow.mapSize.set(2048,2048);Object.assign(Je.shadow.camera,{left:-9,right:9,top:12,bottom:-8,far:38});Je.shadow.normalBias=.028;Je.shadow.bias=-25e-5;var Ra=new _r(14284031,15909533,1.5),Da=new bs(8968447,.55);Da.position.set(11,8,-10);Kt.add(Je,Ra,Da);var ec=new Map;function tg(i,t,e){var a;if(typeof document>"u")return new Wt(t);let n=document.createElement("canvas");n.width=4,n.height=256;let s=(a=n.getContext)==null?void 0:a.call(n,"2d");if(typeof(s==null?void 0:s.createLinearGradient)!="function")return new Wt(t);let r=s.createLinearGradient(0,0,0,256);r.addColorStop(0,i),r.addColorStop(.56,t),r.addColorStop(1,e),s.fillStyle=r,s.fillRect(0,0,4,256);let o=new Ms(n);return o.colorSpace=ke,o}var nc={day:{sky:["#3da4e8","#87dbfb","#e2f6ff"],fog:12905727,sun:16773588,sunI:2.45,skyC:14284031,gndC:15909533,hemiI:1.5,rim:8968447,rimI:.55},sunset:{sky:["#2d6ca6","#f29e74","#ffe4ad"],fog:16768440,sun:16764811,sunI:2.55,skyC:16769727,gndC:13205095,hemiI:1.38,rim:16757611,rimI:.65},twilight:{sky:["#11213b","#24416e","#4d6791"],fog:3098994,sun:11062271,sunI:1.4,skyC:7575760,gndC:2896466,hemiI:1.25,rim:16769658,rimI:.88},day_rain:{sky:["#4b6b84","#7b9ab2","#b4cad8"],fog:10401222,sun:14543615,sunI:1.45,skyC:12112096,gndC:8753302,hemiI:1.42,rim:10143979,rimI:.45},sunset_rain:{sky:["#344768","#876878","#bfa095"],fog:10126469,sun:15253147,sunI:1.45,skyC:12364213,gndC:7168358,hemiI:1.25,rim:15052168,rimI:.55},twilight_rain:{sky:["#0b1526","#192c49","#354a68"],fog:2307410,sun:8562651,sunI:1.05,skyC:5797539,gndC:2173247,hemiI:1.15,rim:12112895,rimI:.7}},Ua="";function Us(i="day",t=!1){let e=Object.hasOwn(nc,i)?i:"day",n=t&&Object.hasOwn(nc,e+"_rain")?e+"_rain":e;if(Ua===n)return;Ua=n;let s=nc[n];ec.has(n)||ec.set(n,tg(...s.sky)),Kt.background=ec.get(n),Kt.fog.color.setHex(s.fog),Je.color.setHex(s.sun),Je.intensity=s.sunI,Ra.color.setHex(s.skyC),Ra.groundColor.setHex(s.gndC),Ra.intensity=s.hemiI,Da.color.setHex(s.rim),Da.intensity=s.rimI}function uu(i,t){if(i==="auto"){let e=Math.floor(t/55%3);return["day","sunset","twilight"][e]}return["day","sunset","twilight"].includes(i)?i:"day"}Us("day");var ci=new ni,Fs=new Map,hc=new ni;{let i=hc.index.array,t=[];for(let e=0;e<i.length;e++)(e<18||e>=24)&&t.push(i[e]);hc.setIndex(t)}var gu=new ii(1,1);gu.rotateX(-Math.PI/2);var Rr=new ii(1,1),Ir=new vi,fu=new ge,ic=new Hn,Ye=new G,Ae=new G,Ai=new En,Aa=new G,Ca=new ge,sc=new un,q1=new G,Ns=!0,Ln={visibleAreas:0,totalAreas:0,lod2dAreas:0,culledAreas:0,visibleBlocks:0,mode:"2D"};function xu(){ee.updateMatrixWorld(),fu.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),Ir.setFromProjectionMatrix(fu)}function Xe(i,t,e,n=1.5){return ic.center.set(i,t,e),ic.radius=n,Ir.intersectsSphere(ic)}function Ar(i=!0){Ns=!!i,Ln.mode=Ns?"2D":"3D";try{typeof Be<"u"&&Be.shadowMap&&(Be.shadowMap.enabled=!Ns,Ns||(Je.shadow.mapSize.set(1024,1024),Je.shadow.needsUpdate=!0))}catch{}}function Xt(i,t=0,e=0,n=0){let s=new zn;return i.add(s),s.position.set(t,e,n),s}function A(i,t,e,n,s,r,o,a){Fs.has(a)||Fs.set(a,new Mi({color:a,side:sn}));let l=new Le(ci,Fs.get(a));return l.castShadow=l.receiveShadow=!0,l.position.set(t,e,n),l.scale.set(s,r,o),i.add(l),l}function Oe(i,t,e,n,s,r,o,a=0,l=0){Fs.has(o)||Fs.set(o,new Mi({color:o,side:sn}));let c=new Le(Rr,Fs.get(o));return c.position.set(t,e,n),c.scale.set(s,r,1),c.rotation.set(l,a,0),i.add(c),c}var Nn=Xt(Kt),_t=1647930,St=16773066,pe=9585447,Zt=16756e3,Jt=14235442;function oe(...i){return A(Nn,...i)}oe(0,-.22,-2,10,.42,24,13339232);for(let i=-6;i<34;i++)for(let t=-4;t<5;t++)oe(1.02*t+Math.abs(i%2)*.51,-.05,5.6-i*.6,1,.1,.58,[15908224,15381371,16304781,15579001][(t+12+i*i)%4]);for(let i of[-3.5,3.65]){oe(i,.01,-4,.12,.03,20,St);for(let t=-13;t<6;t+=2)if(!(i>0&&t<=-7)){oe(i+Math.sign(i)*.45,.36,t,.65,.72,.65,pe),oe(i+Math.sign(i)*.45,.77,t,.73,.13,.73,St);for(let e=-1;e<=1;e++)oe(i+Math.sign(i)*.45+e*.19,.94,t,.27,.34,.46,3907156)}}oe(0,-.63,-22,80,.2,42,40892);for(let i=0;i<110;i++)oe(Math.sin(i*17)*13,-.52,-15-i%14,.3+i%4*.35,.03,.11,12647679);for(let i=-8;i<=8;i+=1.5)oe(i,.52,-14,.22,1.1,.22,pe);oe(0,.89,-14,18,.16,.21,12676405);for(let i=-10;i<=10;i++){let t=3+Math.abs(Math.sin(i*34+4))*4.2,e=Xt(Nn,i*2.48,-.35,-25-Math.abs(i%3)*2);if(e.rotation.y=.21,Oe(e,0,t/2,0,2.42,t,[16757577,16613473,16446155,5291200][(i+12)%4]),Oe(e,0,t,.03,2.64,.34,St),i%2)for(let n=0;n<4;n++)Oe(e,0,t+.28+.22*n,.02,2.62-.56*n,.24,i%3?13849398:2127998);else Oe(e,.4,t+.48,.02,.84,.72,5533828),Oe(e,.4,t+.92,.04,.92,.18,St);for(let n=1.35;n<t-.55;n+=1.45)for(let s of[-.7,0,.7])Oe(e,s,n,.05,.46,.82,s===0&&i%2?16762962:2643062),Oe(e,s,n-.44,.07,.6,.09,St)}oe(0,-.61,-28,54,.51,10,9405296);oe(0,-.39,-23,54,.18,.63,6329673);for(let i=0;i<7;i++)oe(-5.3,.6+i*1.12,-19,2.6-i*.14,1.12,2.6-i*.14,i%2?St:Jt);oe(-5.3,8.05,-19,2.2,.26,2.2,_t);oe(-5.3,8.75,-19,1.35,1.18,1.35,Zt);oe(-5.3,9.45,-19,2,.28,2,Jt);for(let[i,t]of[[-3.84,-4.5],[4.99,-8],[-5.1,-12]]){let e=Xt(Nn,i,0,t);for(let n=0;n<11;n++)A(e,0,.23+n*.4,0,.4,.4,.4,n%2?9326130:11035449);for(let n=0;n<8;n++){let s=Xt(e,0,4.4,0);s.rotation.y=n*Math.PI/4;for(let r=0;r<5;r++)A(s,0,.25-(r-2)**2*.14,.38*r,.55-r*.05,.23,.51,[1279314,5880898,2331466][n%3])}}var vn=Xt(Kt,0,0,-18);A(vn,0,-.25,0,3,.52,1,Jt);A(vn,0,0,0,3.2,.15,1.1,St);A(vn,0,1.35,0,.08,2.7,.08,_t);for(let i=1;i<=8;i++)A(vn,.085*i,2.65-i*.29,0,.17*i,.29,.07,St);var dn=Xt(Nn,-.72,0,1.18);dn.rotation.y=-.08;dn.scale.setScalar(.86);for(let i of[-1.18,1.18])for(let t of[-.44,.44])A(dn,i,.52,t,.18,1,.18,pe);A(dn,0,.81,0,2.65,.42,1,pe);for(let i=-2;i<=2;i++)A(dn,0,1.055,i*.255,2.94,.15,.25,i%2?12808758:13928003);A(dn,.45,1.15,0,.65,.035,.84,St);for(let i=0;i<4;i++)A(dn,.4,1.173,.12*i-.25,.42,.013,.023,_t);var ai=Xt(Kt,-.08,1.03,1.18);ai.scale.setScalar(.86);A(ai,0,.07,0,.48,.14,.32,Jt);A(ai,0,.23,0,.14,.28,.14,pe);A(ai,0,.39,0,.27,.16,.24,pe);var qn=Xt(Nn,-2.87,0,-9.65);qn.rotation.y=.22;for(let i of[-1.24,1.24])A(qn,i,1.62,0,.14,3.24,.14,pe),A(qn,i,2.25,.6,.08,.5,.08,_t),A(qn,i,2.06,.6,.32,.38,.32,Zt);for(let i=-4;i<=4;i++){let t=i%2?St:Jt;A(qn,i*.36,2.97,0,.36,.16,2.1,t).rotation.x=.29,A(qn,i*.36,2.55,1,.36,.28,.13,t),A(qn,i*.36,2.37,1,.26,.12,.13,t)}A(qn,0,.57,.24,2.8,1.14,1.2,1537399);A(qn,0,1.17,.24,3,.14,1.36,pe);for(let i=-5;i<=5;i++)A(qn,i*.23,1.32,.54,.21,.24,.4,[Zt,Jt,8761906][(i+6)%3]);for(let i of[-6,-3,0,3.6])for(let t of[-1,1]){let e=t*(i>2?1.97:i>=0?2.4:i>-5?3.1:3.99);if(t<0&&i===0)continue;let n=Xt(Nn,e,0,i);A(n,0,.21,0,.78,.42,1.27,11359017),A(n,0,.47,0,.87,.12,1.36,St);for(let s=-2;s<=2;s++){let r=.65+.1*Math.cos(s*5+i);A(n,.05,r,s*.25,.65,.32,.27,s%2?2922581:8436018),A(n,.18*Math.sin(s),r+.21,s*.23,.18,.16,.18,[Jt,Zt,St][(2+s)%3])}}for(let i of[-3.76,4.09]){let t=Xt(Nn,i,0,-11.6);A(t,0,1.8,0,.12,3.6,.12,_t),A(t,0,3.42,0,.5,.13,.5,_t),A(t,0,3.76,0,.39,.57,.39,16768105),A(t,0,4.1,0,.64,.14,.64,_t),A(t,0,4.24,0,.31,.18,.31,_t)}for(let i=0;i<13;i++){let t=(i-6)*.64,e=3.86-.62*(1-(t/4)**2);oe(t,e,-11.6,.67,.035,.035,_t).rotation.z=.078*t;for(let n=0;n<4;n++)oe(t,e-.06-n*.085,-11.6,.38-n*.09,.09,.043,[Jt,St,Zt,1024681][i%4])}var _u=[];for(let i=-4;i<=4;i++){let t=Xt(Kt,i*6,5.65+Math.cos(i*2)*.62,-35);for(let e=0;e<4;e++)A(t,e*.86,0,0,1.52,.37+Math.sin(e)*.84,.8,16777215);t.visible=!1,_u.push({root:t,baseX:i*6.8,y:5.85+Math.cos(i*2)*.62,speed:.28+Math.abs(i)%3*.09})}var yu=[];for(let i=0;i<3;i++){let t=Xt(Kt);A(t,0,0,0,.22,.16,.56,16514559),A(t,0,.02,.32,.12,.08,.16,Zt);let e=A(t,-.3,.04,0,.46,.06,.24,16514559),n=A(t,.3,.04,0,.46,.06,.24,16514559);t.visible=!1,yu.push({bird:t,wingL:e,wingR:n,phase:i*2.15,cx:-1.2+i*2.6,cz:-18-i*2.4,rx:4.8+i*1.1,rz:2.6+i*.7,y:6.6+i*.9})}var Pn=Xt(Kt,5.6,-.52,-16.8);A(Pn,0,.16,0,.78,.32,.78,Jt);A(Pn,0,.48,0,.52,.34,.52,St);A(Pn,0,.78,0,.24,.28,.24,Jt);A(Pn,0,1.02,0,.22,.22,.22,16770938);Pn.visible=!1;var Os=Xt(Kt,-5.3,8.76,-19);for(let i of[-1,1])A(Os,i*2.1,0,0,3.2,.36,.42,16773263),A(Os,i*4.2,0,0,2.2,.52,.64,16769643);Os.visible=!1;for(let i=-10;i<11;i++){let t=i*.83;oe(t,.04,-23,.82,.74,.84,i%2?6793808:2590554),i%3===0&&oe(t,.59,-23,.66,.68,.74,4491066)}for(let i of[-1,1])oe(-5.3+i*.56,8.76,-18.3,.1,1.14,.1,_t);oe(-5.3,9.7,-19,1.34,.24,1.34,Jt);oe(-5.3,10.02,-19,.22,.42,.22,_t);A(vn,.36,2.8,0,.72,.33,.08,Jt);A(vn,-.74,1,0,1.15,1.14,.09,16760613);A(dn,-.27,1.23,-.25,.54,.17,.45,684146);A(dn,-.27,1.33,-.25,.5,.04,.41,St);A(dn,-.27,1.4,-.25,.53,.1,.43,Jt);A(dn,1.03,1.19,.32,.42,.1,.37,_t);A(dn,1.03,1.32,.32,.24,.21,.24,Zt);A(dn,1.03,1.46,.32,.08,.1,.08,Zt);var pc=[],mc=[];for(let i of[-1,1]){oe(i*10,-.32,-2,10,.54,24,5478736),oe(i*6.67,-.05,-2,3.34,.08,24,4543338);for(let t=0;t<14;t++)oe(i*6.67,0,8-t*1.64,.084,.03,.82,St);for(let t of[4.84,8.46])for(let e=0;e<24;e++)oe(i*t,.032,9.5-e,.35,.15,.97,e%2?St:12167313);oe(i*9.27,0,-2,1.32,.09,24,15316100);for(let t of[-9,-3,3])for(let e=-2;e<=2;e++)oe(i*(6.67+e*.59),0,t,.34,.032,1.02,St);for(let t=0;t<5;t++){let e=Xt(Nn,i*12.15,0,-12+t*3.95);e.rotation.y=-i*.86;let n=[1215640,16762195,14967633,4231108,7322741][t+(i>0?1:0)]||Jt,s=t%2?4.9:7.1;A(e,0,s/2,0,3.5,s,3.1,n),A(e,0,s,0,3.74,.28,3.36,St);for(let r=0;r<4;r++)A(e,0,s+.24+r*.28,0,3.72-.72*r,.29,3.3,r%2?11026486:13981502);for(let r of[-1.06,0,1.06])A(e,r,1.2,1.56,.9,2.35,.07,_t),A(e,r,1.52,1.61,.74,1.35,.07,6605530),s>6&&(A(e,r,5.15,1.57,.72,1.12,.07,_t),A(e,r,4.55,1.65,.92,.14,.28,St));for(let r=-4;r<=4;r++)A(e,r*.4,3.08,1.96,.4,.15,1.15,r%2?St:n).rotation.x=.28,A(e,r*.4,2.8,2.47,.4,.3,.13,r%2?St:n)}for(let t of[-10.6,-6.4,-1.4,2.4,5.4]){let e=i*9.82;oe(e,1.45,t,.32,2.9,.32,pe);for(let n=0;n<3;n++)oe(e,2.55+n*.74,t,2.15-.48*n,1.05,2.15-.48*n,[1410144,4761927,9620288][n])}for(let t of[-7.2,-1.4,2.1]){let e=i*4.73;oe(e,1.85,t,.13,3.7,.13,_t),oe(e,3.84,t,.38,.58,.38,16768387),oe(e,4.2,t,.58,.15,.58,_t),oe(e,4.36,t,.28,.19,.28,_t)}for(let t=0;t<3;t++){let e=Xt(Kt,i*5.87,0,0),n=i,s=[Jt,1288604,Zt,3313382][t+(i===1?1:0)];A(e,0,.62,0,1.38,.62,3.05,s),A(e,0,1.18,-.16,1.22,.66,1.76,2312035),A(e,0,1.54,-.16,1.34,.15,1.9,St),A(e,0,.38,1.54,1.34,.16,.12,_t),A(e,0,.38,-1.54,1.34,.16,.12,_t);for(let a of[-1,1]){A(e,a*.48,.7,1.55,.28,.18,.06,St),A(e,a*.48,.7,-1.55,.26,.15,.06,Jt),A(e,a*.62,1.2,-.2,.07,.48,.11,s);for(let l of[-.96,.96])A(e,a*.66,.32,l,.22,.64,.64,_t)}pc.push({car:e,dir:n,phase:t/3+(i>0?.14:0)});let r=Xt(Kt,i*8.98,0,0);A(r,0,.84,0,.52,.6,.38,s),A(r,0,1.36,0,.62,.54,.56,16758141),A(r,0,1.65,0,.67,.22,.61,pe);let o=[-1,1].map(a=>A(r,a*.14,.28,0,.22,.56,.26,_t));for(let a of[-1,1])A(r,a*.35,.86,0,.16,.48,.22,s);mc.push({body:r,feet:o,phase:t*5+i})}}for(let i=0;i<26;i++)oe((i-13)*1.11,.16,-13.86,1.1,.3,.4,i%2?St:Zt);function gc(i,t=ci,e=!0){let n=new ki(t,new Mi({side:sn}),i);return n.castShadow=e,n.receiveShadow=!0,n.count=0,Kt.add(n),n}function qe(i,t){t.traverse(e=>{e.geometry===ci&&(i.setMatrixAt(i.count,e.matrixWorld),i.setColorAt(i.count++,e.material.color))})}function Ia(i,t=!0){let e=[],n=[],s=[],r=[],o=new un;for(let c of i){c.matrixWorld.decompose(Ye,Ai,Ae);let f=Math.abs(Ai.x)<.02&&Math.abs(Ai.z)<.02,h=c.matrixWorld.elements,d=Math.abs(h[0])*.5+Math.abs(h[4])*.5+Math.abs(h[8])*.5,u=Math.abs(h[1])*.5+Math.abs(h[5])*.5+Math.abs(h[9])*.5,g=Math.abs(h[2])*.5+Math.abs(h[6])*.5+Math.abs(h[10])*.5;sc.min.set(h[12]-d,h[13]-u,h[14]-g),sc.max.set(h[12]+d,h[13]+u,h[14]+g),o.union(sc);let x=c.material.color;c.geometry===Rr?n.push({m:c.matrixWorld.clone(),c:x}):f&&(Ae.y<=.16&&Ae.x>=.18&&Ae.z>=.18||Ae.y<=.32&&(Ae.x>=8||Ae.z>=8))?(Aa.set(Ye.x,Ye.y+Ae.y*.5,Ye.z),Ca.compose(Aa,Ai,new G(Ae.x,1,Ae.z)),e.push({m:Ca.clone(),c:x})):f&&Ae.z<=.09&&Ae.x>=.3&&Ae.y>=.3?(Aa.set(0,0,Ae.z*.5).applyQuaternion(Ai).add(Ye),Ca.compose(Aa,Ai,new G(Ae.x,Ae.y,1)),n.push({m:Ca.clone(),c:x})):f&&Ye.y-Ae.y*.5<=.12?s.push({m:c.matrixWorld.clone(),c:x}):r.push({m:c.matrixWorld.clone(),c:x})}let a=new zn;Kt.add(a);let l=(c,f,h)=>{if(!c.length)return null;let d=new ki(f,new Mi({side:sn}),c.length);d.castShadow=h&&t,d.receiveShadow=!0,d.frustumCulled=!1;for(let u=0;u<c.length;u++)d.setMatrixAt(u,c[u].m),d.setColorAt(u,c[u].c);return d.count=c.length,a.add(d),d};return l(e,gu,!1),l(n,Rr,!1),l(s,hc,!0),l(r,ci,!0),{group:a,bounds:o,blocks:i.length,quads:e.length+n.length}}Nn.updateMatrixWorld();var Ei={pier:[],leftRoad:[],leftShops:[],rightRoad:[],rightShops:[],harbor:[],backdrop:[]};Nn.traverse(i=>{i.geometry!==ci&&i.geometry!==Rr||(i.matrixWorld.decompose(Ye,Ai,Ae),Ye.z<=-22.2?Ei.backdrop.push(i):Ye.z<=-14.2?Ei.harbor.push(i):Ye.x<-10.5?Ei.leftShops.push(i):Ye.x<-7.2?Ei.leftRoad.push(i):Ye.x>10.5?Ei.rightShops.push(i):Ye.x>7.2?Ei.rightRoad.push(i):Ei.pier.push(i))});var rc=Object.entries(Ei).filter(([,i])=>i.length).map(([i,t])=>({name:i,...Ia(t,i!=="backdrop")}));Kt.remove(Nn);var tn=gc(960,ci,!1);tn.frustumCulled=!1;tn.instanceMatrix.setUsage(va);var Ne=gc(3072,ci,!0);Ne.frustumCulled=!1;Ne.instanceMatrix.setUsage(va);var Ji=Xt(Kt,0,0,-5.5);for(let i=0;i<7;i++){let t=(i-3)*1.12,e=3.55-.42*(1-(t/3.4)**2);A(Ji,t,e,0,1.16,.04,.04,_t),A(Ji,t,e-.26,0,.32,.44,.32,[Jt,Zt,1623224][i%3]),A(Ji,t,e-.52,0,.12,.14,.12,Zt)}Ji.visible=!1;var Un=Xt(Kt,-4,0,-20.8);A(Un,0,-.22,0,4.2,.56,1.35,16777215);A(Un,0,.1,0,4.35,.16,1.42,827299);A(Un,-.2,.62,0,2.7,.86,1.12,16777215);A(Un,-.2,.68,.58,2.2,.32,.06,2446195);A(Un,-.85,1.22,0,.55,.55,.55,Jt);A(Un,-.85,1.56,0,.58,.14,.58,_t);Un.visible=!1;var Zi=Xt(Kt,3.8,9.8,-26.5);for(let i=0;i<4;i++){let t=[1.1,2.05,2.45,1.7][i],e=[Jt,Zt,2082232,St][i];A(Zi,0,i*.65,0,t,.68,t,e)}A(Zi,0,-.95,0,.78,.56,.78,pe);Zi.visible=!1;var Ki=Xt(Kt,3.15,0,-12.5);A(Ki,0,.35,0,1.25,.7,1.25,_t);A(Ki,0,.86,0,.95,.36,.95,St);A(Ki,0,1.42,0,.64,.82,.64,Zt);var xc=Xt(Ki,0,2.12,0);A(xc,0,0,0,.52,.52,.18,16770155).rotation.z=.785;A(xc,0,0,0,.18,.52,.52,16770155).rotation.x=.785;Ki.visible=!1;function Fn(){let i=Xt(Kt);return i.visible=!1,i}var on=Fn();A(on,0,.24,0,.46,.12,1.38,823176);A(on,0,.29,-.15,.36,.06,.88,2240581);A(on,0,.78,.54,.11,1.04,.11,St);A(on,0,1.28,.52,.78,.1,.1,_t);for(let i of[-1,1])A(on,i*.36,1.28,.52,.16,.13,.13,Jt);A(on,0,1.1,.63,.22,.22,.14,16771189);A(on,0,.2,-.54,.16,.38,.38,_t);A(on,0,.2,.56,.16,.38,.38,_t);A(on,0,.38,-.58,.3,.14,.16,Jt);var li=Fn(),Qi=Fn(),Na=Fn(),ji=Fn(),On=Fn(),uc=Fn(),Pa=Fn(),Ba=Fn();for(let i=0;i<6;i++){let t=.42+i*.32;A(uc,Math.sin(i*1.4)*.14,i*.52,Math.cos(i*1.4)*.14,t,.42,t,i%2?8316911:14285823)}for(let[i,t,e,n]of[[0,1.25,0,Jt],[-.52,1.05,.18,Zt],[.54,1.08,-.14,2279636],[0,1.62,-.22,15488664]])A(Pa,i,t,e,.68,.78,.68,n),A(Pa,i,t-.48,e,.14,.12,.14,n),A(Pa,i*.45,t*.5-.15,e*.45,.04,.95,.04,St);A(Ba,0,.04,0,1.48,.07,1.48,725021);A(Ba,-.82,.35,0,.1,.68,1.48,pe).rotation.z=-.38;A(Ba,.82,.35,0,.1,.68,1.48,pe).rotation.z=.38;var ka=16056319,eg=8546029;A(li,0,.12,0,1.32,1.12,.94,ka);A(li,0,.74,0,.98,.18,.76,ka);for(let i=-1;i<=1;i++)A(li,i*.47,-.53,0,.34,.28,.87,11528953);for(let i of[-1,1])A(li,i*.76,-.49,.18,.22,.76,.36,ka).rotation.z=i*.31,A(li,i*.26,.29,.49,.14,.26,.06,_t),A(li,i*.47,.07,.49,.21,.1,.055,16746156);A(li,0,.01,.5,.21,.24,.06,_t);A(li,0,-.09,.54,.15,.11,.04,16729714);A(Qi,-.34,.48,0,.77,1.14,.74,Jt);A(Qi,-.34,1.03,0,.89,.24,.82,St);A(Qi,.05,.02,0,1.64,.57,.85,Jt);A(Qi,.05,-.27,0,1.73,.19,.93,_t);A(Qi,.74,.12,0,.41,.39,.87,St);for(let i=0;i<3;i++)A(Qi,-.01+i*.16,.54-i*.087,.43,.09,.3,.05,St).rotation.z=.6;for(let i=-2;i<=2;i++){let t=.9-Math.abs(i)*.25;A(Na,i*.48,t*.35,0,.54,t,.81,4736613),A(Na,i*.48,-.21,0,.54,.19,.78,3354962)}for(let i of[-1,1])A(Na,i*.33,.06,.42,.33,.077,.05,Zt).rotation.z=i*.35;for(let i=-2;i<=2;i++)A(ji,i*.5,0,0,.52,.24,1.8-Math.abs(i)*.45,eg),A(ji,i*.5,0,.93-Math.abs(i)*.225,.21,.11,.04,i%2?Zt:7208954);A(ji,0,.28,0,1.35,.4,1,2278878);A(ji,0,.56,0,.9,.19,.76,9633786);A(ji,0,-.19,0,1.35,.13,1.2,3801076);A(On,0,0,0,.74,1.34,.72,ka);A(On,0,.78,0,.64,.26,.64,Jt);A(On,0,1.01,0,.39,.22,.41,Jt);A(On,0,1.18,0,.16,.19,.21,Jt);A(On,0,.24,.37,.42,.42,.06,_t);A(On,0,.24,.41,.3,.3,.04,6941439);for(let i of[-1,1])A(On,i*.46,-.51,0,.28,.55,.48,Jt);A(On,0,-.8,0,.64,.22,.62,_t);A(On,0,-1.12,0,.44,.51,.43,16740402);A(On,0,-1.51,0,.24,.55,.26,Zt);var Ze=Fn(),Ci=Fn(),Dn=14745599,Fa=1054260,ng=2433842;for(let[i,t]of[[Ze,Fa],[Ci,ng]]){A(i,0,1.78,0,1.02,.98,.84,t),A(i,0,.98,0,.72,.73,.5,t);for(let e of[-1,1])A(i,e*.19,.37,0,.31,.64,.4,t),A(i,e*.21,.11,.08,.34,.19,.54,t),A(i,e*.56,1.35,0,.26,.77,.36,t).rotation.z=-e*.78}A(Ze,0,1.85,.44,.73,.54,.06,Dn);A(Ze,0,2.13,.44,.52,.12,.06,Dn);A(Ze,0,1.54,.44,.48,.13,.06,Dn);A(Ze,0,1.75,.49,.09,.11,.05,Fa);A(Ze,0,.97,.28,.08,.67,.06,Dn);for(let i of[-1,1])A(Ze,i*.18,1.92,.49,.18,.2,.05,Fa),A(Ze,i*.09,1.52,.49,.038,.09,.05,Fa),A(Ze,i*.56,1.35,.22,.08,.64,.04,Dn).rotation.z=-i*.78,A(Ze,i*.78,1.58,.22,.14,.14,.04,Dn),A(Ze,i*.19,.37,.23,.09,.56,.045,Dn),A(Ze,i*.19,.4,.24,.14,.14,.045,Dn),A(Ze,i*.21,.1,.38,.22,.08,.045,Dn),A(Ci,i*.22,1.84,.44,.29,.34,.06,16776953),A(Ci,i*.22,1.82,.49,.1,.17,.05,1117979),A(Ci,i*.21,2.07,.45,.25,.054,.05,920852).rotation.z=i*.22;for(let i=0;i<3;i++)A(Ze,0,1.22-i*.15,.29,.53-i*.055,.067,.065,Dn);A(Ze,0,.72,.29,.46,.1,.08,Dn);for(let i=-3;i<=3;i++){let t=.31+.18*Math.cos(i*2);A(Ci,i*.154,2.19+t*.4,0,.12,t,.44,1381661).rotation.z=-i*.17}A(Ci,0,1.5,.45,.17,.14,.06,460816);A(Ci,0,1.46,.49,.12,.045,.04,16749171);function ig(i,t,e){let n=i.phase==="bones"?Ze:Ci,s=i.ash;s>=1||(n.position.set(t+i.dx,i.dy,e),n.scale.set((1+s*.2)*.84,(1-s)*.84,.97*.84),n.rotation.set(0,-.13,i.roll),n.updateMatrixWorld(),qe(Ne,n))}function sg(i,t,e){let{u:n,kind:s,dx:r,dy:o}=i,a=(l,c,f,h,d=1,u=0)=>{l.position.set(c,f,h),l.scale.setScalar(d),l.rotation.z=u,l.updateMatrixWorld(),qe(Ne,l)};if(s==="ghost"&&a(li,t+r,2.76+o+Math.max(0,1-n*5)*2,e,Math.min(.9,n*7),Math.sin(n*16)*.1),s==="kick"&&n<.55){let l=Math.min(1,n/.24);a(Qi,t-1.15-2.3*(1-l)**2-9*Math.max(0,n-.34),1.16+l*.38,e+.45,.96,-1.36+l*1.74)}s==="zap"&&n<.58&&a(Na,t,3.65+.09*Math.sin(n*16),e,Math.min(.95,n*8,(.58-n)*7)),s==="ufo"&&a(ji,t+.12*Math.sin(n*12),4.13+10*Math.max(0,n-.73),e,Math.min(1,n*7)),s==="rocket"&&a(On,t+r-.58,1.08+o,e+.34,Math.min(.9,n*6),.12),s==="tornado"&&(uc.rotation.y=n*26,a(uc,t+r*.45,.15+o*.55,e,Math.min(1.05,n*7),Math.sin(n*18)*.16)),s==="balloon"&&a(Pa,t+r,2.08+o,e,Math.min(1,n*6.5),Math.sin(n*10)*.08),s==="trapdoor"&&a(Ba,t,.02,e,Math.min(1,n*10,Math.max(0,(1-n)*6)))}var Bs=new Map,rg=new yi({color:5253138,transparent:!0,opacity:.23}),og=new ur(.64,16);function du(i){let t=Xt(i,0,.53,0),e=16771975,n=16094738,s=14684231;A(t,0,0,0,1.07,.18,.99,n),A(t,0,.02,0,1.08,.1,1,9773120);for(let o of[-.075,.105])A(t,0,o,0,1.12,.06,1.04,e);for(let o of[-1,1]){for(let a of[-1,1])A(t,o*.47,.205,a*.43,.15,.23,.15,Zt),A(t,o*.49,.34,a*.45,.105,.105,.105,e),A(t,o*.32,.02,a*.515,.08,.08,.04,4453857).rotation.z=.785;A(t,o*.46,.19,0,.14,.2,.18,Zt),A(t,o*.55,.045,0,.05,.14,.14,2479823).rotation.x=.785,A(t,0,.215,o*.43,.21,.23,.14,Zt),A(t,0,.33,o*.43,.17,.17,.14,e).rotation.z=.785,A(t,0,.08,o*.535,.235,.235,.055,e).rotation.z=.785,A(t,0,.08,o*.57,.165,.165,.05,s).rotation.z=.785,A(t,-.025,.119,o*.6,.05,.05,.018,16766172)}let r=Xt(t);return A(r,0,0,0,.035,.27,.035,16777198),A(r,0,0,0,.21,.034,.034,16777198),r}var ag=[[/polisi|polwan/i,{role:"officer",shirt:3495575,style:0}],[/satpam/i,{role:"guard",shirt:3297359,style:0}],[/pemadam|damkar/i,{role:"fire",shirt:15356195,style:-1}],[/pilot/i,{role:"pilot",shirt:16448250,style:-1}],[/nahkoda|nakhoda/i,{role:"pilot",shirt:16777215,style:-1}],[/bakso|koki|chef|cilok|barista/i,{role:"cook",shirt:14435373,style:-1}],[/dokter|perawat/i,{role:"medic",shirt:16318463,style:1}],[/petani|nelayan/i,{role:"farmer",shirt:3511396,style:-1}],[/guru/i,{role:"teacher",shirt:1668973,style:2}],[/presiden|bupati|walikota|kepala desa|pak r[tw]|tentara/i,{role:"official",shirt:2307153,style:-1}],[/pengusaha|bos|ceo|sekretaris/i,{role:"executive",shirt:4798832,style:2}],[/sultan|raja|miliad|miliard/i,{role:"royal",shirt:9117776,style:-1}],[/maling/i,{role:"thief",shirt:3555404,style:0}],[/penyanyi|artis|pengamen/i,{role:"singer",shirt:11547019,style:1}],[/atlet|bola|voli|volley/i,{role:"athlete",shirt:14890294,style:-1}],[/supir|sopir|driver|mekanik|montir/i,{role:"driver",shirt:2583186,style:-1}],[/pedagang|londri|laundry|bersih/i,{role:"vendor",shirt:2461803,style:3}],[/tukang pos|kurir/i,{role:"post",shirt:16744486,style:0}],[/hakim/i,{role:"judge",shirt:2238266,style:2}],[/hantu/i,{role:"ghost",shirt:15203068,style:-1}],[/pelukis/i,{role:"painter",shirt:4677304,style:-1}],[/programmer|arsitek|developer/i,{role:"tech",shirt:1854059,style:-1}]],oc=new Map;function lg(i){if(!i||typeof i!="string")return null;let t=i.toLowerCase().trim();if(!t)return null;if(oc.has(t))return oc.get(t);let e=ag.find(([s])=>s.test(t)),n=e?e[1]:null;return oc.set(t,n),n}function Ds(i,t,e,n,s,r,o,a=!1,l=null,c=null,f=!1,h=null,d=null){d&&d.id!=null&&(t=d.id);let u=d||h,g=Bs.get(i);if(g&&(!!g.shine!==f||g.costume!==d)&&(Kt.remove(g.root),g=null),!g){let R=Xt(Kt),E=Xt(R),L=[],N=[12480834,16758141,8931111,15309156][Math.floor(t/5)%4],w=[4399901,2496811,10176549][t%3],S=a?222060:(u==null?void 0:u.shirt)??[Jt,8409556,2198226,15235360,42365,13716608][t%6],D=new Le(og,rg);D.rotation.x=-Math.PI/2,D.position.y=.017,R.add(D);for(let I of[-1,1]){let F=Xt(E,I*.175,.67,0),Z=Xt(E,I*.46,1.29,0);if(L.push(F,Z),(h==null?void 0:h.slot)!=null){A(F,0,-.145,0,.296,.31,.36,_t);let B=Xt(F,0,-.29,0),Q=Xt(B,0,-.28,0);A(B,0,-.13,0,.286,.3,.33,_t),A(Q,0,0,.05,.31,.16,.46,4269347),A(Q,0,-.07,.05,.32,.06,.47,St),F.userData={knee:B,foot:Q}}else A(F,0,-.28,0,.296,.56,.36,_t),A(F,0,-.54,.05,.31,.21,.46,4269347),A(F,0,-.63,.05,.32,.06,.47,St);A(Z,0,-.19,0,.225,.4,.34,S),A(Z,0,-.49,0,.22,.25,.33,N)}A(E,0,.986,0,.69,.71,.47,S),A(E,0,1.24,.24,.12,.18,.04,St),A(E,.17,1.1,.24,.12,.09,.04,Zt);let M=Xt(E,0,1.72,0);A(M,0,0,0,.91,.82,.79,N),A(M,0,.39,0,.98,.26,.87,w),A(M,0,.13,-.34,.96,.59,.2,w),A(M,-.24,.25,.39,.41,.18,.1,w);for(let I of[-1,1])A(M,I*.47,.19,0,.065,.32,.78,w),A(M,I*.21,-.03,.407,.087,.14,.035,_t),M.userData[I]=A(M,I*.21,.105,.403,.15,.037,.04,w),A(M,I*.32,-.14,.403,.115,.055,.02,15171681),A(M,I*.48,-.06,0,.11,.2,.17,N);if(M.userData.mouth=A(M,0,-.239,.406,.16,.038,.03,w),A(M,.094,-.216,.406,.04,.05,.03,w),!a){let I=f?-1:(u==null?void 0:u.style)??Math.floor(t/17)%4;if((u==null?void 0:u.role)==="royal"&&!f&&du(M),["official","executive","judge"].includes(u==null?void 0:u.role)&&(A(E,0,1.14,.28,.32,.47,.055,St),A(E,0,1.09,.32,.105,.52,.05,u.role==="judge"?_t:Jt),u.role==="official"&&(A(M,0,.56,0,.96,.31,.86,1448999),A(E,-.19,1.19,.33,.19,.07,.04,Jt),A(E,-.19,1.12,.33,.19,.07,.04,St))),(u==null?void 0:u.role)==="teacher"&&(A(E,.27,.97,.33,.42,.54,.12,8532793).rotation.z=-.16,A(E,.27,1.06,.41,.27,.08,.03,Zt)),(u==null?void 0:u.role)==="athlete"){A(M,0,.26,0,1.03,.105,.93,St);for(let F of[-1,1])A(E,F*.12,1,.29,.082,.37,.04,St)}if(((u==null?void 0:u.role)==="vendor"||(u==null?void 0:u.role)==="post")&&(A(E,0,1,.31,.105,1,.05,pe).rotation.z=.76,A(E,.29,.76,.36,.49,.34,.17,pe),A(E,.29,.82,.46,.51,.14,.04,Zt)),(u==null?void 0:u.role)==="singer"){for(let F of[-1,1])A(M,F*.54,0,0,.18,.37,.36,Zt);A(M,.42,-.2,.31,.06,.06,.65,_t),A(M,.29,-.2,.6,.27,.065,.065,_t),A(M,.15,-.2,.6,.14,.14,.14,Zt)}if((u==null?void 0:u.role)==="ghost"){A(M,0,.45,0,1.04,.19,.97,St);for(let F of[-1,1])A(M,F*.52,-.08,0,.13,1,.94,St)}if((u==null?void 0:u.role)==="pilot"){A(M,0,.56,0,1.07,.25,.96,_t),A(M,0,.45,.52,.99,.08,.38,_t),A(M,0,.56,.49,.37,.08,.04,Zt),A(E,0,1.09,.29,.12,.52,.05,_t);for(let F of[-1,1])A(E,F*.27,1.33,.28,.21,.07,.04,Zt)}if((u==null?void 0:u.role)==="cook"){A(M,0,.57,0,.94,.31,.89,16777215);for(let F of[-.34,0,.34])A(M,F,.77,0,.41,.27,.95,16777215);A(E,0,.94,.29,.6,.55,.07,St),A(E,0,1.19,.34,.54,.08,.04,Jt)}if((u==null?void 0:u.role)==="kite"&&(A(E,.95,2.09,.12,.025,3.27,.025,St).rotation.z=-.27,A(E,1.39,3.8,.12,.85,.85,.075,Jt).rotation.z=Math.PI/4,A(E,1.39,3.8,.17,.06,1.2,.04,St),A(E,1.39,3.8,.17,1.2,.06,.04,Zt)),(u==null?void 0:u.role)==="medic"&&(A(E,.17,1.16,.29,.21,.064,.04,Jt),A(E,.17,1.16,.29,.064,.21,.04,Jt)),(u==null?void 0:u.role)==="thief"){A(M,0,-.257,.425,.96,.27,.1,_t);for(let F=0;F<3;F++)A(E,0,.82+F*.17,0,.71,.078,.49,St)}if((u==null?void 0:u.role)==="officer"||(u==null?void 0:u.role)==="guard"){A(E,.19,1.18,.28,.15,.19,.05,Zt),A(E,0,.74,0,.74,.14,.53,_t);for(let F of[-1,1])A(E,F*.23,1,.285,.104,.63,.05,11855932);A(E,0,.91,.292,.7,.12,.05,16579203),A(M,0,.53,.53,.19,.17,.05,Zt)}if((u==null?void 0:u.role)==="fire"&&(A(M,0,.54,0,1.06,.24,.98,16106532),A(M,0,.69,0,.62,.15,.82,15219496),A(M,0,.43,.46,1.06,.08,.35,16106532),A(E,0,.92,.29,.71,.11,.05,16773494),A(E,0,1.15,.29,.71,.09,.05,16773494)),(u==null?void 0:u.role)==="farmer"&&(A(M,0,.48,0,1.34,.11,1.34,14393932),A(M,0,.62,0,.96,.18,.96,13208890),A(M,0,.77,0,.52,.18,.52,15119714),A(E,0,1.25,.25,.66,.12,.14,Jt)),(u==null?void 0:u.role)==="driver"&&(A(M,0,.51,0,1.04,.2,.95,1920890),A(M,0,.39,.48,1.02,.08,.38,_t),A(M,0,.52,.49,.26,.09,.04,Zt),A(E,0,1.02,.29,.12,.68,.045,St).rotation.z=-.55),(u==null?void 0:u.role)==="painter"&&(A(M,.08,.56,0,1.02,.2,.98,13055564),A(M,.12,.68,0,.22,.1,.22,13055564),A(E,0,.94,.28,.58,.52,.06,St),A(E,-.14,1.02,.32,.14,.14,.03,2927073),A(E,.12,.9,.32,.15,.14,.03,Zt),A(E,.02,.8,.32,.14,.12,.03,Jt)),(u==null?void 0:u.role)==="tech"){for(let F of[-1,1])A(M,F*.53,0,0,.16,.34,.32,2213848);A(M,0,.48,0,.98,.08,.22,_t),A(M,0,-.02,.43,.78,.2,.06,2213848),A(E,0,1.12,.29,.3,.2,.04,2213848)}if(I===0)A(M,0,.52,0,1.03,.18,.95,S),A(M,0,.38,.46,1.03,.1,.45,S),A(M,0,.53,.49,.23,.13,.03,St);else if(I===1)A(M,0,.56,-.22,.54,.27,.41,w),A(M,0,.47,-.22,.56,.09,.43,S),A(M,.38,.21,.4,.18,.18,.055,Zt);else if(I===2){for(let F of[-1,1]){for(let Z of[-.15,.1])A(M,F*.215,Z,.44,.35,.036,.035,_t);for(let Z of[.054,.37])A(M,F*Z,-.02,.44,.036,.265,.035,_t)}A(M,0,.01,.44,.11,.033,.035,_t)}else I===3&&(A(M,0,.49,0,1.11,.15,1.03,Zt),A(M,0,.62,0,.84,.18,.81,Zt),A(M,0,.57,0,.87,.065,.85,Jt));for(let F of[-1,1])A(E,F*.235,1,.245,.06,.58,.045,St)}if(a&&!f&&(A(M,0,.53,0,1.08,.31,.97,_t),A(M,0,.43,0,1.1,.088,1,Zt),A(M,0,.356,.5,1,.075,.42,_t),A(M,0,.54,.51,.19,.17,.07,Zt)),a&&(A(E,0,.98,-.248,.12,.93,.04,Zt).rotation.z=-.73),c){D.visible=!1;for(let I of[-1,1])A(E,I*.69,2.22,0,.052,.83,.056,_t),A(E,I*.69,1.89,0,.14,.14,.17,Zt)}g={root:R,body:E,head:M,limbs:L,costume:d,shine:f?du(M):null},Bs.set(i,g)}let{root:x,body:m,head:p,limbs:_}=g;if(!l&&!c&&(m.rotation.z=0,m.scale.setScalar(1),m.position.set(0,0,0),a||(_[1].rotation.z=_[3].rotation.z=0)),g.shine){let R=(We*.84+t*.37)%2;g.shine.position.set(R<1?-.51:.51,.38,.48),g.shine.rotation.z=R*1.57,g.shine.scale.setScalar(.01+1.18*Math.sin(R*Math.PI)**6)}let T=i.startsWith("visitor:")?.72:a?o!=null&&o.walk?.74:.84:.84-.14*In.smoothstep(-n,0,6);if(x.scale.setScalar(T),x.visible=!0,x.position.set(e,0,n),x.rotation.y=s,m.position.y=Math.abs(r)*.085+.018*Math.sin(We*3+t),p.rotation.y=.105*Math.sin(We*2+t),a||(p.userData.mouth.scale.y=o!=null&&o.talking?.095+.055*Math.sin(We*24):.038,p.rotation.x=o!=null&&o.talking?.06*Math.sin(We*7):0),_.forEach((R,E)=>R.rotation.x=r*(E===0||E===3?.65:-.65)),!a&&!l&&!h&&(o!=null&&o.react)&&(o.react==="cheer"?(m.position.y+=.22*Math.abs(Math.sin(We*9+t)),_[1].rotation.z=-2.25+.35*Math.sin(We*11+t),_[3].rotation.z=2.25-.35*Math.sin(We*11+t),p.rotation.x=-.12):o.react==="shock"&&(m.position.y+=.09*Math.abs(Math.sin(We*16+t)),_[1].rotation.x=-2.15,_[3].rotation.x=-2.15,p.rotation.x=-.18)),h&&(x.scale.setScalar(h.scale||1),m.rotation.x=h.lean||0,m.rotation.z=h.roll||0,m.position.y+=h.y||0,p.rotation.y+=h.turn||0,h.speaking&&(p.userData.mouth.scale.y=.11+.065*Math.sin(We*25)),p.rotation.x+=h.nod||0,_[1].rotation.x=h.left??_[1].rotation.x,_[3].rotation.x=h.right??_[3].rotation.x,_[1].rotation.z=h.wave||0,_[3].rotation.z=h.spread||0,_[0].rotation.x+=h.kickL||0,_[2].rotation.x+=h.kickR||0,h.slot!=null)){let R=m.rotation.x;m.position.z=-.67*Math.sin(R),m.position.y+=.67*(1-Math.cos(R));let E=Math.acos(In.clamp(1+h.y/.57,.1,1));for(let S of[_[0],_[2]])if(S.rotation.x-=R+E,S.userData.knee.rotation.x=2*E,S.userData.foot.rotation.x=-E,h.sit&&(S.rotation.x-=h.sit*1.44,S.userData.knee.rotation.x+=h.sit*1.44),h.pedal!=null){let D=h.pedal+(S===_[0]?0:Math.PI),M=.06+.118*Math.cos(D),I=.33+.118*Math.sin(D),F=Math.acos(Math.min(1,Math.hypot(M,I)/(.57*h.scale)));S.rotation.x=-R-Math.atan2(M,I)-F,S.userData.knee.rotation.x=2*F,S.userData.foot.rotation.x=-R-S.rotation.x-2*F}let L=["senang","tertawa"].includes(h.mood),N=h.mood==="kaget",w=h.mood==="marah"?.49:h.mood==="sedih"?-.46:L?-.15:0;for(let S of[-1,1])p.userData[S].rotation.z=w*S,p.userData[S].position.y=N?.21:.105;p.userData.mouth.scale.set(L?.26:N?.13:.16,N?.15:L?.085:.038,.03),m.position.y+=L?.023*Math.sin(We*7):0,p.rotation.z=h.mood==="jahil"?.18:L?.055*Math.cos(We*3):0}if(c){let R=4*Math.tan(ee.fov*Math.PI/360)/480,E=new G(c.x-270,480-c.y,-4/R).multiplyScalar(R);ee.localToWorld(E);let L=hg;L.position.copy(E),L.quaternion.copy(ee.quaternion),L.scale.setScalar(63*R),L.updateMatrixWorld(),qe(Ne,L),x.position.copy(E).add(new G(0,(f?-32:-15)*R,0).applyQuaternion(ee.quaternion)),x.quaternion.copy(ee.quaternion),x.rotateZ(c.sway),x.scale.setScalar(46*R),m.position.set(0,-2.63,0),_[1].rotation.z=-2.76,_[3].rotation.z=2.76,_[0].rotation.x=c.kick*.52,_[2].rotation.x=-c.kick*.52}if(a){let R=o.mood,E=R==="marah",L=R==="sedih",N=R==="kaget",w=R==="tertawa",S=Math.sin(We*18),D=R&&!o.film?Math.min(1,(o.age-2.3)*3,(7-o.age)*3):0;p.rotation.y-=D*(R==="jahil"?1.85:1.42),p.rotation.x=L?.32:N?-.19:E?.15+o.hit*.25:w?.18*S:0,p.rotation.z=R==="jahil"?-.22:R==="senang"?.09*Math.sin(We*6):0;for(let M of[-1,1])p.userData[M].rotation.z=M*(E?.58:L?-.43:0),p.userData[M].position.y=N?.21:R==="jahil"&&M===1?.19:.105;p.userData.mouth.scale.y=R?.09+.055*S+(N?.08:0):.038,_[1].rotation.x=E?-1.92+o.hit*1.42:-.9-La*.65,_[3].rotation.x=N?-2.5:w?-1.2+.28*S:R==="senang"?-1.5:0,_[3].rotation.z=o.gesture==="wave"?2.38+.38*Math.sin(We*13):0,o.gesture==="wave"&&(_[3].rotation.x=-.2),m.position.y+=w?.055*(S+1):N?.12:0}if(l&&(sg(l,e,n),x.rotation.y=s+l.spin,x.position.x+=l.dx,x.position.z+=l.dz,m.rotation.z=l.roll,m.scale.setScalar(l.scale),m.position.set(Math.sin(l.roll)*l.scale,1+l.dy-Math.cos(l.roll)*l.scale,0),_[1].rotation.z=-l.arms,_[3].rotation.z=l.arms,_[0].rotation.x=Math.sin(l.u*29)*.8,_[2].rotation.x=-_[0].rotation.x),m.visible=!1,x.updateMatrixWorld(),(c||l||Xe(e,1.2,n,2.4))&&(l!=null&&l.phase?ig(l,e,n):qe(Ne,m)),o){let R=x.scale.x,E=new G(e,R*(f?3.04:a?2.74:2.63),n).project(ee),L=new G(e+R*.55,R*2.63,n).project(ee),N=480*ee.aspect/ee.zoom;Oa.push({...o,mayor:a,x:270+N*E.x,y:480-480*E.y/ee.zoom,r:N*(L.x-E.x)})}}var ac=[[-.11,.02,-.5],[.79,-1.42,-.26],[1.58,-3.08,-.22],[2.37,-4.92,-.19],[3.16,-6.94,-.16],[3.88,-9.17,-.12],[2.77,-10.62,.31],[1.54,-11.46,.58],[.22,-11.93,.78],[-1.59,-12.04,.85],[-3.14,-12.22,1.1]];function cg(i,t){let e=Math.min(Math.floor(i),ac.length-2),[n,s,r]=ac[e].map((o,a)=>In.lerp(o,ac[e+1][a],i-e));return[n-3*t,s-.48*t,r]}var hg=ji.clone(),We=0,La=0;function fc(i,t,e,n,s){var T,y,R,E,L,N,w,S,D,M;We=t,Oa.length=0,Ne.count=0,j.clearRect(0,0,540,960);let r=(s-(((T=i.gesture)==null?void 0:T.time)??0))/1e3,o=r>=0&&r<3?(y=i.gesture)==null?void 0:y.kind:null,a=o?{wave:"senang",laugh:"tertawa",desk:"marah"}[o]:e>2.3&&e<7?(R=i.queue[0])==null?void 0:R.emotion:null,l=o==="desk"?Math.max(0,1-Math.abs(r-.9)*5):a==="marah"?Math.max(0,1-Math.abs(e-3.2)*5):0;i.shot?(ee.position.set(...i.shot.eye),ee.lookAt(...i.shot.target)):(ee.position.x=.074*l*Math.sin(e*96),ee.position.y=6.85+.046*l*Math.sin(e*123)),xu();let c=0;for(let I of rc){let F=Ir.intersectsBox(I.bounds);I.group.visible=F,F&&c++}!i.explore&&!i.inCity&&(Ln.visibleAreas=c,Ln.totalAreas=rc.length,Ln.culledAreas=rc.length-c,Ln.lod2dAreas=0),tn.count=0;for(let{car:I,dir:F,phase:Z}of pc){let W=Math.PI*.81,ot=2*(19+W),at=(t*1.86+Z*ot)%ot,vt=Math.min(Math.PI,Math.max(0,(at-19)/.81));I.position.x=F*(6.67-.81*Math.cos(vt)),I.position.z=at<19?8-at:at>19+W?-11+at-19-W:-11-.81*Math.sin(vt),I.rotation.y=Math.PI-F*vt,I.visible=!1,Xe(I.position.x,.9,I.position.z,2.1)&&(I.updateMatrixWorld(),qe(tn,I))}for(let{body:I,feet:F,phase:Z}of mc)I.position.z=-6+Math.sin(t*.19+Z)*5.8,I.rotation.y=Math.cos(t*.19+Z)>0?0:Math.PI,I.visible=!1,Xe(I.position.x,.95,I.position.z,1.3)&&(F[0].position.z=.12*Math.sin(t*7+Z),F[1].position.z=-F[0].position.z,I.updateMatrixWorld(),qe(tn,I));for(let I of _u){let Z=((I.baseX+t*I.speed+32)%64+64)%64-32,B=I.y+.18*Math.sin(t*.5+I.baseX);Xe(Z,B,-35,3.8)&&(I.root.position.set(Z,B,-35),I.root.updateMatrixWorld(),qe(tn,I.root))}for(let I of yu){let F=t*.36+I.phase,Z=I.cx+Math.cos(F)*I.rx,B=I.cz+Math.sin(F)*I.rz,Q=I.y+.28*Math.sin(t*1.6+I.phase);if(!Xe(Z,Q,B,1.2))continue;I.bird.position.set(Z,Q,B),I.bird.rotation.set(0,-F,Math.sin(F)*.12);let W=Math.sin(t*7.2+I.phase)*.48;I.wingL.rotation.z=W,I.wingR.rotation.z=-W,I.bird.updateMatrixWorld(),qe(tn,I.bird)}Xe(Pn.position.x,0,Pn.position.z,1.6)&&(Pn.position.y=-.52+.08*Math.sin(t*2.4),Pn.rotation.set(.08*Math.sin(t*1.9),t*.2,.09*Math.cos(t*2.1)),Pn.updateMatrixWorld(),qe(tn,Pn)),(Ua.startsWith("twilight")||Ua.startsWith("sunset"))&&Xe(-5.3,8.76,-19,5.5)&&(Os.rotation.y=t*.95,Os.updateMatrixWorld(),qe(tn,Os));let f=((E=i.city)==null?void 0:E.level)||i.cityLevel||1;if(!i.explore){if(f>=2&&Xe(0,3.3,-5.5,4.5)&&(Ji.position.y=.05*Math.sin(t*2.2),Ji.updateMatrixWorld(),qe(tn,Ji)),f>=3){let I=-1.8-Math.sin(t*.25)*4.2;Xe(I,.5,-20.8,3.6)&&(Un.position.set(I,.05*Math.sin(t*2.6),-20.8),Un.rotation.set(0,Math.cos(t*.25)<0?0:Math.PI,.04*Math.sin(t*2.2)),Un.updateMatrixWorld(),qe(tn,Un))}if(f>=4){let I=3.8+Math.sin(t*.16)*3.6,F=9.8+Math.sin(t*.9)*.55;Xe(I,F,-26.5,3)&&(Zi.position.set(I,F,-26.5),Zi.rotation.y=t*.22,Zi.updateMatrixWorld(),qe(tn,Zi))}f>=5&&Xe(3.15,1.2,-12.5,2.2)&&(xc.rotation.y=t*1.6,Ki.updateMatrixWorld(),qe(tn,Ki))}tn.instanceMatrix.needsUpdate=!0,tn.instanceColor.needsUpdate=!0,vn.position.x=1.05+Math.sin(t*.32)*2.22,vn.position.y=.05*Math.sin(t*2.3),vn.rotation.z=.055*Math.sin(t*2),vn.visible=Xe(vn.position.x,1.1,vn.position.z,3.4),ai.visible=Xe(ai.position.x,1.2,ai.position.z,1.4);for(let{root:I}of Bs.values())I.visible=!1;let h=i.explore;if(h&&!h.hidden){h.riding&&(on.position.set(h.x,0,h.z),on.rotation.set(0,h.angle,h.lean||0),on.scale.setScalar(.78),on.updateMatrixWorld(),qe(Ne,on));let I=h.riding?{scale:.72,y:.22+.02*Math.sin(t*18),roll:h.lean||0,left:-1.15,right:-1.15}:null;Ds("visitor:"+h.id,h.id,h.x,h.z,h.angle,h.riding?0:h.step,h.talking?{talking:!0}:null,!1,null,null,!!h.crowned,I,i.costume)}for(let I of i.cast||[]){let F=I.slot===0||I.role==="hero"||I.role==="guard";Ds(I.key||"scene:"+I.role+":"+I.id,I.id,I.x,I.z,I.angle,I.step,null,!1,null,null,!!I.crowned,I,F?i.costume:null)}if(typeof ks<"u")for(let I of ks.values())I.count=0;if(i.movingItems&&xg(i),i.props){let I=new Pe,F=new Wt;for(let[Z,B,Q,W,ot,at,vt,Ft=0,zt=0,jt=0]of i.props)I.position.set(Z,B,Q),I.scale.set(W,ot,at),I.rotation.set(zt,jt,Ft),I.updateMatrix(),Ne.setMatrixAt(Ne.count,I.matrix),Ne.setColorAt(Ne.count++,F.setHex(vt))}let d=In.clamp(e/1.15,0,1),u=1-d*d*(3-2*d),g=i.queue[0],x=g?Mu(g,e):null,m=!!(n||s<(((L=i.fireworks)==null?void 0:L.until)||0)||s<(i.partyUntil||0)||g&&!g.chat&&!g.effect&&e>7.65&&e<9.4),p=!!(x&&x.u>.12&&x.u<.85);for(let I=0;I<i.queue.length&&((N=i.shot)==null?void 0:N.type)!=="mayor";I++){let F=i.queue[I],Z=I+u,B=I===0&&!F.effect&&!F.ride?Math.max(0,e-(F.chat?7.2:8.55)):0,Q=I===0?x:null,[W,ot,at]=cg(Z,B),vt=B||u?Math.sin(t*14):0,Ft=I===0&&i.costume?i.costume:!F.gift&&!F.chat?lg(F.job):null,zt=I>0&&!u?p?"shock":m?"cheer":null:null;Ds(F.name+":"+F.id,F.id,W,ot,B?-1.72:at,vt,B||Q?null:{name:F.name,index:I,priority:F.priority,react:zt,talking:((w=i.shot)==null?void 0:w.type)==="guest"},!1,Q,null,!!F.crowned,null,Ft)}La=!((S=i.queue[0])!=null&&S.chat)&&e>6.85&&e<7.68?Math.min(1,(e-6.85)*2,(7.68-e)*7):0,ai.position.y=1.02+La*.76,ai.rotation.z=La*.25,((D=i.shot)==null?void 0:D.type)!=="guest"&&Ds("mayor",3,-1.36,2.25,2.54,0,{name:"Wali Kota \u2022 "+i.mayor,mood:a,hit:l,gesture:o,film:!!i.shot,walk:((M=i.shot)==null?void 0:M.type)==="walk",age:o?2.3+r:e},!0,null,null,!!i.mayorCrowned);let _=wg(i.follow,s);if(_&&Ds("follow:"+_.id,_.id,0,0,0,0,null,!1,null,_,!!i.follow.crowned),(n==null?void 0:n.label)==="Parade untuk"||(n==null?void 0:n.kind)==="parade")for(let I=0;I<6;I++)Ds("parade"+I,I,(s-n.time)*.003-3-I*1.2,3.77,1.29,Math.sin(t*15));for(let[I,{root:F}]of Bs)F.visible||(Kt.remove(F),Bs.delete(I));Ne.instanceMatrix.needsUpdate=!0,Ne.instanceColor.needsUpdate=!0,Be.render(Kt,ee)}function vu(i=!1){let d=[],u=[],g=[],x=[],m=[],p={left:-101,right:101,top:-13.25,bottom:125},_,T,y;function R(U,O){T=U,y=O,_=Xt(Kt,U,0,O)}function E(U){let O=[];return U.traverse(Y=>{(Y.geometry===ci||Y.geometry===Rr)&&O.push(Y)}),O}let L={pantai:[16768137,2472383,1155666],pasar:[16757844,15157048,St],wahana:[10626390,16761907,2472383],pelabuhan:[3238838,16761907,15157048],marina:[16775656,3238838,2472383],bandara:[St,2472383,_t],kebun:[15157048,2724960,16775656],stadion:[2724960,3238838,16775656],kota:[5475774,St,3556441],seni:[5453708,15159692,16761907],klinik:[16775656,2472383,15157048],sekolah:[16775656,3238838,St],kafe:[15969656,15157048,pe],polisi:[16775656,3238838,_t],damkar:[16775656,15157048,16761907],bengkel:[16775656,16761907,3556441]};function N(U){let[O,Y,C]=L[U.id]||[St,Jt,_t],rt=U.id==="kota"?22:U.id==="wahana"?15:U.id==="klinik"?12:8.5,ht=U.id==="stadion"||U.id==="bandara"?24:18,gt=Xt(Kt,U.x,0,U.z-10);for(let X of[0,Math.PI,Math.PI/2,-Math.PI/2]){let J=Xt(gt);J.rotation.y=X;let ct=X===0||X===Math.PI?ht:10,Gt=X===0||X===Math.PI?5:ht/2;Oe(J,0,rt/2,Gt,ct,rt,O,0),Oe(J,0,rt+1.1,Gt,ct*.92,2.2,Y,0),Oe(J,0,rt*.52,Gt+.06,ct*.55,rt*.28,C,0)}gt.updateMatrixWorld();let k=Ia(E(gt),!1);return Kt.remove(gt),k.group.visible=!1,k}function w(U,O=!0){_.updateMatrixWorld();let Y=Ia(E(_),O);Y.group.visible=!1;let C=N(U);g.push({site:U,...Y,lod2d:C}),Kt.remove(_)}function S(){_.updateMatrixWorld();let U={nw:[],ne:[],sw:[],se:[],floor:[]};for(let O of E(_)){if(O.matrixWorld.decompose(Ye,Ai,Ae),Ae.x>=180||Ae.z>=120){U.floor.push(O);continue}let Y=(Ye.z<56?"n":"s")+(Ye.x<0?"w":"e");U[Y].push(O)}for(let[O,Y]of Object.entries(U)){if(!Y.length)continue;let C=Ia(Y,!1);C.group.visible=!1,u.push({name:O,...C})}Kt.remove(_)}function D(U,O,Y,C,rt=3){d.push({x:T+U,z:y+O,w:Y/2,d:C/2,h:rt})}let M=(...U)=>A(_,...U);function I(U,O,Y,C,rt,ht){return D(U,O,Y,rt,C),M(U,C/2,O,Y,C,rt,ht)}function F(U,O,Y,C,rt=_t,ht=7){let gt=document.createElement("canvas");gt.width=512,gt.height=96;let k=gt.getContext("2d");k.fillStyle="#"+rt.toString(16).padStart(6,"0"),k.fillRect(0,0,512,96),k.fillStyle="#fff9d9",k.font="900 60px Segoe UI, sans-serif",k.textAlign="center",k.textBaseline="middle",k.fillText(C.toUpperCase(),256,46,475);let X=new Ms(gt);X.colorSpace=ke;let J=new Le(new ii(ht,ht*96/512),new yi({map:X}));J.position.set(T+U,O,y+Y),Kt.add(J),m.push(J)}function Z(U,O){I(U,O,.52,6.1,.52,pe);for(let Y=0;Y<7;Y++){let C=Y*2*Math.PI/7,rt=Xt(_,U,6.1,O);rt.rotation.y=C;for(let ht=0;ht<4;ht++)A(rt,0,.28-(ht-1.4)**2*.3,.42+ht*.66,.82-.09*ht,.32,.74,[2724960,7718210,1155666][Y%3])}M(U,5.7,O,1,.54,.9,9851951)}function B(U,O,Y){I(U,O,.58,3.2,.58,pe);let C=[1807712,6733122,16750761,3712875][Y%4];M(U,3.6,O,3.1,2.05,2.8,C),M(U-.28,4.95,O,2.25,1.4,2.15,Y%4===2?16760520:7718210),M(U+.88,4.35,O+.38,1.75,1.25,1.5,C)}function Q(U,O){I(U,O,.16,4.5,.16,_t),M(U,4.65,O,.48,.78,.48,16768903),M(U,5.12,O,.74,.14,.74,_t)}function W(U,O){I(U,O,2.7,.47,.74,pe),M(U,.86,O-.32,2.64,.55,.14,13663555);for(let Y of[-1,1])M(U+Y*1.15,.68,O,.16,.16,.8,_t)}function ot(U,O,Y,C,rt){let ht=Math.ceil(C/.6);for(let gt=0;gt<ht;gt++){let k=U-C/2+(gt+.5)*C/ht,X=gt%2?St:rt;M(k,O,Y,C/ht,.16,1.5,X).rotation.x=.23,M(k,O-.35,Y+.68,C/ht,.38,.16,X)}}function at(U,O,Y,C,rt,ht,gt=Jt){I(U,O,Y,C,rt,ht);let k=O+rt/2;if(M(U,.28,O,Y+.24,.56,rt+.2,St),M(U,C,O,Y+.45,.42,rt+.4,16775656),gt)for(let X=0;X<4;X++)M(U,C+.42+X*.5,O,Y+.72-X*.56,.52,rt+.72-X*rt/4,X%2?gt:12010803);else M(U+.54,C+.55,O,2.05,1.1,2.2,3556441),M(U+.54,C+1.16,O,2.2,.2,2.4,St);for(let X=1.7;X<C-.65;X+=2.95){for(let J=-Math.floor((Y-1.45)/3.6);J<=Math.floor((Y-1.45)/3.6);J++){let ct=X<2.1&&J===0,Gt=U+J*1.8;Oe(_,Gt,ct?1.35:X,k+.05,1.38,ct?2.72:1.62,_t,0),Oe(_,Gt,ct?1.5:X+.08,k+.09,1.14,ct?2.05:1.26,ct?2712458:6539741,0),ct||M(Gt,X-.84,k+.12,1.62,.14,.24,16775656),Oe(_,Gt,X,O-rt/2-.05,1.22,1.4,2510968,Math.PI)}for(let J of[-1,1])for(let ct=-1;ct<=1;ct++)Oe(_,U+J*(Y/2+.05),X,O+ct*rt/3,1.16,1.38,2580610,J*Math.PI/2)}}function vt(U,O,Y,C){I(U,O,5.2,1.28,2.3,Y),M(U-.78,1.76,O,3.3,1.24,2.2,_t),M(U-.78,2.46,O,3.52,.22,2.32,16775656);for(let rt of[-1,1]){M(U-.74,1.8,O+rt*1.11,.15,1.18,.09,Y);for(let ht of[-1,1])M(U+ht*1.7,.56,O+rt*1.14,.96,1.02,.3,_t),M(U+ht*1.7,.56,O+rt*1.32,.48,.48,.1,St)}if(C==="fire")for(let rt=0;rt<2;rt++)M(U,2.7,O+rt*.7,5.7,.24,.22,St);if(C==="cops"){let rt=Xt(Kt,T+U-.68,2.74,y+O),ht=A(rt,-.38,0,0,.72,.28,.72,3238838),gt=A(rt,.38,0,0,.72,.28,.72,15157048);x.push({root:rt,move:k=>{let X=Math.floor(k*4)%2===0;ht.scale.y=X?.38:.22,gt.scale.y=X?.22:.38}})}}function Ft(U,O){for(let rt of[-1,1])M(U+rt*1.9,4,O+.25,.42,9,.56,_t).rotation.z=rt*.46;D(U,O,10,2,16);let Y=Xt(Kt,T+U,8.4,y+O),C=[];for(let rt=0;rt<12;rt++){let ht=rt*Math.PI/6,gt=[15157048,16761907,2472383,15159692][rt%4],k=Xt(Y);k.rotation.z=ht,A(k,0,3.56,0,.16,7.12,.2,16775656),A(k,0,6.86,0,3.74,.34,.45,gt);let X=Xt(k,0,7.1,.78);A(X,0,-.42,0,1.65,.83,1.4,gt),A(X,0,.22,0,1.42,.58,1.2,2442102),A(X,0,.64,0,1.65,.25,1.38,St),C.push(X)}A(Y,0,0,.32,1.84,1.84,.56,Zt),A(Y,0,0,.66,1.1,1.1,.32,15157048),x.push({root:Y,r:9.5,move:rt=>{Y.rotation.z=rt*.22,C.forEach((ht,gt)=>ht.rotation.z=-Y.rotation.z-gt*Math.PI/6)}})}function zt(U,O){D(U,O,19,4,4),D(U-1,O,4,13.25,2);for(let Y=-4;Y<=5;Y++){let C=Y<-2?1.1:Y>3?1.45:2.1;M(U+Y*1.53,2.12+(Y<-2?.31:0),O,1.56,C,C,16775656),M(U+Y*1.53,1.85,O,1.57,.24,C+.05,2472383),Y>=-2&&Y<=3&&M(U+Y*1.53,2.37,O+1.07,.76,.44,.06,_t)}M(U+6.3,2.65,O,1.54,.61,1.89,_t),M(U-5.57,3.79,O,2,3,.37,2472383).rotation.z=.34,M(U-5.6,4.25,O+.2,.97,.6,.08,Zt);for(let Y=0;Y<5;Y++)M(U-Y*.58,1.87,O,3.7-Y*.5,.19,4+Y*2.3,St);for(let Y of[-1,1])M(U,1.3,O+Y*3.7,2.25,1.14,1.15,2472383),M(U+1.1,1.29,O+Y*3.7,.2,.8,.82,_t),M(U+Y*3,.51,O,.7,1,.82,_t)}R(0,0),M(0,-.88,40,520,.3,500,36789),M(0,-.39,56,206,.62,140,8108109);for(let U of[-96,-48,0,48,96]){M(U,-.04,66,6.9,.12,120,3556441);for(let O of[-1,1])M(U+O*4.18,.025,66,1.53,.09,120,14800575);for(let O=17;O<120;O+=3)(O-12)%36>4&&(O-12)%36<32&&M(U,.042,O,.13,.03,1.5,St)}for(let U of[12,48,84,120]){M(0,-.02,U,206,.12,6.9,3556441);for(let O of[-1,1])for(let Y=0;Y<4;Y++)M(-72+Y*48,.035,U+O*4.18,41,.11,1.55,14800575);for(let O of[-96,-48,0,48,96]){for(let Y=-4;Y<=4;Y++)for(let C of[-1,1])M(O+Y*.72,.058,U+C*4,.38,.025,1.05,16775656),M(O+C*4,.058,U+Y*.72,1.05,.025,.38,16775656);if(O<96)for(let Y=0;Y<13;Y++)M(O+6+Y*3,.058,U,1.65,.03,.13,St)}}for(let U=0;U<750;U++){let O=Math.sin(U*17)*155,Y=52+Math.cos(U*7)*131;(Y<-15||Y>127||Math.abs(O)>104)&&M(O,-.7,Y,.6+U%4,.035,.24,10282975)}for(let U=0;U<55;U++){let O=U*2.399,Y=147*Math.sin(O),C=56+135*Math.cos(O),rt=Math.atan2(-Y,56-C);Oe(_,Y,6.2,C,21,12.5,3579513,rt),Oe(_,Y-Math.sin(rt)*.1,13.5,C-Math.cos(rt)*.1,12.5,6.2,5811340,rt)}for(let U=0;U<48;U++){let O=Math.sin(U*37)*114,Y=52+Math.cos(U*19)*94,C=14+4*Math.sin(U*3),rt=Math.atan2(-O,56-Y);Oe(_,O,C,Y,10.5,3.2,16775656,rt),Oe(_,O,C,Y,10.5,3.2,16775656,rt+Math.PI)}S(),R(0,0),D(-.72,1.18,3.15,1.5,1.55),D(-1.36,2.3,1,.9,2.6),D(-2.87,-9.65,3.25,1.85,3);for(let U of[-1,1]){D(U*11.95,-4,4.45,19.5,5);for(let O=-13;O<6;O+=2)U>0&&O<=-7||D(U*4,O,.69,.69,1);for(let[O,Y]of[[1.97,3.6],[2.4,0],[3.1,-3],[3.99,-6]])(U===1||Y)&&D(U*O,Y,.85,1.38,1);for(let O of[-10.6,-6.4,-1.4,2.4,5.4])D(U*9.68,O,.48,.48,3)}Kt.remove(_);for(let U of tc.slice(1)){let{id:O,name:Y,x:C,z:rt}=U,ht=rt===3;R(C,rt);let gt=ht?13:18;M(0,-.035,0,ht?28:36,.09,7,14993050),M(0,-.015,ht?3:5,6,.09,ht?5:7,16046254);for(let k of[-1,1]){i||(Q(3.68*k,ht?3.6:5.6),W(k*6.3,2.5));for(let X=0;X<3;X++){let J=k*(gt-X*3.4);ht?Z(J,3.2):B(J,4.8,X+(k>0?1:0));for(let ct=0;ct<7;ct++)M(J-1.4+ct*.43,.21,ht?2.1:3.7,.35,.45,.43,2724960),M(J-1.4+ct*.43,.49,ht?2.1:3.7,.24,.16,.26,[16775656,15159692,16761907][ct%3])}ht||(M(18*k,-.03,-11,2,.1,19,16046254),["stadion","bandara","kota","kebun"].includes(O)||(at(k*14,-14,7.4,6.4+(k+1)*1.8,7.4,k>0?16760701:10083807,k>0?15157048:3238838),B(k*12,-6,1),B(k*16,-8,2)))}if(O==="pantai"){M(0,-.024,-7,37,.12,14,16768137);for(let k of[-1,1]){Z(k*13,-9),Z(k*11,-6);for(let X=0;X<2;X++){let J=k*(4+X*4),ct=-5-X*4,Gt=X?15157048:2472383;I(J,ct,.15,3.2,.15,pe);for(let ae=0;ae<3;ae++)M(J,3.05+ae*.26,ct,4-ae,.3,4-ae,ae===1?16775656:Gt);M(J,.055,ct+1.9,1.42,.05,2.6,Gt),M(J,.12,ct+1,1.26,.16,.48,St)}}F(0,4.4,-12,Y,554643);for(let k of[-1,1])I(3.2*k,-12,.25,4.6,.25,pe)}else if(O==="pasar"||O==="wahana"){O==="wahana"?Ft(0,-12):(at(0,-11,19,5.4,5.4,16757844),F(0,5.2,-8,Y,15157048));for(let k of[-1,1])for(let X=0;X<2;X++){let J=k*(4.6+X*5.5),ct=-4-X,Gt=[15157048,2724960,3238838,15159692][X+(k+1)];I(J,ct,4.4,1,1.65,pe);for(let ae of[-1,1])M(J+ae*2,2.1,ct,.14,2.8,.15,St);ot(J,3.55,ct+.18,4.72,Gt);for(let ae=-3;ae<=3;ae++)for(let P=0;P<2;P++)M(J+ae*.53,1.21,ct+P*.48,.46,.43,.46,[15824946,7718210,16761907,15157048][(X+ae+4)%4])}if(O==="wahana"){for(let k of[-1,1])I(k*2.45,-6,.36,4.6,.36,15157048);F(0,4.8,-5.8,Y,10626390,5.9)}}else if(O==="pelabuhan"){M(0,-.02,-7,34,.11,13,10202286);for(let k=0;k<8;k++){let X=(k%2?1:-1)*(5.6+(k%4>1?6:0)),J=-6-k%2,ct=[3238838,15157048,15824946,2472383][(k+Math.floor(k/4))%4];M(X,1.2+2.42*Math.floor(k/4),J,5.8,2.4,3,ct),k<4&&D(X,J,5.8,3,4.85);for(let Gt=-5;Gt<=5;Gt++)M(X+Gt*.5,1.2+2.42*Math.floor(k/4),J+1.53,.12,2.22,.1,ct)}I(-5,-11,1.9,12,2,16761907),M(0,11,-11,18,1,1.5,16761907),M(-4,9,-10,2.75,2.4,2.8,_t);for(let k of[-1,1])M(1+k*1.2,8,-11,.09,6,.09,3556441);M(1,5,-11,3.5,2.2,2.2,15157048),F(0,8,-9,Y,_t)}else if(O==="marina"){M(0,0,-7,18,.12,13,pe);for(let k of[-1,1]){for(let J=0;J<4;J++)I(8.6*k,-2-J*3.55,.48,1.25,.48,pe);Z(k*11,-5);let X=k*4.1;I(X,-10,6,1.35,2.2,16775656),M(X,1.05,-10,6.1,.42,2.32,k===1?3238838:15157048),M(X,4.18,-10,.18,7.2,.16,pe);for(let J=0;J<7;J++)M(X+k*(1.64-J*.2),2.25+J*.77,-10,3.1-J*.4,.8,.15,J===2?2472383:16775656)}F(0,1,-12,Y,3238838,5)}else if(O==="bandara"){M(0,-.02,-11,37,.12,16,8951717);for(let X=-5;X<=5;X++)M(3*X,.055,-4,1.8,.025,.2,16761907);zt(0,-11),I(12,-12,3,10,3,St),M(12,10,-12,5,2.4,5,_t),M(12,11.36,-12,5.4,.38,5.4,15157048),M(12,12.63,-12,.12,2.3,.12,3556441);let k=Xt(Kt,C+12,13.85,rt-12);A(k,0,0,0,2.6,.56,.18,16775656),A(k,0,.35,0,.35,.22,.35,15157048),x.push({root:k,move:X=>{k.rotation.y=X*1.8}}),at(-13,-14,7,5,6,6539741,0),F(0,5.7,-19,Y,3238838,7.5);for(let X of[-1,1])I(3.4*X,-19,.23,5.7,.23,3556441)}else if(O==="kebun"){at(0,-14,9,5,7,15157048,8859177),F(0,4,-10.2,Y,2724960),I(-9,-12,3,9,3,16775656);let k=Xt(Kt,C-9,7,rt-10);for(let X=0;X<4;X++){let J=Xt(k);J.rotation.z=X*Math.PI/2,A(J,0,2,0,.21,4,.2,pe),A(J,.5,2.55,0,.86,2.8,.17,St)}x.push({root:k,r:5.5,move:X=>k.rotation.z=-X*.74});for(let X of[-1,1])for(let J=0;J<6;J++){let ct=X*(3+J*2.5);M(ct,-.015,-5,1.9,.14,7,9917220);for(let Gt=0;Gt<8;Gt++)M(ct,.39,-2-Gt*.84,.67,.7,.66,7718210),M(ct,.84,-2-Gt*.84,.41,.37,.43,J%2?16761907:15824946);B(ct,-18,J)}}else if(O==="stadion"){M(0,-.02,-9,35,.12,18,2724960);for(let k=0;k<5;k++){I(0,-14-k*1.1,26,1+k*.8,1,3556441);for(let X=-12;X<=12;X++)M(X,1.34+k*.8,-14-k*1.1,.84,.72,.94,(X+k)%3?3238838:16775656)}for(let k of[-1,1])I(k*4.3,-7,.23,3.8,.23,16775656),M(13*k,.065,-9,.15,.025,17,16775656),I(k*15,-12,.4,10,.4,_t),M(k*15,10,-12,4,1.7,.6,16775656);M(0,3.8,-7,8.8,.24,.24,16775656),M(0,.065,-6,26,.02,.13,16775656);for(let k=-8;k<=8;k++)M(k*.52,1.89,-7.45,.035,3.72,.035,St);for(let k=1;k<=7;k++)M(0,k*.5,-7.45,8.55,.035,.035,St);D(0,-7.4,8.6,.2,3.8),M(.7,.42,-3,.76,.76,.76,16775656),M(.7,.47,-2.61,.34,.35,.035,_t),F(0,6.2,-15,Y,3238838,10)}else if(O==="kota"){for(let k=-2;k<=2;k++){let X=[18,29,22,34,16][k+2];at(k*7.2,-13+Math.abs(k)*2,6.65,X,7,k%2?5475774:St,0),M(k*7.2,X+2.2,-13+Math.abs(k)*2,.26,4.6,.26,3556441)}F(0,4.5,-9.1,Y,_t);for(let k of[-1,1])Z(k*5,-3)}else if(O==="seni"){I(0,-10,17,1.15,10,_t),M(0,4.3,-14,17,7.3,.45,5453708),M(0,8,-10,17.7,.54,10,_t);for(let k=-7;k<=7;k++)M(k,3.55,-13.68,.65,4+2*Math.cos(k*2),.33,[2472383,15159692,16761907][(k+9)%3]);for(let k of[-1,1]){I(7.7*k,-6,.45,8,.45,3556441),M(6*k,3,-6,2.4,4,1.6,_t);for(let X of[2.2,3.92])M(6*k,X,-5.14,1.4,1.38,.18,3556441)}M(0,2.12,-6,.11,2,.11,St),M(0,3.12,-6,.38,.27,.46,3556441),F(0,7.5,-4.8,Y,10297963,10)}else{let k={klinik:2472383,sekolah:3238838,kafe:15824946,polisi:3238838,damkar:15157048,bengkel:16761907}[O],X=["polisi","damkar","bengkel"].includes(O);if(at(0,-12,18,X?7.8:O==="klinik"?12.5:8.8,8,O==="kafe"?15969656:16775656,X||O==="klinik"?0:k),F(0,5.6,-7.5,Y,X?_t:O==="kafe"?pe:3238838,9),M(0,4.1,-7.54,18.8,.32,1.65,k),X)for(let J of[-1,1]){M(5*J,1.9,-7.76,5.8,3.8,.25,3556441);for(let ct=0;ct<6;ct++)M(5*J,.48+ct*.62,-7.6,5.6,.5,.12,8754600);vt(5*J,-4.4,k,O==="damkar"?"fire":O==="polisi"?"cops":"")}else if(O==="klinik")M(0,9.6,-7.6,4.8,4.8,.42,2472383),M(0,9.6,-7.3,3.8,1.25,.25,16775656),M(0,9.6,-7.3,1.25,3.8,.25,16775656),vt(-5,-4,16775656,"cops");else if(O==="sekolah")M(0,9.2,-7.6,3.4,3.4,.56,_t),M(0,9.2,-7.24,3,3,.25,St),M(0,9.8,-7.08,.15,1.2,.15,_t),M(.52,9.2,-7.08,1.16,.17,.15,_t),I(-6,-4,.16,7,.16,3556441),M(-4.5,6.6,-4,2.8,.8,.14,15157048),M(-4.5,5.8,-4,2.8,.8,.14,16775656);else{ot(0,3.85,-6.84,17,15157048);for(let J of[-1,1])for(let ct of[4,9]){I(ct*J,-3,1.9,1,1.9,pe);for(let Gt of[-1,1])I(ct*J+Gt*1.52,-3,.7,.63,.75,Jt);M(ct*J,1.22,-3,.4,.44,.4,St)}}}if(!ht){for(let k of[-1,1])if(Q(k*18,-17),O==="bandara"||O==="kota")for(let X=0;X<5;X++)B(k*(5+X*2.7),-18.15,X%2)}w(U)}let jt=Xt(Kt,0,24,48);for(let U=0;U<5;U++){let O=[2.2,4.4,5.6,4.8,3][U],Y=[Jt,Zt,2472383,Jt,16775656][U];A(jt,0,U*1.45,0,O,1.48,O,Y)}A(jt,0,-2.2,0,1.65,1.25,1.65,pe);for(let U of[-.68,.68])for(let O of[-.68,.68])A(jt,U,-.95,O,.08,1.5,.08,St);x.push({root:jt,r:6.5,move:U=>{let O=U*.055;jt.position.set(Math.cos(O)*34,23+Math.sin(U*.7)*1.4,56+Math.sin(O)*28),jt.rotation.y=O*.7}});for(let U=0;U<32;U++){let O=U<16,Y=U%2?1:-1,C=O?pc[U%6].car.clone():mc[U%6].body.clone();O&&C.scale.set(1.36,1.32,1.38),C.rotation.y=Y*Math.PI/2,C.position.z=12+36*Math.floor(U%16/4)+Y*(O?1.65:4.15),x.push({root:C,r:O?3.2:1.6,move:rt=>{C.position.x=Y*((rt*(O?5.8:1.63)+U*53)%198-99),O||(C.children[3].position.z=.13*Math.sin(rt*8+U),C.children[4].position.z=-C.children[3].position.z)}})}let qt=gc(x.reduce((U,O)=>U+O.root.getObjectsByProperty("isMesh",!0).length,0),ci,!1);qt.frustumCulled=!1;for(let{root:U}of x)U.visible=!1;function et(U,O,Y,C){return d.some(rt=>Y<rt.h&&Math.abs(rt.x-U)<rt.w+C&&Math.abs(rt.z-O)<rt.d+C)}function st(U,O){return U>=p.left&&U<=p.right&&O>=p.top&&O<=p.bottom&&!et(U,O,0,.42)}function Et(U,O){let[Y,C,rt]=U,[ht,gt,k]=O,X=1;for(let J=1;J<=32;J++){let ct=J/32;if(et(Y+ht*ct,rt+k*ct,C+gt*ct,.16)){X=(J-1)/32;break}}return[Y+ht*X,C+gt*X+1.85*(1-X),rt+k*X]}Kt.add(Je.target);function Bt(U,O){let{x:Y,z:C}=U||{x:0,z:0};Kt.fog.near=U?35:23,Kt.fog.far=U?94:68,ee.far=U?145:100,ee.updateProjectionMatrix(),xu();let rt=Ns?38:68,ht=0,gt=0,k=g.length;for(let X of u)X.group.visible=!!U&&(X.name==="floor"||Ir.intersectsBox(X.bounds));for(let X of g){if(!U){X.group.visible=X.lod2d.group.visible=!1;continue}let J=Math.hypot(X.site.x-Y,X.site.z-C);J<118&&Ir.intersectsBox(X.bounds)?J>=rt?(X.group.visible=!1,X.lod2d.group.visible=!0,ht++,gt++):(X.group.visible=!0,X.lod2d.group.visible=!1,ht++):X.group.visible=X.lod2d.group.visible=!1}U&&(Ln.visibleAreas=ht,Ln.totalAreas=k,Ln.lod2dAreas=gt,Ln.culledAreas=k-ht,Ln.mode=Ns?"2D":"3D");for(let X of m)X.visible=!!U&&Math.hypot(X.position.x-Y,X.position.z-C)<34&&Xe(X.position.x,X.position.y,X.position.z,4.8);if(Je.position.set(Y-8,14,C+3),Je.target.position.set(Y,0,C),Object.assign(Je.shadow.camera,U?{left:-16,right:16,top:17,bottom:-14}:{left:-9,right:9,top:12,bottom:-8}),Je.shadow.camera.updateProjectionMatrix(),qt.visible=!!U,!!U){qt.count=0;for(let X of x){let{root:J,move:ct,r:Gt=3}=X;ct(O),!(Math.hypot(J.position.x-Y,J.position.z-C)>96)&&Xe(J.position.x,J.position.y+1.2,J.position.z,Gt)&&(J.updateMatrixWorld(!0),qe(qt,J))}qt.instanceMatrix.needsUpdate=!0,qt.instanceColor&&(qt.instanceColor.needsUpdate=!0)}}return{allowed:st,chase:Et,update:Bt}}function ug(){let i=vu();function t(){let e=Math.max(1,innerWidth),n=Math.max(1,innerHeight),s=Math.min(devicePixelRatio,Math.sqrt(18e5/(e*n)));Be.setSize(Math.round(e*s),Math.round(n*s),!1),ee.aspect=e/n,ee.fov=56,ee.zoom=In.clamp(ee.aspect/.65,.61,1),ee.updateProjectionMatrix()}t(),window.addEventListener("resize",t),window.startWalk({places:tc,allowed:i.allowed,setAtmosphere:(e,n)=>Us(e,n),setFlat2D:e=>Ar(e),getStats:()=>({...Ln}),render(e,n,s,r=[]){let o=[e.x,1.42+(e.riding?.25:0)+Math.max(0,Math.hypot(...s)-5.5)*.2,e.z],a=i.chase(o,s);ee.position.set(...a),ee.lookAt(...o),i.update(e,n);let l=[];for(let f of r){let h=e.x-f.x,d=e.z-f.z,u=Math.hypot(h,d);if(!f.active||u>24||!Xe(f.x,1.2,f.z,1.8)){f.tag.hidden=!0;continue}let g=u<5;l.push({...f,d:u,angle:f.talking?Math.atan2(h,d):g?Math.atan2(h,Math.max(.8,d))*.65:0,scale:.76,step:0,speaking:!!f.talking,wave:f.talking?-2.35+.35*Math.sin(8*n+f.id):g?-2.25+.25*Math.sin(5*n+f.id):0,nod:f.talking?.12*Math.sin(6*n):.05*Math.sin(2*n+f.id)})}l.sort((f,h)=>f.d-h.d);for(let f of l.splice(24))f.tag.hidden=!0;fc({shot:{eye:a,target:o,type:"walk"},queue:[],cast:l,explore:e,mayor:"Bu Sari"},n,1.9,null,n*1e3);let c=[];l.sort((f,h)=>+!!h.focused-+!!f.focused);for(let f of l){let h=new G(f.x,2.24,f.z).project(ee),d=(1+h.x)*innerWidth/2,u=(1-h.y)*innerHeight/2;f.tag.hidden=h.z>1||h.z<-1||Math.abs(h.x)>.96||Math.abs(h.y)>.95||f.d>10||c.some(g=>Math.abs(g.x-d)<158&&Math.abs(g.y-u)<62),f.tag.hidden||(c.push({x:d,y:u}),f.tag.style.transform="translate(-50%,-100%) translate("+d+"px,"+u+"px)")}}})}function fg(i){let t=[],e=(..._)=>t.push(_),u=Math.PI,g=180/u;function x(_,T,y,R,E,L,N){e((_+y)/2,(T+R)/2,E,Math.hypot(_-y,T-R),L,L,N,Math.atan2(R-T,y-_)*g)}function m(_,T,y,R,E,L,N,w=28,S=0,D=2*u){let M=(D-S)/w;for(let I=0;I<w;I++){let F=S+(I+.5)*M;e(_+R*Math.cos(F),T+R*Math.sin(F),y,E,(2*R+E)*Math.tan(M/2),L,N,F*g)}}function p(_,T,y){let E=-i/.555;m(_,.563,T,.51,.098,.135,1318961),m(_,.563,T,.45,.031,.105,16772553),m(_,.563,T,.422,.035,.085,14082533);for(let N=0;N<10;N++){let w=E+N*u/10;e(_,.563,T,.845,.017,.021,14082533,w*g)}e(_,.563,T,.15,.15,.22,1188409,E*g),e(_,.563,T+y*.128,.11,.11,.06,16760630,E*g);let L=E+.22;e(_+.34*Math.cos(L),.563+.34*Math.sin(L),T+y*.028,.105,.055,.028,16760630,L*g),m(_,.563,T,.613,.058,.192,y===1?13052722:26724,14,.21,u-.21),m(_,.563,T+y*.101,.607,.026,.018,16760630,14,.21,u-.21);for(let N of[-1,1])x(_,.563,_+N*.51,.563+.31,T+y*.086,.027,14082533)}p(-1.52,0,1),e(-1.47,.55,0,.17,.16,.43,14082533);for(let _ of[-.14,.14])x(-1.53,.56,-1.2,1.25,_,.066,26724),x(-1.53,.56,-.97,.72,_,.063,26724),x(-.97,.72,-.38,1.35,_,.086,13052722),x(-1.2,1.24,-.97,.72,_,.066,26724),x(-1.17,1.21,-.35,1.36,_,.057,16760630);e(-1.91,1.07,0,.115,.09,.23,13052722),e(-1.17,1.31,0,.14,.22,.13,14082533),e(-1.19,1.432,0,.47,.1,.45,1188409),e(-1.19,1.488,0,.42,.052,.425,8667438),x(-.38,1.26,-.55,1.73,0,.09,14082533),e(-.55,1.72,0,.07,.07,.93,14082533);for(let _ of[-1,1])e(-.55,1.72,.38*_,.12,.105,.24,1318961);e(-.55,1.81,.21,.12,.12,.14,16760630),m(-1.12,1.075,.188,.133,.03,.035,14082533,14);for(let _ of[-.05,.05])x(-1.52,.56+_,-1.12,1.075+2*_,.19,.021,1188409);for(let _ of[-1,1]){let T=i*3.8+(_>0?0:u),y=-1.12+.118*Math.cos(T),R=1.075-.118*Math.sin(T);x(-1.12,1.075,y,R,_*.205,.038,14082533),e(y,R,.232*_,.225,.046,.189,1188409)}e(.42,.59,0,2,.16,1.6,26724),e(.56,.67,0,1.96,.07,1.65,16760630),e(.39,.807,0,.86,.24,1.53,13052722),e(.4,.96,0,.84,.14,1.51,9642545),e(.4,1.034,0,.82,.055,1.51,13052722),e(-.015,1.42,0,.13,.95,1.53,9578039,6);for(let _=-3;_<=3;_++)e(.063,1.42,_*.206,.095,.815,.188,13052722,6);e(1.21,.656,0,.71,.072,1.58,1188409);for(let _=0;_<5;_++)e(.934+_*.135,.702,0,.074,.027,1.45,14082533);e(1.582,.71,0,.14,.44,1.69,43422),e(1.66,.88,0,.043,.062,1.71,16760630),e(1.66,.59,0,.046,.08,1.71,13052722),e(1.68,.72,0,.052,.215,.56,1188409);for(let _=-2;_<=2;_++)e(1.712,.728,_*.085,.018,.084,.041,16772553);e(1.55,.435,0,.16,.085,1.85,14082533),e(.68,.56,0,.13,.13,2.24,14082533);for(let _ of[-1,1]){p(.68,1.012*_,_);let T=_*.803;e(.39,1.01,T,1.43,.566,.097,26724),e(.375,1.325,T,1.48,.095,.154,13073709),e(.375,1.39,T,1.49,.058,.152,16760630),e(-.145,1.039,T+_*.071,.37,.37,.038,16760630,45),e(-.145,1.039,T+_*.094,.224,.224,.037,13052722,45);for(let y of[-.18,.12,.42,.72])x(y,.7,y+.35,1.31,T-_*.05,.044,14082533);e(1.681,.783,_*.645,.092,.18,.205,16760630),e(1.74,.783,_*.645,.045,.13,.135,16776175),x(-.225,.89,-.26,2.56,T,.047,14082533),x(-.22,1.38,.69,2.66,T,.041,16760630),x(-.22,1.38,.147,2.61,T,.039,14082533),e(-.22,1.38,T,.13,.13,.15,16760630,45),e(1.24,2.49,T,.038,.25,.038,16760630),e(1.24,2.364,T,.078,.122,.078,13052722)}for(let _=-6;_<=6;_++){let T=_*.151,y=2.92-.274*T*T,R=-Math.atan(.548*T)*g,E=Math.abs(_)===6?26724:_%2===0?1357738:43422;e(.494,y,T,1.725,.085,.18,E,0,R),e(-.36,y-.09,T,.076,.24,.178,26724,0,R),e(1.36,y-.078,T,.069,.203,.177,_%2===0?16772553:16760630,0,R),e(1.36,y-.19,T,.066,.058,.116,_%2===0?16772553:16760630,0,R),e(1.394,y+.012,T,.037,.043,.183,13052722,0,R)}for(let _ of[-1,1]){e(.494,2.637,.981*_,1.77,.074,.055,16760630),e(.494,2.548,.965*_,1.76,.126,.05,13052722);for(let T=0;T<10;T++)e(-.268+T*.17,2.503,.998*_,.083,.083,.029,16772553,45)}return t}function dg(i,t,e,n,s){let{pose:r}=e,o=(y,R)=>In.smoothstep(n,y,R),a=t.dir,l=s.x+r[1],c=s.z+r[3],f=a>0?-.235:Math.PI+.235;r[2]=0,r[4]=r[5]=0,r[6]=f*180/Math.PI,r[7]=1;let h=e.distance=a*(r[1]-t.origin),d=t.driver?0:1,u=t.driver?1:0;function g(y,R,E){var N;let L=i.cast.find(w=>w.slot===y);return L||(L={slot:y,role:"motion"+y,id:y===1?56:((N=i.motion)==null?void 0:N.shot.p.id)??14,mood:"senang"},i.cast.push(L)),Object.assign(L,{x:l+R*Math.cos(f)+E*Math.sin(f),z:c-R*Math.sin(f)+E*Math.cos(f),angle:Math.PI/2+f,scale:.84,step:0,lean:0,turn:-a*.22,nod:0,wave:0,spread:0,kickL:0,kickR:0}),L}let x=g(d,-1.18,0);if(Object.assign(x,{y:1.49-.67*.84,left:-1.33,right:-1.33,lean:.19,pedal:h*3.8}),t.mode==="park"&&t.driver)return;let m=t.mode==="board"?o(.12,.82):t.mode==="exit"?1-o(.18,.9):t.mode==="park"?0:1,p=1-m,_=g(u,.474+1.66*p,.04+.52*p),T=Math.sin(m*Math.PI);Object.assign(_,{sit:m,y:(1.063-.67*.84)*m+.235*T,angle:Math.PI/2+f-a*2.52*p,turn:-a*(.29+.14*Math.cos(n*Math.PI*2)),lean:.086+.1*T,step:.62*T*Math.sin(n*16),left:-.75*m,right:-.8*m,nod:.07*Math.sin(n*7)}),t.mode==="ride"&&_.mood==="senang"&&(_.right-=o(.22,.48)*(1-o(.71,.96))*.99)}function lc(i,t){let e=100*t,n=1;for(;n<i.length&&i[n][0]<e;)n++;let s=i[n-1],r=i[n]||s,o=s===r?0:Math.max(0,Math.min(1,(e-s[0])/(r[0]-s[0]))),a=o*o*(3-2*o);return{a:s,b:r,f:a,pose:s.map((l,c)=>l+(r[c]-l)*a)}}function pg(i,t,e,n){let{site:s,motion:r,p:o}=t,{x:a,z:l}=s,c=Math.PI/180;i.queue=[],i.explore={hidden:!0,x:a,z:l},i.inCity=!0,i.cast=r.people.map(({who:B,mood:Q,keys:W})=>{let{a:ot,b:at,pose:vt}=lc(W,e),[,Ft,zt,jt,qt,et,st,Et,Bt,U,O,Y,C,rt]=vt,gt=100*Math.hypot(at[1]-ot[1],at[2]-ot[2])/(Math.max(1,at[0]-ot[0])*t.duration),k=Math.min(1.28,gt*1.16)*Math.sin(e*t.duration*10+B*2),X=B===2?.67:1;return{id:B?[0,21,14,40,7][B]:o.id,role:"motion"+B,slot:B,scale:X,crowned:!B&&o.crowned,x:a+Ft,z:l+zt,angle:jt*c,y:qt*X,step:k,mood:Q,lean:et*c,turn:st*c,nod:Et*c,left:-Bt*c+(Bt<15?k*.46:0),right:-U*c-(U<15?k*.46:0),wave:-O*c,spread:Y*c,kickL:-C*c,kickR:-rt*c}}),i.movingItems=r.items.map(B=>{let Q=lc(B.keys,e),{a:W,b:ot,f:at}=Q;for(let[zt,jt]of[[W,1-at],[ot,at]]){if(!zt[8]||jt===0)continue;let qt=i.cast.find(st=>st.slot===Math.abs(zt[8])-1),et=zt[8]>0?"right":"left";qt[et]=Math.min(qt[et],-1.31*Math.min(1,jt*3))}let vt=i.cast.find(zt=>zt.slot===0),Ft=B.keys.at(-1)[1]-B.keys[0][1];if(vt&&B.model==="gerobak"&&Math.abs(Ft)>1&&!W[8]&&!ot[8]){let zt=Math.sign(Ft),jt=Q.pose[1]-.64*zt;Q.pose[1]=jt+.87*zt,Q.pose[3]=vt.z-l,Q.pose[6]=zt>0?180:0,vt.x=a+jt-.75*zt,vt.angle=zt*Math.PI/2,vt.left=vt.right=-1.14,vt.lean=.09}return{...Q,model:B.model}}),i.models=n;let[,f,h,d,u,g,x]=lc(r.camera,e).pose,m=c*g,p=c*x,_=r.people.map((B,Q)=>({actor:i.cast[Q],start:B.keys[0][1]})).sort((B,Q)=>B.start-Q.start),T=B=>(B.x-a)*Math.cos(m)-(B.z-l)*Math.sin(m),y=_.reduce((B,Q)=>B+Q.actor.x,0);for(let B=1;B<_.length;B++){let Q=_[B-1].actor,W=_[B].actor,ot=.76*(Q.scale+W.scale),at=1-In.smoothstep(Math.abs(Q.z-W.z),.8,1.35);W.x+=at*Math.max(0,ot-T(W)+T(Q))/Math.cos(m)}let R=(_.reduce((B,Q)=>B+Q.actor.x,0)-y)/_.length;for(let{actor:B}of _)B.x-=R;if(r.ride){let B=i.movingItems.find(zt=>zt.model==="becak"),{dir:Q,mode:W}=r.ride;dg(i,r.ride,B,e,s);let ot=Q*c*(W==="ride"?15+14*e:24-11*e),at=W==="ride"?10.65-.75*Math.sin(Math.PI*e):11.3,vt=a+B.pose[1]+Q*(W==="ride"?.06:.18),Ft=l+B.pose[3];i.shot={type:"motion",target:[vt,1.52,Ft],eye:[vt+Math.sin(ot)*at,3.35+.6*e,Ft+Math.cos(ot)*at]};return}let E=i.cast.map(B=>({x:B.x,z:B.z,h:B.y+2.5*B.scale,r:.66}));for(let{a:B,b:Q,pose:W,model:ot}of i.movingItems)B[8]&&Q[8]||W[7]<.01||E.push({x:a+W[1],z:l+W[3],h:W[2]+.65*W[7],r:(ot==="gerobak"?1.12:.64)*W[7]});let L=E.map(B=>B.x),N=(Math.max(...L)+Math.min(...L))*.5,w=In.lerp(a+f,N,.38),S=Math.max(...E.map(B=>B.h)),D=Math.max(h,S*.52),M=u;for(let B of E){let Q=B.x-w,W=B.z-l-d,ot=Math.abs(Q*Math.cos(m)-W*Math.sin(m)),at=Q*Math.sin(m)+W*Math.cos(m);M=Math.max(M,(ot+B.r)/.226+at,(S-D)/.345+at,D/.32+at)}M=Math.min(19,M);let I=Math.sin(e*Math.PI),F=[w,D,l+d],Z=(M-.28*I)*Math.cos(p);i.shot={type:"motion",target:F,eye:[w+Math.sin(m+.025*I)*Z,D+M*Math.sin(p)+.1*I,l+d+Math.cos(m+.025*I)*Z]}}var mg=(()=>{let f=Object.create(null),h;function d(x){h=f[x]=[]}function u(...x){h.push(x)}function g(x,m,p,_){for(let T=0;T<8;T++){let y=T*Math.PI/4;u(x+_*Math.cos(y),m+_*Math.sin(y),p,_*.86,_*.25,.11,1912899,T*45+90)}for(let T=0;T<4;T++)u(x,m,p,1.95*_,.035,.07,11388103,T*45);u(x,m,p,.16,.16,.14,16757806)}d("gerobak"),u(0,.72,0,1.72,.71,.82,13056293),u(0,1.11,0,1.88,.12,.98,9983279),u(0,.74,.42,1.56,.52,.05,16757806),u(0,.74,.46,1.39,.39,.05,13056293);for(let x of[-.78,.78])for(let m of[-.37,.37])u(x,1.46,m,.073,1.17,.073,9983279);for(let x of[-.51,.51])g(-.44,.34,x,.304);u(.67,.22,0,.11,.44,.52,9983279),u(-.47,1.44,0,.61,.55,.73,4445405),u(-.47,1.74,0,.73,.09,.77,16774097);for(let x=0;x<3;x++)u(-.65+x*.2,1.34,.37,.18,.16,.1,15315835);u(.33,1.31,0,.57,.32,.54,11388103),u(.33,1.5,0,.67,.07,.61,16776439),u(.33,1.57,0,.21,.09,.17,1912899);for(let x=0;x<9;x++){let m=x%2?16774097:13056293;u(-.88+x*.22,2,0,.22,.14,1.14,m),u(-.88+x*.22,1.87,.54,.22,.2,.12,m)}u(1.06,1.03,0,.42,.08,.68,9983279),d("mangkuk"),u(0,-.13,0,.36,.1,.36,2327755),u(0,-.036,0,.52,.17,.51,16776439),u(0,.05,0,.61,.064,.59,2327755),u(0,.1,0,.55,.052,.54,16761939);for(let x=0;x<5;x++)u(.16*Math.cos(x*1.26),.166,.16*Math.sin(x*1.26),.15,.14,.15,11034417,15*x);u(0,.16,0,.16,.08,.21,2600293),u(.24,.25,0,.063,.48,.062,11388103,-34),d("meja"),u(0,.94,0,1.95,.14,1.08,9983279);for(let x of[-.8,.8])for(let m of[-.39,.39])u(x,.44,m,.14,.88,.14,9983279);d("bangku"),u(0,.52,0,1.52,.14,.68,15632698),u(0,.91,-.3,1.52,.47,.1,9983279);for(let x of[-.61,.61])u(x,.25,0,.16,.5,.59,1912899);d("paket"),u(0,0,0,.62,.52,.48,14191955),u(0,0,0,.14,.53,.5,16774097),d("bunga"),u(0,-.09,0,.04,.66,.05,2600293),u(-.1,-.16,0,.24,.095,.07,2600293,-35);for(let x=0;x<7;x++)u(.14*Math.cos(x*.9),.22+.14*Math.sin(x*.9),0,.16,.16,.1,16730493);u(0,.22,.059,.16,.16,.12,16757806),d("payung"),u(0,0,0,.052,1.34,.052,1912899);for(let x=0;x<4;x++)u(0,.54+x*.119,0,1.86-x*.43,.13,1.85-x*.43,x%2?16757806:13056293);d("kamera"),u(0,0,0,.57,.34,.23,1912899),u(.14,.21,0,.19,.09,.17,11388103),u(0,0,.16,.26,.26,.18,11388103),u(0,0,.26,.21,.21,.05,2327755),d("kertas"),u(0,0,0,.46,.58,.045,16774097);for(let x=0;x<3;x++)u(0,.134-x*.098,.028,.33,.035,.018,1912899);d("buku"),u(0,0,0,.5,.62,.11,2327755),u(0,.08,.06,.32,.15,.03,16757806),d("sepeda");for(let x of[-.64,.64])g(x,.41,0,.365);u(0,.58,0,1.32,.085,.08,13056293,13),u(-.28,.68,0,.085,.65,.08,13056293,15),u(-.36,1,0,.34,.095,.2,1912899),u(.57,.83,0,.092,.9,.08,11388103,10),u(.49,1.26,0,.1,.09,.63,1912899),d("lampu"),u(0,0,0,.38,.43,.37,16767849);for(let x of[-.25,.25])u(0,x,0,.46,.09,.45,1912899);d("koin"),u(0,0,0,.25,.25,.065,16757806),u(0,0,.04,.12,.12,.03,16774097),d("piala"),u(0,-.29,0,.47,.1,.34,1912899),u(0,-.125,0,.13,.28,.13,16757806);for(let x=0;x<4;x++)u(0,.027+x*.081,0,.24+x*.11,.09,.23+x*.07,16757806);return d("pot"),u(0,.22,0,.51,.44,.51,13056293),u(0,.46,0,.62,.12,.62,15105081),f})(),ks=new Map;function gg(i){if(i==="box")return Ne;if(!ks.has(i)){let t={cylinder:()=>new Ss(.5,.5,1,16),cone:()=>new fr(.5,1,16),sphere:()=>new dr(.5,16,10),ring:()=>new pr(.432,.068,8,24).scale(1,1,7.352941176470588)}[i](),e=new ki(t,new mr({roughness:.76,metalness:.05}),288);e.count=0,e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,Kt.add(e),ks.set(i,e)}return ks.get(i)}function xg(i){let{x:t,z:e}=i.explore,n=c=>{let f=c[8],h=new G(c[1],c[2],c[3]);if(!f)return h.add(new G(t,0,e));let d=i.cast.find(g=>g.slot===Math.abs(f)-1),u=Bs.get("scene:"+d.role+":"+d.id);return h.add(new G(0,-.62,0).applyMatrix4(u.limbs[f>0?3:1].matrixWorld))},s=new Pe,r=new Pe,o=new Wt,a=new ge,l=Math.PI/180;for(let{a:c,b:f,f:h,pose:d,model:u,distance:g}of i.movingItems){if(d[7]<.001)continue;if(r.position.copy(n(c)).lerp(n(f),h),/^(layang|kite)/.test(u)&&i.cast.some(m=>m.slot===0)){let m=n([0,0,0,0,0,0,0,0,1]);r.position.y=Math.max(.78*d[7],r.position.y),r.position.y+=.64*d[7]*In.smoothstep(r.position.y,1.7,2.4);let p=r.position.clone().sub(m);p.length()>.1&&(s.position.copy(m).lerp(r.position,.5),s.scale.set(.021,p.length(),.021),s.quaternion.setFromUnitVectors(new G(0,1,0),p.normalize()),s.updateMatrix(),Ne.setMatrixAt(Ne.count,s.matrix),Ne.setColorAt(Ne.count++,o.setHex(5850680)))}r.rotation.set(d[5]*l,d[6]*l,d[4]*l),r.scale.setScalar(d[7]),r.updateMatrix();let x=u==="becak"?fg(g):mg[u]||i.models.find(m=>m.name===u).blocks;for(let[m,p,_,T,y,R,E,L=0,N=0,w=0,S="box"]of x){s.position.set(m,p,_),s.scale.set(T,y,R),s.rotation.set(N*l,w*l,L*l),s.updateMatrix(),a.multiplyMatrices(r.matrix,s.matrix);let D=gg(S);D.setMatrixAt(D.count,a),D.setColorAt(D.count++,o.setHex(E))}}for(let c of ks.values())c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)}var j=mu.getContext("2d");j.scale(2,2);var ue="#222440",ne="#fff9df",xe="#ffcf49",Pr="#e54b42",$i="#087a78";function dt(i,t,e,n,s,r=0){if(j.fillStyle=s,!r)return j.fillRect(i,t,e,n);j.beginPath(),j.roundRect(i,t,e,n,r),j.fill()}function Re(i,t,e,n,s=ue,r=510){j.textAlign="center",j.textBaseline="middle",j.font="900 "+n+'px "Segoe UI",sans-serif',j.fillStyle=s,j.fillText(i,t,e,r)}function Ce(i,t,e,n,s,r=ne,o=ue,a=17){dt(t-n/2-2,e-s/2-2,n+4,s+7,ue,9),dt(t-n/2,e-s/2,n,s,r,7),Re(i,t,e-1,a,o,n-12)}function zs(i,t,e,n){j.save(),j.translate(i,t),j.scale(e,e),n(),j.restore()}function _g(i){let t=["#be7142","#ffb57d","#884727","#e99964"][Math.floor(i/5)%4],e=["#43231d","#26192b","#9b4825"][i%3],n=["#d93732","#8051d4","#218ad2","#e87920","#00a57d","#d14c80"][i%6],s=Math.floor(i/17)%4;dt(-2,-2,72,78,ue,5),dt(0,0,68,74,"#88d8ef",3),dt(0,44,68,30,"#239eaa"),dt(3,21,19,4,ne),dt(7,17,9,4,ne),dt(53,29,14,4,ne),dt(4,51,13,3,"#79eeee"),dt(50,56,14,2,"#79eeee"),dt(9,61,50,13,n),dt(15,57,38,17,n);for(let r of[20,45])dt(r,57,3,17,ne);dt(29,57,10,7,t),dt(31,64,6,4,ne),dt(14,16,40,41,t),dt(10,34,48,10,t),dt(14,52,40,5,"#48281926"),dt(48,26,6,26,"#48281924"),dt(12,13,44,15,e),dt(17,10,33,4,e),dt(12,25,5,11,e),dt(51,25,5,11,e),dt(17,27,14,4,e);for(let r of[23,42])dt(r-2,33,8,2,e),dt(r,37,4,6,ue),dt(r,37,2,2,ne);if(dt(30,48,8,2,e),dt(38,46,2,3,e),s===0)dt(11,10,46,12,n),dt(8,21,52,5,n),dt(29,12,10,7,ne);else if(s===1)dt(23,3,22,8,e),dt(22,10,24,4,n),dt(45,25,7,7,xe);else if(s===2){j.strokeStyle=ue,j.lineWidth=2;for(let r of[18,37])j.strokeRect(r,35,15,10);dt(33,38,4,2,ue)}else dt(16,6,36,16,xe),dt(15,15,38,5,Pr),dt(8,20,52,5,xe)}var Cr=new Map;function yg(i){let t=new Set(i.map(e=>e.photo).filter(Boolean));for(let e of Cr.keys())t.has(e)||Cr.delete(e);for(let e of t)if(!Cr.has(e)){let n=new Image;n.referrerPolicy="no-referrer",Cr.set(e,n),n.src=e}}function _c(i,t,e,n,s,r){let o=Cr.get(i.photo),a=(o==null?void 0:o.complete)&&o.naturalWidth&&o.naturalHeight;if(j.save(),j.beginPath(),j.roundRect(t,e,n,s,r),j.clip(),a){let l=Math.min(o.naturalWidth,o.naturalHeight);j.drawImage(o,(o.naturalWidth-l)/2,(o.naturalHeight-l)/2,l,l,t,e,n,s)}else zs(t,e,n/68,()=>_g(i.id));j.restore()}function vg(i,t,e){let n=[],s="";for(let c of t.split(/\s+/)){s&&s.length+1+c.length>21&&(n.push(s),s="");let f=Array.from(c);for(;f.length>21;)n.push(f.splice(0,21).join(""));s+=(s?" ":"")+f.join("")}s&&n.push(s);let r=Math.max(0,Math.min(.999,(e-(i.readAt||0))/(i.commentMs||2700))),o=Math.floor(r*Math.ceil(n.length/3)),a=n.slice(3*o,3*o+3),l=390-(62+a.length*20)/2;Ce("",116,390,210,62+a.length*20),dt(20,l+7,40,40,$i,20),_c(i,22,l+9,36,36,18),Re(i.name,138,l+27,16,$i,144),a.forEach((c,f)=>Re(c,116,l+61+f*20,16,ue,191))}function Mg(i,t){let e=i.gift==="heart"?"#ad2854":i.gift==="rose"?"#a53241":$i,n=383+Math.sin(t*4)*2;Ce("",116,n,209,121,ne),dt(12,n-60,208,29,e,8),dt(12,n-43,208,12,e),Re("TERIMA KASIH!",116,n-46,16,ne),dt(23,n-18,62,62,e,31),_c(i,25,n-16,58,58,29),Re(i.name,151,n-3,16,ue,122),Re(i.giftName+(i.amount>1?" \xD7"+i.amount:""),151,n+23,15,e,121);let s={rose:["0220220","2222222","2121212","0211120","0022200","3003003","0333330","0003000"],heart:["0220220","2422222","2222222","0222220","0022200","0002000"],parade:["0005000","0055500","5555555","0555550","0055500","0550550"],thanks:["0020200","0002000","5552555","4442444","0552550","0552550","0552550"]}[i.gift];for(let r=0;r<6;r++){let o=(t*.65+r*.37)%1,a=64+r*82+8*Math.sin(7*o+r);zs(a,298-125*o,Math.sin(o*Math.PI)*(.68+r%2*.35),()=>{j.rotate(.18*Math.sin(t*5+r)),s.forEach((l,c)=>[...l].forEach((f,h)=>{f!=="0"&&dt(4*h-14,4*c-14,4.1,4.1,["","#9b1742","#fa395c","#128853",ne,xe][f])}))})}}function Sg(i,t,e){let n=Math.min(1,(e-6.7)/.28,(9-e)/.17),s=e-7.65,r=s>0?3*Math.sin(s*38)*Math.exp(-s*12):0,o="#fff7de",a=i.effect?"#883344":"#095d60",l=i.effect?"#c7332b":"#09775c";zs(121,378+r,1-.22*(1-n)**3,()=>{j.translate(-111,-79),dt(-3,0,228,164,"#21233899",13),dt(-2,-2,226,162,ue,12),dt(0,0,222,158,o,10),dt(0,0,222,33,a,10),dt(0,18,222,14,a),dt(0,31,222,3,xe),dt(10,20,18,4,xe),dt(14,11,10,10,ne),dt(14,14,10,3,Pr),dt(11,8,16,3,xe),dt(16,5,6,3,xe),dt(7,24,24,2,"#6ae2d2"),Re(i.effect?"PERMOHONAN":i.spotlight?"WARGA BONUS +2":"KARTU WARGA",109,15,i.spotlight?16:19,i.spotlight?xe:ne,142);for(let h=0;h<3;h++)dt(189+h*9,8,5,15,h===1?xe:"#4aa7a1");dt(8,42,72,76,ue,6),_c(i,10,44,68,72,4);function c(h,d,u,g,x){if(j.font="900 10px Segoe UI,sans-serif",j.fillStyle=a,j.textBaseline="middle",j.textAlign="left",j.fillText(d,88,u,126),j.font="900 "+g+'px "Segoe UI",sans-serif',j.fillStyle=x,d==="NAMA"&&j.measureText(h).width>165){let m=typeof Intl.Segmenter=="function"?Array.from(new Intl.Segmenter("id").segment(h),_=>_.segment):Array.from(h),p=Math.ceil(m.length/2);j.font='900 12px "Segoe UI",sans-serif',j.fillText(m.slice(0,p).join(""),88,u+11,126),j.fillText(m.slice(p).join(""),88,u+23,126)}else j.fillText(h,88,u+17,126)}c(i.name,"NAMA",47,18,ue),dt(88,77,123,1,"#d8c8a4"),c(i.job.replace(/\b[a-z]/g,h=>h.toUpperCase()),"PROFESI",87,18,a);for(let h=9;h<215;h+=7)dt(h,123,4,1,"#ccb889");let f=i.effect?"REG-"+String(i.id).padStart(5,"0"):"KT-"+String(t).padStart(4,"0");for(let h=0;h<24;h++)dt(9+h*3,128,1+((t+h*h+h*3)%7>3?1:0),10,ue);if(Re(f,44,148,12,ue,71),s<0?Re("KOTA TELUK",156,141,14,"#988a6c",111):zs(153,139,1,()=>{j.rotate(-.062),dt(-61,-15,122,30,o,3),j.strokeStyle=l,j.lineWidth=2.5,j.strokeRect(-60,-14,120,28),j.lineWidth=1,j.strokeRect(-57,-11,114,22),Re(i.effect?"DITOLAK":"DITERIMA",0,-1,18,l,91);for(let h of[-50,50])dt(h-2,-2,4,4,l)}),s>-.32&&s<.15){let h=Math.abs(s)/(s<0?.32:.15);zs(153,139-45*h,1-.23*h,()=>{j.globalAlpha=1-h*h,dt(-60,-13,120,28,ue,4),dt(-57,-14,114,23,Pr,4),dt(-51,-11,102,5,"#ff7b4e",2),dt(-10,-34,20,25,"#733320"),dt(-22,-52,44,26,"#953f23",6),dt(-18,-49,36,7,"#e89449",3)})}})}function bg(i,t){let{u:e,kind:n}=i,s=Math.max(0,(e-.24)/.76);function r(o,a,l){j.beginPath();for(let[c,f]of o)j.lineTo(c,f);j.strokeStyle=a,j.lineWidth=l,j.stroke()}if(n==="zap"&&e>.09&&e<.5){let o=[[261,354],[236,421],[274,410],[249,485],[291,397],[256,406],[284,354]];j.beginPath();for(let[a,l]of o)j.lineTo(a,l);j.closePath(),j.strokeStyle="#3e77db",j.lineWidth=6,j.stroke(),j.fillStyle="#fff471",j.fill();for(let a of[-1,1]){let l=260+a*67;r([[l,506],[l+a*19,542],[l+4,536],[l+a*(30+8*Math.sin(33*e)),593]],ue,8),r([[l,506],[l+a*19,542],[l+4,536],[l+a*(30+8*Math.sin(33*e)),593]],xe,4)}}if(i.phase==="soot"){j.save();for(let o=0;o<9;o++){let a=(e*3.2+o*.27)%1,l=7+15*a;j.globalAlpha=Math.min(1,(e-.5)*10)*(1-a)*(1-i.ash),dt(248+19*Math.sin(o*2+a*3)-l/2,480-128*a+125*i.ash,l,l,o%2?"#565169":"#d8cfcb",4)}if(i.ash>0){for(let o=0;o<46;o++){let a=262+Math.sin(42*o)*(36+87*i.ash),l=479+147*i.ash+Math.sin(o*31)*42*(1-i.ash)-Math.sin(i.ash*Math.PI)*o;j.globalAlpha=1-i.ash*.8,dt(a,l,4+o%6,5+o%5,o%5===0?"#ff943a":o%2?"#45404c":"#221f28")}j.globalAlpha=i.ash;for(let o=0;o<3;o++)dt(204+o*12,643-o*7,116-24*o,9,o%2?"#615964":"#302c3b",4)}j.restore()}if(n==="ufo"&&e>.12&&e<.77){j.beginPath(),j.moveTo(224,342),j.lineTo(296,342),j.lineTo(361,646),j.lineTo(158,646),j.closePath(),j.fillStyle="#50ffe848",j.fill();for(let o=0;o<3;o++){let a=(o+3-e*4)%1;j.beginPath(),j.ellipse(260,358+278*a,39+54*a,7+10*a,0,0,7),j.lineWidth=3,j.strokeStyle="#b8fffa",j.stroke()}}if(n==="ghost"||n==="rocket")for(let o=0;o<17;o++){let a=(e*2.6+o*.367)%1,l=586-Math.min(450,i.dy*98)+177*a,c=n==="rocket"?194+103*i.dx+Math.sin(o*32)*a*45:261+Math.cos(o*42+e*6)*89,f=(1-a)*13;dt(c,l,f,f,n==="ghost"?"#8fffff":o%2?xe:"#ff853a")}if(n==="kick"&&s>0&&s<.52)for(let o=0;o<12;o++){let a=o*Math.PI/6,l=Math.cos(a),c=Math.sin(a),f=20+220*s;r([[236+f*l,566+f*c],[236+(f+40)*l,566+(f+40)*c]],o%2?xe:ne,6)}if(n==="tornado"&&e>.08){j.save();for(let o=0;o<5;o++){let a=615-o*64-e*120,l=42+o*22;j.beginPath(),j.ellipse(262+Math.sin(e*16+o)*22,a,l,11+o*2,0,0,7),j.lineWidth=3.5,j.strokeStyle=o%2?"#99f6ff":"#ffffffcc",j.stroke()}j.restore()}if(n==="balloon"&&e>.1)for(let o=0;o<12;o++){let a=(e*2.2+o*.31)%1,l=260+Math.sin(o*17+e*5)*90,c=540-Math.min(420,i.dy*85)+a*95;dt(l,c,(1-a)*9,(1-a)*9,[xe,"#ff6699","#6bf2ff",ne][o%4],4)}if(n==="trapdoor"&&e>.14&&e<.82){j.save();for(let o=0;o<12;o++){let a=o*Math.PI/6,l=18+e*105;j.globalAlpha=Math.max(0,1-e*1.2),dt(262+Math.cos(a)*l,610+Math.sin(a)*l*.38-e*35,10,10,o%2?"#efe4c4":"#bfa67a",5)}j.restore()}t.ride&&e>.17?Ce({ufo:"Dijemput UFO!",rocket:"Meluncur ke Bulan!",ghost:"Dijemput hantu!"}[n],270,163,290,39,ue,ne,21):e>.17&&(Ce("DITOLAK  \u2022  "+t.title,270,163,360,39,"#a22c44",ne,21),e>(n==="zap"?.88:.59)&&Ce("Coba daftar lagi!",320,n==="zap"?561:625,224,38,ne,ue,20))}function dc(i,t,e){return Math.min(e,Math.max(t,i))}function Mu(i,t){let e=(i==null?void 0:i.ride)||(i==null?void 0:i.effect);if(!e||t<8.16)return null;let n=Math.min(1,(t-8.16)/(e==="zap"?2.74:1.78)),s=Math.max(0,(n-.24)/.76),r=0,o=0,a=0,l=0,c=0,f=1;if(e==="ghost")o=9*s*s,r=.34*Math.sin(s*9),l=r*.64;else if(e==="kick")o=15*s-6*s*s,r=2*s,l=-s*11,c=s*4;else if(e==="zap"){let h=n<.105?null:n<.5?"bones":"soot",d=dc((n-.8)/.18,0,1);return h==="bones"?(r=.048*Math.sin(n*118),o=.91+.066*Math.sin(n*72),l=.049*Math.sin(n*92)):h==="soot"&&(o=Math.max(0,.91-(n-.5)*9)),{kind:e,u:n,dx:r,dy:o,dz:a,roll:l,spin:c,scale:f,arms:2.2,phase:h,ash:d}}else if(e==="ufo"){let h=Math.min(1,s*1.55);o=3*h,f=1-h*h,c=s*15}else if(e==="rocket")o=11*s*s,r=-1.17*s*s,l=.12*s;else if(e==="tornado")o=11.5*s*s,r=Math.sin(s*22)*(.35+1.7*s),l=.45*Math.sin(s*18),c=s*24;else if(e==="balloon")o=9.8*s*s,r=.52*Math.sin(s*7),l=.14*Math.sin(s*8);else if(e==="trapdoor"){let h=Math.max(0,(n-.28)/.72);o=-8.5*h*h,f=Math.max(.001,1-h*.95),l=h*.4}return{kind:e,u:n,dx:r,dy:o,dz:a,roll:l,spin:c,scale:Math.max(.001,f),arms:Math.min(2.45,n*12)}}function wg(i,t){if(!i||t>=i.end)return null;let e=(t-i.time)/1e3,n=Math.max(0,1-e/.75),s=Math.max(0,1-(i.end-t)/700);return{id:i.id,x:270+28*Math.sin(e*2)-115*n**2+115*s**2,y:62+5*Math.sin(e*4)-250*(n**2+s**2),sway:.13*Math.sin(e*4-.8)+.18*(n-s),kick:Math.sin(e*6)}}var Oa=[];function Tg(i){let t=[],e=[{x:121,y:378,w:228,h:164}];i&&e.push({x:270,y:139,w:355,h:260});for(let n of Oa)e.push({head:n,x:n.x,y:n.y+n.r*1.23,w:n.r*1.58,h:n.r*1.74});for(let n of Oa){let s=n.mayor||n.index===0?16:n.index<4?14:13;j.font="900 "+s+'px "Segoe UI",sans-serif';let r=Math.min(n.mayor?173:n.index===0?144:112,Math.max(46,Math.ceil(j.measureText(n.name).width)+16)),o=s+8,a=n.y-(n.mayor?4:n.index===0?-3:7),l,c=1/0;for(let f=0;f<=a-147&&f<=c;f+=4){let h=a-f,d=[[r/2+5,535-r/2]];for(let u of e){if(u.head===n||Math.abs(h-u.y)>=(o+u.h)/2+8)continue;let g=u.x-(r+u.w)/2-6,x=u.x+(r+u.w)/2+6;for(let m=d.length-1;m>=0;m--){let[p,_]=d[m];_<=g||p>=x||(d.splice(m,1),p<g&&d.push([p,g]),_>x&&d.push([x,_]))}}for(let[u,g]of d){let x=dc(n.x,u,g),m=f+Math.abs(x-n.x)*.66;m<c&&(l={x,y:h,w:r,h:o,size:s,p:n},c=m)}}l&&(t.push(l),e.push(l))}for(let{x:n,y:s,w:r,p:o}of t){let a=dc(o.x,n-r/2+8,n+r/2-8);j.beginPath(),j.moveTo(a,s),j.lineTo(o.x,o.y+6),j.strokeStyle=ue,j.lineWidth=4,j.stroke(),j.strokeStyle=ne,j.lineWidth=1.6,j.stroke()}for(let{x:n,y:s,w:r,h:o,size:a,p:l}of t){let c=l.mayor?"#ad342f":l.index===0?$i:l.priority?"#ffa51e":xe;Ce(l.name,n,s,r,o,c,l.mayor||l.index===0?ne:ue,a)}}var re,pu=0;if(typeof window.startWalk=="function")ug();else if(typeof window.startFilm=="function"){let i;typeof Ar=="function"&&Ar(!1),window.startFilm((t,e,n,s)=>{if(typeof Be>"u")throw Error("Aktifkan WebGL 2 untuk Studio cerita.");return typeof Us=="function"&&Us(t.moodSky||"day"),t.motion&&pg(t,t.motion.shot,t.motion.u,t.motion.models),(Be.domElement.width!==1080||Be.domElement.height!==1920)&&Be.setSize(1080,1920,!1),ee.aspect=9/16,ee.zoom=1,ee.updateProjectionMatrix(),t.shot&&(ee.position.set(...t.shot.eye),ee.lookAt(...t.shot.target)),t.explore&&!i&&(i=vu(!0)),i==null||i.update(t.explore||(t.inCity?{x:0,z:0}:null),e),fc(t,e,n,s,e*1e3),Be.domElement})}else{let t=function(l,c){var f;if(c<((f=l.hostReply)==null?void 0:f.until)){let h=l.hostReply.text.match(/.{1,32}(?:\s|$)|.{1,32}/gu)||[],d=160;Ce("",270,d+h.length*11,462,36+h.length*22,ue),Re("HOST",270,d-2,15,xe),h.forEach((u,g)=>Re(u,270,d+22+g*22,18,ne,440))}c<l.hostUntil&&Ce("\u25CF  Mikrofon host",270,870,192,34,$i,ne,17);for(let h of["like","share"]){let d=l[h];if(!d)continue;let u=(c-d.time)/3200;if(u<0||u>=1)continue;let g=h==="like",x=g?856:903;j.save(),j.globalAlpha=Math.min(1,(1-u)*6);let m=g?"\u2665  +"+d.amount+" like":"\u27A4  Membagikan LIVE";Ce(m+"  \u2022  "+d.name,270,x+12*(1-u)**18,415,37,g?"#b82457":"#126082",ne,18);for(let p=0;p<(g?9:3);p++){let _=u*1.6-p*(g?.074:.21);if(_<0||_>1)continue;j.globalAlpha=Math.min(1,(1-_)*4);let T=g?40+p%2*460+16*Math.sin(8*_+p):34+470*_;zs(T,x-28-(g?295:63)*_-12*Math.sin(5*_),.8+.2*Math.sin(_*5),()=>{g||j.rotate(-.34),Re(g?"\u2665":"\u27A4",0,0,32,ue),Re(g?"\u2665":"\u27A4",0,-1,27,g?"#ff527c":"#8bfaff")})}j.restore()}},e=function(l){j.save(),j.strokeStyle="rgba(222,246,255,0.44)",j.lineWidth=1.5;for(let c=0;c<56;c++){let f=(c*97.3+l*110)%580-20,h=(c*131.7+l*(540+c%5*45))%980-20;j.beginPath(),j.moveTo(f,h),j.lineTo(f-7,h+24),j.stroke()}j.fillStyle="rgba(218,244,255,0.28)";for(let c=0;c<14;c++){let f=(l*2.4+c*.37)%1,h=32+c*79%476,d=640+c*43%210;j.fillRect(h-f*8,d,f*16,1.6)}j.restore()},n=function(l,c){let f=["#ffcf49","#49f2d0","#ff5c8a","#89d8ff","#fff7d6","#ff9c42"],h=[{x:108,y:200,delay:0},{x:432,y:215,delay:.55},{x:270,y:178,delay:1.15},{x:165,y:265,delay:1.75},{x:378,y:255,delay:2.35},{x:270,y:225,delay:3}],d=(c-l.time)/1e3;j.save();for(let u=0;u<h.length;u++){let g=d-h[u].delay;if(g<0||g>1.55)continue;let x=g/1.55,m=Math.max(0,1-x*x),p=18+98*(1-(1-x)**3),_=h[u].x,T=h[u].y+18*x*x;j.globalAlpha=m;for(let y=0;y<18;y++){let R=y*Math.PI/9+u*.3,E=_+Math.cos(R)*p*(.78+y%3*.14),L=T+Math.sin(R)*p*(.78+y%3*.14),N=Math.max(2,6.5*(1-x*.7));dt(E-N/2,L-N/2,N,N,f[(y+u)%f.length],2)}}j.restore()},s=function(l){let c=l.city||{level:1,name:"Desa Teluk",target:5,prevTarget:0};if(l.cleanHud){Ce("KOTA TELUK  \u2022  Lv."+c.level+" "+c.name+"  \u2022  "+l.count+" warga",270,46,374,28,"#13263cd6",ne,14);return}j.lineWidth=8,j.lineJoin="round",j.font='900 40px "Segoe UI", sans-serif',j.textAlign="center",j.textBaseline="middle",j.strokeStyle=ue,j.strokeText("KOTA TELUK",270,48),Re("KOTA TELUK",270,45,40,ne),Ce("Lv."+c.level+" "+c.name+"  \u2022  "+l.count+" warga  \u2022  "+l.waiting+" antre",270,85,326,25,"#15253ce0",ne,13.5);let f=Math.max(1,c.target-c.prevTarget),h=l.count>=c.target?1:Math.max(0,Math.min(1,(l.count-c.prevTarget)/f)),d=292,u=18,g=270-d/2,x=104;dt(g-1,x-1,d+2,u+3,"#101a2ed9",10),dt(g,x,d,u,"#1c324ad9",9),h>0&&dt(g+2,x+2,Math.max(10,(d-4)*h),u-4,h>=1?xe:"#22cfa8",7);let m=(l.likeTotal||0)%100,p=l.count>=c.target?"\u2605 KOTA MAKSIMAL":"Target Lv."+(c.level+1)+": "+l.count+"/"+c.target;Re(p+"  \u2022  \u2665 "+m+"/100",270,x+u/2,11,ne,d-12)},r=function(l,c){if(!l||c>=l.until)return;let[f,h]=l.votes||[0,0],d=f+h,u=d?Math.round(f*100/d):50,g=100-u,x=d?Math.max(.22,Math.min(.78,f/d)):.5,m=474,p=62,_=270-m/2,T=594;dt(_-2,T-2,m+4,p+6,ue,12),dt(_,T,m,p,"#13263cf2",10),dt(_,T,m,3,xe,2);let y=Math.max(0,Math.ceil((l.endsAt-c)/1e3)),R=l.active?"\u{1F5F3}\uFE0F "+l.question:"\u{1F3C6} PEMENANG: "+l.options[l.winner||0];j.textAlign="left",j.textBaseline="middle",j.font='900 13px "Segoe UI",sans-serif',j.fillStyle=l.active?ne:xe,j.fillText(R,_+12,T+16,m-88);let E=l.active?y+"d":"SELESAI";dt(_+m-68,T+6,58,19,l.active?xe:"#18a885",9),Re(E,_+m-39,T+16,11.5,ue,54);let L=_+12,N=T+31,w=m-24,S=23,D=Math.round(w*x),M=w-D,I=!l.active&&l.winner===0?xe:"#0e9b8a",F=!l.active&&l.winner===1?xe:"#d9476a";dt(L,N,D-1,S,I,6),dt(L+D+1,N,M-1,S,F,6),Re("1 \xB7 "+l.options[0]+" ("+u+"%)",L+D/2,N+S/2,12,!l.active&&l.winner===0?ue:ne,Math.max(60,D-8)),Re("2 \xB7 "+l.options[1]+" ("+g+"%)",L+D+M/2,N+S/2,12,!l.active&&l.winner===1?ue:ne,Math.max(60,M-8))},o=function(l,c,f){var m,p,_,T;let h=!!((m=l.poll)!=null&&m.active||l.spotlightJob);if(l.cleanHud&&!((p=l.poll)!=null&&p.active))return;let d=1;if(!h){let y=f%16;if(y>6.6)return;d=y<.5?y/.5:y>6?(6.6-y)/.6:1}let u=[];(_=l.poll)!=null&&_.active&&u.push({c:"#124e66e6",f:xe,msg:"\u{1F5F3}\uFE0F VOTING LIVE: Ketik 1 atau 2 di kolom komentar sekarang!"}),l.spotlightJob&&u.push({c:"#663c08e6",f:"#ffe173",msg:'\u2605 LOWONGAN: Ketik "'+l.spotlightJob.toUpperCase()+'" \u2192 100% Diterima & +2 Warga!'}),(T=l.topGifters)!=null&&T.length&&u.push({c:"#4b1d52e6",f:"#ffe27a",msg:"\u{1F451} Sultan Sesi: "+l.topGifters[0].name+" ("+l.topGifters[0].coins+" koin)"}),u.push({c:"#14293ed6",f:"#dff7ff",msg:"\u{1F339} Mawar = Salip Antrean  \u2022  \u{1FAF0} Finger Heart = Jadi Wali Kota"}),u.push({c:"#14293ed6",f:"#dff7ff",msg:"\u2665 Tap-tap layar! Tiap 100 Like = Kembang Api Kota"}),l.topJob&&u.push({c:"#14293ed6",f:"#89f0d8",msg:"\u{1F525} Profesi Terfavorit Sesi Ini: "+l.topJob.toUpperCase()});let g=h?Math.floor(f/4.5)%u.length:Math.floor(f/16)%u.length,x=u[g];j.save(),j.globalAlpha=d,Ce(x.msg,270,796,486,26,x.c,x.f,12.5),j.restore()},a=function(){var l,c,f;if(!re){requestAnimationFrame(a);return}try{let h=Date.now()+pu,d=h/1e3,u=(h-re.start)/1e3,g=re.queue[0],x=re.fx&&h-re.fx.time<4e3?re.fx:null,m=re.fireworks&&h<re.fireworks.until?re.fireworks:null,p=Math.max(0,Math.ceil(((re.partyUntil||0)-h)/1e3));if(typeof Us=="function"){let y=typeof uu=="function"?uu(re.sky||"day",d):"day";Us(y,re.weather==="rain")}typeof Ar=="function"&&Ar(re.renderMode!=="3d"),g!=null&&g.extra&&u>5&&(u=Math.max(5,u-g.extra/1e3)),u>1.45&&(u=Math.max(1.45,u-((g==null?void 0:g.delay)||0)/1e3)),!x&&(g==null?void 0:g.gift)==="parade"&&u>=0&&u<4&&(x={name:g.name,label:"Parade untuk",time:re.start});let _=h<((l=re.follow)==null?void 0:l.end)?re.follow:null;if(fc(h<((c=re.previewMayor)==null?void 0:c.until)?{...re,mayor:re.previewMayor.name,mayorCrowned:!0}:re,d,u,x,h),re.weather==="rain"&&e(d),m&&n(m,h),_||x||m||p>0||g&&!g.chat&&!g.effect&&u>7.65&&u<9.7)for(let y=0;y<(p>0&&!x&&!m?34:74);y++)dt(y*157%540,(d*210+y*67)%810,8,12,[xe,ne,Pr,$i][y%4]);if(j.lineWidth=8,j.lineJoin="round",j.font='900 43px "Segoe UI", sans-serif',j.textAlign="center",j.textBaseline="middle",j.strokeStyle=ue,_)Ce("Terima kasih sudah follow!",270,234,314,40,ue,xe,21),Ce(_.name+(_.count>1?" +"+(_.count-1)+" lainnya":""),270,271,292,35,$i,ne,21);else if(s(re),g){if(u<2.7&&g.gift)Mg(g,Math.max(0,u));else if(u<2.7)vg(g,re.commentText||g.testComment||(g.chat?"Halo, Wali Kota!":"Aku mau jadi "+g.job+"!"),h-re.start);else if(u<6.7||g.chat&&u<7.55){let y=[""];for(let L of g.line.split(" "))(y[y.length-1]+L).length>21&&y[y.length-1]&&y.push(""),y[y.length-1]+=L+" ";let R=Math.min(23,102/y.length),E=y.length*R+24;Ce("",111,390,201,E),y.forEach((L,N)=>Re(L.trim(),111,390+(N-(y.length-1)/2)*R,Math.min(17,R-2),ue,188)),dt(81,392+E/2,22,12,ne),dt(81,403+E/2,10,9,ne)}}else{let y=h<(((f=re.idlePrompt)==null?void 0:f.until)||0)?re.idlePrompt.text:null;if(y){let R=[""];for(let N of y.split(" "))(R[R.length-1]+N).length>21&&R[R.length-1]&&R.push(""),R[R.length-1]+=N+" ";let E=Math.min(22,96/R.length),L=R.length*E+24;Ce("",116,390,210,L),R.forEach((N,w)=>Re(N.trim(),116,390+(w-(R.length-1)/2)*E,Math.min(16.5,E-2),ue,194)),dt(86,392+L/2,22,12,ne),dt(86,403+L/2,10,9,ne)}else Ce("Siapa warga pertama?",152,391,269,61)}g&&!g.chat&&u>=6.7&&u<(g.effect?8.48:9)&&Sg(g,re.count+1,u);let T=Mu(g,u);T&&bg(T,g),Tg(_),re.poll&&!_&&r(re.poll,h),x?Ce(x.label+" \u2022 "+x.name+(x.combo>1?" \xD7"+x.combo:""),270,687,441,48,Pr,ne,23):m&&Ce("\u{1F386}  "+m.reason,270,687,420,44,"#144d56",xe,21),p>0?Ce("\u{1F389} PESTA WARGA \xB7 100% DITERIMA ("+p+"d)",270,748,430,45,"#0c7d68",xe,20):Ce("Kamu mau jadi apa?",342,748,310,47,xe,ue,26),o(re,h,d),t(re,h),typeof window<"u"&&window.gameReady&&window.gameReady(),requestAnimationFrame(a)}catch(h){if(typeof window>"u")throw h;window.flatGame?window.gameFailed():(i.close(),location.replace("/game#ringan"),location.reload())}},i=window.gameStream||new EventSource("/events");i.addEventListener("message",l=>{var h;let c=JSON.parse(l.data);if(c.gameVersion&&window.gameVersion&&c.gameVersion!==window.gameVersion){i.close(),location.reload();return}yg(c.queue);let f=c.queue[1];f&&((h=c.fx)==null?void 0:h.label)==="Giliran berikutnya"&&f.name===c.fx.name&&c.now-c.fx.time<4e3&&(f.priority=!0);for(let d of c.queue)re!=null&&re.queue.some(u=>u.priority&&u.name===d.name&&u.id===d.id)&&(d.priority=!0);re=c,pu=re.now-Date.now()}),a()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

 const view=document.getElementById('world')
 if(view)view.addEventListener('webglcontextlost',()=>{if(window.startWalk||window.startFilm)return window.gameFailed();location.replace('/game#ringan');location.reload()},{once:true})
}catch(error){if(window.startWalk||window.startFilm){console.error(error);window.gameFailed()}else startFlatGame()}
