async function sew(scene) {
  const W=scene.width, H=scene.height, K=W/768;
  function canvas(w=W,h=H){
    const c=document.createElement('canvas'); c.width=w;c.height=h;return c;
  }
  const ctx=(w,h)=>canvas(w,h).getContext('2d',{willReadFrequently:true});
  const albedo=ctx(), field=ctx(), fabric=ctx(), glow=ctx();
  const root=document.createElementNS('http://www.w3.org/2000/svg','svg');
  const shape=document.createElementNS(root.namespaceURI,'path');
  root.append(shape);document.body.append(root);
  function bounds(d,m){
    shape.setAttribute('d',d);
    const {x,y,width:w,height:h}=shape.getBBox();
    const corners=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]].map(([x,y])=>m.transformPoint({x,y}));
    const xs=corners.map(p=>p.x),ys=corners.map(p=>p.y);
    const l=Math.floor(Math.min(...xs))-4,t=Math.floor(Math.min(...ys))-4;
    return [l,t,Math.ceil(Math.max(...xs))-l+4,Math.ceil(Math.max(...ys))-t+4];
  }
  function blur(src,w,h,r){
    const dest=new Float32Array(src.length),n=2*r+1;
    for(let y=0;y<h;y++){
      let sum=0;
      for(let x=-r;x<w;x++){
        if(x+r<w)sum+=src[y*w+x+r];
        if(x>r)sum-=src[y*w+x-r-1];
        if(x>=0)dest[x*h+y]=sum/n;
      }
    }
    return dest;
  }
  function cushion(p,m,box,puff,hole){
    const [x,y,w,h]=box;
    const c=ctx(w,h);
    c.setTransform(new DOMMatrix().translate(-x,-y).multiply(m));c.fill(p);
    if(hole){c.globalCompositeOperation='destination-out';c.fill(hole);c.globalCompositeOperation='source-over';}
    const map=c.getImageData(0,0,w,h),data=map.data;
    const dist=new Float32Array(w*h);
    for(let i=w;i<w*(h-1);i++){
      if(data[4*i+3])dist[i]=Math.min(dist[i-1]+1,dist[i-w]+1,dist[i-w-1]+1.414,dist[i-w+1]+1.414);
    }
    let max=0;
    for(let i=w*(h-1)-1;i>=w;i--){
      if(dist[i])max=Math.max(max,dist[i]=Math.min(dist[i],dist[i+1]+1,dist[i+w]+1,dist[i+w+1]+1.414,dist[i+w-2]+2.236,dist[i+w+2]+2.236));
    }
    const depth=Math.max(1,Math.min(max*1.15,puff*K));
    const height=dist.map(d=>depth*Math.sqrt(1-Math.max(0,1-d/depth)**2));
    const radius=Math.max(1,Math.round(depth*.16));
    let a=height;
    for(const r of [radius,Math.max(1,Math.floor(radius*.6))])a=blur(blur(a,w,h,r),h,w,r);
    for(let i=0;i<dist.length;i++){
      if(!dist[i])continue;
      const nx=(a[i-1]-a[i+1])*.45,ny=(a[i-w]-a[i+w])*.45;
      const len=Math.hypot(nx,ny,1);
      data[4*i]=128+125*nx/len;data[4*i+1]=128+125*ny/len;
      data[4*i+2]=Math.min(255,dist[i]*3.0);
    }
    c.putImageData(map,0,0);
    field.drawImage(c.canvas,x,y);
  }
  const hue={biscuit:'#cb8651',toast:'#b87846',rose:'#eb967d',vanilla:'#ffdfa7',honey:'#ffbb33',
    yolk:'#ed8729',gold:'#e9b351',snow:'#efebdf',lagoon:'#24715d',jam:'#ae1f2a',velvet:'#ca262b',
    poppy:'#d8362d',linen:'#fff5d9',deep:'#2d4955',pine:'#286447',fir:'#4b8452'};
  const linen=0,felt=1,fur=2,knit=3,brass=4,rim=5,glass=6,paper=7,velvet=8,face=9,patch=10;
  const byFill={honey:fur,biscuit:fur,vanilla:fur,snow:rim,rose:felt,deep:glass,lagoon:knit,
    velvet:velvet,poppy:velvet,jam:velvet,gold:brass,linen:paper,toast:felt,yolk:glass,pine:felt,fir:felt};
  function style(n,parents,box){
    const [, ,w,h]=box, sz=Math.min(w,h)/K;
    if(n.type==='rect')return n.id==='paper'?[linen,0]:[patch,13];
    if(n.type==='face-slot')return [face,0];
    let f=n.fill,type=byFill[f]??felt;
    if(parents.includes('reindeer')&&f==='biscuit')type=felt;
    if(f==='honey'&&sz<25)type=brass;
    if(parents.includes('writing-desk')&&f==='vanilla'&&sz<35)type=paper;
    if(f==='#50362d')type=felt;
    if(f==='snow'&&sz>42)type=felt;
    if(f==='jam'&&sz<17)type=glass;
    if(f==='poppy'&&sz<12)type=glass;
    if(parents.includes('sleigh')&&f==='velvet')type=glass;
    if(parents.includes('knit-cap')&&f!=='snow'&&sz>24)type=knit;
    if(parents.includes('knitted-coat')&&sz>25)type=knit;
    if(f==='#543123'||f==='#653829')type=glass;
    const depth=[0,5,45,17,14,18,23,2,19,0,14][type];
    return [type,Math.min(depth,sz*.5)];
  }
  const pointLights=[];
  function visit(n,m,parents=[],aperture=null){
    if(n.type==='group'){
      const child=parents.concat(n.id||'');
      if(n.transform){
        shape.setAttribute('transform',n.transform);
        m=m.multiply(shape.transform.baseVal.consolidate().matrix);
      }
      const slot=n.children.find(s=>s.type==='face-slot');
      for(const node of n.children)visit(node,m,child,slot?.d);
      return;
    }
    if(n.type==='label'){
      const ctx=albedo;ctx.save();ctx.setTransform(m);ctx.translate(n.x-7,n.y+2);
      ctx.shadowColor='#51241950';ctx.shadowOffsetY=3;ctx.shadowBlur=6;
      ctx.fillStyle='#af2525';ctx.beginPath();ctx.roundRect(-3,-4,91,27,3);ctx.fill();
      ctx.shadowColor='transparent';ctx.fillStyle='#fff0c4';ctx.font='bold 17px KaiTi,serif';
      ctx.strokeStyle='#ffc985';ctx.lineWidth=.65;ctx.setLineDash([2,2]);ctx.beginPath();ctx.roundRect(0,-1,85,21,2);ctx.stroke();
      Array.from(scene.title).forEach((s,i)=>ctx.fillText(s,3+i*20.5,15));ctx.restore();return;
    }
    const scale=Math.hypot(m.a,m.b);
    if(n.type==='text'){
      albedo.save();albedo.setTransform(m);albedo.translate(n.x,n.y);albedo.rotate(n.angle*Math.PI/180);
      albedo.fillStyle=n.fill;albedo.font=`bold ${n.size}px "Comic Sans MS",cursive`;albedo.fillText(n.value,0,0);
      albedo.restore();return;
    }
    if(n.type==='circle'&&n.r>=11&&(n.fill.startsWith('#ffcf')||n.fill.startsWith('#ffe3')||n.fill.startsWith('#ffd88'))){
      if(n.r===17||n.r===38)pointLights.push([m.e,m.f,scale*n.r*1.95]);
      return;
    }
    const rect=n.type==='rect', circle=n.type==='circle';
    const p=new Path2D(n.d||'');
    if(rect)p.roundRect(n.x,n.y,n.width,n.height,n.radius);
    if(circle)p.arc(n.x,n.y,n.r,0,Math.PI*2);
    const fill=n.fill;
    const isFace=n.type==='face-slot';
    const box=rect?[Math.floor(n.x*K)-3,Math.floor(n.y*K)-3,Math.ceil(n.width*K)+7,Math.ceil(n.height*K)+7]:
       circle?[0,0,2*scale*n.r,2*scale*n.r]:bounds(n.d,m);
    const [mat,puff]=style(n,parents,box);
    const c=albedo;
    c.save();c.setTransform(m);c.lineJoin=c.lineCap='round';
    if(fill==='none'){
      // Replace drawn contour highlights with light from the textile itself.
      if(!['#ffe7bd','#fff8ba','#e5ceac','#ecd2ac','#fc9371','#a05b3caa','#d88930','#a96748','#a86543'].includes(n.stroke)){
        c.strokeStyle=n.stroke;c.lineWidth=n.width;
        if(n.stroke==='#78432d'&&parents.some(i=>i.endsWith('-hood')))c.lineWidth*=1.45;
        c.globalAlpha=n.width<2?.88:.78;
        if(n.width>1.6){c.shadowColor='#4c231875';c.shadowBlur=1.35;c.shadowOffsetY=1.3}
        c.stroke(p);
      }
      c.restore();return;
    }
    let color=hue[fill]||scene.palette[fill]?.[1]||fill;
    if(n.id==='paper')color='#f1e3ca';
    if(isFace)color='#f7ad7e';
    if(n.id?.startsWith('panel-'))color=['#efad8e','#203e58','#477486','#f9c493'][+n.id.slice(-1)-1];
    const surface=rect||isFace||Object.hasOwn(byFill,fill)||mat===glass;
    c.fillStyle=color;
    if(surface&&puff>0){
      c.shadowColor='rgba(44,16,8,.49)';c.shadowOffsetX=puff*.22;c.shadowOffsetY=puff*.45;c.shadowBlur=puff*.44+2;
      c.fill(p);
      c.shadowColor='#41170d75';c.shadowOffsetX=1;c.shadowOffsetY=2;c.shadowBlur=3.5;
    }
    c.fill(p);c.shadowColor='transparent';
    if(surface){
      const slotHole=aperture && (mat===fur) && box[2]>230 ? new Path2D(aperture):null;
      if(puff>0)cushion(p,m,box,puff,slotHole);
      else {
        field.save();field.setTransform(m);field.fillStyle='#8080ff';field.fill(p);field.restore();
      }
      fabric.save();fabric.setTransform(m);
      fabric.fillStyle=`rgb(${mat*20},${128+Math.round(99*m.b/scale)},${128+Math.round(99*m.a/scale)})`;
      fabric.fill(p);fabric.restore();
      if(isFace){
        c.save();c.clip(p);c.strokeStyle='#9e493227';c.lineWidth=28;c.filter='blur(10px)';c.stroke(p);
        c.filter='blur(3px)';c.strokeStyle='#88331956';c.lineWidth=8;c.stroke(p);c.restore();
      }
      if(mat===patch||mat===knit||mat===velvet&&puff>8||mat===felt&&puff>4){
        c.save();c.clip(p);
        const inset=(mat===patch?5:2)*K/scale;
        const seam=new Path2D();
        if(rect)seam.roundRect(n.x+inset,n.y+inset,n.width-2*inset,n.height-2*inset,n.radius-inset);
        else seam.addPath(p);
        c.lineWidth=(rect?1.35:3.1)*K/scale;c.setLineDash([3.5*K/scale,2.8*K/scale]);
        c.strokeStyle='#2a10095a';c.stroke(seam);
        c.translate(-.35,-.48);c.lineWidth*=.76;c.strokeStyle='#fff3cda0';c.stroke(seam);c.restore();
      }
    }
    c.restore();
  }
  visit({type:'group',children:scene.children},new DOMMatrix().scale(K));
  root.remove();
  const output=canvas(),gl=output.getContext('webgl2',{alpha:false,preserveDrawingBuffer:true,antialias:true});
  if(!gl)throw Error('WebGL2 unavailable');
  const common=`
    precision highp float;
    uniform sampler2D paint,normal,material;
    const vec2 size=vec2(${W}.,${H}.);
    float rnd(vec2 p){
      vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float noise(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),f.x),f.y);
    }
    int id(vec2 p){return int(texture(material,p/size).r*12.75+.5);}
    vec3 norm(vec2 p){
      vec2 n=(texture(normal,p/size).rg*255.-128.)/125.;
      return normalize(vec3(n,sqrt(max(.001,1.-dot(n,n)))));
    }
  `;
  function program(vert,frag){
    const p=gl.createProgram();
    for(const [stage,src] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
      const s=gl.createShader(stage);gl.shaderSource(s,'#version 300 es\n'+common+src);gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s);
    }
    gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
    gl.useProgram(p);['paint','normal','material','base'].forEach((s,i)=>gl.uniform1i(gl.getUniformLocation(p,s),i));
  }
  function texture(i,img){
    gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    for(const v of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,v,i===2?gl.NEAREST:gl.LINEAR);
    for(const v of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,v,gl.CLAMP_TO_EDGE);
    if(img)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
  }
  texture(0,albedo.canvas);texture(1,field.canvas);texture(2,fabric.canvas);
  program(`
    void main(){
      vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
      gl_Position=vec4(v*2.-1.,0.,1.);
    }`,`
    out vec4 pixel;
    float loops(vec2 p){
      vec2 cell=vec2(12.,14.);
      float k=floor(p.x/12.);
      p.y+=sin(k*723.)*.88;
      vec2 q=fract(p/cell)-.5;
      float x=abs(q.x);
      float a=fract(q.y-.86*x+.2);
      float b=smoothstep(0.,.25,x)*(1.-smoothstep(.24,.52,x));
      return b*(.64+.36*cos(a*6.283))+.095*sin(a*31.416)+.08*cos(40.*x+q.y*10.);
    }
    void main(){
      vec2 p=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y);
      int m=id(p);
      vec3 c=texture(paint,p/size).rgb;
      vec3 n=norm(p);
      float d=texture(normal,p/size).b*85.;
      vec2 axis=(texture(material,p/size).bg*255.-128.)/99.;
      vec2 q=vec2(dot(p,axis),dot(p,vec2(-axis.y,axis.x)));
      float grit=rnd(p)-.5;
      float grain=noise(p*.43)-.5;
      float cloud=noise(p*.067)-.5;
      float fuzz=0.;
      if(m==0||m==10){
        vec2 u=(p+cloud*.5)*1.6;
        float weave=sin(u.x)*sin(u.y)+.6*cos(.5*u.x)*sin(.5*u.y);
        c*=1.+.041*weave+.046*grit+.027*cloud;
      }
      if(m==1||m==2||m==5||m==8){
        fuzz=m==2||m==5?1.:.48;
        c*=1.+fuzz*(.135*grit+.12*grain+.13*cloud+.09*(noise(p*.19)-.5));
        n=normalize(n+fuzz*vec3(grain,grit,0.)*.16);
      }
      if(m==3){
        q+=vec2(cloud*.76,noise(q*.027)*1.25);
        float v=loops(q);
        n=normalize(n+vec3(v-loops(q+vec2(1,0)),v-loops(q+vec2(0,1)),0.)*.87);
        c*=.77+.54*v+.12*grit;
      }
      if(m==7)c*=1.+grit*.055;
      if(m==9){pixel=vec4(c*(1.+grit*.023),1.);return;}
      vec3 light=normalize(vec3(-.58,-.83,.94));
      float L=dot(light,n);
      float shade=.68+.44*max(L,-.42)+.055*n.z-.047*fuzz;
      float side=pow(1.-n.z,2.);
      shade-=.09*exp(-d*.35);
      c=c*shade*mix(vec3(.90,.90,.98),vec3(1.04,1.01,.96),smoothstep(-.5,1.,L));
      c+=vec3(1.,.9,.68)*side*(.10+.19*fuzz);
      if(m==4||m==6){
        vec3 r=reflect(vec3(0.,0.,-1.),n);
        float stripe=sin((r.y+r.x*.35)*6.28+1.);
        float rim=pow(1.-max(0.,n.z),3.);
        float spec=pow(max(0.,dot(r,light)),24.);
        if(m==4){
          c*=.89+.18*stripe+.10*r.y+grit*.04;
          c+=vec3(1.,.91,.59)*(.54*spec+.38*rim+.25*pow(max(0.,stripe),8.));
        } else {
          c+=vec3(1.,.94,.84)*(.68*spec+.18*rim+.13*smoothstep(.89,.99,stripe));
        }
      }
      if(m==0)c*=.992+.015*cos((p.y-700.)*.002);
      pixel=vec4(c,1.);
    }`);
  gl.drawArrays(gl.TRIANGLES,0,3);
  texture(3);gl.copyTexImage2D(gl.TEXTURE_2D,0,gl.RGB,0,0,W,H,0);
  program(`
    uniform sampler2D base;
    out vec4 v;
    void main(){
      int i=gl_InstanceID;
      vec2 grid=vec2(i%${W},i/${W});
      vec2 p=grid+vec2(rnd(grid+16.),rnd(grid+101.));
      int m=id(p);
      if(m!=2&&m!=5&&m!=8&&m!=1){
        gl_Position=vec4(2.,2.,0.,1.);v=vec4(0.);return;
      }
      float f=rnd(p),r=rnd(p+677.);
      vec3 n=norm(p);
      float a=noise(p*.059)*8.+noise(p*.19)*2.5+f*2.2;
      vec2 T=vec2(cos(a),sin(a));
      vec2 dir=normalize(n.xy*1.15+vec2(.12,.66)+T*.82);
      float len=(m==5?9.:m==2?7.6:2.5)*(.29+r);
      float t=float(gl_VertexID/2)*.5;
      vec2 perp=vec2(dir.y,-dir.x);
      vec2 dst=p+t*dir*len+perp*((float(gl_VertexID%2)-.5)*(1.35-t*1.1)+sin(3.14159*t)*len*(f-.5)*.37);
      vec3 color=texture(base,vec2(p.x/size.x,1.-p.y/size.y)).rgb;
      color*=.79+.32*rnd(grid+34.)+.23*t;
      color+=vec3(1.,.88,.64)*pow(f,5.)*.15;
      v=vec4(color,(m==2||m==5?.78:.44)*(1.-t*.6));
      gl_Position=vec4((dst/size*2.-1.)*vec2(1,-1),0.,1.);
    }`,`
    in vec4 v;
    out vec4 pixel;
    void main(){
      int m=id(vec2(gl_FragCoord.x,size.y-gl_FragCoord.y));
      if(m==9||m==6||m==4||m==7)discard;
      pixel=v;
    }`);
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,6,W*H);
  if(gl.getError()!==gl.NO_ERROR||gl.isContextLost())throw Error('Failed WebGL2 rendering');
  glow.drawImage(output,0,0);
  glow.globalCompositeOperation='screen';
  for(const [x,y,r] of pointLights){
    const g=glow.createRadialGradient(x,y+12,0,x,y+12,r);
    g.addColorStop(0,'#ffde8ab8');g.addColorStop(.23,'#ffb13972');g.addColorStop(.56,'#ff91292a');g.addColorStop(1,'#ff830000');
    glow.fillStyle=g;glow.fillRect(x-r,y+12-r,2*r,2*r);
  }
  return glow.canvas;
}
