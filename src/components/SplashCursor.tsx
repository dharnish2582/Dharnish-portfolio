'use client';
import React, { useEffect, useRef } from 'react';

interface ColorRGB { r: number; g: number; b: number; }

interface Pointer {
  id: number; texcoordX: number; texcoordY: number;
  prevTexcoordX: number; prevTexcoordY: number;
  deltaX: number; deltaY: number;
  down: boolean; moved: boolean; color: ColorRGB;
}

function pointerPrototype(): Pointer {
  return { id: -1, texcoordX: 0, texcoordY: 0, prevTexcoordX: 0, prevTexcoordY: 0,
    deltaX: 0, deltaY: 0, down: false, moved: false, color: { r: 0, g: 0, b: 0 } };
}

export default function SplashCursor({
  SIM_RESOLUTION = 128,
  DYE_RESOLUTION = 1440,
  DENSITY_DISSIPATION = 3.5,
  VELOCITY_DISSIPATION = 2,
  PRESSURE = 0.1,
  PRESSURE_ITERATIONS = 20,
  CURL = 3,
  SPLAT_RADIUS = 0.2,
  SPLAT_FORCE = 6000,
  SHADING = true,
  COLOR_UPDATE_SPEED = 10,
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let pointers: Pointer[] = [pointerPrototype()];

    const config = {
      SIM_RESOLUTION, DYE_RESOLUTION, DENSITY_DISSIPATION,
      VELOCITY_DISSIPATION, PRESSURE, PRESSURE_ITERATIONS,
      CURL, SPLAT_RADIUS, SPLAT_FORCE, SHADING, COLOR_UPDATE_SPEED,
      PAUSED: false, BACK_COLOR: { r: 0, g: 0, b: 0 }, TRANSPARENT: true,
    };

    const { gl, ext } = getWebGLContext(canvas);
    if (!gl || !ext) return;

    if (!ext.supportLinearFiltering) { config.DYE_RESOLUTION = 256; config.SHADING = false; }

    function getWebGLContext(canvas: HTMLCanvasElement) {
      const params = { alpha: true, depth: false, stencil: false, antialias: false, preserveDrawingBuffer: false };
      let gl = canvas.getContext('webgl2', params) as WebGL2RenderingContext | null;
      if (!gl) gl = (canvas.getContext('webgl', params) || canvas.getContext('experimental-webgl', params)) as WebGL2RenderingContext | null;
      if (!gl) throw new Error('WebGL not available');

      const isWebGL2 = 'drawBuffers' in gl;
      let supportLinearFiltering = false;
      let halfFloat: any = null;

      if (isWebGL2) {
        (gl as WebGL2RenderingContext).getExtension('EXT_color_buffer_float');
        supportLinearFiltering = !!(gl as WebGL2RenderingContext).getExtension('OES_texture_float_linear');
      } else {
        halfFloat = gl.getExtension('OES_texture_half_float');
        supportLinearFiltering = !!gl.getExtension('OES_texture_half_float_linear');
      }

      gl.clearColor(0, 0, 0, 1);
      const halfFloatTexType = isWebGL2
        ? (gl as WebGL2RenderingContext).HALF_FLOAT
        : (halfFloat?.HALF_FLOAT_OES) || 0;

      let formatRGBA: any, formatRG: any, formatR: any;
      if (isWebGL2) {
        const gl2 = gl as WebGL2RenderingContext;
        formatRGBA = getSupportedFormat(gl, gl2.RGBA16F, gl.RGBA, halfFloatTexType);
        formatRG   = getSupportedFormat(gl, gl2.RG16F,   gl2.RG,  halfFloatTexType);
        formatR    = getSupportedFormat(gl, gl2.R16F,    gl2.RED, halfFloatTexType);
      } else {
        formatRGBA = getSupportedFormat(gl, gl.RGBA, gl.RGBA, halfFloatTexType);
        formatRG   = getSupportedFormat(gl, gl.RGBA, gl.RGBA, halfFloatTexType);
        formatR    = getSupportedFormat(gl, gl.RGBA, gl.RGBA, halfFloatTexType);
      }
      return { gl, ext: { formatRGBA, formatRG, formatR, halfFloatTexType, supportLinearFiltering } };
    }

    function getSupportedFormat(gl: any, internalFormat: number, format: number, type: number): any {
      if (!supportRenderTextureFormat(gl, internalFormat, format, type)) {
        if ('drawBuffers' in gl) {
          const gl2 = gl as WebGL2RenderingContext;
          switch (internalFormat) {
            case gl2.R16F:   return getSupportedFormat(gl2, gl2.RG16F,   gl2.RG,   type);
            case gl2.RG16F:  return getSupportedFormat(gl2, gl2.RGBA16F, gl2.RGBA, type);
            default:         return null;
          }
        }
        return null;
      }
      return { internalFormat, format };
    }

    function supportRenderTextureFormat(gl: WebGLRenderingContext, internalFormat: number, format: number, type: number) {
      const texture = gl.createTexture();
      if (!texture) return false;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, 4, 4, 0, format, type, null);
      const fbo = gl.createFramebuffer();
      if (!fbo) return false;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
      return gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    }

    function hashCode(s: string) {
      let hash = 0;
      for (let i = 0; i < s.length; i++) { hash = (hash << 5) - hash + s.charCodeAt(i); hash |= 0; }
      return hash;
    }

    function addKeywords(source: string, keywords: string[] | null) {
      if (!keywords) return source;
      return keywords.map(k => `#define ${k}\n`).join('') + source;
    }

    function compileShader(type: number, source: string, keywords: string[] | null = null) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, addKeywords(source, keywords));
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(shader));
      return shader;
    }

    function createProgram(vs: WebGLShader | null, fs: WebGLShader | null) {
      if (!vs || !fs) return null;
      const program = gl.createProgram();
      if (!program) return null;
      gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(program));
      return program;
    }

    function getUniforms(program: WebGLProgram) {
      const uniforms: Record<string, WebGLUniformLocation | null> = {};
      const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < count; i++) {
        const info = gl.getActiveUniform(program, i);
        if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name);
      }
      return uniforms;
    }

    class Program {
      program: WebGLProgram | null;
      uniforms: Record<string, WebGLUniformLocation | null>;
      constructor(vs: WebGLShader | null, fs: WebGLShader | null) {
        this.program = createProgram(vs, fs);
        this.uniforms = this.program ? getUniforms(this.program) : {};
      }
      bind() { if (this.program) gl.useProgram(this.program); }
    }

    class Material {
      vertexShader: WebGLShader | null;
      fragmentShaderSource: string;
      programs: Record<number, WebGLProgram | null> = {};
      activeProgram: WebGLProgram | null = null;
      uniforms: Record<string, WebGLUniformLocation | null> = {};

      constructor(vs: WebGLShader | null, fsSource: string) {
        this.vertexShader = vs; this.fragmentShaderSource = fsSource;
      }
      setKeywords(keywords: string[]) {
        let hash = 0;
        for (const kw of keywords) hash += hashCode(kw);
        let program = this.programs[hash];
        if (!program) {
          const fs = compileShader(gl.FRAGMENT_SHADER, this.fragmentShaderSource, keywords);
          program = createProgram(this.vertexShader, fs);
          this.programs[hash] = program;
        }
        if (program === this.activeProgram) return;
        if (program) this.uniforms = getUniforms(program);
        this.activeProgram = program;
      }
      bind() { if (this.activeProgram) gl.useProgram(this.activeProgram); }
    }

    const baseVS = compileShader(gl.VERTEX_SHADER, `
      precision highp float;
      attribute vec2 aPosition;
      varying vec2 vUv, vL, vR, vT, vB;
      uniform vec2 texelSize;
      void main() {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0); vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y); vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }`);

    const copyShader       = compileShader(gl.FRAGMENT_SHADER, `precision mediump float; precision mediump sampler2D; varying highp vec2 vUv; uniform sampler2D uTexture; void main(){ gl_FragColor = texture2D(uTexture,vUv); }`);
    const clearShader      = compileShader(gl.FRAGMENT_SHADER, `precision mediump float; precision mediump sampler2D; varying highp vec2 vUv; uniform sampler2D uTexture; uniform float value; void main(){ gl_FragColor = value*texture2D(uTexture,vUv); }`);
    const splatShader      = compileShader(gl.FRAGMENT_SHADER, `precision highp float; precision highp sampler2D; varying vec2 vUv; uniform sampler2D uTarget; uniform float aspectRatio; uniform vec3 color; uniform vec2 point; uniform float radius; void main(){ vec2 p=vUv-point.xy; p.x*=aspectRatio; vec3 splat=exp(-dot(p,p)/radius)*color; vec3 base=texture2D(uTarget,vUv).xyz; gl_FragColor=vec4(base+splat,1.0); }`);
    const divergenceShader = compileShader(gl.FRAGMENT_SHADER, `precision mediump float; precision mediump sampler2D; varying highp vec2 vUv,vL,vR,vT,vB; uniform sampler2D uVelocity; void main(){ float L=texture2D(uVelocity,vL).x,R=texture2D(uVelocity,vR).x,T=texture2D(uVelocity,vT).y,B=texture2D(uVelocity,vB).y; vec2 C=texture2D(uVelocity,vUv).xy; if(vL.x<0.0)L=-C.x; if(vR.x>1.0)R=-C.x; if(vT.y>1.0)T=-C.y; if(vB.y<0.0)B=-C.y; gl_FragColor=vec4(0.5*(R-L+T-B),0,0,1); }`);
    const curlShader       = compileShader(gl.FRAGMENT_SHADER, `precision mediump float; precision mediump sampler2D; varying highp vec2 vUv,vL,vR,vT,vB; uniform sampler2D uVelocity; void main(){ float L=texture2D(uVelocity,vL).y,R=texture2D(uVelocity,vR).y,T=texture2D(uVelocity,vT).x,B=texture2D(uVelocity,vB).x; gl_FragColor=vec4(0.5*(R-L-T+B),0,0,1); }`);
    const vorticityShader  = compileShader(gl.FRAGMENT_SHADER, `precision highp float; precision highp sampler2D; varying vec2 vUv,vL,vR,vT,vB; uniform sampler2D uVelocity,uCurl; uniform float curl,dt; void main(){ float L=texture2D(uCurl,vL).x,R=texture2D(uCurl,vR).x,T=texture2D(uCurl,vT).x,B=texture2D(uCurl,vB).x,C=texture2D(uCurl,vUv).x; vec2 force=0.5*vec2(abs(T)-abs(B),abs(R)-abs(L)); force/=length(force)+0.0001; force*=curl*C; force.y*=-1.0; vec2 vel=texture2D(uVelocity,vUv).xy+force*dt; velocity=min(max(vel,-1000.0),1000.0); gl_FragColor=vec4(velocity,0,1); }`.replace('velocity=','vec2 velocity='));
    const pressureShader   = compileShader(gl.FRAGMENT_SHADER, `precision mediump float; precision mediump sampler2D; varying highp vec2 vUv,vL,vR,vT,vB; uniform sampler2D uPressure,uDivergence; void main(){ float L=texture2D(uPressure,vL).x,R=texture2D(uPressure,vR).x,T=texture2D(uPressure,vT).x,B=texture2D(uPressure,vB).x,div=texture2D(uDivergence,vUv).x; gl_FragColor=vec4((L+R+B+T-div)*0.25,0,0,1); }`);
    const gradSubShader    = compileShader(gl.FRAGMENT_SHADER, `precision mediump float; precision mediump sampler2D; varying highp vec2 vUv,vL,vR,vT,vB; uniform sampler2D uPressure,uVelocity; void main(){ float L=texture2D(uPressure,vL).x,R=texture2D(uPressure,vR).x,T=texture2D(uPressure,vT).x,B=texture2D(uPressure,vB).x; vec2 vel=texture2D(uVelocity,vUv).xy; vel.xy-=vec2(R-L,T-B); gl_FragColor=vec4(vel,0,1); }`);

    const displayShaderSource = `
      precision highp float; precision highp sampler2D;
      varying vec2 vUv,vL,vR,vT,vB;
      uniform sampler2D uTexture; uniform vec2 texelSize,ditherScale; uniform sampler2D uDithering;
      vec3 linearToGamma(vec3 c){ c=max(c,vec3(0)); return max(1.055*pow(c,vec3(0.4167))-0.055,vec3(0)); }
      void main(){
        vec3 c=texture2D(uTexture,vUv).rgb;
        #ifdef SHADING
          vec3 lc=texture2D(uTexture,vL).rgb,rc=texture2D(uTexture,vR).rgb,tc=texture2D(uTexture,vT).rgb,bc=texture2D(uTexture,vB).rgb;
          float dx=length(rc)-length(lc),dy=length(tc)-length(bc);
          vec3 n=normalize(vec3(dx,dy,length(texelSize)));
          float diff=clamp(dot(n,vec3(0,0,1))+0.7,0.7,1.0);
          c*=diff;
        #endif
        float a=max(c.r,max(c.g,c.b));
        gl_FragColor=vec4(c,a);
      }`;

    const advectionShader = compileShader(gl.FRAGMENT_SHADER, `
      precision highp float; precision highp sampler2D;
      varying vec2 vUv; uniform sampler2D uVelocity,uSource; uniform vec2 texelSize,dyeTexelSize; uniform float dt,dissipation;
      vec4 bilerp(sampler2D sam,vec2 uv,vec2 tsize){
        vec2 st=uv/tsize-0.5,iuv=floor(st),fuv=fract(st);
        vec4 a=texture2D(sam,(iuv+vec2(0.5,0.5))*tsize),b=texture2D(sam,(iuv+vec2(1.5,0.5))*tsize),
             c=texture2D(sam,(iuv+vec2(0.5,1.5))*tsize),d=texture2D(sam,(iuv+vec2(1.5,1.5))*tsize);
        return mix(mix(a,b,fuv.x),mix(c,d,fuv.x),fuv.y);
      }
      void main(){
        #ifdef MANUAL_FILTERING
          vec2 coord=vUv-dt*bilerp(uVelocity,vUv,texelSize).xy*texelSize;
          vec4 result=bilerp(uSource,coord,dyeTexelSize);
        #else
          vec2 coord=vUv-dt*texture2D(uVelocity,vUv).xy*texelSize;
          vec4 result=texture2D(uSource,coord);
        #endif
        gl_FragColor=result/(1.0+dissipation*dt);
      }`, ext.supportLinearFiltering ? null : ['MANUAL_FILTERING']);

    // ── buffer + blit ────────────────────────────────────────────────────────
    interface FBO { texture: WebGLTexture; fbo: WebGLFramebuffer; width: number; height: number; texelSizeX: number; texelSizeY: number; attach:(id:number)=>number; }
    interface DoubleFBO { width:number; height:number; texelSizeX:number; texelSizeY:number; read:FBO; write:FBO; swap:()=>void; }

    const buf = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,-1,1,1,1,1,-1]), gl.STATIC_DRAW);
    const eBuf = gl.createBuffer()!;
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, eBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0,1,2,0,2,3]), gl.STATIC_DRAW);
    gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0); gl.enableVertexAttribArray(0);

    const blit = (target: FBO | null, doClear = false) => {
      if (!target) { gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight); gl.bindFramebuffer(gl.FRAMEBUFFER,null); }
      else { gl.viewport(0,0,target.width,target.height); gl.bindFramebuffer(gl.FRAMEBUFFER,target.fbo); }
      if (doClear) { gl.clearColor(0,0,0,1); gl.clear(gl.COLOR_BUFFER_BIT); }
      gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0);
    };

    function createFBO(w:number,h:number,internalFormat:number,format:number,type:number,param:number):FBO{
      gl.activeTexture(gl.TEXTURE0);
      const texture=gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D,texture);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,param);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,param);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D,0,internalFormat,w,h,0,format,type,null);
      const fbo=gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,texture,0);
      gl.viewport(0,0,w,h); gl.clear(gl.COLOR_BUFFER_BIT);
      return { texture,fbo,width:w,height:h,texelSizeX:1/w,texelSizeY:1/h, attach(id){gl.activeTexture(gl.TEXTURE0+id);gl.bindTexture(gl.TEXTURE_2D,texture);return id;} };
    }

    function createDoubleFBO(w:number,h:number,i:number,f:number,t:number,p:number):DoubleFBO{
      const a=createFBO(w,h,i,f,t,p), b=createFBO(w,h,i,f,t,p);
      return { width:w,height:h,texelSizeX:a.texelSizeX,texelSizeY:a.texelSizeY,read:a,write:b, swap(){const tmp=this.read;this.read=this.write;this.write=tmp;} };
    }

    function resizeFBO(target:FBO,w:number,h:number,i:number,f:number,t:number,p:number){
      const n=createFBO(w,h,i,f,t,p);
      copyProgram.bind();
      if(copyProgram.uniforms.uTexture) gl.uniform1i(copyProgram.uniforms.uTexture,target.attach(0));
      blit(n); return n;
    }

    function resizeDoubleFBO(target:DoubleFBO,w:number,h:number,i:number,f:number,t:number,p:number){
      if(target.width===w&&target.height===h) return target;
      target.read=resizeFBO(target.read,w,h,i,f,t,p);
      target.write=createFBO(w,h,i,f,t,p);
      target.width=w; target.height=h; target.texelSizeX=1/w; target.texelSizeY=1/h;
      return target;
    }

    // ── programs ──────────────────────────────────────────────────────────────
    const copyProgram        = new Program(baseVS, copyShader);
    const clearProgram       = new Program(baseVS, clearShader);
    const splatProgram       = new Program(baseVS, splatShader);
    const advectionProgram   = new Program(baseVS, advectionShader);
    const divergenceProgram  = new Program(baseVS, divergenceShader);
    const curlProgram        = new Program(baseVS, curlShader);
    const vorticityProgram   = new Program(baseVS, vorticityShader);
    const pressureProgram    = new Program(baseVS, pressureShader);
    const gradSubProgram     = new Program(baseVS, gradSubShader);
    const displayMaterial    = new Material(baseVS, displayShaderSource);

    let dye: DoubleFBO, velocity: DoubleFBO, divergenceFBO: FBO, curlFBO: FBO, pressure: DoubleFBO;

    function getResolution(res:number){ const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,ar=w/h,asp=ar<1?1/ar:ar,min=Math.round(res),max=Math.round(res*asp); return w>h?{width:max,height:min}:{width:min,height:max}; }
    function scaleByPixelRatio(n:number){ return Math.floor(n*(window.devicePixelRatio||1)); }

    function initFramebuffers(){
      const sim=getResolution(config.SIM_RESOLUTION),dye0=getResolution(config.DYE_RESOLUTION);
      const tt=ext.halfFloatTexType,rgba=ext.formatRGBA,rg=ext.formatRG,r=ext.formatR,filt=ext.supportLinearFiltering?gl.LINEAR:gl.NEAREST;
      gl.disable(gl.BLEND);
      if(!dye) dye=createDoubleFBO(dye0.width,dye0.height,rgba.internalFormat,rgba.format,tt,filt);
      else dye=resizeDoubleFBO(dye,dye0.width,dye0.height,rgba.internalFormat,rgba.format,tt,filt);
      if(!velocity) velocity=createDoubleFBO(sim.width,sim.height,rg.internalFormat,rg.format,tt,filt);
      else velocity=resizeDoubleFBO(velocity,sim.width,sim.height,rg.internalFormat,rg.format,tt,filt);
      divergenceFBO=createFBO(sim.width,sim.height,r.internalFormat,r.format,tt,gl.NEAREST);
      curlFBO=createFBO(sim.width,sim.height,r.internalFormat,r.format,tt,gl.NEAREST);
      pressure=createDoubleFBO(sim.width,sim.height,r.internalFormat,r.format,tt,gl.NEAREST);
    }

    displayMaterial.setKeywords(config.SHADING?['SHADING']:[]);
    initFramebuffers();

    let lastUpdateTime=Date.now(), colorUpdateTimer=0;
    let animId: number;

    function updateFrame(){
      const now=Date.now();
      let dt=Math.min((now-lastUpdateTime)/1000,0.016666);
      lastUpdateTime=now;

      const w=scaleByPixelRatio(canvas!.clientWidth), h=scaleByPixelRatio(canvas!.clientHeight);
      if(canvas!.width!==w||canvas!.height!==h){ canvas!.width=w; canvas!.height=h; initFramebuffers(); }

      colorUpdateTimer+=dt*config.COLOR_UPDATE_SPEED;
      if(colorUpdateTimer>=1){ colorUpdateTimer%=1; pointers.forEach(p=>{ p.color=generateColor(); }); }

      pointers.forEach(p=>{ if(p.moved){ p.moved=false; splatPointer(p); } });

      // ── physics step ──
      gl.disable(gl.BLEND);

      curlProgram.bind();
      if(curlProgram.uniforms.texelSize) gl.uniform2f(curlProgram.uniforms.texelSize,velocity.texelSizeX,velocity.texelSizeY);
      if(curlProgram.uniforms.uVelocity) gl.uniform1i(curlProgram.uniforms.uVelocity,velocity.read.attach(0));
      blit(curlFBO);

      vorticityProgram.bind();
      if(vorticityProgram.uniforms.texelSize) gl.uniform2f(vorticityProgram.uniforms.texelSize,velocity.texelSizeX,velocity.texelSizeY);
      if(vorticityProgram.uniforms.uVelocity) gl.uniform1i(vorticityProgram.uniforms.uVelocity,velocity.read.attach(0));
      if(vorticityProgram.uniforms.uCurl) gl.uniform1i(vorticityProgram.uniforms.uCurl,curlFBO.attach(1));
      if(vorticityProgram.uniforms.curl) gl.uniform1f(vorticityProgram.uniforms.curl,config.CURL);
      if(vorticityProgram.uniforms.dt) gl.uniform1f(vorticityProgram.uniforms.dt,dt);
      blit(velocity.write); velocity.swap();

      divergenceProgram.bind();
      if(divergenceProgram.uniforms.texelSize) gl.uniform2f(divergenceProgram.uniforms.texelSize,velocity.texelSizeX,velocity.texelSizeY);
      if(divergenceProgram.uniforms.uVelocity) gl.uniform1i(divergenceProgram.uniforms.uVelocity,velocity.read.attach(0));
      blit(divergenceFBO);

      clearProgram.bind();
      if(clearProgram.uniforms.uTexture) gl.uniform1i(clearProgram.uniforms.uTexture,pressure.read.attach(0));
      if(clearProgram.uniforms.value) gl.uniform1f(clearProgram.uniforms.value,config.PRESSURE);
      blit(pressure.write); pressure.swap();

      pressureProgram.bind();
      if(pressureProgram.uniforms.texelSize) gl.uniform2f(pressureProgram.uniforms.texelSize,velocity.texelSizeX,velocity.texelSizeY);
      if(pressureProgram.uniforms.uDivergence) gl.uniform1i(pressureProgram.uniforms.uDivergence,divergenceFBO.attach(0));
      for(let i=0;i<config.PRESSURE_ITERATIONS;i++){
        if(pressureProgram.uniforms.uPressure) gl.uniform1i(pressureProgram.uniforms.uPressure,pressure.read.attach(1));
        blit(pressure.write); pressure.swap();
      }

      gradSubProgram.bind();
      if(gradSubProgram.uniforms.texelSize) gl.uniform2f(gradSubProgram.uniforms.texelSize,velocity.texelSizeX,velocity.texelSizeY);
      if(gradSubProgram.uniforms.uPressure) gl.uniform1i(gradSubProgram.uniforms.uPressure,pressure.read.attach(0));
      if(gradSubProgram.uniforms.uVelocity) gl.uniform1i(gradSubProgram.uniforms.uVelocity,velocity.read.attach(1));
      blit(velocity.write); velocity.swap();

      advectionProgram.bind();
      if(advectionProgram.uniforms.texelSize) gl.uniform2f(advectionProgram.uniforms.texelSize,velocity.texelSizeX,velocity.texelSizeY);
      if(!ext.supportLinearFiltering&&advectionProgram.uniforms.dyeTexelSize) gl.uniform2f(advectionProgram.uniforms.dyeTexelSize,velocity.texelSizeX,velocity.texelSizeY);
      const vId=velocity.read.attach(0);
      if(advectionProgram.uniforms.uVelocity) gl.uniform1i(advectionProgram.uniforms.uVelocity,vId);
      if(advectionProgram.uniforms.uSource) gl.uniform1i(advectionProgram.uniforms.uSource,vId);
      if(advectionProgram.uniforms.dt) gl.uniform1f(advectionProgram.uniforms.dt,dt);
      if(advectionProgram.uniforms.dissipation) gl.uniform1f(advectionProgram.uniforms.dissipation,config.VELOCITY_DISSIPATION);
      blit(velocity.write); velocity.swap();

      if(!ext.supportLinearFiltering&&advectionProgram.uniforms.dyeTexelSize) gl.uniform2f(advectionProgram.uniforms.dyeTexelSize,dye.texelSizeX,dye.texelSizeY);
      if(advectionProgram.uniforms.uVelocity) gl.uniform1i(advectionProgram.uniforms.uVelocity,velocity.read.attach(0));
      if(advectionProgram.uniforms.uSource) gl.uniform1i(advectionProgram.uniforms.uSource,dye.read.attach(1));
      if(advectionProgram.uniforms.dissipation) gl.uniform1f(advectionProgram.uniforms.dissipation,config.DENSITY_DISSIPATION);
      blit(dye.write); dye.swap();

      // ── render ──
      gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.BLEND);
      const W=gl.drawingBufferWidth, H=gl.drawingBufferHeight;
      displayMaterial.bind();
      if(config.SHADING&&displayMaterial.uniforms.texelSize) gl.uniform2f(displayMaterial.uniforms.texelSize,1/W,1/H);
      if(displayMaterial.uniforms.uTexture) gl.uniform1i(displayMaterial.uniforms.uTexture,dye.read.attach(0));
      blit(null);

      animId=requestAnimationFrame(updateFrame);
    }

    function splatPointer(p: Pointer){
      splat(p.texcoordX,p.texcoordY,p.deltaX*config.SPLAT_FORCE,p.deltaY*config.SPLAT_FORCE,p.color);
    }

    function splat(x:number,y:number,dx:number,dy:number,color:ColorRGB){
      splatProgram.bind();
      if(splatProgram.uniforms.uTarget) gl.uniform1i(splatProgram.uniforms.uTarget,velocity.read.attach(0));
      if(splatProgram.uniforms.aspectRatio) gl.uniform1f(splatProgram.uniforms.aspectRatio,canvas!.width/canvas!.height);
      if(splatProgram.uniforms.point) gl.uniform2f(splatProgram.uniforms.point,x,y);
      if(splatProgram.uniforms.color) gl.uniform3f(splatProgram.uniforms.color,dx,dy,0);
      const r=config.SPLAT_RADIUS/100*(canvas!.width/canvas!.height>1?canvas!.width/canvas!.height:1);
      if(splatProgram.uniforms.radius) gl.uniform1f(splatProgram.uniforms.radius,r);
      blit(velocity.write); velocity.swap();
      if(splatProgram.uniforms.uTarget) gl.uniform1i(splatProgram.uniforms.uTarget,dye.read.attach(0));
      if(splatProgram.uniforms.color) gl.uniform3f(splatProgram.uniforms.color,color.r,color.g,color.b);
      blit(dye.write); dye.swap();
    }

    // ── RED-only color generator (matches theme) ──────────────────────────────
    function generateColor(): ColorRGB {
      // Vary between dark crimson and vivid red
      const intensity = 0.3 + Math.random() * 0.5;
      return { r: intensity, g: 0, b: 0 };
    }

    // ── pointer helpers ───────────────────────────────────────────────────────
    function updateDown(p:Pointer,id:number,posX:number,posY:number){
      p.id=id; p.down=true; p.moved=false;
      p.texcoordX=posX/canvas!.width; p.texcoordY=1-posY/canvas!.height;
      p.prevTexcoordX=p.texcoordX; p.prevTexcoordY=p.texcoordY;
      p.deltaX=0; p.deltaY=0; p.color=generateColor();
    }
    function updateMove(p:Pointer,posX:number,posY:number,color:ColorRGB){
      p.prevTexcoordX=p.texcoordX; p.prevTexcoordY=p.texcoordY;
      p.texcoordX=posX/canvas!.width; p.texcoordY=1-posY/canvas!.height;
      const ar=canvas!.width/canvas!.height;
      let dx=p.texcoordX-p.prevTexcoordX; if(ar<1) dx*=ar;
      let dy=p.texcoordY-p.prevTexcoordY; if(ar>1) dy/=ar;
      p.deltaX=dx; p.deltaY=dy;
      p.moved=Math.abs(dx)>0||Math.abs(dy)>0;
      p.color=color;
    }

    // ── event listeners ───────────────────────────────────────────────────────
    const onMouseMove = (e: MouseEvent) => {
      const p=pointers[0];
      updateMove(p,scaleByPixelRatio(e.clientX),scaleByPixelRatio(e.clientY),p.color||generateColor());
    };
    const onMouseDown = (e: MouseEvent) => {
      const p=pointers[0];
      updateDown(p,-1,scaleByPixelRatio(e.clientX),scaleByPixelRatio(e.clientY));
      const c={...generateColor()}; c.r*=10;
      splat(p.texcoordX,p.texcoordY,10*(Math.random()-0.5),30*(Math.random()-0.5),c);
    };

    // Start the first frame on first mouse move
    let started=false;
    const onFirstMove = (e: MouseEvent) => {
      if(started) return; started=true;
      updateMove(pointers[0],scaleByPixelRatio(e.clientX),scaleByPixelRatio(e.clientY),generateColor());
      updateFrame();
      window.removeEventListener('mousemove',onFirstMove);
    };

    window.addEventListener('mousemove', onFirstMove);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onFirstMove);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
