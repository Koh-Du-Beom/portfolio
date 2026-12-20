import * as THREE from "three";

const tau = Math.PI * 2;
const { sin, cos } = Math;

function stroke(points: THREE.Vector3[], color: number, opacity = 1) {
  const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
  return new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material);
}

function glow(size: number, color: number) {
  const sprite = new THREE.Mesh(new THREE.PlaneGeometry(), new THREE.ShaderMaterial({
    uniforms: { tint: { value: new THREE.Color(color) } },
    vertexShader: `
      varying vec2 coord;
      void main() {
        coord = uv-.5;
        vec4 v = modelViewMatrix*vec4(0.,0.,0.,1.);
        v.xy += position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
        gl_Position=projectionMatrix*v;
      }
    `,
    fragmentShader: `
      varying vec2 coord;
      uniform vec3 tint;
      void main() {
        float d=length(coord)*2.;
        gl_FragColor=vec4(tint, pow(max(0.,1.-d),3.)*.76 + exp(-55.*d)*3.);
      }
    `,
    blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
  }));
  sprite.scale.setScalar(size);
  return sprite;
}

// Put the orbit particles in one buffer. Each band has its own angular velocity.
export function dust(count: number, ring: boolean) {
  const positions = new Float32Array(count * 3);
  const density = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const a = Math.random() * tau;
    const r = 1.28 + Math.random() ** 2 * .91;
    const width = Math.random() ** 4 * .18 + .007;
    positions[i * 3] = ring ? cos(a) * r : (Math.random() - .5) * 18;
    positions[i * 3 + 1] = ring ? (Math.random() - .5) * width : (Math.random() - .5) * 11;
    positions[i * 3 + 2] = ring ? sin(a) * r : Math.random() * 8 - 4.7;
    density[i] = Math.random() ** 4;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("size", new THREE.BufferAttribute(density, 1));
  const material = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, light: { value: 0 }, ratio: { value: 1 } },
    defines: ring ? { RING: 1 } : {},
    vertexShader: `
      uniform float time, ratio;
      attribute float size;
      varying float opacity;
      void main(){
        vec3 p = position;
        #ifdef RING
          float angle = time*.46/pow(length(p),1.5);
          p.xz=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p.xz;
        #endif
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        float scale = 4./max(.5,-v.z);
        opacity=(.23+size*.78)*(.8+.2*sin(time*2.+p.x*27.)) * smoothstep(.42,1.4,-v.z);
        gl_PointSize=clamp(scale*(1.+size*1.7)*ratio,1.,6.);
      }
    `,
    fragmentShader: `
      uniform float light;
      varying float opacity;
      void main(){
        float s = 1.-smoothstep(.12,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(mix(vec3(.65,.81,1.),vec3(.09,.27,.61),light),opacity*s);
      }
    `,
    transparent: true, depthWrite: false,
  });
  return new THREE.Points(geometry, material);
}

