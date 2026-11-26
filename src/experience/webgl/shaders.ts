/**
 * GLSL shaders for the asteroid scene. Plain strings so they need no build loader.
 * NOISE is 3D simplex noise (Ashima Arts / Stefan Gustavson, MIT licence).
 */

export const NOISE = `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

export const ROCK_VERT =
  NOISE +
  `
uniform float uTime; uniform float uHeat; uniform vec4 uCraters[14];
uniform vec3 uMouseDir; uniform float uMouseAmt;
varying vec3 vWorld; varying vec3 vObj; varying float vDisp; varying float vCrater;
float fbm(vec3 p){float s=0.0,a=0.5;for(int i=0;i<5;i++){s+=a*snoise(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=0.5;}return s;}
void main(){
  vec3 n=normalize(position);
  float big=snoise(n*0.85+3.0)*0.24+snoise(n*1.8+11.0)*0.08;
  float det=fbm(n*3.2)*0.06;
  float ridge=(1.0-abs(snoise(n*6.0+2.0)))*0.022;
  float cr=0.0;
  for(int i=0;i<14;i++){
    vec4 c=uCraters[i]; float x=length(n-c.xyz)/c.w;
    float bowl=x<1.0?(x*x-1.0):0.0;
    float rim=exp(-pow((x-1.0)*3.4,2.0))*0.42;
    cr+=(bowl*0.62+rim)*c.w*0.34;
  }
  float molten=snoise(n*2.4+vec3(0.0,uTime*0.35,0.0))*0.045*uHeat;
  float touch=smoothstep(0.86,1.0,dot(n,uMouseDir))*uMouseAmt;
  float disp=big+det+ridge+cr+molten+touch*0.035*(0.6+0.4*sin(uTime*7.0));
  vec3 p=n*(1.0+disp)*vec3(1.16,0.94,1.0);
  vObj=n; vDisp=disp; vCrater=cr;
  vec4 w=modelMatrix*vec4(p,1.0); vWorld=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;

export const ROCK_FRAG =
  NOISE +
  `
uniform float uTime; uniform float uHeat; uniform float uHue;
uniform vec3 uMouseDir; uniform float uMouseAmt; uniform float uPulse; uniform vec3 uPulseDir;
varying vec3 vWorld; varying vec3 vObj; varying float vDisp; varying float vCrater;
vec3 pal(float t){return 0.5+0.5*cos(6.28318*(t+vec3(0.0,0.12,0.26)));}
void main(){
  vec3 N=normalize(cross(dFdx(vWorld),dFdy(vWorld)));
  vec3 V=normalize(cameraPosition-vWorld);
  if(dot(N,V)<0.0)N=-N;
  vec3 L=normalize(vec3(-0.55,0.65,0.6));
  float diff=max(dot(N,L),0.0);
  float fres=pow(1.0-max(dot(N,V),0.0),2.4);
  float speck=snoise(vObj*30.0)*0.5+0.5;
  float grain=snoise(vObj*48.0)*0.5+0.5;
  vec3 rock=mix(vec3(0.05,0.055,0.07),vec3(0.36,0.37,0.41),smoothstep(-0.2,0.28,vDisp));
  rock*=0.72+0.28*speck+0.08*grain;
  rock=mix(rock,rock*0.45,smoothstep(0.0,-0.06,vCrater));
  vec3 col=rock*(diff*1.75*vec3(1.0,0.96,0.9)+vec3(0.035,0.05,0.075));
  vec3 L2=normalize(vec3(0.7,-0.25,-0.7));
  col+=rock*pow(max(dot(N,L2),0.0),1.5)*vec3(0.35,0.75,1.0)*1.1;
  vec3 iri=pal(fres*0.85+vDisp*1.6+uHue+uTime*0.015);
  iri=mix(iri,vec3(0.5,0.9,1.0),0.38);
  col+=iri*fres*1.05*(1.0-uHeat*0.55);
  float cn=abs(snoise(vObj*2.8+vec3(uTime*0.04)));
  float cracks=smoothstep(0.065,0.0,cn)*smoothstep(0.12,-0.12,vDisp);
  float hotSide=smoothstep(-0.2,1.0,dot(N,normalize(vec3(-0.4,-0.3,0.9))));
  vec3 ember=mix(vec3(1.0,0.22,0.04),vec3(1.0,0.78,0.42),cracks);
  col+=ember*(cracks*2.2+fres*1.4*hotSide+hotSide*0.18)*uHeat;
  float tch=smoothstep(0.88,1.0,dot(vObj,uMouseDir))*uMouseAmt;
  col+=mix(vec3(0.45,0.9,1.0),vec3(1.0,0.5,0.2),uHeat)*tch*0.55;
  float d=acos(clamp(dot(vObj,uPulseDir),-1.0,1.0))/3.14159;
  float ring=smoothstep(0.05,0.0,abs(d-uPulse))*(1.0-uPulse);
  col+=mix(vec3(0.6,0.95,1.0),vec3(1.0,0.6,0.3),uHeat)*ring*2.6;
  gl_FragColor=vec4(col,1.0);
}`;

export const BG_FRAG =
  NOISE +
  `
uniform float uTime; uniform float uHeat; uniform float uScroll; uniform vec2 uRes; uniform vec2 uMouse;
varying vec2 vUv;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float fbm(vec3 p){float s=0.0,a=0.5;for(int i=0;i<4;i++){s+=a*snoise(p);p*=2.02;a*=0.5;}return s;}
void main(){
  vec2 p=(vUv-0.5)*vec2(uRes.x/uRes.y,1.0);
  p+=uMouse*0.025;
  float t=uTime*0.018;
  float n=fbm(vec3(p*1.25+vec2(0.0,uScroll*0.5),t));
  float n2=fbm(vec3(p*2.4-vec2(uScroll*0.25,0.0)+n*0.8,t*1.4+5.0));
  vec3 col=vec3(0.012,0.015,0.03);
  vec3 c1=mix(vec3(0.02,0.16,0.24),vec3(0.32,0.07,0.03),uHeat);
  vec3 c2=mix(vec3(0.03,0.07,0.2),vec3(0.22,0.03,0.09),uHeat);
  col+=c1*smoothstep(0.0,0.95,n2)*0.6;
  col+=c2*smoothstep(-0.1,0.9,n)*0.55;
  col+=vec3(0.5,0.85,1.0)*pow(max(n2,0.0),3.0)*0.12;
  vec2 g=vUv*uRes/2.5; vec2 id=floor(g); float h=hash(id);
  if(h>0.9965){vec2 f=fract(g)-0.5; float tw=0.5+0.5*sin(uTime*(1.0+h*4.0)+h*90.0); col+=vec3(0.8,0.9,1.0)*smoothstep(0.35,0.0,length(f))*tw*0.9;}
  gl_FragColor=vec4(col,1.0);
}`;

export const POST_FRAG = `
uniform sampler2D tScene; uniform vec2 uRes; uniform float uTime; uniform float uVel; uniform float uWarp; uniform float uFlash;
varying vec2 vUv;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 uv=vUv; vec2 c=uv-0.5;
  float ca=0.0015+uVel*0.006+uWarp*0.003;
  float zb=uWarp*0.035+uVel*0.018;
  vec3 acc=vec3(0.0);
  for(int i=0;i<6;i++){
    float t=float(i)/5.0; vec2 u=0.5+c*(1.0-zb*t);
    acc.r+=texture2D(tScene,0.5+(u-0.5)*(1.0+ca)).r;
    acc.g+=texture2D(tScene,u).g;
    acc.b+=texture2D(tScene,0.5+(u-0.5)*(1.0-ca)).b;
  }
  vec3 col=acc/6.0;
  vec3 glow=vec3(0.0);
  vec2 px=1.0/uRes;
  for(int i=0;i<8;i++){
    float a=float(i)*0.785398;
    vec2 o=vec2(cos(a),sin(a));
    glow+=max(texture2D(tScene,uv+o*0.012).rgb-0.45,0.0);
    glow+=max(texture2D(tScene,uv+o*0.028).rgb-0.45,0.0)*0.7;
  }
  col+=glow*0.16;
  col+=uFlash*vec3(1.0,0.75,0.55)*0.25;
  col*=1.0-dot(c,c)*0.85;
  col=col/(1.0+col*0.12);
  col+=(hash(uv*uRes+fract(uTime*7.0)*100.0)-0.5)*0.05;
  gl_FragColor=vec4(col,1.0);
}`;
