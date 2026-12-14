// Run with Node.js 18+; no dependency installation needed.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const core = html.match(/<script id="optics-core">([\s\S]*?)<\/script>/)[1];
const box = {module:{exports:{}}}; vm.runInNewContext(core,box);
const O = box.module.exports;
let n=0;
const check=(name,fn)=>{fn();n++;console.log('PASS',name)};
const close=(a,b)=>assert.ok(Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(b)),`${a} != ${b}`);
check('real image at 2f',()=>{const r=O.lens(12,24,3);close(r.v,24);close(r.m,-1);close(r.hi,-3)});
check('virtual image',()=>{const r=O.lens(12,6,3);close(r.v,-12);close(r.m,2)});
check('focal plane rejected',()=>assert.throws(()=>O.lens(12,12,1)));
check('invalid lens parameters rejected',()=>assert.throws(()=>O.lens(-1,12,1)));
check('FOV at 2f',()=>{const r=O.fov(10,20,1000,500,5);close(r.fx,5);close(r.fy,2.5);close(r.sampling,5)});
check('inverse focal length round trip',()=>{const r=O.focal(250,120,1280,1024,4.8);close(O.fov(r.f,250,1280,1024,4.8).fx,120)});
check('noninteger pixel count rejected',()=>assert.throws(()=>O.fov(10,20,1000.5,500,5)));
check('object inside focus rejected for FOV',()=>assert.throws(()=>O.fov(10,9,1000,500,5)));
check('DOF finite boundaries and physical blur diameter',()=>{const f=12,s=250,N=8,c=4.8;const r=O.dof(f,s,N,c);const v0=f*s/(s-f);for(const d of [r.near,r.far]){const v=f*d/(d-f);close((f/N)*Math.abs(v-v0)/v,c/1000)}assert.ok(r.near<s&&r.far>s)});
check('DOF hyperfocal boundary',()=>{const f=12,N=8,c=4.8,H=f*f/(N*c/1000)+f;const r=O.dof(f,H,N,c);assert.equal(r.far,Infinity);close(r.near,H/2)});
// Independent decimal inputs: 12² × 1000 / (8 × 4.8) + 12 = 3762 mm.
// Computing s with the production formula would mask rounding at the boundary.
check('DOF at a manually entered hyperfocal distance',()=>{
  const r=O.dof(12,3762,8,4.8);
  close(r.near,1881);
  assert.equal(r.far,Infinity);
  assert.equal(r.range,Infinity);
});
check('DOF keeps nearby finite distances distinct',()=>{
  const below=O.dof(12,3761.999999,8,4.8);
  assert.ok(Number.isFinite(below.far) && below.far>3762);
  assert.equal(O.dof(12,3762.000001,8,4.8).far,Infinity);
});
check('DOF at the computed hyperfocal distance for a short lens',()=>{
  const H=O.dof(2.8,250,5.6,5.5).H;
  assert.equal(O.dof(2.8,H,5.6,5.5).far,Infinity);
});
check('DOF rejects zero tolerance',()=>assert.throws(()=>O.dof(12,250,8,0)));
check('all mount pairings',()=>{close(O.mount('CS','C').t,5);close(O.mount('C','CS').t,-5);close(O.mount('C','C').t,0);close(O.mount('CS','CS').t,0)});
check('Scheimpflug intersection consistency',()=>{const u=250,f=12,theta=45,r=O.tilt(f,u,theta);close(u/Math.tan(theta*Math.PI/180),r.v/Math.tan(r.thetaImage*Math.PI/180));close(r.intersection,250)});
check('parallel and negative tilt',()=>{close(O.tilt(12,250,0).thetaImage,0);assert.equal(O.tilt(12,250,0).intersection,Infinity);close(O.tilt(12,250,-45).thetaImage,-O.tilt(12,250,45).thetaImage)});
check('tilt limit rejected',()=>assert.throws(()=>O.tilt(12,250,90)));
check('triangulation on axis',()=>{const r=O.triangle(60,45,1000,1000,640,512,640,512);close(r.z,60);close(r.x,0);close(r.y,0)});
check('triangulation plane residual and reprojection',()=>{const r=O.triangle(60,20,2500,2500,640,512,700,530);close(r.x+r.z*Math.tan(20*Math.PI/180),60);close(2500*r.x/r.z+640,700);close(2500*r.y/r.z+512,530)});
check('triangulation depth derivative',()=>{const g=p=>O.triangle(60,20,2500,2500,640,512,p,530);const h=.001;close(Math.abs((g(700+h).z-g(700-h).z)/(2*h)),g(700).dz)});
check('triangulation behind camera rejected',()=>assert.throws(()=>O.triangle(60,45,1000,1000,640,512,-500,512)));
check('Airy disk and sampling',()=>{const r=O.airy(650,8,4.8);close(r.diam,12.688);close(r.nyquist,500/4.8);close(r.cutoff,1/(.00065*8))});
check('nonfinite inputs rejected',()=>assert.throws(()=>O.airy(Infinity,8,4.8)));
console.log(`${n} tests passed.`);
