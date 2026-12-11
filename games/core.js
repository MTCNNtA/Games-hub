/* GAMES HUB V7 extension: independent factories, shared art and lifecycle. */
window.GH7=(()=>{
 const specs=[
 ['flappy','Flappy Chicken','REFLEX / 09','Bay qua dây gai','\u0023f9d47d','flappy-chicken','Chạm hoặc Space để đập cánh. Vượt mỗi cặp dây gai +10 điểm. Không tăng tốc; chạm gai, trần hoặc đất là thua.','ĐẬP CÁNH'],
 ['tower','Chicken Tower','PHYSICS / 10','Căn thời điểm xây tháp','\u0023f4c39c','chicken-tower','Chạm hoặc Space để thả tầng. Hoàn hảo +15, lệch vừa +10, lệch lớn +5. Trượt mất một mạng (3 mạng); tháp mất cân bằng sẽ đổ.','THẢ TẦNG'],
 ['dino','Dino Dash','RUNNER / 11','Chạy, nhảy và cúi','\u0023a4e58b','dino-dash','Space/↑ hoặc chạm để nhảy; giữ ↓ để cúi. Né xương rồng và khủng long bay. Tốc độ tăng dần.','NHẢY'],
 ['slash','Drink Slash','SWIPE / 12','Vuốt chém đồ uống','\u0023f9a6df','drink-slash','Giữ chuột và vuốt hoặc vuốt ngón tay để chém. Đồ uống +15, bom −30. Bỏ lỡ 3 món sẽ thua. Nhặt băng, song kiếm, x2 hoặc tim bằng cách chém.',''],
 ['golf','Mini Golf','SPORT / 13','Căn lực · 9 sân','\u0023a6e4b0','mini-golf','Kéo từ bóng ngược hướng muốn đánh, thả để đánh. Chọn 3/6/9 sân và số người ở màn thiết lập. Ít gậy nhất thắng.',''],
 ['wars','Chicken Wars','DUEL / 14','Đối kháng theo lượt','\u0023f8b5a0','chicken-wars','← → chỉnh góc, ↑ ↓ chỉnh lực, Space bắn. Có 20 giây mỗi lượt. Chọn loại trứng trên sân. Người cuối còn sống thắng.','BẮN']
 ];
 const games=specs.map(([id,name,cat,sub,color,file,help,action],i)=>({id,name,cat,sub,color,file,help,action,bg:'#13243a',wall:[4,4,5,5,7,7][i],expansion:true}));
 const factories={},loading={};
 function load(g){if(factories[g.id])return Promise.resolve();return loading[g.id]??=(new Promise((res,rej)=>{const s=document.createElement('script');s.src='./games/'+g.file+'.js?v=7';s.onload=()=>factories[g.id]?res():rej(Error('Module không đăng ký: '+g.id));s.onerror=()=>rej(Error('Không tải được '+s.src));document.head.append(s)})).catch(e=>{delete loading[g.id];throw e});}
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),rand=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
 function box(c,x,y,w,h,r,col){c.beginPath();c.roundRect(x,y,w,h,Math.min(r,w/2,h/2));c.fillStyle=col;c.fill()}
 function ell(c,x,y,rx,ry,col,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);c.fillStyle=col;c.fill()}
 function line(c,x,y,a,b,col,w=1){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
 function text(c,s,x,y,size=14,col='#e8f5ff',align='left'){c.fillStyle=col;c.font=`700 ${size}px "Chakra Petch",system-ui,sans-serif`;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)}
 function poly(c,pts,col){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill()}
 function sky(c,t=0,theme='day'){let dark=theme==='night';let g=c.createLinearGradient(0,0,0,520);g.addColorStop(0,dark?'#142441':'#2e7fc5');g.addColorStop(1,dark?'#646287':'#c0edeb');c.fillStyle=g;c.fillRect(0,0,640,520);ell(c,520,78,37,37,dark?'#ddd8fa':'#fff1b7');for(let i=0;i<5;i++){let x=((i*173-t*12+8000)%800)-80,y=72+(i%3)*44;for(let j=0;j<3;j++)ell(c,x+j*25,y-(j===1?8:0),30,13,dark?'#a6b5d329':'#eefbff85')}for(let j=0;j<2;j++){c.beginPath();c.moveTo(0,520);for(let x=0;x<=640;x+=10)c.lineTo(x,335+j*65+Math.sin((x+t*(j+1)*9)/83+j)*42+Math.cos((x+t*10)/29)*12);c.lineTo(640,520);c.fillStyle=j?'#4e9f8a':'#679db2';c.fill()}}
 function chicken(c,x,y,s=1,t=0,rot=0,col='#fff1cf',flip=1){c.save();c.translate(x,y);c.scale(s*flip,s);c.rotate(rot*flip);ell(c,-4,17,21,5,'#22334435');poly(c,[[-16,0],[-33,-17],[-30,5],[-20,12]],'#ead39d');ell(c,-5,3,24,19,'#d6ac70');ell(c,-7,-1,23,17,col);ell(c,11,-13,15,16,col);for(let i=0;i<3;i++)ell(c,2+i*6,-29+(i===1?-4:0),4,7,'#e4594d',-.3);poly(c,[[22,-14],[35,-8],[22,-3]],'#f9a53f');ell(c,15,-17,5,6,'#fff');ell(c,17,-16,3,4,'#14243d');ell(c,18,-18,1.1,1.3,'#fff');ell(c,8,-7,5,3,'#ef9a91');c.save();c.translate(-9,0);c.rotate(Math.sin(t*17)*.85-.15);ell(c,-4,3,17,10,'#e0bd83');ell(c,-5,0,16,8,'#fff6dc');c.restore();for(let a of [-8,4]){line(c,a,16,a,22,'#c88333',3);line(c,a,22,a+7,22,'#f5ac43',3)}c.restore()}
 function hud(c,left,right){box(c,12,10,616,32,9,'#0b192cda');text(c,left,24,26,13);text(c,right,616,26,13,'#f8e1ac','right')}
 function distSeg(x,y,a,b,d,e){const dx=d-a,dy=e-b,k=clamp(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(x-a-k*dx,y-b-k*dy)}
 function drawDrink(c,i,x,y,r,api){const im=api.image(i);if(im?.naturalWidth)c.drawImage(im,x-r,y-r,r*2,r*2);else{ell(c,x,y,r*.7,r,'#e1b178');text(c,i+1,x,y,13,'#132138','center')}}
 return {games,factories,load,clamp,rand,TAU,box,ell,line,text,poly,sky,chicken,hud,distSeg,drawDrink};
})();