// The surface is a sphere at every frame. Only its colour field moves.
function globe() {
  const material = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 } },
    vertexShader: `
      varying vec3 vPoint, vNormal, vView;
      void main() {
        vPoint = position;
        vNormal = normalMatrix * normal;
        vec4 eye = modelViewMatrix * vec4(position,1.);
        vView = -eye.xyz;
        gl_Position = projectionMatrix * eye;
      }
    `,
    fragmentShader: `
      uniform float time;
      varying vec3 vPoint, vNormal, vView;
      float hash(vec3 p) {
        p = fract(p*.1031);
        p += dot(p, p.zyx + 33.33);
        return fract((p.x+p.y)*p.z);
      }
      float noise(vec3 p) {
        vec3 i = floor(p), u = fract(p);
        u *= u*(3.-2.*u);
        vec3 e = vec3(1.,0.,0.);
        return mix(
          mix(mix(hash(i),hash(i+e.xyy),u.x),mix(hash(i+e.yxy),hash(i+e.xxy),u.x),u.y),
          mix(mix(hash(i+e.yyx),hash(i+e.xyx),u.x),mix(hash(i+e.yxx),hash(i+1.),u.x),u.y),u.z);
      }
      float marble(vec3 p) {
        float f = 0.;
        float a = .52;
        for(int i=0;i<5;i++){
          f += a * noise(p);
          p = p*2.08+4.7;
          a *= .49;
        }
        return f;
      }
      void main() {
        vec3 n = normalize(vNormal), view = normalize(vView);
        vec3 p = normalize(vPoint);
        float s = time*.023;
        float flow = marble(p*vec3(3.,4.2,3.) + vec3(s,0.,-s));
        float lat = p.y-.28*p.x+.12*p.z + (flow-.5)*.32;
        float streams = marble(vec3(p.x*4.+s, lat*17., p.z*3.5+flow));
        float rings = .5+.5*sin(lat*25.+streams*3.1);
        float cloud = smoothstep(.16,.97,streams*.85+rings*.29);
        float fine = smoothstep(.41,.8,noise(p*183.));
        float horizontal = .5+.5*sin(lat*360.+streams*21.);
        float fresnel = 1.-max(0.,dot(view,n));
        float light = dot(n,normalize(vec3(-.73,.68,.2)));
        float sun = smoothstep(-.53,.86,light);
        vec3 blue = vec3(.035,.25,.86);
        vec3 sky = vec3(.44,.83,1.);
        vec3 col = mix(vec3(.005,.014,.039), vec3(.024,.095,.20), cloud);
        col += (blue*(.18+cloud*.82) + sky*pow(cloud,3.)*.98)*sun;
        col += (fine*.05+horizontal*.06)*sun*sky;
        col += vec3(.017,.11,.37)*pow(fresnel,1.6);
        col += sky*pow(fresnel,3.7)*(.43+sun*1.15);
        col += vec3(.76,.91,1.)*(smoothstep(.75,1.,light)*.46+pow(fresnel,12.));
        gl_FragColor = vec4(col,1.);
      }
    `,
  });
  return new THREE.Mesh(new THREE.SphereGeometry(1, 144, 96), material);
}

export function world() {
  const group = new THREE.Group();
  const surface = globe();
  const belt = new THREE.Group();
  const particles = dust(10800, true);
  belt.add(particles);
  [1.205, 1.28, 1.47, 1.49, 1.8, 2.15].forEach((radius, i) => {
    const line = stroke(Array.from({ length: 321 }, (_, j) => {
      const a = j * tau / 320;
      return new THREE.Vector3(cos(a) * radius, 0, sin(a) * radius);
    }), i % 2 ? 0x619cfc : 0x9ddfff, i === 2 ? .69 : .29);
    belt.add(line);
  });
  const satellites = Array.from({ length: 5 }, (_, i) => {
    const flares = new THREE.Group();
    const halo = glow(i % 2 ? .82 : .52, 0x378afe);
    const glint = glow(.14, 0xedffff);
    const streak = glow(.045, 0x93d9ff);
    streak.scale.x = .94;
    const r = [1.47, 1.28, 1.8, 1.47, 2.15][i];
    const arc = stroke(Array.from({ length: 52 }, (_, j) =>
      new THREE.Vector3(cos(j / 100) * r, 0, sin(j / 100) * r)), 0xc1e8ff, .88);
    flares.add(arc, halo, glint, streak);
    [halo, glint, streak].forEach(s => s.position.x = r);
    belt.add(flares);
    return flares;
  });
  const rim = glow(2.5, 0x428bff);
  rim.position.set(-.6, .7, -.45);
  group.add(rim, belt, surface);
  return {
    group,
    surface,
    animate(t: number, light: number, ratio: number) {
      surface.material.uniforms.time.value = t;
      particles.material.uniforms.time.value = t;
      particles.material.uniforms.ratio.value = ratio;
      particles.material.uniforms.light.value = light;
      belt.rotation.set(.23 + .085 * sin(t * .45), 0, .27 + sin(t * .31) * .08, "ZXY");
      satellites.forEach((satellite, i) => {
        satellite.rotation.y = t * (.73 - i * .088) + i * 2.4 - .7;
      });
    },
  };
}
