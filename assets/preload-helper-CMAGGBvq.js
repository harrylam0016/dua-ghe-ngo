import{$ as e,$n as t,A as n,An as r,Ar as i,At as a,B as o,Bn as s,Bt as c,Cr as l,Ct as u,D as d,Dn as f,Dr as p,Dt as m,E as h,En as g,Er as _,Et as v,F as y,G as b,Gn as x,H as S,Hn as C,I as w,It as T,J as E,Jn as D,Jt as O,K as k,L as A,Lt as j,Mn as M,Mt as ee,N as te,Nn as ne,Nt as re,O as ie,Or as ae,Ot as N,P as oe,Pn as P,Pt as F,Q as I,R as se,Rt as ce,S as le,Sr as L,St as R,Tn as ue,Tr as de,Tt as fe,U as pe,Un as me,Ut as he,V as ge,Vn as _e,Vt as et,W as tt,X as nt,Xn as rt,Y as it,Yt as at,Zn as ot,_ as st,_r as ct,_t as lt,ar as ut,at as dt,b as z,br as ft,c as B,ct as pt,d as mt,dr as ht,dt as V,et as gt,f as H,fr as _t,g as U,gr as en,gt as tn,hr as nn,ht as W,i as rn,ir as an,it as on,j as sn,jn as cn,jt as ln,k as G,kr as un,kt as dn,lr as fn,mr as K,n as q,nr as pn,nt as mn,o as hn,ot as gn,p as _n,pr as er,q as tr,qt as nr,r as rr,rr as ir,rt as ar,s as or,sr,st as cr,t as lr,tr as ur,u as dr,ur as fr,ut as pr,vr as mr,vt as hr,w as gr,wr as _r,wt as J,x as ei,xr as ti,y as ni,yr as ri,yt as ii,z as ai,zn as oi,zt as si}from"./vatlieu-Dse0DQd1.js";import{C as ci,a as li,b as ui,c as di,d as fi,f as pi,h as mi,i as Y,l as hi,m as gi,n as _i,o as ea,p as ta,r as na,s as ra,t as ia,v as aa,w as oa,x as sa,y as ca}from"./chanhdien-GUn4uWQc.js";function la(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ua(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},da=class extends ct{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new y(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new z(5,5,5),i=new C({name:`CubemapFromEquirect`,uniforms:ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new J(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=W),new te(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fa=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new te(1,10,null),this._boxMesh=new J(new z(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ga(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ha(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ga(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ha(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pa(e,t,n){return new da(e,{minFilter:tn,generateMipmaps:t,type:ar,colorSpace:hr,depthBuffer:n})}function ma(e,t,n){return new C({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ha(e){return ma(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ga(e){return ma(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _a=256,eo=256,to=512,no=class{constructor(e){this._cubeMapGenerator=new fa(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(l(6/i),16),_a),o=Math.min(2*a,eo),s=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pa(a,!1,!1),n.texture.minFilter=W);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ro());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(l(n),eo),to);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pa(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ro(){return ma(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Z={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new R}},envmap:{envMap:{value:null},envMapRotation:{value:new R},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new R}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new R}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new R},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new R},normalScale:{value:new er(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new R},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new R}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new R}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new R}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0},uvTransform:{value:new R}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new er(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}}},io={basic:{uniforms:p([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:p([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:p([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:p([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:p([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new G(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:p([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:p([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:p([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:p([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:p([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:p([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new R},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new R}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:p([Z.common,Z.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:p([Z.lights,Z.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};io.physical={uniforms:p([io.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new R},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new R},clearcoatNormalScale:{value:new er(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new R},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new R},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new R},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new R},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new R},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new R},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new R},transmissionSamplerSize:{value:new er},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new R},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new R},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new R},anisotropyVector:{value:new er},anisotropyMap:{value:null},anisotropyMapTransform:{value:new R}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var ao={r:0,b:0,g:0},oo=new u,so=new R;so.set(-1,0,0,0,1,0,0,0,1);function co(e,t,r,i,a,o){let c=new G(0),l=a===!0?0:1,u,d,f=null,p=0,m=null,h=new WeakMap,g=null;function _(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?v(e):t.get(n)}return n}function v(t){let n=t.background,r=h.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},h.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;g===null&&(g=new no(e)),r.renderTarget=g.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function y(t,n){t.getRGB(ao,de(e)),r.buffers.color.setClear(ao.r,ao.g,ao.b,n,o)}return{getClearColor:function(){return c},setClearColor:function(e,t=1){c.set(e),l=t,y(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(e){l=e,y(c,l)},render:function(t){let n=!1,i=_(t);i===null?y(c,l):i&&i.isColor&&(y(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,r){let a=_(r);a&&a.isCubeTexture?(d===void 0&&(d=new J(new z(1,1,1),new C({name:`BackgroundCubeMaterial`,uniforms:ri(io.backgroundCube.uniforms),vertexShader:io.backgroundCube.vertexShader,fragmentShader:io.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute(`normal`),d.geometry.deleteAttribute(`uv`),d.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=a,d.material.uniforms.backgroundBlurriness.value=r.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(oo.makeRotationFromEuler(r.backgroundRotation)).transpose(),a.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(so),d.material.toneMapped=n.getTransfer(a.colorSpace)!==s,(f!==a||p!==a.version||m!==e.toneMapping)&&(d.material.needsUpdate=!0,f=a,p=a.version,m=e.toneMapping),d.layers.enableAll(),t.unshift(d,d.geometry,d.material,0,0,null)):a&&a.isTexture&&(u===void 0&&(u=new J(new ce(2,2),new C({name:`BackgroundMaterial`,uniforms:ri(io.background.uniforms),vertexShader:io.background.vertexShader,fragmentShader:io.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=a,u.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,u.material.toneMapped=n.getTransfer(a.colorSpace)!==s,a.matrixAutoUpdate===!0&&a.updateMatrix(),u.material.uniforms.uvTransform.value.copy(a.matrix),(f!==a||p!==a.version||m!==e.toneMapping)&&(u.material.needsUpdate=!0,f=a,p=a.version,m=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null))},dispose:function(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}}}function lo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function uo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function fo(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(un(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&un(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&un(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function po(e){let t=this,n=null,r=0,i=!1,a=!1,o=new j,s=new R,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var mo=256,ho=3,go=20,_o=256,es=16,ts=3,ns=new K,rs=new G,is=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fa(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ns}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(rs));let h=new te(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mo,l(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?mo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pa(e,!1,!1),n=Math.log2(e)-ho;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pa(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=as(),this._integrationMaterial=os());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/es);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ts)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_o*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ss());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function as(){return ma(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_o}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function os(){return ma(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:es}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ss(){return ma(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${go}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function cs(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new da(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new is(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new is(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ls(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&i(`WebGLRenderer: `+e+` extension not supported.`),t}}}function us(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ir:pn)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ds(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function fs(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function ps(e,t,n){let r=new WeakMap,i=new nn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new se(h,p,m,u);g.type=nt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new er(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ms(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var hs={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function gs(e,t,r,i,a,o){let s=new ct(t,r,{type:e,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new le;d.setAttribute(`position`,new it([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new it([0,2,0,0,2,0],2));let p=new f({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new J(d,p),h=new F(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],C=!1,w=performance.now();this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,C=x.length>0&&x[0].isRenderPass===!0;let t=s.width,n=s.height;x.length>0&&c===null&&(c=new ct(t,n,{type:ar,depthBuffer:!1,stencilBuffer:!1}),l=new ct(t,n,{type:ar,depthBuffer:!1,stencilBuffer:!1}));let r=a===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&u===null&&(u=new S(t,n),o===!0&&(u.format=ge,u.type=sr)),s.dispose(),s.depthTexture=r?u:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(s),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e){e.toneMapping=y,v=!0;let t=performance.now(),r=(t-w)/1e3;w=t;let i=s,a=c;for(let t=0;t<x.length;t++){let n=x[t];n.enabled!==!1&&(n.render(e,a,i,r),n.needsSwap!==!1&&(i=a,a=a===c?l:c))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},n.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=hs[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=i.texture,e.setRenderTarget(b),e.render(m,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),p.dispose()}}var _s=new t,ec=new S(1,1),tc=new oe(1),nc=new se,rc=new A,ic=new y,ac=[],oc=[],sc=new Float32Array(16),cc=new Float32Array(9),lc=new Float32Array(4);function uc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ac[i];if(a===void 0&&(a=new Float32Array(i),ac[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function dc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function fc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function pc(e,t){let n=oc[t];n===void 0&&(n=new Int32Array(t),oc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function mc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dc(n,t))return;e.uniform2fv(this.addr,t),fc(n,t)}}function gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(dc(n,t))return;e.uniform3fv(this.addr,t),fc(n,t)}}function _c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dc(n,t))return;e.uniform4fv(this.addr,t),fc(n,t)}}function el(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),fc(n,t)}else{if(dc(n,r))return;lc.set(r),e.uniformMatrix2fv(this.addr,!1,lc),fc(n,r)}}function tl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),fc(n,t)}else{if(dc(n,r))return;cc.set(r),e.uniformMatrix3fv(this.addr,!1,cc),fc(n,r)}}function nl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),fc(n,t)}else{if(dc(n,r))return;sc.set(r),e.uniformMatrix4fv(this.addr,!1,sc),fc(n,r)}}function rl(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dc(n,t))return;e.uniform2iv(this.addr,t),fc(n,t)}}function al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dc(n,t))return;e.uniform3iv(this.addr,t),fc(n,t)}}function ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dc(n,t))return;e.uniform4iv(this.addr,t),fc(n,t)}}function sl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dc(n,t))return;e.uniform2uiv(this.addr,t),fc(n,t)}}function ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dc(n,t))return;e.uniform3uiv(this.addr,t),fc(n,t)}}function ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dc(n,t))return;e.uniform4uiv(this.addr,t),fc(n,t)}}function dl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function fl(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?dl(ec):_s,n.setTexture2D(t||a,i)}function pl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||rc,i)}function ml(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?dl(tc):ic,n.setTextureCube(t||a,i)}function hl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||nc,i)}function gl(e){switch(e){case 5126:return mc;case 35664:return hc;case 35665:return gc;case 35666:return _c;case 35674:return el;case 35675:return tl;case 35676:return nl;case 5124:case 35670:return rl;case 35667:case 35671:return il;case 35668:case 35672:return al;case 35669:case 35673:return ol;case 5125:return sl;case 36294:return cl;case 36295:return ll;case 36296:return ul;case 35678:case 36198:case 36298:case 36306:case 35682:return fl;case 35679:case 36299:case 36307:return pl;case 35680:case 36300:case 36308:case 36293:return ml;case 36289:case 36303:case 36311:case 36292:return hl}}function _l(e,t){e.uniform1fv(this.addr,t)}function eu(e,t){let n=uc(t,this.size,2);e.uniform2fv(this.addr,n)}function tu(e,t){let n=uc(t,this.size,3);e.uniform3fv(this.addr,n)}function nu(e,t){let n=uc(t,this.size,4);e.uniform4fv(this.addr,n)}function ru(e,t){let n=uc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function iu(e,t){let n=uc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function au(e,t){let n=uc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ou(e,t){e.uniform1iv(this.addr,t)}function su(e,t){e.uniform2iv(this.addr,t)}function cu(e,t){e.uniform3iv(this.addr,t)}function lu(e,t){e.uniform4iv(this.addr,t)}function uu(e,t){e.uniform1uiv(this.addr,t)}function du(e,t){e.uniform2uiv(this.addr,t)}function fu(e,t){e.uniform3uiv(this.addr,t)}function pu(e,t){e.uniform4uiv(this.addr,t)}function mu(e,t,n){let r=this.cache,i=t.length,a=pc(n,i),o;dc(r,a)||(e.uniform1iv(this.addr,a),fc(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?dl(ec):_s;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function hu(e,t,n){let r=this.cache,i=t.length,a=pc(n,i);dc(r,a)||(e.uniform1iv(this.addr,a),fc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||rc,a[e])}function gu(e,t,n){let r=this.cache,i=t.length,a=pc(n,i),o;dc(r,a)||(e.uniform1iv(this.addr,a),fc(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?dl(tc):ic;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _u(e,t,n){let r=this.cache,i=t.length,a=pc(n,i);dc(r,a)||(e.uniform1iv(this.addr,a),fc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||nc,a[e])}function ed(e){switch(e){case 5126:return _l;case 35664:return eu;case 35665:return tu;case 35666:return nu;case 35674:return ru;case 35675:return iu;case 35676:return au;case 5124:case 35670:return ou;case 35667:case 35671:return su;case 35668:case 35672:return cu;case 35669:case 35673:return lu;case 5125:return uu;case 36294:return du;case 36295:return fu;case 36296:return pu;case 35678:case 36198:case 36298:case 36306:case 35682:return mu;case 35679:case 36299:case 36307:return hu;case 35680:case 36300:case 36308:case 36293:return gu;case 36289:case 36303:case 36311:case 36292:return _u}}var td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gl(t.type)}},nd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ed(t.type)}},rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},id=/(\w+)(\])?(\[|\.)?/g;function ad(e,t){e.seq.push(t),e.map[t.id]=t}function od(e,t,n){let r=e.name,i=r.length;for(id.lastIndex=0;;){let a=id.exec(r),o=id.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ad(n,l===void 0?new td(s,e,t):new nd(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new rd(s),ad(n,e)),n=e}}}var sd=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);od(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function cd(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ld=37297,ud=0;function dd(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var fd=new R;function pd(e){n._getMatrix(fd,n.workingColorSpace,e);let t=`mat3( ${fd.elements.map(e=>e.toFixed(4))} )`;switch(n.getTransfer(e)){case ii:return[t,`LinearTransferOETF`];case s:return[t,`sRGBTransferOETF`];default:return un(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function md(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+dd(e.getShaderSource(t),r)}return i}var hd={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},gd=new K;function _d(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ef(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function tf(e){return e!==``}function nf(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var af=/^[ \t]*#include +<([\w\d./]+)>/gm;function of(e){return e.replace(af,sf)}function sf(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return of(n)}var cf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lf(e){return e.replace(cf,uf)}function uf(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function df(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ff={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},pf={302:`ENVMAP_MODE_REFRACTION`},mf={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hf(e,t,r,i){let a=e.getContext(),o=r.defines,s=r.vertexShader,c=r.fragmentShader,l=function(e){return ff[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(r),u=r.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,d=r.envMap===!1?`ENVMAP_MODE_REFLECTION`:pf[r.envMapMode]||`ENVMAP_MODE_REFLECTION`,f=r.envMap===!1?`ENVMAP_BLENDING_NONE`:mf[r.combine]||`ENVMAP_BLENDING_NONE`,p=[r.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,r.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(tf).join(`
`),m=_d(o),h=a.createProgram(),g,_,v=r.glslVersion?`#version `+r.glslVersion+`
`:``;r.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+r.shaderType,`#define SHADER_NAME `+r.shaderName,m].filter(tf).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+r.shaderType,`#define SHADER_NAME `+r.shaderName,m].filter(tf).join(`
`)).length>0&&(_+=`
`)):(g=[df(r),`#define SHADER_TYPE `+r.shaderType,`#define SHADER_NAME `+r.shaderName,m,r.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,r.batching?`#define USE_BATCHING`:``,r.batchingColor?`#define USE_BATCHING_COLOR`:``,r.instancing?`#define USE_INSTANCING`:``,r.instancingColor?`#define USE_INSTANCING_COLOR`:``,r.instancingMorph?`#define USE_INSTANCING_MORPH`:``,r.useFog&&r.fog?`#define USE_FOG`:``,r.useFog&&r.fogExp2?`#define FOG_EXP2`:``,r.map?`#define USE_MAP`:``,r.envMap?`#define USE_ENVMAP`:``,r.envMap?`#define `+d:``,r.lightMap?`#define USE_LIGHTMAP`:``,r.aoMap?`#define USE_AOMAP`:``,r.bumpMap?`#define USE_BUMPMAP`:``,r.normalMap?`#define USE_NORMALMAP`:``,r.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,r.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,r.displacementMap?`#define USE_DISPLACEMENTMAP`:``,r.emissiveMap?`#define USE_EMISSIVEMAP`:``,r.anisotropy?`#define USE_ANISOTROPY`:``,r.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,r.clearcoatMap?`#define USE_CLEARCOATMAP`:``,r.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,r.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,r.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,r.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,r.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,r.specularMap?`#define USE_SPECULARMAP`:``,r.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,r.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,r.roughnessMap?`#define USE_ROUGHNESSMAP`:``,r.metalnessMap?`#define USE_METALNESSMAP`:``,r.alphaMap?`#define USE_ALPHAMAP`:``,r.alphaHash?`#define USE_ALPHAHASH`:``,r.transmission?`#define USE_TRANSMISSION`:``,r.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,r.thicknessMap?`#define USE_THICKNESSMAP`:``,r.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,r.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,r.mapUv?`#define MAP_UV `+r.mapUv:``,r.alphaMapUv?`#define ALPHAMAP_UV `+r.alphaMapUv:``,r.lightMapUv?`#define LIGHTMAP_UV `+r.lightMapUv:``,r.aoMapUv?`#define AOMAP_UV `+r.aoMapUv:``,r.emissiveMapUv?`#define EMISSIVEMAP_UV `+r.emissiveMapUv:``,r.bumpMapUv?`#define BUMPMAP_UV `+r.bumpMapUv:``,r.normalMapUv?`#define NORMALMAP_UV `+r.normalMapUv:``,r.displacementMapUv?`#define DISPLACEMENTMAP_UV `+r.displacementMapUv:``,r.metalnessMapUv?`#define METALNESSMAP_UV `+r.metalnessMapUv:``,r.roughnessMapUv?`#define ROUGHNESSMAP_UV `+r.roughnessMapUv:``,r.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+r.anisotropyMapUv:``,r.clearcoatMapUv?`#define CLEARCOATMAP_UV `+r.clearcoatMapUv:``,r.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+r.clearcoatNormalMapUv:``,r.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+r.clearcoatRoughnessMapUv:``,r.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+r.diffuseRoughnessMapUv:``,r.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+r.iridescenceMapUv:``,r.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+r.iridescenceThicknessMapUv:``,r.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+r.sheenColorMapUv:``,r.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+r.sheenRoughnessMapUv:``,r.specularMapUv?`#define SPECULARMAP_UV `+r.specularMapUv:``,r.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+r.specularColorMapUv:``,r.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+r.specularIntensityMapUv:``,r.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+r.transmissionMapUv:``,r.thicknessMapUv?`#define THICKNESSMAP_UV `+r.thicknessMapUv:``,r.vertexTangents&&r.flatShading===!1?`#define USE_TANGENT`:``,r.vertexNormals?`#define HAS_NORMAL`:``,r.vertexColors?`#define USE_COLOR`:``,r.vertexAlphas?`#define USE_COLOR_ALPHA`:``,r.vertexUv1s?`#define USE_UV1`:``,r.vertexUv2s?`#define USE_UV2`:``,r.vertexUv3s?`#define USE_UV3`:``,r.pointsUvs?`#define USE_POINTS_UV`:``,r.flatShading?`#define FLAT_SHADED`:``,r.skinning?`#define USE_SKINNING`:``,r.morphTargets?`#define USE_MORPHTARGETS`:``,r.morphNormals&&r.flatShading===!1?`#define USE_MORPHNORMALS`:``,r.morphColors?`#define USE_MORPHCOLORS`:``,r.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+r.morphTextureStride:``,r.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+r.morphTargetsCount:``,r.doubleSided?`#define DOUBLE_SIDED`:``,r.flipSided?`#define FLIP_SIDED`:``,r.shadowMapEnabled?`#define USE_SHADOWMAP`:``,r.shadowMapEnabled?`#define `+l:``,r.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,r.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,r.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(tf).join(`
`),_=[df(r),`#define SHADER_TYPE `+r.shaderType,`#define SHADER_NAME `+r.shaderName,m,r.useFog&&r.fog?`#define USE_FOG`:``,r.useFog&&r.fogExp2?`#define FOG_EXP2`:``,r.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,r.map?`#define USE_MAP`:``,r.matcap?`#define USE_MATCAP`:``,r.envMap?`#define USE_ENVMAP`:``,r.envMap?`#define `+u:``,r.envMap?`#define `+d:``,r.envMap?`#define `+f:``,r.envMapPMREM?`#define ENVMAP_MAX_LOD `+r.envMapMaxLod+`.0`:``,r.envMapPMREM?`#define ENVMAP_SIZE `+r.envMapSize+`.0`:``,r.lightMap?`#define USE_LIGHTMAP`:``,r.aoMap?`#define USE_AOMAP`:``,r.bumpMap?`#define USE_BUMPMAP`:``,r.normalMap?`#define USE_NORMALMAP`:``,r.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,r.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,r.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,r.emissiveMap?`#define USE_EMISSIVEMAP`:``,r.anisotropy?`#define USE_ANISOTROPY`:``,r.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,r.clearcoat?`#define USE_CLEARCOAT`:``,r.clearcoatMap?`#define USE_CLEARCOATMAP`:``,r.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,r.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,r.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,r.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,r.dispersion?`#define USE_DISPERSION`:``,r.retroreflection?`#define USE_RETROREFLECTION`:``,r.iridescence?`#define USE_IRIDESCENCE`:``,r.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,r.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,r.specularMap?`#define USE_SPECULARMAP`:``,r.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,r.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,r.roughnessMap?`#define USE_ROUGHNESSMAP`:``,r.metalnessMap?`#define USE_METALNESSMAP`:``,r.alphaMap?`#define USE_ALPHAMAP`:``,r.alphaTest?`#define USE_ALPHATEST`:``,r.alphaHash?`#define USE_ALPHAHASH`:``,r.sheen?`#define USE_SHEEN`:``,r.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,r.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,r.transmission?`#define USE_TRANSMISSION`:``,r.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,r.thicknessMap?`#define USE_THICKNESSMAP`:``,r.vertexTangents&&r.flatShading===!1?`#define USE_TANGENT`:``,r.vertexColors||r.instancingColor?`#define USE_COLOR`:``,r.vertexAlphas||r.batchingColor?`#define USE_COLOR_ALPHA`:``,r.vertexUv1s?`#define USE_UV1`:``,r.vertexUv2s?`#define USE_UV2`:``,r.vertexUv3s?`#define USE_UV3`:``,r.pointsUvs?`#define USE_POINTS_UV`:``,r.gradientMap?`#define USE_GRADIENTMAP`:``,r.flatShading?`#define FLAT_SHADED`:``,r.doubleSided?`#define DOUBLE_SIDED`:``,r.flipSided?`#define FLIP_SIDED`:``,r.shadowMapEnabled?`#define USE_SHADOWMAP`:``,r.shadowMapEnabled?`#define `+l:``,r.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,r.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,r.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,r.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,r.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,r.toneMapping===0?``:`#define TONE_MAPPING`,r.toneMapping===0?``:X.tonemapping_pars_fragment,r.toneMapping===0?``:function(e,t){let n=hd[t];return n===void 0?(un(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,r.toneMapping),r.dithering?`#define DITHERING`:``,r.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=pd(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,r.outputColorSpace),(n.getLuminanceCoefficients(gd),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${gd.x.toFixed(4)}, ${gd.y.toFixed(4)}, ${gd.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),r.useDepthPacking?`#define DEPTH_PACKING `+r.depthPacking:``,`
`].filter(tf).join(`
`)),s=of(s),s=nf(s,r),s=rf(s,r),c=of(c),c=nf(c,r),c=rf(c,r),s=lf(s),c=lf(c),r.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,r.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,r.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+s,b=v+_+c,x=cd(a,a.VERTEX_SHADER,y),S=cd(a,a.FRAGMENT_SHADER,b);a.attachShader(h,x),a.attachShader(h,S),r.index0AttributeName===void 0?r.hasPositionAttribute===!0&&a.bindAttribLocation(h,0,`position`):a.bindAttribLocation(h,0,r.index0AttributeName),a.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(h)||``,r=a.getShaderInfoLog(x)||``,i=a.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=i.trim(),l=!0,u=!0;if(a.getProgramParameter(h,a.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,h,x,S);else{let e=md(a,x,`vertex`),n=md(a,S,`fragment`);L(`WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(h,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):un(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}a.deleteShader(x),a.deleteShader(S),w=new sd(a,h),T=ef(a,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=a.getProgramParameter(h,ld)),E},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(h),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=ud++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var gf=0,_f=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ep(e),t.set(e,n)),n}},ep=class{constructor(e){this.id=gf++,this.code=e,this.usedTimes=0}};function tp(e,t,r,i,a,o){let s=new V,c=new _f,l=new Set,u=[],d=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function g(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.diffuseRoughness&&s.enable(25),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}return{getParameters:function(a,s,u,d,h,g){var _;let v=d.fog,y=h.geometry,b=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?d.environment:null,x=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,S=t.get(a.envMap||b,x),C=p[a.type],w=i.precision;a.precision!==null&&(w=i.getMaxPrecision(a.precision))!==a.precision&&un(`WebGLProgram.getParameters:`,a.precision,`not supported, using`,w,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),C){let e=io[C];O=e.vertexShader,k=e.fragmentShader}else{O=a.vertexShader,k=a.fragmentShader;let e=c.getVertexShaderStage(a),t=c.getFragmentShaderStage(a);c.update(a,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=h.isInstancedMesh===!0,ne=h.isBatchedMesh===!0,re=!!a.map,ie=!!a.matcap,ae=!!S,N=ae&&S.isPMREMTexture===!0,oe=!!a.aoMap,P=!!a.lightMap,F=!!a.bumpMap&&a.wireframe===!1,I=!!a.normalMap,se=!!a.displacementMap,ce=!!a.emissiveMap,le=!!a.metalnessMap,L=!!a.roughnessMap,R=a.anisotropy>0,ue=a.clearcoat>0,de=a.diffuseRoughness>0,fe=a.dispersion>0,pe=a.retroreflectivity>0,me=a.iridescence>0,he=a.sheen>0,ge=a.transmission>0,_e=R&&!!a.anisotropyMap,et=ue&&!!a.clearcoatMap,tt=ue&&!!a.clearcoatNormalMap,nt=ue&&!!a.clearcoatRoughnessMap,rt=de&&!!a.diffuseRoughnessMap,it=me&&!!a.iridescenceMap,at=me&&!!a.iridescenceThicknessMap,ot=he&&!!a.sheenColorMap,st=he&&!!a.sheenRoughnessMap,ct=!!a.specularMap,lt=!!a.specularColorMap,ut=!!a.specularIntensityMap,dt=ge&&!!a.transmissionMap,z=ge&&!!a.thicknessMap,ft=!!a.gradientMap,B=!!a.alphaMap,pt=a.alphaTest>0,mt=!!a.alphaHash,ht=!!a.extensions,V=0;a.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(V=e.toneMapping);let gt=N?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,H={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:O,fragmentShader:k,defines:a.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:w,batching:ne,batchingColor:ne&&h._colorsTexture!==null,instancing:te,instancingColor:te&&h.instanceColor!==null,instancingMorph:te&&h.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:n.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&S.mapping,envMapPMREM:N,envMapMaxLod:N?gt.length-1:null,envMapSize:N?gt[0].width:null,aoMap:oe,lightMap:P,bumpMap:F,normalMap:I,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:I&&a.normalMapType===1,normalMapTangentSpace:I&&a.normalMapType===0,packedNormalMap:I&&a.normalMapType===0&&((_=a.normalMap.format)===1030||_===37490||_===36285),metalnessMap:le,roughnessMap:L,anisotropy:R,anisotropyMap:_e,clearcoat:ue,clearcoatMap:et,clearcoatNormalMap:tt,clearcoatRoughnessMap:nt,diffuseRoughness:de,diffuseRoughnessMap:rt,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:it,iridescenceThicknessMap:at,sheen:he,sheenColorMap:ot,sheenRoughnessMap:st,specularMap:ct,specularColorMap:lt,specularIntensityMap:ut,transmission:ge,transmissionMap:dt,thicknessMap:z,gradientMap:ft,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:B,alphaTest:pt,alphaHash:mt,combine:a.combine,mapUv:re&&m(a.map.channel),aoMapUv:oe&&m(a.aoMap.channel),lightMapUv:P&&m(a.lightMap.channel),bumpMapUv:F&&m(a.bumpMap.channel),normalMapUv:I&&m(a.normalMap.channel),displacementMapUv:se&&m(a.displacementMap.channel),emissiveMapUv:ce&&m(a.emissiveMap.channel),metalnessMapUv:le&&m(a.metalnessMap.channel),roughnessMapUv:L&&m(a.roughnessMap.channel),anisotropyMapUv:_e&&m(a.anisotropyMap.channel),clearcoatMapUv:et&&m(a.clearcoatMap.channel),clearcoatNormalMapUv:tt&&m(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&m(a.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&m(a.diffuseRoughnessMap.channel),iridescenceMapUv:it&&m(a.iridescenceMap.channel),iridescenceThicknessMapUv:at&&m(a.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&m(a.sheenColorMap.channel),sheenRoughnessMapUv:st&&m(a.sheenRoughnessMap.channel),specularMapUv:ct&&m(a.specularMap.channel),specularColorMapUv:lt&&m(a.specularColorMap.channel),specularIntensityMapUv:ut&&m(a.specularIntensityMap.channel),transmissionMapUv:dt&&m(a.transmissionMap.channel),thicknessMapUv:z&&m(a.thicknessMap.channel),alphaMapUv:B&&m(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(I||R),vertexNormals:!!y.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(re||B),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||y.attributes.normal===void 0&&I===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ee,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:s.sun.length,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numSunLightShadows:s.sunShadowMap.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:V,decodeVideoTexture:re&&a.map.isVideoTexture===!0&&n.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&a.emissiveMap.isVideoTexture===!0&&n.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:ht&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ht&&a.extensions.multiDraw===!0||ne)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return H.vertexUv1s=l.has(1),H.vertexUv2s=l.has(2),H.vertexUv3s=l.has(3),l.clear(),H},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(h(t,e),g(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=io[t];n=an.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=d.get(n);return r===void 0?(r=new hf(e,n,t,a),u.push(r),d.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function np(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function rp(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ip(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ap(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||rp),r.length>1&&r.sort(t||ip),i.length>1&&i.sort(t||ip)}}}function op(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ap,e.set(t,[i])):n>=r.length?(i=new ap,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function sp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new G};break;case`SpotLight`:n={position:new K,direction:new K,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function cp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new er};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new er,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var lp=0;function up(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function dp(e){let t=new sp,n=cp(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new u,o=new u;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(up);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=lp++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function fp(e){let t=new dp(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function pp(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new fp(e),t.set(n,[a])):r>=i.length?(a=new fp(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var mp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gp=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],_p=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],em=new u,tm=new K,nm=new K;function rm(t,n,r){let i=new e,a=new er,s=new er,c=new nn,l=new v,u=new m,d={},f=r.maxTextureSize,p={0:1,1:0,2:2},h=new C({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new er},radius:{value:4}},vertexShader:mp,fragmentShader:hp}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new le;_.setAttribute(`position`,new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new J(_,h),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(e,n,r){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||e.length===0)return;this.type===2&&(un(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=x!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=e.length;l<u;l++){let u=e[l],d=u.shadow;if(d===void 0){un(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;a.copy(d.mapSize);let h=d.getFrameExtents();a.multiply(h),s.copy(d.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/h.x),a.x=s.x*h.x,d.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/h.y),a.y=s.y*h.y,d.mapSize.y=s.y));let g=t.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){un(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ct(a.x,a.y,{format:ue,type:ar,minFilter:W,magFilter:W,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new S(a.x,a.y,nt),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=o,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ln,d.map.depthTexture.magFilter=ln}else u.isPointLight?(d.map=new da(a.x),d.map.depthTexture=new oe(a.x,fn)):(d.map=new ct(a.x,a.y),d.map.depthTexture=new S(a.x,a.y,fn)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=o,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=W,d.map.depthTexture.magFilter=W):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ln,d.map.depthTexture.magFilter=ln);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==a.x||d.map.height!==a.y)&&d.map.setSize(a.x,a.y);let _=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,r);let v=d.camera.layers.mask&0xfffffffe?d.camera.layers:r.layers;for(let e=0;e<_;e++){let a=d.getCamera(e);if(u.isPointLight){let t=d.camera,n=d.matrix,r=u.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),tm.setFromMatrixPosition(u.matrixWorld),t.position.copy(tm),nm.copy(t.position),nm.add(gp[e]),t.up.copy(_p[e]),t.lookAt(nm),t.updateMatrixWorld(),n.makeTranslation(-tm.x,-tm.y,-tm.z),em.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),d._frustum.setFromProjectionMatrix(em,t.coordinateSystem,t.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)t.setRenderTarget(d.map,e),t.clear();else{e===0&&(t.setRenderTarget(d.map),t.clear());let n=d.getViewport(e);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),p.viewport(c)}i=d.getFrustum(e),E(n,r,a,u,v,this.type)}d.isPointLightShadow!==!0&&this.type===3&&w(d,r),d.needsUpdate=!1}x=this.type,b.needsUpdate=!1,t.setRenderTarget(l,u,d)};function w(e,r){let i=n.update(y);h.defines.VSM_SAMPLES!==e.blurSamples&&(h.defines.VSM_SAMPLES=e.blurSamples,g.defines.VSM_SAMPLES=e.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),e.mapPass===null?e.mapPass=new ct(a.x,a.y,{format:ue,type:ar}):(e.mapPass.width!==e.map.width||e.mapPass.height!==e.map.height)&&e.mapPass.setSize(e.map.width,e.map.height),h.uniforms.shadow_pass.value=e.map.depthTexture,h.uniforms.resolution.value.set(e.map.width,e.map.height),h.uniforms.radius.value=e.radius,t.setRenderTarget(e.mapPass),t.clear(),t.renderBufferDirect(r,null,i,h,y,null),g.uniforms.shadow_pass.value=e.mapPass.texture,g.uniforms.resolution.value.set(e.map.width,e.map.height),g.uniforms.radius.value=e.radius,t.setRenderTarget(e.map),t.clear(),t.renderBufferDirect(r,null,i,g,y,null)}function T(e,n,r,i){let a=null,o=r.isPointLight===!0?e.customDistanceMaterial:e.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,t.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let e=t.properties.get(a);e.light=r}return a}function E(e,r,a,o,s,c){if(e.visible===!1)return;if(e.layers.test(s)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&c===3)&&(!e.frustumCulled||e.intersectsFrustum(i))){e.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,e.matrixWorld);let i=n.update(e),s=e.material;if(Array.isArray(s)){let n=i.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=s[u.materialIndex];if(d&&d.visible){let n=T(e,d,o,c);e.onBeforeShadow(t,e,r,a,i,n,u),t.renderBufferDirect(a,null,i,n,e,u),e.onAfterShadow(t,e,r,a,i,n,u)}}}else if(s.visible){let n=T(e,s,o,c);e.onBeforeShadow(t,e,r,a,i,n,null),t.renderBufferDirect(a,null,i,n,e,null),e.onAfterShadow(t,e,r,a,i,n,null)}}let l=e.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function im(e,t){let n=new function(){let t=!1,n=new nn,r=null,i=new nn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ne[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let ee=null,te={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new nn().fromArray(re),N=new nn().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let P={};P[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),P[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),P[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),R(!1),ue(1),F(e.CULL_FACE),le(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function R(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?I(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),R(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:R,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?F(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),ee!==t&&(e.activeTexture(t),ee=t)},bindTexture:function(t,n,r){r===void 0&&(r=ee===null?e.TEXTURE0+k-1:ee);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(ee!==r&&(e.activeTexture(r),ee=r),e.bindTexture(t,n||P[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[ee];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ee=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function am(e,t,r,o,s,c,l){let u=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,d=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),f=new er,p=new WeakMap,m=new Set,h,g=new WeakMap,_=new Set,v=new FinalizationRegistry(e=>_.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):ti(`canvas`)}function x(e,t,n){let r=1,i=st(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=b(n,a));let o=t?b(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),un(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&un(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(r,i,a,o,s,c=!1){if(r!==null){if(e[r]!==void 0)return e[r];un(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+r+`'`)}let l;o&&((l=t.get(`EXT_texture_norm16`))||un(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=i;if(i===e.RED&&(a===e.FLOAT&&(u=e.R32F),a===e.HALF_FLOAT&&(u=e.R16F),a===e.UNSIGNED_BYTE&&(u=e.R8),a===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),a===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),i===e.RED_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.R8UI),a===e.UNSIGNED_SHORT&&(u=e.R16UI),a===e.UNSIGNED_INT&&(u=e.R32UI),a===e.BYTE&&(u=e.R8I),a===e.SHORT&&(u=e.R16I),a===e.INT&&(u=e.R32I)),i===e.RG&&(a===e.FLOAT&&(u=e.RG32F),a===e.HALF_FLOAT&&(u=e.RG16F),a===e.UNSIGNED_BYTE&&(u=e.RG8),a===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),a===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),i===e.RG_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RG8UI),a===e.UNSIGNED_SHORT&&(u=e.RG16UI),a===e.UNSIGNED_INT&&(u=e.RG32UI),a===e.BYTE&&(u=e.RG8I),a===e.SHORT&&(u=e.RG16I),a===e.INT&&(u=e.RG32I)),i===e.RGB_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGB8UI),a===e.UNSIGNED_SHORT&&(u=e.RGB16UI),a===e.UNSIGNED_INT&&(u=e.RGB32UI),a===e.BYTE&&(u=e.RGB8I),a===e.SHORT&&(u=e.RGB16I),a===e.INT&&(u=e.RGB32I)),i===e.RGBA_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),a===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),a===e.UNSIGNED_INT&&(u=e.RGBA32UI),a===e.BYTE&&(u=e.RGBA8I),a===e.SHORT&&(u=e.RGBA16I),a===e.INT&&(u=e.RGBA32I)),i===e.RGB&&(a===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),a===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),a===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),a===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),i===e.RGBA){let t=c?ii:n.getTransfer(s);a===e.FLOAT&&(u=e.RGBA32F),a===e.HALF_FLOAT&&(u=e.RGBA16F),a===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),a===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),a===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),a===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),a===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,un(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);o.get(e).__ref=t,_.add(t),v.register(e,t,t)}function k(e){let t=o.get(e).__ref;t!==void 0&&(_.delete(t),v.unregister(t))}function A(e){te(e.target)}function j(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,A),k(e),ae(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function ne(e){e.removeEventListener(`dispose`,j),k(e),oe(e)}function ae(e){let t=o.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=g.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&N(e),Object.keys(r).length===0&&g.delete(n)}o.remove(e)}function N(t){let n=o.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=g.get(r);delete i[n.__cacheKey],l.memory.textures--}function oe(t){let n=o.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&te(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=o.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),l.memory.textures--),o.remove(i[t])}o.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,n){let i=o.get(t);if(t.isVideoTexture&&function(e){let t=l.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&i.__version!==t.version){let e=t.image;if(e===null)un(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)un(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(i,t,n);return}}else t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,i.__webglTexture,e.TEXTURE0+n)}function se(t,n){let i=o.get(t);t.version>0&&i.__version!==t.version?he(i,t,n):r.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+n)}let ce={[M]:e.REPEAT,[ie]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},le={[ln]:e.NEAREST,[re]:e.NEAREST_MIPMAP_NEAREST,[ee]:e.NEAREST_MIPMAP_LINEAR,[W]:e.LINEAR,[lt]:e.LINEAR_MIPMAP_NEAREST,[tn]:e.LINEAR_MIPMAP_LINEAR},R={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,r){let a=r.magFilter,c=r.minFilter;if(r.type===1015&&r.format!==1026&&r.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((a!==1003||c!==1003&&c!==1004)&&i(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),a=ln,c=c!==1003&&c!==1006&&r.mipmaps.length>0?re:ln),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[a]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[c]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,R[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||o.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,s.getMaxAnisotropy())),o.get(r).__currentAnisotropy=r.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),O(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let o=F(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},l.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,n,i,a){let o=t.updateRanges;if(o.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,i,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=fe(r.start,n.width,4),c=fe(t.start,n.width,4);r.start<=i+1&&a===c&&fe(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=r.getParameter(e.UNPACK_ROW_LENGTH),l=r.getParameter(e.UNPACK_SKIP_PIXELS),u=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;r.pixelStorei(e.UNPACK_SKIP_PIXELS,u),r.pixelStorei(e.UNPACK_SKIP_ROWS,d),r.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,n.data)}t.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,c),r.pixelStorei(e.UNPACK_SKIP_PIXELS,l),r.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function me(t,i,a){let l=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(l=e.TEXTURE_3D);let u=de(t,i),d=i.source;r.bindTexture(l,t.__webglTexture,e.TEXTURE0+a);let f=o.get(d);if(d.version!==f.__version||u===!0){if(r.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=n.getPrimaries(n.workingColorSpace),a=i.colorSpace===``?null:n.getPrimaries(i.colorSpace),o=i.colorSpace===``||t===a?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,o)}r.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let o=x(i.image,!1,s.maxTextureSize);o=ot(i,o);let p=c.convert(i.format,i.colorSpace),h=c.convert(i.type),g=T(i.internalFormat,p,h,i.normalized,i.colorSpace,i.isVideoTexture);ue(l,i);let _,v=i.mipmaps,y=i.isVideoTexture!==!0,b=f.__version===void 0||u===!0,w=d.dataReady,O=D(i,o);if(i.isDepthTexture)g=E(i.format===ge,i.type),b&&(y?r.texStorage2D(e.TEXTURE_2D,1,g,o.width,o.height):r.texImage2D(e.TEXTURE_2D,0,g,o.width,o.height,0,p,h,null));else if(i.isDataTexture){if(v.length>0){y&&b&&r.texStorage2D(e.TEXTURE_2D,O,g,v[0].width,v[0].height);for(let t=0,n=v.length;t<n;t++)_=v[t],y?w&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,h,_.data):r.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,p,h,_.data);i.generateMipmaps=!1}else y?(b&&r.texStorage2D(e.TEXTURE_2D,O,g,o.width,o.height),w&&pe(i,o,p,h)):r.texImage2D(e.TEXTURE_2D,0,g,o.width,o.height,0,p,h,o.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){y&&b&&r.texStorage3D(e.TEXTURE_2D_ARRAY,O,g,v[0].width,v[0].height,o.depth);for(let t=0,n=v.length;t<n;t++)if(_=v[t],i.format!==1023){if(p!==null){if(y){if(w){if(i.layerUpdates.size>0){let n=_r(_.width,_.height,i.format,i.type);for(let a of i.layerUpdates){let i=_.data.subarray(a*n/_.data.BYTES_PER_ELEMENT,(a+1)*n/_.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,_.width,_.height,1,p,i)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,o.depth,p,_.data)}}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,o.depth,0,_.data,0,0)}else un(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?w&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,o.depth,p,h,_.data):r.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,o.depth,0,p,h,_.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{y&&b&&r.texStorage2D(e.TEXTURE_2D,O,g,v[0].width,v[0].height);for(let t=0,n=v.length;t<n;t++)_=v[t],i.format===1023?y?w&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,h,_.data):r.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,p,h,_.data):p===null?un(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?w&&r.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,_.data):r.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(i.isDataArrayTexture){if(y){if(b&&r.texStorage3D(e.TEXTURE_2D_ARRAY,O,g,o.width,o.height,o.depth),w){if(i.layerUpdates.size>0){let t=_r(o.width,o.height,i.format,i.type);for(let n of i.layerUpdates){let i=o.data.subarray(n*t/o.data.BYTES_PER_ELEMENT,(n+1)*t/o.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,n,o.width,o.height,1,p,h,i)}i.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,o.width,o.height,o.depth,p,h,o.data)}}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,g,o.width,o.height,o.depth,0,p,h,o.data)}else if(i.isData3DTexture)y?(b&&r.texStorage3D(e.TEXTURE_3D,O,g,o.width,o.height,o.depth),w&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,o.width,o.height,o.depth,p,h,o.data)):r.texImage3D(e.TEXTURE_3D,0,g,o.width,o.height,o.depth,0,p,h,o.data);else if(i.isFramebufferTexture){if(b){if(y)r.texStorage2D(e.TEXTURE_2D,O,g,o.width,o.height);else{let t=o.width,n=o.height;for(let i=0;i<O;i++)r.texImage2D(e.TEXTURE_2D,i,g,t,n,0,p,h,null),t>>=1,n>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let n=e.canvas,a;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),o.hasAttribute(`drawable`)||o.setAttribute(`drawable`,``),o.parentNode!==n){n.appendChild(o),m.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{a=n.getElementImageDefaultSize(o)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(b||t.__width!==s||t.__height!==c)&&(r.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,o,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&b){let t=st(v[0]);r.texStorage2D(e.TEXTURE_2D,O,g,t.width,t.height)}for(let t=0,n=v.length;t<n;t++)_=v[t],y?w&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,p,h,_):r.texImage2D(e.TEXTURE_2D,t,g,p,h,_);i.generateMipmaps=!1}else if(y){if(b){let t=st(o);r.texStorage2D(e.TEXTURE_2D,O,g,t.width,t.height)}w&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,p,h,o)}else r.texImage2D(e.TEXTURE_2D,0,g,p,h,o);S(i)&&i.mipmapsAutoUpdate===!0&&C(l),f.__version=d.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a){if(i.image.length!==6)return;let l=de(t,i),u=i.source;r.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let d=o.get(u);if(u.version!==d.__version||l===!0){r.activeTexture(e.TEXTURE0+a);let t=n.getPrimaries(n.workingColorSpace),o=i.colorSpace===``?null:n.getPrimaries(i.colorSpace),f=i.colorSpace===``||t===o?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=i.isCompressedTexture||i.image[0].isCompressedTexture,m=i.image[0]&&i.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=x(i.image[e],!0,s.maxCubemapSize):h[e]=m?i.image[e].image:i.image[e],h[e]=ot(i,h[e]);let g=h[0],_=c.convert(i.format,i.colorSpace),v=c.convert(i.type),y=T(i.internalFormat,_,v,i.normalized,i.colorSpace),b=i.isVideoTexture!==!0,w=d.__version===void 0||l===!0,O=u.dataReady,k=D(i,g),A;if(ue(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(y=E(i.format===ge,i.type),w){if(b)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&w&&r.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let n=0;n<A.length;n++){let a=A[n];i.format===1023?b?O&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n,0,0,a.width,a.height,_,v,a.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n,y,a.width,a.height,0,_,v,a.data):_===null?un(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?O&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n,0,0,a.width,a.height,_,a.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n,y,a.width,a.height,0,a.data)}}}else{if(A=i.mipmaps,b&&w){A.length>0&&k++;let t=st(h[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?O&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let n=0;n<A.length;n++){let i=A[n].image[t].image;b?O&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,i.width,i.height,_,v,i.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,i.width,i.height,0,_,v,i.data)}}else{b?O&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let n=0;n<A.length;n++){let i=A[n];b?O&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,_,v,i.image[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,_,v,i.image[t])}}}S(i)&&i.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),d.__version=u.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function _e(t,n,i,a,s,l){let d=c.convert(i.format,i.colorSpace),f=c.convert(i.type),p=T(i.internalFormat,d,f,i.normalized,i.colorSpace),m=o.get(n),h=o.get(i);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>l),i=Math.max(1,n.height>>l);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?r.texImage3D(s,l,p,t,i,n.depth,0,d,f,null):r.texImage2D(s,l,p,t,i,0,d,f,null)}r.bindFramebuffer(e.FRAMEBUFFER,t),at(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,a,s,h.__webglTexture,0,it(n)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,a,s,h.__webglTexture,l),r.bindFramebuffer(e.FRAMEBUFFER,null)}function et(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;at(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,it(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,it(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=c.convert(a.format,a.colorSpace),s=c.convert(a.type),l=T(a.internalFormat,o,s,a.normalized,a.colorSpace);at(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,it(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,it(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function tt(t,n,i){let a=n.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=o.get(n.depthTexture);s.__renderTarget=n;let c=a?n.depthTexture.image[0]:n.depthTexture.image;s.__webglTexture&&c.width===n.width&&c.height===n.height||(c.width=n.width,c.height=n.height,n.depthTexture.needsUpdate=!0),a?se(n.depthTexture,0):I(n.depthTexture,0);let l=s.__webglTexture,d=it(n),f=a?e.TEXTURE_CUBE_MAP_POSITIVE_X+i:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)at(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else if(n.depthTexture.format===1027)at(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function nt(t){let n=o.get(t),i=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(i)for(let e=0;e<6;e++)tt(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?tt(n.__webglFramebuffer[0],t,0):tt(n.__webglFramebuffer,t,0)}else if(i){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]===void 0)n.__webglDepthbuffer[i]=e.createRenderbuffer(),et(n.__webglDepthbuffer[i],t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),et(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}r.bindFramebuffer(e.FRAMEBUFFER,null)}let rt=[];function it(e){return Math.min(s.maxSamples,e.samples)}function at(e){let n=o.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ot(e,t){let r=e.colorSpace,i=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||r!==`srgb-linear`&&r!==``&&(n.getTransfer(r)===`srgb`?(i!==1023||a!==1009)&&un(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,r)),t}function st(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(f.width=e.naturalWidth||e.width,f.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(f.width=e.displayWidth,f.height=e.displayHeight):(f.width=e.width,f.height=e.height),f}this.allocateTextureUnit=function(){let e=P;return e>=s.maxTextures&&un(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+s.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,n){let i=o.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?me(i,t,n):(t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null),r.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let i=o.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?me(i,t,n):r.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=se,this.rebindTextures=function(t,n,r){let i=o.get(t);n!==void 0&&_e(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&nt(t)},this.setupRenderTarget=function(t){let n=t.texture,i=o.get(t),a=o.get(n);t.addEventListener(`dispose`,j),O(t);let s=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=s.length>1;if(d||(a.__webglTexture===void 0&&(a.__webglTexture=e.createTexture()),a.__version=n.version,l.memory.textures++),u){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let r=0;r<n.mipmaps.length;r++)i.__webglFramebuffer[t][r]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=s.length;t<n;t++){let n=o.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),l.memory.textures++)}if(t.samples>0&&at(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=c.convert(r.format,r.colorSpace),o=c.convert(r.type),l=T(r.internalFormat,a,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=it(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),et(i.__webglDepthRenderbuffer,t,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){r.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),ue(e.TEXTURE_CUBE_MAP,n);for(let r=0;r<6;r++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)_e(i.__webglFramebuffer[r][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,a);else _e(i.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);S(n)?C(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}else if(d){for(let n=0,a=s.length;n<a;n++){let a=s[n],c=o.get(a),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(l,c.__webglTexture),ue(l,a),_e(i.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+n,l,0),S(a)&&C(l)}r.unbindTexture()}else{let o=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(o=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(o,a.__webglTexture),ue(o,n),n.mipmaps.length>0)for(let r=0;r<n.mipmaps.length;r++)_e(i.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,o,r);else _e(i.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,o,0);S(n)?C(o):n.mipmaps.length>0&&e.texParameteri(o,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}t.depthBuffer&&nt(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,i=t.length;n<i;n++){let i=t[n];if(S(i)&&i.mipmapsAutoUpdate===!0){let t=w(e),n=o.get(i).__webglTexture;r.bindTexture(t,n),C(t),r.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(at(t)===!1){let n=t.textures,i=t.width,a=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=o.get(t),u=n.length>1;if(u)for(let t=0;t<n.length;t++)r.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let r=0;r<n.length;r++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[r]);let t=o.get(n[r]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,a,0,0,i,a,s,e.NEAREST),d===!0&&(rt.length=0,rt.push(e.COLOR_ATTACHMENT0+r),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&rt.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,rt))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<n.length;t++){r.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let i=o.get(n[t]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&d){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=at,this.dispose=function(){for(let e of _){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}_.clear(),m.clear()}}function om(e,t){return{convert:function(r,i=``){let a,o=n.getTransfer(i);if(r===1009)return e.UNSIGNED_BYTE;if(r===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(r===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(r===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===1010)return e.BYTE;if(r===1011)return e.SHORT;if(r===1012)return e.UNSIGNED_SHORT;if(r===1013)return e.INT;if(r===1014)return e.UNSIGNED_INT;if(r===1015)return e.FLOAT;if(r===1016)return e.HALF_FLOAT;if(r===1021)return e.ALPHA;if(r===1022)return e.RGB;if(r===1023)return e.RGBA;if(r===1026)return e.DEPTH_COMPONENT;if(r===1027)return e.DEPTH_STENCIL;if(r===1028)return e.RED;if(r===1029)return e.RED_INTEGER;if(r===1030)return e.RG;if(r===1031)return e.RG_INTEGER;if(r===1033)return e.RGBA_INTEGER;if(r===33776||r===33777||r===33778||r===33779){if(o===`srgb`){if((a=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(r===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((a=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(r===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(r===35840||r===35841||r===35842||r===35843){if((a=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(r===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(r===36196||r===37492||r===37496||r===37488||r===37489||r===37490||r===37491){if((a=t.get(`WEBGL_compressed_texture_etc`))!==null){if(r===36196||r===37492)return o===`srgb`?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===37496)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(r===37488)return a.COMPRESSED_R11_EAC;if(r===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(r===37490)return a.COMPRESSED_RG11_EAC;if(r===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null}if(r===37808||r===37809||r===37810||r===37811||r===37812||r===37813||r===37814||r===37815||r===37816||r===37817||r===37818||r===37819||r===37820||r===37821){if((a=t.get(`WEBGL_compressed_texture_astc`))!==null){if(r===37808)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===37809)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===37810)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===37811)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===37812)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===37813)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===37814)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===37815)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===37816)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===37817)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===37818)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===37819)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===37820)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===37821)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(r===36492||r===36494||r===36495){if((a=t.get(`EXT_texture_compression_bptc`))!==null){if(r===36492)return o===`srgb`?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(r===36283||r===36284||r===36285||r===36286){if((a=t.get(`EXT_texture_compression_rgtc`))!==null){if(r===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(r===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return r===1020?e.UNSIGNED_INT_24_8:e[r]===void 0?null:e[r]}}}var sm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cm=`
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

}`,lm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new C({vertexShader:sm,fragmentShader:cm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new ce(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},um=class extends k{constructor(e,t){super();let n=this,r=null,i=1,a=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new lm,_={},v=t.getContextAttributes(),y=null,b=null,x=[],C=[],w=new er,E=null,D=null,k=new T;k.viewport=new nn;let A=new T;A.viewport=new nn;let j=[k,A],M=new ni,ee=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new mr,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new mr,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new mr,x[e]=t),t.getHandSpace()};function ne(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<x.length;e++){let t=C[e];t!==null&&(C[e]=null,x[e].disconnect(t))}ee=null,te=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),p=null,f=null,d=null,r=null,b=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(w.width,w.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&un(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&un(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(w),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,s=null;v.depth&&(s=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?ge:o,a=v.stencil?sr:fn);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(c),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new ct(f.textureWidth,f.textureHeight,{format:O,type:ut,depthTexture:new S(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new ct(p.framebufferWidth,p.framebufferHeight,{format:O,type:ut,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(s),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),M.near=A.near=k.near=t,M.far=A.far=k.far=n,(ee!==M.near||te!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ee=M.near,te=M.far),M.layers.mask=e.layers.mask|6,k.layers.mask=M.layers.mask&-5,A.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(k.projectionMatrix),M.projectionMatrixInverse.copy(k.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),N(e,M,i)};function N(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=he*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(e){return _[e]};let oe=null,P=new la;P.setAnimationLoop(function(t,i){if(u=i.getViewerPose(l||a),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=j[n];o===void 0&&(o=new T,o.layers.enable(n),o.viewport=new nn,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new tr,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=C[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,l||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},dm=new u,fm=new R;fm.set(-1,0,0,0,1,0,0,0,1);function pm(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(dm.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(fm),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,de(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function mm(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?un(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):un(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var hm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gm=null;function _m(){return gm===null&&(gm=new ai(hm,16,16,ue,ar),gm.name=`DFG_LUT`,gm.minFilter=W,gm.magFilter=W,gm.wrapS=ie,gm.wrapT=ie,gm.generateMipmaps=!1,gm.needsUpdate=!0),gm}var eh=class{constructor(t={}){let{canvas:r=ft(),context:i=null,depth:a=!0,stencil:o=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:h=ut}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<`u`&&i instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=i.getContextAttributes().alpha}else v=s;let y=h,b=new Set([at,g,cn]),x=new Set([ut,fn,_t,sr,fr,ht]),S=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,D=[],O=[],k=null;this.domElement=r,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,j=!1,M=null,ee=null,te=null,ne=null;this._outputColorSpace=oi;let re=0,ie=0,N=null,oe=-1,P=null,F=new nn,I=new nn,se=null,ce=new G(0),le=0,R=r.width,ue=r.height,de=1,fe=null,pe=null,me=new nn(0,0,R,ue),he=new nn(0,0,R,ue),ge=!1,_e=new e,et=new gt,tt=!1,nt=!1,rt=new u,it=new K,ot=new nn,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function dt(){return N===null?de:1}let z=i;function B(e,t){return r.getContext(e,t)}let pt,mt,V,H,U,W,rn,an,on,sn,ln,dn,q,pn,mn,hn,gn,_n,er,tr,nr,rr,ir;try{let e={alpha:!0,depth:a,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in r&&r.setAttribute(`data-engine`,`three.js r188`),r.addEventListener(`webglcontextlost`,lr,!1),r.addEventListener(`webglcontextrestored`,ur,!1),r.addEventListener(`webglcontextcreationerror`,dr,!1),z===null){let t=`webgl2`;if((z=B(t,e))===null)throw B(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}or()}catch(e){throw r.removeEventListener(`webglcontextlost`,lr,!1),r.removeEventListener(`webglcontextrestored`,ur,!1),r.removeEventListener(`webglcontextcreationerror`,dr,!1),L(`WebGLRenderer: `+e.message),e}function or(){pt=new ls(z),pt.init(),nr=new om(z,pt),mt=new fo(z,pt,t,nr),V=new im(z,pt),mt.reversedDepthBuffer&&m&&V.buffers.depth.setReversed(!0),ee=z.createFramebuffer(),te=z.createFramebuffer(),ne=z.createFramebuffer(),H=new fs(z),U=new np,W=new am(z,pt,V,U,mt,nr,H),rn=new cs(A),an=new ua(z),rr=new lo(z,an),on=new us(z,an,H,rr),sn=new ms(z,on,an,rr,H),_n=new ps(z,mt,W),mn=new po(U),ln=new tp(A,rn,pt,mt,rr,mn),dn=new pm(A,U),q=new op,pn=new pp(pt),gn=new co(A,rn,V,sn,v,l),hn=new rm(A,sn,mt),ir=new mm(z,H,mt,V),er=new uo(z,pt,H),tr=new ds(z,pt,H),H.programs=ln.programs,A.capabilities=mt,A.extensions=pt,A.properties=U,A.renderLists=q,A.shadowMap=hn,A.state=V,A.info=H}y!==1009&&(k=new gs(y,r.width,r.height,c,a,o));let cr=new um(A,z);this.xr=cr,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(e){e!==void 0&&e!==de&&(de=e,this.setSize(R,ue,!1))},this.getSize=function(e){return e.set(R,ue)},this.setSize=function(e,t,n=!0){cr.isPresenting?un(`WebGLRenderer: Can't change size while VR device is presenting.`):(R=e,ue=t,r.width=Math.floor(e*de),r.height=Math.floor(t*de),n===!0&&(r.style.width=e+`px`,r.style.height=t+`px`),k!==null&&k.setSize(r.width,r.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(R*de,ue*de).floor()},this.setDrawingBufferSize=function(e,t,n){R=e,ue=t,de=n,r.width=Math.floor(e*n),r.height=Math.floor(t*n),k!==null&&k.setSize(r.width,r.height),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(y===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){un(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),V.viewport(F.copy(me).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),V.scissor(I.copy(he).multiplyScalar(dt()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(e){V.setScissorTest(ge=e)},this.setOpaqueSort=function(e){fe=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(gn.getClearColor())},this.setClearColor=function(){gn.setClearColor(...arguments)},this.getClearAlpha=function(){return gn.getClearAlpha()},this.setClearAlpha=function(){gn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=b.has(t)}if(e){let e=N.texture.type,t=x.has(e),n=gn.getClearColor(),r=gn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,z.clearBufferuiv(z.COLOR,0,S)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,z.clearBufferiv(z.COLOR,0,C))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){r.removeEventListener(`webglcontextlost`,lr,!1),r.removeEventListener(`webglcontextrestored`,ur,!1),r.removeEventListener(`webglcontextcreationerror`,dr,!1),k!==null&&k.dispose(),gn.dispose(),q.dispose(),pn.dispose(),W.dispose(),U.dispose(),rn.dispose(),sn.dispose(),on.dispose(),rr.dispose(),ir.dispose(),ln.dispose(),cr.dispose(),cr.removeEventListener(`sessionstart`,gr),cr.removeEventListener(`sessionend`,_r),J.stop()};function lr(e){e.preventDefault(),_(`WebGLRenderer: Context Lost.`),j=!0}function ur(){_(`WebGLRenderer: Context Restored.`),j=!1;let e=H.autoReset,t=hn.enabled,n=hn.autoUpdate,r=hn.needsUpdate,i=hn.type;or(),H.autoReset=e,hn.enabled=t,hn.autoUpdate=n,hn.needsUpdate=r,hn.type=i}function dr(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pr(e){let t=e.target;t.removeEventListener(`dispose`,pr),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){ln.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ln.releaseShaderCache(e)})(e),U.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=di(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=on.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rr.setup(i,r,s,n,c);let h,g=er;if(c!==null&&(h=an.get(c),(g=tr).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*dt()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*dt()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?an.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mr(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),tt===!0&&mn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,si(e,t,r),e.side=0,e.needsUpdate=!0,si(e,t,r),e.side=2):si(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),E=pn.get(n),E.init(t),O.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),M!==null&&M.updateLights(E.state.lightsArray),nt=this.localClippingEnabled,(tt=mn.init(this.clippingPlanes,nt))===!0&&mn.setGlobalState(this.clippingPlanes,t),M!==null&&hn.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mr(o,n,t,e),r.add(o)}else mr(i,n,t,e),r.add(i)}}),E=O.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hr=null;function gr(){J.stop()}function _r(){J.start()}let J=new la;J.setAnimationLoop(function(e){hr&&hr(e)}),typeof self<`u`&&J.setContext(self),this.setAnimationLoop=function(e){hr=e,cr.setAnimationLoop(e),e===null?J.stop():J.start()},cr.addEventListener(`sessionstart`,gr),cr.addEventListener(`sessionend`,_r),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(j===!0)return;M!==null&&M.renderStart(e,t);let n=cr.enabled===!0&&cr.isPresenting===!0,r=k!==null&&(N===null||n)&&k.begin(A,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cr.enabled===!0&&cr.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(cr.cameraAutoUpdate===!0&&cr.updateCamera(t),t=cr.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,N),E=pn.get(e,O.length),E.init(t),E.state.textureUnits=W.getTextureUnits(),O.push(E),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):_e.setFromProjectionMatrix(rt,en,t.reversedDepth),nt=this.localClippingEnabled,tt=mn.init(this.clippingPlanes,nt),T=q.get(e,D.length),T.init(),D.push(T),this.info.render.frame++,cr.enabled===!0&&cr.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&ei(e,t,-1/0,A.sortObjects)}ei(e,t,0,A.sortObjects),T.finish(),M!==null&&M.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(fe,pe),(lt=cr.enabled===!1||cr.isPresenting===!1||cr.hasDepthSensing()===!1)&&gn.addToRenderList(T,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&mn.beginShadows();let i=E.state.shadowsArray;if(hn.render(i,e,t),tt===!0&&mn.endShadows(),(r&&k.hasRenderPass())===!1){let n=T.opaque,r=T.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ni(n,r,e,i[t]);lt&&gn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ti(T,e,n,n.viewport)}}else r.length>0&&ni(n,r,e,t),lt&&gn.render(e),ti(T,e,t)}N!==null&&ie===0&&(W.updateMultisampleRenderTarget(N),W.updateRenderTargetMipmap(N)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),rr.resetDefaultState(),oe=-1,P=null,O.pop(),O.length>0?(E=O[O.length-1],W.setTextureUnits(E.state.textureUnits),tt===!0&&mn.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,D.pop(),T=D.length>0?D[D.length-1]:null,M!==null&&M.renderEnd()};function ei(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=sn.update(e),a=e.material;a.visible&&T.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=sn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&T.push(e,i,c,n,ot.z,s,t)}}else a.visible&&T.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ei(i[e],t,n,r)}function ti(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),tt===!0&&mn.setGlobalState(A.clippingPlanes,n),r&&V.viewport(F.copy(r)),i.length>0&&ri(i,t,n),a.length>0&&ri(a,t,n),o.length>0&&ri(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function ni(e,t,r,i){if((r.isScene===!0?r.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[i.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[i.id]=new ct(1,1,{generateMipmaps:!0,type:e?ar:ut,minFilter:tn,samples:Math.max(4,mt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:n.workingColorSpace})}let a=E.state.transmissionRenderTarget[i.id],s=i.viewport||F;a.setSize(s.z*A.transmissionResolutionScale,s.w*A.transmissionResolutionScale);let c=A.getRenderTarget(),l=A.getActiveCubeFace(),u=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(ce),(le=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),lt&&gn.render(r);let d=A.toneMapping;A.toneMapping=0;let f=i.viewport;if(i.viewport!==void 0&&(i.viewport=void 0),E.setupLightsView(i),tt===!0&&mn.setGlobalState(A.clippingPlanes,i),ri(e,r,i),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let n=0,a=t.length;n<a;n++){let{object:a,geometry:o,material:s,group:c}=t[n];if(s.side===2&&a.layers.test(i.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ii(a,r,i,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}A.setRenderTarget(c,l,u),A.setClearColor(ce,le),f!==void 0&&(i.viewport=f),A.toneMapping=d}function ri(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ii(o,t,n,s,l,c)}}function ii(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function ai(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function si(e,t,n){t.isScene!==!0&&(t=st);let r=U.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=ln.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=ln.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=rn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ui(e,s),d}else s.uniforms=ln.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,A),d=ln.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=mn.uniform),ui(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ai(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ci(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=si(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function li(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=sd.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ui(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function di(e,t,r,i,a){t.isScene!==!0&&(t=st),W.resetTextureUnits();let o=t.fog,s=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?t.environment:null,c=N===null?A.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:n.workingColorSpace,l=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,u=rn.get(i.envMap||s,l),d=i.vertexColors===!0&&!!r.attributes.color&&r.attributes.color.itemSize===4,f=!!r.attributes.tangent&&(!!i.normalMap||i.anisotropy>0),p=!!r.morphAttributes.position,m=!!r.morphAttributes.normal,h=!!r.morphAttributes.color,g=0;i.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(g=A.toneMapping);let _=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,v=_===void 0?0:_.length,y=U.get(i),b=E.state.lights;if(tt===!0&&(nt===!0||e!==P)){let t=e===P&&i.id===oe;mn.setState(i,e,t)}let x=!1,S=!1;i.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version||a.isBatchedMesh&&y.batching===!1||!a.isBatchedMesh&&y.batching===!0||a.isBatchedMesh&&y.batchingColor===!0&&a._colorsTexture===null||a.isBatchedMesh&&y.batchingColor===!1&&a._colorsTexture!==null||a.isInstancedMesh&&y.instancing===!1||!a.isInstancedMesh&&y.instancing===!0||a.isSkinnedMesh&&y.skinning===!1||!a.isSkinnedMesh&&y.skinning===!0||a.isInstancedMesh&&y.instancingColor===!0&&a.instanceColor===null||a.isInstancedMesh&&y.instancingColor===!1&&a.instanceColor!==null||a.isInstancedMesh&&y.instancingMorph===!0&&a.morphTexture===null||a.isInstancedMesh&&y.instancingMorph===!1&&a.morphTexture!==null?x=!0:y.envMap===u?i.fog===!0&&y.fog!==o||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==mn.numPlanes||y.numIntersection!==mn.numIntersection)?x=!0:y.vertexAlphas===d&&y.vertexTangents===f&&y.morphTargets===p&&y.morphNormals===m&&y.morphColors===h&&y.morphTargetsCount===v&&y.numLightProbeGrids===ai(E.state.lightProbeGridArray)?(y.outputColorSpace!==c||y.toneMapping!==g)&&(S=!0):x=!0:x=!0:(x=!0,y.__version=i.version);let C=y.currentProgram;(x===!0||S===!0)&&(C=S===!0?ci(i,t,a,c,g):si(i,t,a),M&&i.isNodeMaterial&&M.onUpdateProgram(i,C,y));let T=!1,D=!1,O=!1,k=C.getUniforms(),j=y.uniforms;if(V.useProgram(C.program)&&(O=D=T=!0),i.id!==oe&&(oe=i.id,D=!0),T||P!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(z,`projectionMatrix`,e.projectionMatrix),k.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(z,it.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&k.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(i.isMeshPhongMaterial||i.isMeshToonMaterial||i.isMeshLambertMaterial||i.isMeshBasicMaterial||i.isMeshStandardMaterial||i.isShaderMaterial)&&k.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,O=D=!0)}if(y.needsLights&&(b.state.sunShadowMap.length>0&&k.setValue(z,`sunShadowMap`,b.state.sunShadowMap,W),b.state.directionalShadowMap.length>0&&k.setValue(z,`directionalShadowMap`,b.state.directionalShadowMap,W),b.state.spotShadowMap.length>0&&k.setValue(z,`spotShadowMap`,b.state.spotShadowMap,W),b.state.pointShadowMap.length>0&&k.setValue(z,`pointShadowMap`,b.state.pointShadowMap,W)),a.isSkinnedMesh){k.setOptional(z,a,`bindMatrix`),k.setOptional(z,a,`bindMatrixInverse`);let e=a.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(z,`boneTexture`,e.boneTexture,W))}a.isBatchedMesh&&(k.setOptional(z,a,`batchingTexture`),k.setValue(z,`batchingTexture`,a._matricesTexture,W),k.setOptional(z,a,`batchingIdTexture`),k.setValue(z,`batchingIdTexture`,a._indirectTexture,W),k.setOptional(z,a,`batchingColorTexture`),a._colorsTexture!==null&&k.setValue(z,`batchingColorTexture`,a._colorsTexture,W));let ee=r.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&_n.update(a,r,C),(D||y.receiveShadow!==a.receiveShadow)&&(y.receiveShadow=a.receiveShadow,k.setValue(z,`receiveShadow`,a.receiveShadow)),(i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial)&&i.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=_m()),D){if(k.setValue(z,`toneMappingExposure`,A.toneMappingExposure),y.needsLights&&fi(j,O),o&&i.fog===!0&&dn.refreshFogUniforms(j,o),dn.refreshMaterialUniforms(j,i,de,ue,E.state.transmissionRenderTarget[e.id]),y.needsLights&&y.numLightProbeGrids>0){let e=w,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}sd.upload(z,li(y),j,W)}if(i.isShaderMaterial&&i.uniformsNeedUpdate===!0&&(sd.upload(z,li(y),j,W),i.uniformsNeedUpdate=!1),i.isSpriteMaterial&&k.setValue(z,`center`,a.center),k.setValue(z,`modelViewMatrix`,a.modelViewMatrix),k.setValue(z,`normalMatrix`,a.normalMatrix),k.setValue(z,`modelMatrix`,a.matrixWorld),i.uniformsGroups!==void 0){let e=i.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ir.update(n,C),ir.bind(n,C)}}return C}function fi(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),I.copy(e.scissor),se=e.scissorTest,V.viewport(F),V.scissor(I),V.setScissorTest(se),oe=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),I.copy(e.scissor),se=e.scissorTest}else F.copy(me).multiplyScalar(de).round(),I.copy(he).multiplyScalar(de).round(),se=ge;if(n!==0&&(r=ee),V.bindFramebuffer(z.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(F),V.scissor(I),V.setScissorTest(se),i){let r=U.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}oe=-1};function pi(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(z.READ_FRAMEBUFFER);V.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=pi(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,nr.convert(c),nr.convert(l),a)}finally{V.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(z.READ_FRAMEBUFFER);V.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let f=pi(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,nr.convert(u),nr.convert(d),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(z.READ_FRAMEBUFFER,o);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ae(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(p),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),V.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nr.convert(t.format),_=nr.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=z.TEXTURE_2D),V.activeTexture(z.TEXTURE0),V.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(z.UNPACK_ROW_LENGTH),b=V.getParameter(z.UNPACK_IMAGE_HEIGHT),x=V.getParameter(z.UNPACK_SKIP_PIXELS),S=V.getParameter(z.UNPACK_SKIP_ROWS),C=V.getParameter(z.UNPACK_SKIP_IMAGES);V.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(z.UNPACK_SKIP_PIXELS,l),V.pixelStorei(z.UNPACK_SKIP_ROWS,u),V.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);V.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);V.bindFramebuffer(z.READ_FRAMEBUFFER,null),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);V.bindFramebuffer(z.READ_FRAMEBUFFER,te),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);V.bindFramebuffer(z.READ_FRAMEBUFFER,null),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(z.UNPACK_ROW_LENGTH,y),V.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(z.UNPACK_SKIP_PIXELS,x),V.pixelStorei(z.UNPACK_SKIP_ROWS,S),V.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){re=0,ie=0,N=null,V.reset(),rr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=n._getDrawingBufferColorSpace(e),t.unpackColorSpace=n._getUnpackColorSpace()}},th=1.75,nh=1.9,rh={};async function ih(){Object.assign(rh,await(await fetch(`data/race-area.json`)).json()),rh.x1=rh.x0+(rh.zn.length-1)*rh.step}var ah=(e,t)=>{let n=B((t-rh.x0)/rh.step,0,e.length-1.001),r=n|0;return e[r]+(e[r+1]-e[r])*(n-r)},oh=e=>ah(rh.zn,e),sh=e=>ah(rh.zs,e),ch=e=>(oh(e)+sh(e))/2,lh=e=>(ch(e+8)-ch(e-8))/16,uh=e=>e>240&&e<1400,dh=(e,t)=>e>0||t<1400,fh=512,ph=new nn;function mh(e,t){let n=e.value;Object.defineProperty(e,"value",{get:()=>n,set:e=>{i(t),n=e}})}var hh=class e extends J{constructor(){let t=e.SkyShader,n=new C({name:t.name,uniforms:an.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new z(1,1,1),n),mh(n.uniforms.turbidity,`Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.`),this.isSky=!0,this._noiseTarget=new ct(fh,fh,{type:ar,format:r,depthBuffer:!1,generateMipmaps:!0,minFilter:tn,magFilter:W,wrapS:M,wrapT:M});let i=new le;i.setAttribute(`position`,new it([-1,3,0,-1,-1,0,3,-1,0],3)),i.setAttribute(`uv`,new it([0,2,0,0,2,0],2)),this._noiseMesh=new J(i,new C({name:gh.name,vertexShader:gh.vertexShader,fragmentShader:gh.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let a=new F(-1,1,1,-1,0,1),o=this._noiseTarget,s=this._noiseMesh,c=!0;n.uniforms.noiseMap.value=o.texture,n.onBeforeRender=function(e,t,r){c===!0&&(c=!1,l(e,r)),e.getCurrentViewport(ph),n.uniforms.pixelAngle.value=2/(r.projectionMatrix.elements[5]*ph.w),n.uniforms.cameraDirection.value.setFromMatrixColumn(r.matrixWorld,2).negate()};function l(e,t){let n=e.getRenderTarget(),r=e.getActiveCubeFace(),i=e.getActiveMipmapLevel(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(o),e.render(s,a),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(n,r,i);let u=t.viewport;u!==void 0&&e.state.viewport(u)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},gh={name:`SkyNoiseShader`,vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = 32.0;

		// gradient at a lattice corner, wrapped so the texture tiles; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( mod( i, NOISE_CELLS ).xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		void main() {

			gl_FragColor = vec4( noise( vUv * NOISE_CELLS ), 0.0, 0.0, 1.0 );

		}`};hh.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new G(.451084,.681483,1)},mieAlbedo:{value:new G(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new G(.3125,1,.04375)},sunPosition:{value:new K},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new K(0,0,-1)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 mieColor;
		uniform vec3 mieAlbedo;
		uniform float absorptionScale;
		uniform vec3 absorptionColor;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const float MieConst = 4.0790479543861094E14;

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;
		const float ozoneExtinction = 0.016;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - exp( -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		float totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#ifdef USE_REVERSED_DEPTH_BUFFER

				gl_Position.z = 0.0; // set z to camera.far

			#else

				gl_Position.z = gl_Position.w; // set z to camera.far

			#endif

			vSunDirection = normalize( sunPosition );

			// stratospheric ozone (Chappuis band) absorption along incoming sun path
			float sunCos = max( 0.0, vSunDirection.y );
			float sunOzoneAirMass = 1.0 / sqrt( sunCos * sunCos + 0.004 );
			vSunE = sunIntensity( vSunDirection.y ) * exp( -( absorptionScale * ozoneExtinction ) * absorptionColor * sunOzoneAirMass );

			float sunfade = 1.0 - clamp( 1.0 - exp( vSunDirection.y ), 0.0, 1.0 );

			float rayleighCoefficient = max( 0.0, rayleigh - ( 1.0 - sunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients, the aerosols scatter mieAlbedo of the light they extinguish
			vBetaMExt = totalMie( turbidity ) * mieCoefficient * mieColor;
			vBetaM = vBetaMExt * mieAlbedo;

			// sun-path transmittance through lower troposphere to cloud altitude (~2km)
			float sunCloudCos = max( 0.0, vSunDirection.y + 0.03 );
			float sunCloudAirMass = 2.0 / ( sunCloudCos + sqrt( sunCloudCos * sunCloudCos + 0.012 ) );
			vSunFex = exp( -( ( vBetaR * 4600.0 + vBetaMExt * 190.0 ) * sunCloudAirMass ) );

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		uniform float mieDirectionalG;
		uniform float mieDirectionalGSpread;
		uniform float sunSize;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;
		uniform sampler2D noiseMap;
		uniform float pixelAngle;
		uniform vec3 cameraDirection;

		const float NOISE_SIZE = ${fh}.0;
		const float NOISE_CELLS = 32.0;
		const float OCTAVE_LEVEL = 1.0566; // log2( 2.08 ), the mipmap step between noise octaves

		// gradient noise baked into a tiling texture; level picks the mipmap that fits the pixel footprint
		float noise( vec2 p, float level ) {
			return textureLod( noiseMap, p / NOISE_CELLS, level ).r;
		}

		// Fast scalar value noise for low-frequency macro weather modulation
		float hash( vec2 i ) {
			vec3 p = fract( vec3( i.xyx ) * 0.1031 );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.x + p.y ) * p.z );
		}

		float vnoise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * ( 3.0 - 2.0 * f );
			return mix(
				mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), u.x ),
				mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), u.x ),
				u.y
			) * 2.0 - 1.0;
		}

		// Advance one rotated FBM octave (3-4-5 Pythagorean rotation avoids grid alignment)
		vec2 nextOctave( vec2 p, float drift ) {
			return vec2( p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6 ) * 2.08 + drift;
		}

		// 2-octave turret field for directional sun self-shadowing
		float cloudShadow( vec2 uv, float drift, float level ) {
			vec2 p = uv * 600.0;
			float base = 0.58 * noise( p, level );
			p = nextOctave( p, drift );
			base += 0.32 * noise( p, level + OCTAVE_LEVEL );
			return base * 0.72 + 0.5;
		}

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// angular radius of the sun disc in radians
		const float sunAngularRadius = 0.009308389071322325;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + cosTheta * cosTheta );
		}

		vec3 hgPhase( float cosTheta, vec3 g ) {
			vec3 g2 = g * g;
			vec3 invSqrt = inversesqrt( max( vec3( 1e-4 ), 1.0 - 2.0 * g * cosTheta + g2 ) );
			return ONE_OVER_FOURPI * ( 1.0 - g2 ) * ( invSqrt * invSqrt * invSqrt );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length (rational Kasten-Young air mass fit, <0.06% error on [0, 1])
			float cosZenith = max( 0.0, direction.y );
			float inverse = 1.0 / ( cosZenith + 0.02739 / ( 1.0 + cosZenith * ( 18.6 + 26.0 * cosZenith ) ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaMExt * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );
			float horizonMask = smoothstep( -0.15, 0.0, direction.y );

			float rPhase = rayleighPhase( ( cosTheta * horizonMask ) * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			// shorter wavelengths can scatter more strongly forward
			vec3 g = clamp( mieDirectionalG + mieDirectionalGSpread * vec3( -1.0, 0.0, 1.0 ), -0.99, 0.99 );
			vec3 mPhase = hgPhase( cosTheta, g ) * smoothstep( -0.06, 0.0, direction.y );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 betaScatOverExt = ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaMExt );
			vec3 LinBase = max( vec3( 0.0 ), vSunE * betaScatOverExt * ( 1.0 - Fex ) );
			vec3 Lin = LinBase * sqrt( LinBase );
			float sunHorizon = clamp( 1.0 - vSunDirection.y, 0.0, 1.0 );
			float sunHorizon2 = sunHorizon * sunHorizon;
			Lin *= mix( vec3( 1.0 ), sqrt( max( vec3( 0.0 ), vSunE * betaScatOverExt * Fex ) ), sunHorizon2 * sunHorizon2 * sunHorizon );

			// nightsky
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc with photospheric limb darkening: a linear law per channel
			// ( u ~ 0.54, 0.62, 0.73 ), normalized so the disc keeps its average color
			// small angles: 1 - cos( x ) = x * x / 2
			float sunRadius = sunAngularRadius * sunSize;
			float mu2 = clamp( 1.0 - 2.0 * ( 1.0 - cosTheta ) / ( sunRadius * sunRadius ), 0.0, 1.0 );
			float mu = sqrt( mu2 );
			vec3 sundisc = smoothstep( 0.0, 0.1, mu2 ) * ( vec3( 0.561, 0.479, 0.3568 ) + vec3( 0.6585, 0.7815, 0.9648 ) * mu ) * showSunDisc * smoothstep( -0.002, 0.002, direction.y );
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 skyInscatter = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );
			vec3 texColor = skyInscatter + L0 * 0.04 + sundiscColor;

			// Volumetric Cloud Slab
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Intersect view ray with base and top of a curved planetary cloud slab
				float elevation = mix( 1.0, 0.1, cloudElevation );
				float slabThickness = 0.26 * mix( 0.45, 1.0, smoothstep( 0.02, 0.20, direction.y ) );
				float shellBase = 2.0 / ( sqrt( direction.y * direction.y + 0.015 ) + direction.y );
				float shellTop = 2.0 * ( 1.0 + slabThickness ) / ( sqrt( direction.y * direction.y + 0.015 * ( 1.0 + slabThickness ) ) + direction.y );

				vec2 driftUV = vec2( time * cloudSpeed );
				vec2 uvBase = direction.xz * ( shellBase / elevation ) * cloudScale + driftUV;
				vec2 uvTop = direction.xz * ( shellTop / elevation ) * cloudScale + driftUV + vec2( 0.75, 0.3 ) * cloudScale;

				// mipmap level of the cloud noise, from the footprint of one pixel on the cloud layer:
				// the larger of the tangential and radial rates at which the shell coordinates change with view angle
				float shell = sqrt( direction.y * direction.y + 0.015 );
				float tangentialRate = 0.5 * shellBase;
				float radialRate = direction.y * tangentialRate + ( 1.0 - direction.y * direction.y ) * tangentialRate * tangentialRate * ( 1.0 + direction.y / shell );
				float footprint = pixelAngle * max( dot( direction, cameraDirection ), 0.05 ) * max( tangentialRate, radialRate );
				float noiseLevel = log2( footprint * cloudScale * ( 1200.0 * NOISE_SIZE / NOISE_CELLS ) / elevation + 1e-8 );

				float evolve = time * cloudSpeed * 200.0;
				float covEnv = cloudCoverage * ( 1.0 - cloudCoverage );
				float minThreshold = 1.0 - min( 1.0, cloudCoverage + covEnv * 0.75 );

				// Evaluate 2-octave macro field at slab base first to reject clear sky in 2 noise calls
				vec2 pBase = uvBase * 600.0;
				float macroBase = 0.55 * noise( pBase, noiseLevel );
				pBase = nextOctave( pBase, evolve );
				macroBase = ( macroBase + 0.275 * noise( pBase, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

				if ( macroBase + 0.34 > minThreshold ) {

					// Subtle large-scale weather modulation for natural cloud banks and storm breaks
					float weather = covEnv > 0.005 ? vnoise( ( uvBase + uvTop ) * 75.0 + vec2( 2.1, 1.3 ) ) : 0.0;
					float localCov = clamp( cloudCoverage + weather * covEnv * 0.65, 0.0, 1.0 );
					float threshold = 1.0 - localCov;

					if ( localCov > 0.005 && macroBase + 0.34 > threshold ) {

						vec2 pTop = uvTop * 600.0;
						float macroTop = 0.55 * noise( pTop, noiseLevel );
						pTop = nextOctave( pTop, evolve );
						macroTop = ( macroTop + 0.275 * noise( pTop, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

						if ( max( macroBase, macroTop ) + 0.24 > threshold ) {

							// Estimate smooth front-surface hit height to sample turret & billow detail once in 3D
							float baseHit = smoothstep( threshold - 0.12, threshold + 0.18, macroBase );
							float slopeDiff = macroTop - macroBase;
							float hPeak = clamp( 0.5 + 0.45 * slopeDiff / ( abs( slopeDiff ) + 0.12 ), 0.15, 0.82 );
							float hProbe = mix( hPeak, 0.18, baseHit * 0.80 );

							vec2 pHit = nextOctave( mix( pBase, pTop, hProbe ), evolve );
							float n3 = noise( pHit, noiseLevel + 2.0 * OCTAVE_LEVEL );
							pHit = nextOctave( pHit, evolve );
							float n4 = noise( pHit, noiseLevel + 3.0 * OCTAVE_LEVEL );

							// Feathery fractal wisps at fringes, transitioning to cauliflower billows on cumulus bodies
							float detailFade = smoothstep( 0.025, 0.24, direction.y );
							float micro = 0.0;
							float midMax = max( macroBase, macroTop ) + 0.12 * n3 + 0.06 * n4 * detailFade;

							if ( detailFade > 0.01 && midMax + 0.10 > threshold ) {

								pHit = nextOctave( pHit, evolve );
								float n5 = noise( pHit, noiseLevel + 4.0 * OCTAVE_LEVEL );
								vec2 ep = vec2( pHit.x * 0.8 + pHit.y * 0.6, pHit.y * 0.8 - pHit.x * 0.6 ) * 2.15 - evolve * 0.7;
								float n6 = noise( ep, noiseLevel + 4.0 * OCTAVE_LEVEL + 1.1043 ); // ep is scaled by 2.15, log2( 2.15 ) = 1.1043

								float wispy = 0.65 * n5 + 0.35 * n6;
								float billow = ( 0.66 * abs( n5 ) + 0.34 * abs( n6 ) - 0.46 ) * 1.45;
								float bodyMask = smoothstep( threshold - 0.01, threshold + 0.15, midMax );
								micro = mix( wispy * 0.09, billow * 0.16, bodyMask );

							}

							float sculpt = 0.12 * n3 + ( 0.06 * n4 + micro ) * detailFade;
							float fieldBase = clamp( macroBase + sculpt * mix( 0.90, 0.60, clamp( macroBase, 0.0, 1.0 ) ), 0.0, 1.0 );
							float fieldTop = clamp( macroTop + sculpt * mix( 1.20, 0.80, clamp( macroTop, 0.0, 1.0 ) ), 0.0, 1.0 );

							if ( max( fieldBase, fieldTop ) > threshold ) {

								float depthNorm = max( 0.18, 0.88 - threshold * 0.88 );
								float pathStretch = 1.0 / max( direction.y, 0.28 );
								float stepSigma = cloudDensity * ( 22.0 / 4.0 ) * mix( 1.0, pathStretch, 0.55 );

								float vis = 1.0;
								float densitySum = 0.0;
								float accumH = 0.0;
								float accumTower = 0.0;
								float accumField = 0.0;

								// Branchless 4-step slab integration (zero noise, sqrt, or exp inside loop)
								for ( int i = 0; i < 4; i ++ ) {

									float h = ( float( i ) + 0.5 ) * 0.25;
									float colNoise = mix( fieldBase, fieldTop, h );
									float colClamped = clamp( ( colNoise - threshold ) / depthNorm, 0.0, 1.0 );
									float towerHeight = ( 2.25 * colClamped ) / ( 1.0 + 1.25 * colClamped );

									float baseShape = smoothstep( 0.0, 0.13, h );
									float crownCap = smoothstep( 0.0, 0.32, towerHeight - h + 0.07 );
									float localDensity = colClamped * ( 0.45 + 0.75 * baseShape ) * crownCap;

									float x = localDensity * stepSigma;
									float stepTrans = 1.0 / ( 1.0 + x + 0.5 * x * x );
									float w = vis * ( 1.0 - stepTrans );
									accumH += w * h;
									accumTower += w * towerHeight;
									accumField += w * colNoise;
									vis *= stepTrans;
									densitySum += localDensity;

								}

								float horizonFade = smoothstep( 0.0, 0.015 + 0.03 * cloudElevation, direction.y );
								float alpha = ( 1.0 - exp( -densitySum * stepSigma ) ) * horizonFade;

								if ( alpha > 0.001 ) {

									float invW = 1.0 / max( 1.0 - vis, 1e-4 );
									float hEff = accumH * invW;
									float towerEff = accumTower * invW;
									float fieldEff = accumField * invW;

									// Project from 3D scattering point toward the sun for turret & belly self-shadowing
									vec2 uvHit = mix( uvBase, uvTop, hEff );
									float sunDist = mix( 0.95, 0.50, max( 0.0, vSunDirection.y ) ) * ( 1.15 - 0.50 * hEff );
									vec2 sunStep = vSunDirection.xz * ( ( sunDist / elevation ) * cloudScale );
									float sunRaw = cloudShadow( uvHit + sunStep, evolve, noiseLevel );
									float sunColDepth = clamp( ( sunRaw - threshold ) / depthNorm, 0.0, 1.0 );
									float sunTower = ( 2.25 * sunColDepth ) / ( 1.0 + 1.25 * sunColDepth );

									float sunRise = max( 0.0, vSunDirection.y ) * 0.26;
									float shadow3D = max( 0.0, sunTower - ( hEff + sunRise ) );
									float slopeShadow = max( 0.0, sunRaw - fieldEff );
									float overheadDepth = max( 0.0, towerEff - hEff );
									float densityExt = cloudDensity * ( 0.70 + 1.30 * cloudDensity );
									float tau = densityExt * ( shadow3D * 3.8 + slopeShadow * 6.0 + overheadDepth * mix( 0.8, 3.0, max( 0.0, vSunDirection.y ) ) + sunColDepth * 0.8 );

									// Dual-lobe Henyey-Greenstein phase + Beer-powder multiple scattering
									float fwdInv = inversesqrt( 1.5184 - 1.44 * cosTheta );
									float hgFwd = min( 0.4816 * fwdInv * fwdInv * fwdInv, 4.5 );
									float backInv = inversesqrt( 1.0625 + 0.5 * cosTheta );
									float hgBack = 0.9375 * backInv * backInv * backInv;
									float phase = mix( hgBack, hgFwd, 0.6 );

									float optDepth = densitySum * stepSigma;
									float powder = mix( 1.0 - 0.36 * exp( -optDepth * 1.3 ), 1.0, max( 0.0, cosTheta ) );
									// direct sunlight fades exponentially with depth; multiply scattered sunlight
									// fades with the slower two-stream law, which keeps thick clouds gray
									float scatter = exp( -tau ) * phase * powder
										+ 0.48 / ( 1.0 + 0.32 * tau ) * mix( 1.0, min( phase, 1.3 ), 0.28 );

									// Attenuate overhead sky ambient through column above hEff to shade flat cloud bases
									float dayFactor = max( smoothstep( -0.1, 0.02, vSunDirection.y ), 0.03 );
									vec3 sunColor = vSunE * vSunFex * mix( 0.011, 0.028, smoothstep( 0.0, 0.5, vSunDirection.y ) );
									vec3 ambientScat = ( vBetaR * ( THREE_OVER_SIXTEENPI * 1.5 ) + vBetaM * ONE_OVER_FOURPI ) / ( vBetaR + vBetaMExt );
									vec3 ambientBase = max( vec3( 0.0 ), vSunE * ambientScat * ( 1.0 - Fex ) );
									vec3 skyAmbientTop = ambientBase * sqrt( ambientBase ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

									float baseAlbedo = mix( 0.42, 0.20, cloudDensity );
									float skyAccess = exp( -overheadDepth * ( 0.65 + 1.65 * cloudDensity ) );
									float heightBounce = baseAlbedo + ( 1.08 - baseAlbedo ) * skyAccess * mix( 0.72, 1.0, hEff );
									vec3 cloudColor = ( skyAmbientTop * heightBounce + sunColor * scatter ) * dayFactor;

									// Composite through sub-cloud airlight while occluding solar disc and nightsky behind clouds
									float airFraction = mix( 0.35, 0.08, cloudElevation );
									float cloudOpticalDepth = dot( vBetaR * sR * airFraction + vBetaMExt * sM * min( 1.0, airFraction * 2.5 ), vec3( 0.2126, 0.7152, 0.0722 ) );
									float cloudTransmittance = exp( -cloudOpticalDepth );
									vec3 aerialCloud = mix( skyInscatter, cloudColor, cloudTransmittance );
									texColor = mix( texColor, aerialCloud, alpha );

								}

							}

						}

					}

				}

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function _h(e){let t=9.607*Math.PI/180,n=-20.6*Math.PI/180,r=(e+(105.996-105)/15+13.4/60-12)*Math.PI/12,i=Math.cos(t)*Math.sin(n)-Math.sin(t)*Math.cos(n)*Math.cos(r),a=Math.sin(t)*Math.sin(n)+Math.cos(t)*Math.cos(n)*Math.cos(r),o=-Math.cos(n)*Math.sin(r);return new K(o,a,-i).normalize()}var eg={sang:{label:`Buổi sáng`,hour:8.3,sun:0xffe2b8,sunI:4.3,hemi:.48,cov:.4,dens:.42,ray:1.4,mie:.0038,fog:0xd3d9da,fogD:45e-5,exp:.58,env:.92,water:0xa59c80},trua:{label:`Trưa nắng`,hour:13,sun:0xfff1dc,sunI:4.3,hemi:.5,cov:.42,dens:.5,ray:1.3,mie:.004,fog:0xc3d2de,fogD:42e-5,exp:.56,env:.85,water:0xa39a80},chieu:{label:`Chiều vàng`,hour:16,sun:0xffc68a,sunI:4.1,hemi:.4,cov:.46,dens:.45,ray:1.7,mie:.0042,fog:0xdcc4a4,fogD:5e-4,exp:.62,env:.95,water:0xa89a7c},am:{label:`Trời dịu`,hour:14.6,sun:0xfff3e4,sunI:2.1,hemi:.75,cov:.72,dens:.8,ray:1.5,mie:.006,fog:0xc9d0d4,fogD:55e-5,exp:.64,env:1.05,water:0xa59c84},toi:{label:`Buổi tối`,hour:18.05,trang:[.42,.78,.46],nenToi:1714764,sun:0xa9bfe8,sunI:1.15,hemi:1.5,hemiC:7308984,cov:.3,dens:.4,ray:2.2,mie:.004,fog:1844278,fogD:7e-4,exp:.95,env:.9,water:3817544}};function tg(e,t){let n=new hh;n.scale.setScalar(9e3),n.frustumCulled=!1,n.renderOrder=-10,e.add(n);let r=n.material.uniforms;r.uGain={value:.4},r.uHaze={value:new G},r.uToi={value:new G(0)},n.material.fragmentShader=n.material.fragmentShader.replace(`void main() {`,`uniform float uGain;uniform vec3 uHaze,uToi;
void main() {`).replace(/gl_FragColor = vec4\( ([^;]+), 1\.0 \);/,`vec3 cc = min( ( $1 ) * uGain, vec3( 4.0 ) ); float hz = exp( -max( direction.y, 0.0 ) * 8.5 ) * ( 1.0 - 0.7 * smoothstep( 0.55, 1.0, cosTheta ) ); cc = mix( cc, uHaze, hz * 0.82 ); cc += uToi * ( 1.25 - max( direction.y, 0.0 ) ); gl_FragColor = vec4( cc, 1.0 );`);let i=new pe(0xffffff,4);i.castShadow=!0,e.add(i,i.target),i.shadow.mapSize.set(4096,4096),i.shadow.bias=-25e-5,i.shadow.normalBias=.06,i.shadow.radius=2.2;let a=new on(0xbcd4ee,8221271,.5);e.add(a),e.fog=new I(0xffffff,5e-4);let o=new is(t),s,c={sky:n,sun:i,hemi:a,dir:new K(0,1,0),size:70};return c.setTime=l=>{let u=eg[l];c.t=u;let f=_h(u.hour);u.trang?c.dir.set(...u.trang).normalize():c.dir.copy(f),a.color.set(u.hemiC??0xbcd4ee),r.sunPosition.value.copy(f),r.rayleigh.value=u.ray,r.mieCoefficient.value=u.mie,r.mieDirectionalG.value=.78,r.cloudCoverage.value=u.cov,r.cloudDensity.value=u.dens,r.cloudElevation.value=.55,r.cloudScale.value=2e-4,r.cloudSpeed.value=12e-6,r.uToi.value.set(u.nenToi??0),r.uHaze.value.set(u.fog).multiplyScalar(1.05),i.color.set(u.sun),i.intensity=u.sunI,a.intensity=u.hemi,e.fog.color.set(u.fog),e.fog.density=u.fogD,t.toneMappingExposure=u.exp,r.showSunDisc.value=0;let p=new _e,m=n.parent;p.add(n);let h=new J(new d(4e3,24).rotateX(-Math.PI/2),new fe({color:new G(u.fog).multiplyScalar(.42)}));h.position.y=-40,p.add(h),s?.dispose(),s=o.fromScene(p,0,1,2e4),e.environment=s.texture,e.environmentIntensity=u.env,m.add(n),r.showSunDisc.value=1,h.geometry.dispose(),h.material.dispose()},c.follow=(e,t=c.size)=>{let n=i.shadow.camera;n.right!==t&&(n.left=-t,n.right=t,n.top=t,n.bottom=-t,n.near=1,n.far=420,n.updateProjectionMatrix());let r=t*2/i.shadow.mapSize.x*4;i.target.position.set(Math.round(e.x/r)*r,0,Math.round(e.z/r)*r),i.position.copy(i.target.position).addScaledVector(c.dir,200)},c.update=(e,t)=>{r.time.value=e,n.position.copy(t.position)},c.bo=()=>{s?.dispose(),o.dispose(),i.shadow.map?.dispose(),i.shadow.map=null,n.geometry.dispose(),n.material.dispose()},c}function ng(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new le;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=rg(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=rg(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function rg(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?nt:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ei(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var ig=class{constructor(e,t,n,r,i,a={}){this.n=t,this.m=n,this.attrs=r,this.cnt=i.map(()=>0),this.keep=a.keep??60,this.r=a.r??4,this.x=new Float32Array(t),this.z=new Float32Array(t);for(let e=0;e<t;e++)this.x[e]=n[e*16+12],this.z[e]=n[e*16+14];this.buf=i.map((e,n)=>{let i=a.cap?.[n]?Math.min(t,a.cap[n]):t,o={cap:i,m:new gn(new Float32Array(i*16),16).setUsage(tt),a:{}};for(let e in r)o.a[e]=new gn(new Float32Array(i*r[e].size),r[e].size).setUsage(tt);return o}),this.mesh=i.map((t,n)=>t.map(t=>{let i=new cr;i.index=t.geo.index;for(let e in t.geo.attributes)i.setAttribute(e,t.geo.attributes[e]);let a=this.buf[n],o=new pt(i,t.mat,1);o.instanceMatrix=a.m;for(let e in r)e===`instanceColor`?t.tint!==!1&&(o.instanceColor=a.a[e]):i.setAttribute(e,a.a[e]);return t.depth&&(o.customDepthMaterial=t.depth),o.castShadow=!!t.cast,o.receiveShadow=t.recv!==!1,o.frustumCulled=!1,o.count=0,e.add(o),o}))}bo(){this.mesh.forEach(e=>e.forEach(e=>{let t=e.geometry;for(let e in t.attributes)this.attrs[e]||t.deleteAttribute(e);t.index=null,t.dispose(),e.parent?.remove(e),e.dispose()}))}update(e,t,n,r,i,a){let o=this.cnt,s=o.length,c=this.keep*this.keep;o.fill(0);for(let l=0;l<this.n;l++){let u=this.x[l]-e,d=this.z[l]-t,f=u*u+d*d,p=0;for(;p<s&&f>i[p]*i[p];)p++;if(p===s)continue;if(f>c){let e=u*n+d*r+this.r*2;if(e<0||e*e<a*a*f)continue}let m=this.buf[p];for(;o[p]>=m.cap&&p<s-1;)m=this.buf[++p];if(o[p]>=m.cap)continue;let h=o[p]++;for(let e=0,t=l*16,n=h*16,r=this.m,i=m.m.array;e<16;e++)i[n+e]=r[t+e];for(let e in this.attrs){let t=this.attrs[e],n=m.a[e].array,r=t.size;for(let e=0;e<r;e++)n[h*r+e]=t.array[l*r+e]}}this.buf.forEach((e,t)=>{for(let n of[e.m,...Object.values(e.a)])n.clearUpdateRanges(),n.addUpdateRange(0,o[t]*n.itemSize),n.needsUpdate=!0;for(let e of this.mesh[t])e.count=o[t],e.visible=o[t]>0})}};function ag(e){let t=e===`tan`?2:1,[n,r]=hn(512*t,512*t),i=U(e.length*13+5);if(r.scale(t,t),e===`palm`){for(let e=0;e<74;e++){let t=e/73,n=14+t*484,a=200*Math.sin(Math.PI*(t*.86+.1))**.7+14;for(let e of[-1,1]){let t=r.createLinearGradient(n,256,n+60,256+e*a);t.addColorStop(0,`#5d7230`),t.addColorStop(1,`rgb(${52+i()*30|0},${78+i()*28|0},28)`),r.fillStyle=t,r.beginPath(),r.moveTo(n-4,256),r.quadraticCurveTo(n+30,256+e*a*.5,n+74,256+e*a),r.quadraticCurveTo(n+40,256+e*a*.45,n+5,256),r.fill()}}r.strokeStyle=`#a99c58`,r.lineWidth=7,r.beginPath(),r.moveTo(0,256),r.lineTo(506,256),r.stroke()}else if(e===`banana`){r.fillStyle=`#5f7f2e`,r.beginPath(),r.moveTo(0,256),r.bezierCurveTo(90,110,380,120,508,256),r.bezierCurveTo(380,392,90,402,0,256),r.fill(),r.strokeStyle=`rgba(56,84,24,.5)`;for(let e=20;e<500;e+=11)for(let t of[-1,1])r.lineWidth=1+i()*2,r.beginPath(),r.moveTo(e,256),r.lineTo(e+26,256+t*150),r.stroke();r.globalCompositeOperation=`destination-out`;for(let e=0;e<26;e++){let e=40+i()*420,t=i()<.5?-1:1;r.beginPath(),r.moveTo(e,256+t*(30+i()*50)),r.lineTo(e+24,256+t*170),r.lineTo(e+34+i()*8,256+t*170),r.fill()}r.globalCompositeOperation=`source-over`,r.strokeStyle=`#97a45c`,r.lineWidth=8,r.beginPath(),r.moveTo(0,256),r.lineTo(500,256),r.stroke()}else if(e===`quat`){for(let e=0;e<34;e++){let t=-Math.PI*.5+(e/33-.5)*4.9,n=236-Math.abs(e/33-.5)*60+i()*14,a=.078,o=r.createRadialGradient(256,256,10,256,256,n);o.addColorStop(0,`#6f7d3a`),o.addColorStop(1,`rgb(${70+i()*30|0},${98+i()*26|0},${44+i()*14|0})`),r.fillStyle=o,r.beginPath(),r.moveTo(256,256),r.lineTo(256+Math.cos(t-a)*n*.74,256+Math.sin(t-a)*n*.74),r.lineTo(256+Math.cos(t)*n,256+Math.sin(t)*n),r.lineTo(256+Math.cos(t+a)*n*.74,256+Math.sin(t+a)*n*.74),r.fill(),r.strokeStyle=`rgba(196,200,130,.55)`,r.lineWidth=2,r.beginPath(),r.moveTo(256,256),r.lineTo(256+Math.cos(t)*n*.9,256+Math.sin(t)*n*.9),r.stroke()}r.strokeStyle=`#8d9150`,r.lineWidth=15,r.beginPath(),r.moveTo(256,256),r.lineTo(256,512),r.stroke()}else if(e===`su`)for(let e=0;e<5;e++){let t=256+Math.cos(e*1.26)*118*!!e,n=256+Math.sin(e*1.26)*118*!!e;for(let e=0;e<10;e++){let a=e*.63+i()*.3,o=74+i()*34,s=i();r.save(),r.translate(t,n),r.rotate(a),r.fillStyle=`rgb(${50+s*34|0},${74+s*32|0},${34+s*12|0})`,r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(o*.6,-o*.3,o*1.25,0),r.quadraticCurveTo(o*.6,o*.3,0,0),r.fill(),r.strokeStyle=`rgba(168,180,120,.4)`,r.lineWidth=2,r.beginPath(),r.moveTo(0,0),r.lineTo(o*1.15,0),r.stroke(),r.restore()}for(let e=0;e<4;e++){let e=t+(i()-.5)*60,a=n+(i()-.5)*60;for(let t=0;t<5;t++)r.fillStyle=`#fbf6e6`,r.beginPath(),r.ellipse(e+Math.cos(t*1.257)*11,a+Math.sin(t*1.257)*11,12,7,t*1.257,0,7),r.fill();r.fillStyle=`#f2c23e`,r.beginPath(),r.arc(e,a,7,0,7),r.fill()}}else if(e===`tan`){r.lineCap=`round`;let e=[],t=(n,a,o,s,c,l)=>{for(let u=0;u<s;u++){let d=n+Math.cos(o)*c,f=a+Math.sin(o)*c;r.strokeStyle=`#4a3b26`,r.lineWidth=l*(1-u/s*.7),r.beginPath(),r.moveTo(n,a),r.lineTo(d,f),r.stroke();for(let t of[-1,1])e.push([d,f,o+t*(.75+i()*.5)]);l>3&&u>0&&i()<.75&&t(d,f,o+(i()<.5?-1:1)*(.6+i()*.5),4+i()*3|0,c*.82,l*.5),n=d,a=f,o+=(i()-.5)*.45}e.push([n,a,o])};for(let e=0;e<9;e++)t(256+(i()-.5)*90,256+(i()-.5)*90,e*.7+i()*.5,8,21,4);for(let[t,n,a]of e.sort(()=>i()-.5)){let e=15+i()*10,o=i();r.save(),r.translate(t,n),r.rotate(a);let s=r.createLinearGradient(0,0,e*1.6,0);s.addColorStop(0,`rgb(${52+o*40|0},${76+o*42|0},${28+o*14|0})`),s.addColorStop(1,`rgb(${74+o*62|0},${102+o*50|0},${36+o*20|0})`),r.fillStyle=s,r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(e*.6,-e*.52,e*1.7,0),r.quadraticCurveTo(e*.6,e*.52,0,0),r.fill(),r.restore()}}else{r.lineCap=`round`;let e=[];for(let t=0;t<7;t++){let n=256+(i()-.5)*120,a=256+(i()-.5)*120,o=t*.9+i()*.7,s=5+i()*3|0;for(let t=0;t<s;t++){let c=n+Math.cos(o)*34,l=a+Math.sin(o)*34;r.strokeStyle=`#4d3f28`,r.lineWidth=5-t*.5,r.beginPath(),r.moveTo(n,a),r.lineTo(c,l),r.stroke(),e.push([c,l,o+.9+i()*.4],[c,l,o-.9-i()*.4]),t===s-1&&e.push([c,l,o]),n=c,a=l,o+=(i()-.5)*.7}}for(let[t,n,a]of e){let e=40+i()*24,o=i();r.save(),r.translate(t,n),r.rotate(a);let s=r.createLinearGradient(0,0,e*1.5,0);s.addColorStop(0,`rgb(${58+o*50|0},${84+o*48|0},${26+o*16|0})`),s.addColorStop(1,`rgb(${84+o*74|0},${112+o*58|0},${34+o*22|0})`),r.fillStyle=s,r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(e*.55,-e*.42,e*1.5,0),r.quadraticCurveTo(e*.55,e*.42,0,0),r.fill(),r.strokeStyle=`rgba(200,212,130,.4)`,r.lineWidth=2,r.beginPath(),r.moveTo(0,0),r.lineTo(e*1.35,0),r.stroke(),r.restore()}}let a=r.getImageData(0,0,512*t,512*t),o=a.data,s=0,c=0,l=0,u=0;for(let e=0;e<o.length;e+=4)o[e+3]>200&&(s+=o[e],c+=o[e+1],l+=o[e+2],u++);for(let e=0;e<o.length;e+=4)o[e+3]<8&&(o[e]=s/u,o[e+1]=c/u,o[e+2]=l/u,o[e+3]=1);r.putImageData(a,0,0);let d=or(n,{rep:!1,aniso:4});return d.premultiplyAlpha=!1,d}var og=(e,t,n,r=0)=>{let i=new ce(e,t,r?5:1,r?2:1);if(r){let t=i.attributes.position;for(let n=0;n<t.count;n++){let i=t.getX(n)/e+.5;t.setZ(n,-r*i*i-Math.abs(t.getY(n))*.22)}}return i.applyMatrix4(n),i},sg=(e,t,n=.35,r=0)=>{let i=e.attributes.position,a=e.attributes.normal,o=new K,s=new Float32Array(i.count*3),c=new K;for(let e=0;e<i.count;e++){if(e%4==0){let t=Math.sin(e*12.9898)*43758.5453,n=Math.sin(e*78.233)*12543.31;c.set(t-Math.floor(t)-.5,n-Math.floor(n)-.5,t*7%1-.5).multiplyScalar(.9)}o.fromBufferAttribute(i,e).sub(t);let l=r?Math.min(1,(o.length()/r)**1.6*.72+.28+Math.max(0,o.y/r)*.22):1;s.fill(l,e*3,e*3+3),o.normalize().add(c),o.y+=n,o.normalize(),a.setXYZ(e,o.x,o.y,o.z)}e.setAttribute(`color`,new ei(s,3))},cg=(e,t,n,r=7)=>{let i=new ur(new h(e),7,1,r),a=i.attributes.position,o=i.attributes.uv,s=new h(e),c=new K,l=new K;for(let e=0;e<a.count;e++){let r=o.getX(e);s.getPointAt(Math.min(1,r),l),c.fromBufferAttribute(a,e).sub(l).multiplyScalar(t+(n-t)*r).add(l),a.setXYZ(e,c.x,c.y,c.z),o.setXY(e,o.getY(e)*2,r*6)}return i};function lg(e,t,n=8.5,r=3.1,i=.42){let a=U(e),o=[],s=[cg([new K(0,-.3,0),new K(.1,n*.25,.05),new K(-.08,n*.5,.1),new K(.05,n*.82,0)],.19,.05,t?5:8)],c=new K(0,n*.68,0),l=new u,d=new et,f=new K(1,1,1),p=[];for(let e=0;e<15;e++){let o=e*2.4+a(),c=i+(1-i)*(e+.5)/15,l=r*Math.sin(Math.PI*Math.min(1,(c-i)/(1-i)*.82+.16))**.7*(.55+a()*.5),u=new K(Math.cos(o)*l,c*n,Math.sin(o)*l);p.push(u),t||s.push(cg([new K(0,u.y*.72,0),u.clone().multiplyScalar(.6).setY(u.y*.88),u],.07,.02,4))}let m=[20,8,3][t],h=[1.7,2.6,3.9][t];for(let e of p)for(let t=0;t<m;t++){let t=new K(a()-.5,a()-.5,a()-.5).normalize().multiplyScalar(1.15*Math.cbrt(a())),n=h*(.75+a()*.5);d.setFromEuler(new b(a()*6.3,a()*6.3,a()*6.3)),o.push(og(n,n,l.compose(e.clone().add(t),d,f)))}let g=ng(o);return sg(g,c,.35,r*1.25),[g,ng(s)]}function ug(e,t){let n=U(e),r=9.5+n()*2,i=1.3*(n()-.3),a=new K(i,r,.3),o=cg([new K(0,-.3,0),new K(i*.15,r*.35,.1),new K(i*.55,r*.7,.2),a],.2,.11,t?5:8),s=[],c=[22,14,9][t];for(let e=0;e<c;e++){let t=e*2.399,r=.95-e/c*1.55,i=3.9+n(),o=new u().makeRotationY(t).multiply(new u().makeRotationZ(r)).multiply(new u().makeTranslation(i/2,0,0)).multiply(new u().makeRotationX(-Math.PI/2));o.premultiply(new u().makeTranslation(a.x,a.y,a.z)),s.push(og(i,1.7,o,1.7))}let l=ng(s);return sg(l,a.clone().add(new K(0,-2,0)),.5),[l,o]}function dg(e,t){let n=U(e),r=[],i=[];for(let e=0;e<3;e++){let a=new K((n()-.5)*1.8,0,(n()-.5)*1.8),o=1.6+n()*1.3;i.push(cg([a.clone().setY(-.2),a.clone().setY(o*.5),a.clone().setY(o*.8),a.clone().setY(o)],.15,.08,5));for(let i=0;i<[8,6,4][t];i++){let t=2+n()*.8,s=new u().makeRotationY(i*2.4+e).multiply(new u().makeRotationZ(1.15-i*.11)).multiply(new u().makeTranslation(t/2,0,0)).multiply(new u().makeRotationX(-Math.PI/2));s.premultiply(new u().makeTranslation(a.x,o,a.z)),r.push(og(t,1,s,1))}}let a=ng(r);return sg(a,new K(0,.8,0),.5),[a,ng(i)]}function fg(e,t){let n=U(e),r=[],i=new et,a=new K(1,1,1),o=[26,12,5][t];for(let e=0;e<o;e++){let e=[1.1,1.5,2.2][t];i.setFromEuler(new b(n()*6.3,n()*6.3,n()*6.3)),r.push(og(e,e,new u().compose(new K((n()-.5)*2.4,.35+n()*.9,(n()-.5)*2.4),i,a)))}let s=ng(r);return sg(s,new K(0,-.4,0)),[s,null]}function pg(e,t,{H:n,R:r,base:i,r0:a,nc:o=18,sz:s=2.2,cl:c=1.5,up:l=.35,det:d=1}){let f=U(e),p=[],m=[cg([new K(0,-.4,0),new K(.12,n*.3,.06),new K(-.1,n*.58,.12),new K(.05,n*.88,0)],a,a*.22,t?6:10)],h=new K(0,n*(i+(1-i)*.42),0),g=new u,_=new et,v=new K(1,1,1),y=[];for(let e=0;e<o;e++){let s=e*2.4+f(),c=(e+.5)/o,l=i+(1-i)*c,u=r*Math.sin(Math.PI*Math.min(1,c*.84+.14))**.6*(.6+f()*.45),d=new K(Math.cos(s)*u,l*n,Math.sin(s)*u);y.push(d),t<2&&(!t||e%3==0)&&m.push(cg([new K(0,Math.max(n*i*.7,d.y-u*.75),0),d.clone().multiplyScalar(.55).setY(d.y-u*.28),d],a*.34,a*.07,5))}let x=[17,7,3][t],S=s*[1,1.5,2.25][t];for(let e of y)for(let t=0;t<x;t++){let t=new K(f()-.5,(f()-.5)*.8,f()-.5).normalize().multiplyScalar(c*Math.cbrt(f())),n=S*(.75+f()*.5);_.setFromEuler(new b(f()*6.3,f()*6.3,f()*6.3)),p.push(og(n,n,g.compose(e.clone().add(t),_,v)))}let C=ng(p);return sg(C,h,l,r*1.25),[C,ng(m)]}function mg(e,t){let n=U(e),r=11+n()*4,i=new K(.25,r,.1),a=cg([new K(0,-.3,0),new K(.05,r*.3,0),new K(.18,r*.7,.06),i],.34,.22,t?6:10),o=[],s=[30,20,12][t],c=[2.5,2.7,3.2][t];for(let e=0;e<s;e++){let t=1.35-e/s*2.35,r=new u().makeTranslation(i.x,i.y,i.z).multiply(new u().makeRotationY(e*2.399)).multiply(new u().makeRotationZ(t-Math.PI/2)).multiply(new u().makeTranslation(0,c*.52,0)).multiply(new u().makeRotationY((n()-.5)*1.6));o.push(og(c,c,r,.25))}let l=ng(o);return sg(l,i.clone(),.4,2.6),[l,a]}var hg;function gg(){let e=e_();if(hg)return e;hg=1;let t=e.mk(`quat`),n=e.mk(`su`),r=e.mk(`tan`),i=(t,n)=>e.types.push({mat:t,lods:[0,1,2].map(e=>n(e))});return i(t,e=>mg(4,e)),i(r,e=>pg(31,e,{H:21,R:4.3,base:.42,r0:.4,nc:22,sz:2.3,cl:1.7})),i(r,e=>pg(47,e,{H:13,R:6.6,base:.32,r0:.72,nc:28,sz:2.4,cl:1.9})),i(n,e=>pg(53,e,{H:4.6,R:2.1,base:.42,r0:.15,nc:12,sz:1.35,cl:.55})),i(r,e=>pg(61,e,{H:15,R:3.1,base:.4,r0:.27,nc:17,sz:2,cl:1.4})),i(r,e=>lg(3,e)),i(r,e=>lg(9,e,11,4)),i(r,e=>lg(21,e,5.4,2.2,.3)),e}var _g;function e_(){if(_g)return _g;let e=dr(256,8,5,31,.6),[t]=_n(256,e,(e,t)=>{let n=84+e*78-(t%32<3?18:0);return[n,n*.86,n*.7]}),n=new dn({map:or(t),normalMap:mt(e,256,6),roughness:1}),r={value:0},i=e=>{let t=ag(e),n=new dn({map:t,alphaTest:.36,side:2,roughness:.72,vertexColors:!0}),i=e=>{e.uniforms.uT=r,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT;`).replace(`#include <begin_vertex>`,`vec3 transformed=position;{float q=uT*1.3+instanceMatrix[3].x*.4+instanceMatrix[3].z*.3;float k=max(0.,position.y-1.)*.011;transformed.x+=(sin(q)+sin(q*2.3+position.y)*.5)*k;transformed.z+=cos(q*1.1+position.x)*k*.8;transformed+=normal*sin(uT*4.+position.x*3.+position.z*5.)*.018;}`)};n.onBeforeCompile=e=>{i(e),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS>0
      {vec3 L=directionalLights[0].direction;float b=pow(max(dot(normalize(-vViewPosition),L),0.),3.);reflectedLight.directDiffuse+=directionalLights[0].color*diffuseColor.rgb*vec3(1.1,1.15,.5)*(b*.24+.03);}
      #endif`)};let a=new v({depthPacking:nr,map:t,alphaTest:.42,side:2});return a.onBeforeCompile=i,[n,a]},a={leaf:i(`leaf`),palm:i(`palm`),banana:i(`banana`)},o=[],s=(e,t)=>o.push({mat:a[e],lods:[0,1,2].map(e=>t(e))});return s(`leaf`,e=>lg(1,e)),s(`leaf`,e=>lg(8,e,11,3.9,.38)),s(`leaf`,e=>lg(22,e,6.5,2.5,.34)),s(`palm`,e=>ug(3,e)),s(`palm`,e=>ug(12,e)),s(`banana`,e=>dg(5,e)),s(`leaf`,e=>fg(7,e)),_g={types:o,bark:n,time:r,mk:i}}function t_(e,t=1){let{types:n,bark:r,time:i}=e_(),a=[],o=U(404),s=(e,t)=>{for(let n of rh.buildings)if(Math.abs(n[0]-e)<22&&Math.abs(n[1]-t)<22){let r=Math.cos(n[4]),i=Math.sin(n[4]),a=(e-n[0])*r+(t-n[1])*i,o=-(e-n[0])*i+(t-n[1])*r;if(Math.abs(a)<n[2]/2+1&&Math.abs(o)<n[3]/2+1)return!0}return!1};for(let e of[-1,1])for(let t=rh.x0+5;t<rh.x1;t+=9+o()*2){if(!dh(e,t)||e<0&&Math.abs(t-2)<66||o()<.1)continue;let n=(e<0?oh(t):sh(t))+e*5.4;a.push([t,th,n,o()<.72?0:2,.74+o()*.42,o()*6.3])}let c=rh.cover;for(let e=0;e<c.H;e++)for(let n=0;n<c.W;n++){let r=c.d[e*c.W+n];if(r!==`1`&&r!==`5`&&r!==`3`)continue;let i=c.x0+(n+o())*c.dx,l=c.z0+(e+o())*c.dz,u=l<0?oh(i)-l:l-sh(i);if(u<(l>0||uh(i)?17:10)||u>520||l<0&&Math.abs(i-2)<62&&u<60)continue;let d=(r===`1`?.95:r===`5`?.13:.07)*t*(u>220?.5:1);if(o()>d||s(i,l))continue;let f=o(),p=f<.3?1:f<.46?0:f<.72?3+ +(o()<.5):f<.88?5:6;a.push([i,nh-.05,l,p,.72+o()*.6,o()*6.3])}for(let e=1400;e<rh.x1;e+=2.4)a.push([e+o()*2,.7+o(),oh(e)-3-o()*5,o()<.7?6:5,.8+o()*.7,o()*6.3]);let l=new mn,d=[];e.add(l);let f=new K(0,1,0),p=new u,m=new et;return n.forEach((e,t)=>{let n=a.filter(e=>e[3]===t),i=new Float32Array(n.length*16),o=new Float32Array(n.length*3);n.length&&(n.forEach((e,t)=>{p.compose(new K(e[0],e[1],e[2]),m.setFromAxisAngle(f,e[5]),new K(e[4],e[4],e[4])).toArray(i,t*16);let n=Math.sin(e[0]*12.9+e[2]*78.2)*.5+.5;o.set([.8+n*.36,.84+n*.26,.74+n*.2],t*3)}),d.push(new ig(l,n.length,i,{instanceColor:{size:3,array:o}},e.lods.map((n,i)=>n.map((n,a)=>n&&!(a&&i===2&&t!==3&&t!==4)?{geo:n,mat:a?r:e.mat[0],depth:a?null:e.mat[1],cast:i<2,tint:!a}:null).filter(Boolean)),{keep:75,r:6})))}),{group:l,count:a.length,pools:d,setTime(e){i.value=e}}}var n_=[{ten:`Lướt sóng`,con:`Naga`,mau:`#5fe6d2`,ngan:`Ghe trượt dài, gần như không mất trớn`,noi:`Trong 5 giây ghe trượt dài, gần như không mất trớn. Tung ngay sau một cú thả vàng là lợi nhất.`,net:[`M22 95C46 97 68 90 68 74C68 58 34 60 34 40C34 25 46 17 58 17C72 17 84 25 91 37C83 39 77 39 71 37C75 42 80 45 86 47C76 53 62 52 55 44`,`M46 20C38 15 38 7 31 2C44 3 51 8 54 17M58 17C56 9 61 5 62 0C70 6 71 13 69 19M34 42C25 40 23 33 16 31C22 24 31 25 36 30M37 55C28 57 24 52 17 53C22 45 28 43 34 46`,`M66 27.5a2.6 2.6 0 1 0 .1 0M91 37C95 40 98 39 99 35M48 74C53 78 58 78 63 75M40 85C46 88 52 88 57 86`]},{ten:`Chồm tới`,con:`Cọp`,mau:`#ffa040`,ngan:`4 cú thả kế tiếp mạnh gấp đôi`,noi:`Bốn cú thả trúng kế tiếp mạnh gấp đôi. Hợp khi bạn đang thả đều tay.`,net:[`M50 14C38 14 31 17 26 22C20 15 11 15 9 22C7 30 12 36 17 38C13 46 13 56 17 64C22 77 35 88 50 90C65 88 78 77 83 64C87 56 87 46 83 38C88 36 93 30 91 22C89 15 80 15 74 22C69 17 62 14 50 14Z`,`M50 14V28M41 16L44 27M59 16L56 27M16 48L28 51M18 60L29 60M84 48L72 51M82 60L71 60M43 58H57L50 65ZM50 65V72M50 72C46 78 39 78 35 73M50 72C54 78 61 78 65 73`,`M29 41C33 37 39 38 42 43C37 46 32 45 29 41ZM71 41C67 37 61 38 58 43C63 46 68 45 71 41ZM42 76L43.5 82M58 76L56.5 82`]},{ten:`Vững như voi`,con:`Voi`,mau:`#7db4ff`,ngan:`Vùng vàng rộng ra, giữ lố không chao`,noi:`Trong 8 giây vùng vàng rộng gần gấp đôi, lỡ giữ lố ghe cũng không chao.`,net:[`M35 22C27 12 10 13 6 28C2 45 12 62 26 62C29 62 32 60 33 57M65 22C73 12 90 13 94 28C98 45 88 62 74 62C71 62 68 60 67 57`,`M35 22C40 15 60 15 65 22C70 31 70 46 66 58C62 64 61 70 61 77C61 87 65 93 73 91C70 98 58 99 52 92C46 85 47 74 44 68C40 64 37 62 34 58C30 46 30 31 35 22Z`,`M39 40a2.4 2.4 0 1 0 .1 0M61 40a2.4 2.4 0 1 0 .1 0M34 60C29 68 24 72 18 73C24 79 34 76 41 66M66 60C70 67 75 71 81 72C77 77 69 76 63 69M46 60H55M46.5 68H57M48 77H60M44 23C48 26 52 26 56 23`]},{ten:`Phi nước đại`,con:`Ngựa`,mau:`#c9a2ff`,ngan:`Bơi nhanh hơn, cần câu cong nhanh hơn`,noi:`Trong 7 giây cả ghe bơi nhanh hơn, cần câu cũng cong nhanh hơn nên thả được nhiều cú hơn.`,net:[`M46 16C40 11 40 5 42 0C48 3 52 7 54 13C64 17 72 25 77 36L92 57C95 63 91 70 84 71C77 72 73 68 68 65C61 63 55 62 50 57C52 70 60 80 60 97H14C14 70 16 34 46 16Z`,`M46 16C34 14 24 19 17 28C24 27 28 28 31 30C21 34 13 42 9 54C16 50 21 50 25 51C16 59 11 68 9 80C14 76 17 75 20 75`,`M63 33a2.6 2.6 0 1 0 .1 0M84 59a1.6 1.6 0 1 0 .1 0M78 70C80 66 84 65 88 66M50 57C46 52 45 46 47 40`]},{ten:`Sải cánh`,con:`Krud, chim`,mau:`#ff7d66`,ngan:`Bay vút lên, càng thua xa bay càng lâu`,noi:`Ghe lao vút tới ngay. Đang thua càng xa thì bay càng lâu, dùng để lật ngược thế.`,net:[`M50 30C44 30 40 26 40 20C40 13 45 9 51 9C57 9 61 12 63 17L73 21L62 25C60 28 56 30 50 30ZM44 10L40 2L49 7L52 0L55 8L62 4L60 12`,`M42 33C35 19 21 9 1 7C2 15 6 21 12 25C7 26 4 28 2 31C7 37 12 40 18 40C14 43 12 46 11 50C18 53 25 52 30 49C29 54 29 58 31 63C38 60 43 54 45 47M58 33C65 19 79 9 99 7C98 15 94 21 88 25C93 26 96 28 98 31C93 37 88 40 82 40C86 43 88 46 89 50C82 53 75 52 70 49C71 54 71 58 69 63C62 60 57 54 55 47`,`M42 29C39 42 40 58 50 68C60 58 61 42 58 29M50 68L37 92L45 88L50 98L55 88L63 92ZM45 40H55M44.5 48H55.5M46.5 56H53.5M52 17a1.8 1.8 0 1 0 .1 0`]}],r_=e=>`<svg viewBox="-3 -3 106 106" fill="none" stroke="currentColor" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n_[e].net.map((t,n)=>`<path d="${t}"${n||!e?``:` fill="currentColor" fill-opacity=".2"`}/>`).join(``)}</svg>`,i_={champa:[1,`cọp`],"day-ta-suos":[1,`hổ vằn`],"pres-buone-pres-phek":[4,`chim`],"wath-pich":[4,`chim đại bàng`],"po-thi-thlang":[3,`ngựa trắng`],"om-pu-year":[0,`thần mình khỉ, đuôi cá`],"tum-pok-sok":[0,`thần mình khỉ, đuôi cá`],"pong-tuk-chas":[0,`chùm bông lúa`]},a_=e=>i_[e]?.[1]||``,o_=e=>i_[e]?.[0]??0,s_=[];function c_(e){if(s_[e])return s_[e];let[t,n]=hn(512,512),r=n_[e];n.translate(66,66),n.scale(3.8,3.8),n.lineCap=n.lineJoin=`round`,r.net.forEach((t,i)=>{let a=new Path2D(t);!i&&e&&(n.globalAlpha=.3,n.fillStyle=r.mau,n.fill(a),n.globalAlpha=1),n.shadowColor=r.mau,n.strokeStyle=r.mau,n.lineWidth=7.5,n.shadowBlur=40,n.stroke(a),n.stroke(a)}),n.shadowBlur=0,n.strokeStyle=`#0d1d20`,n.globalAlpha=.55,n.lineWidth=6.6,r.net.forEach(e=>n.stroke(new Path2D(e))),n.globalAlpha=1,n.strokeStyle=r.mau,n.lineWidth=5,r.net.forEach(e=>n.stroke(new Path2D(e))),n.strokeStyle=`#fff`,n.lineWidth=2,r.net.forEach(e=>n.stroke(new Path2D(e)));let i=s_[e]=new gr(t);return i.colorSpace=oi,i.anisotropy=4,i}var l_,u_=()=>{if(l_)return l_;let[e,t]=hn(256,256),n=t.createRadialGradient(128,128,60,128,128,126);return n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.72,`rgba(255,255,255,.12)`),n.addColorStop(.9,`rgba(255,255,255,.95)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,256,256),l_=new gr(e)},d_=class{constructor(e,t){this.g=new mn,e.add(this.g);let n=new Float32Array(1008),r=new Float32Array(672),i=new Float32Array(1344),a=[],o=U(91+t);for(let e=0;e<84;e++){let t=(e%2?1:-1)*(1.05+o()*o()*3.4),s=o()<.72?.07+o()*.12:.4+o()*1.5,c=[o(),.55+o()*.7,o(),o()];for(let a=0;a<4;a++)n.set([t,s,0],(e*4+a)*3),r.set([a%2?1:-1,+(a>1)],(e*4+a)*2),i.set(c,(e*4+a)*4);let l=e*4;a.push(l,l+2,l+1,l+1,l+2,l+3)}let s=new le;s.setAttribute(`position`,new ei(n,3)),s.setAttribute(`goc`,new ei(r,2)),s.setAttribute(`sd`,new ei(i,4)),s.setIndex(a),this.u={t:{value:0},a:{value:0},col:{value:new G(`#ffd23e`)}},this.vet=new J(s,new C({uniforms:this.u,transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec2 goc;attribute vec4 sd;uniform float t,a;varying float k;varying vec2 g;void main(){float f=fract(t*sd.y+sd.x),d=1.6+sd.w*3.4;vec3 p=position;p.z=17.-f*38.-goc.y*d;p.x+=goc.x*(.035+sd.z*.05);p.y+=abs(goc.x)*.0;k=a*smoothstep(0.,.1,f)*smoothstep(1.,.6,f);g=goc;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`uniform vec3 col;varying float k;varying vec2 g;void main(){float s=(1.-abs(g.x))*(1.-g.y);gl_FragColor=vec4(mix(col,vec3(1.),smoothstep(.45,1.,s)),clamp(s*2.2,0.,1.)*min(1.,k*1.3));if(gl_FragColor.a<.01)discard;}`})),this.vet.frustumCulled=!1,this.vet.renderOrder=6,this.vet.visible=!1,this.g.add(this.vet),this.con=new rt(new ot({transparent:!0,depthWrite:!1,depthTest:!1,opacity:0,fog:!1,toneMapped:!1})),this.con.renderOrder=7,this.con.visible=!1,this.g.add(this.con),this.song=new J(new ce(1,1).rotateX(-Math.PI/2),new fe({map:u_(),transparent:!0,depthWrite:!1,opacity:0,fog:!1,toneMapped:!1})),this.song.position.y=.06,this.song.renderOrder=4,this.song.visible=!1,this.g.add(this.song),this.kt=9,this.vt=9,this.a=0,this.l=-1}ky(e){this.l=e,this.kt=0,this.vt=0,this.con.material.map=c_(e),this.con.material.needsUpdate=!0,this.u.col.value.set(n_[e].mau),this.song.material.color.set(n_[e].mau),this.a=1}bay(){this.vt=0,this.l<0&&(this.u.col.value.set(`#ffcf4a`),this.song.material.color.set(`#ffcf4a`)),this.a=Math.max(this.a,.9)}loe(e){this.a=Math.max(this.a,e),this.l<0&&this.u.col.value.set(`#ffcf4a`)}update(e,t){let n=this.l;this.l>=0&&!t&&this.kt>1.7&&(this.l=-1),this.a+=((this.l>=0&&t?.75:0)-this.a)*(1-Math.exp(-(t?2:1.7)*e)),this.u.a.value=this.a,this.u.t.value+=e*1.5,this.vet.visible=this.a>.02,this.kt+=e,this.vt+=e;let r=this.kt,i=this.con.material;if(n>=0){let e=B(r/1.5),n=st(0,.22,r)*(3.6+5.4*e),a=1-st(1,1.75,r),o=t?.26*st(1.5,2.1,r):0;i.opacity=B(r/.1)*a*.95+o;let s=r<1.75&&a>.05?n:3.1;this.con.scale.set(s,s,1),this.con.position.set(0,2.4+s*.36,r<1.75&&a>.05?6+e*10:14.4),this.con.visible=i.opacity>.01}else this.con.visible=!1;let a=this.vt;if(a<1.1){let e=a/1.1;this.song.scale.set(6+e*26,1,20+e*34),this.song.material.opacity=(1-e)*.8,this.song.visible=!0}else this.song.visible=!1}dispose(){this.vet.geometry.dispose(),this.vet.material.dispose(),this.con.material.dispose(),this.song.geometry.dispose(),this.song.material.dispose()}},f_=.88,p_=11.1,m_=e=>Math.max(.045,.635*Math.max(0,1-Math.abs(e)**2.5)**.72+(e>.8?.07*st(.8,.9,e)*(1-st(.95,1,e)):0)),h_=e=>.31+(e>0?.98*B((e-.5)/.5)**2.1:1.45*B((-e-.52)/.48)**2.2),g_=e=>H(-.27,h_(e)-.12,B((Math.abs(e)-.56)/.44)**1.55),__=e=>{let t=.4;for(;t<.9&&g_(t)+.5*e*(1.6*t*t-.16)<-.035;)t+=.02;return t};function e1(e,t,n,r,i,a,o,s){e.save(),e.translate(t,n),e.scale(r*(i&1?-1:1),r*(i&2?-1:1)),e.beginPath(),e.moveTo(-.5,.5),e.bezierCurveTo(-.62,.05,-.3,-.28,.02,-.22),e.bezierCurveTo(.2,-.18,.22,.04,.06,.06),e.bezierCurveTo(.1,-.08,-.1,-.1,-.14,.04),e.bezierCurveTo(-.18,.26,.16,.34,.34,.12),e.bezierCurveTo(.5,-.1,.38,-.4,.74,-.56),e.bezierCurveTo(.6,-.3,.72,-.12,.6,.12),e.bezierCurveTo(.74,.06,.8,0,.92,-.06),e.bezierCurveTo(.8,.3,.44,.52,-.5,.5);let c=e.createLinearGradient(-.5,.5,.8,-.5);c.addColorStop(0,o),c.addColorStop(1,a),e.fillStyle=c,e.fill(),e.lineWidth=.045,e.strokeStyle=s,e.stroke(),e.lineWidth=.035,e.strokeStyle=`rgba(255,248,214,.75)`,e.beginPath(),e.moveTo(-.36,.4),e.bezierCurveTo(.1,.44,.46,.3,.56,-.2),e.stroke(),e.restore()}function t1(e,t){let n=8192,[r,i]=hn(n,512),a=e=>(e+15)*273.06666666666666,o=U(t*7+3);for(let r of[0,1]){i.save(),i.translate(0,r*256),i.beginPath(),i.rect(0,0,n,256),i.clip();let o=i.createLinearGradient(0,0,0,256);if(o.addColorStop(0,e.hull),o.addColorStop(.55,e.hull),o.addColorStop(1,e.hull2),i.fillStyle=o,i.fillRect(0,0,n,256),e.style===`scale`)for(let t=20;t<256;t+=17)for(let r=(t/17|0)%2*15;r<n;r+=30)i.beginPath(),i.arc(r,t,17,0,Math.PI),i.fillStyle=(r/30|0)%7==3?e.c1:e.hull,i.globalAlpha=.9,i.fill(),i.globalAlpha=1,i.strokeStyle=e.c2,i.lineWidth=2.5,i.stroke(),i.fillStyle=`rgba(255,255,255,.13)`,i.beginPath(),i.arc(r,t+3,6,0,6.3),i.fill();else{let t=e.style===`wave`?92:104;for(let r=0,a=0;r<n;r+=t*.92,a++)e1(i,r,98,t,a%2?2:0,e.c1,e.c2,e.ol),i.fillStyle=e.c3,i.beginPath(),i.ellipse(r+t*.46,a%2?50:150,7,12,0,0,6.3),i.fill(),i.strokeStyle=e.ol,i.lineWidth=2,i.stroke()}i.fillStyle=e.trim,i.fillRect(0,0,n,17),i.fillStyle=e.ol,i.fillRect(0,17,n,4),i.fillStyle=e.c3,i.fillRect(0,21,n,6);for(let t=0;t<n;t+=26)i.fillStyle=e.ol,i.beginPath(),i.moveTo(t,17),i.lineTo(t+13,4),i.lineTo(t+26,17),i.fill();let s=(e,t)=>[`#d8322a`,`#ffd23e`,`#1f8a4c`,`#f3f0e4`,`#2b61b8`,`#e8579a`].forEach((n,r)=>{let o=a(e)+r*20*t;i.fillStyle=n,i.beginPath(),i.moveTo(o,0),i.lineTo(o+20*t,0),i.lineTo(o+20*t-60*t,256),i.lineTo(o-60*t,256),i.fill()}),c=a(9.9),l=i.createLinearGradient(c,0,n,0);l.addColorStop(0,e.bow),l.addColorStop(1,e.bow2),i.fillStyle=l,i.fillRect(c,0,n-c,256),s(9.5,1);for(let t=0;t<7;t++)e1(i,c+190+t*62,148-t*6,96-t*4,1,e.c1,e.c2,e.ol);let u=a(13.15);i.strokeStyle=e.ol,i.fillStyle=`#fff7e2`,i.lineWidth=7,i.beginPath(),i.moveTo(a(14.3),118),i.bezierCurveTo(a(13.9),150,a(13.2),158,a(12.5),128),i.stroke();for(let e=0;e<9;e++){let t=a(12.8+e*.16);i.beginPath(),i.moveTo(t,146-Math.abs(e-3)*2),i.lineTo(t+18,146-Math.abs(e-3)*2),i.lineTo(t+9,170),i.fill()}i.fillStyle=`#fffbea`,i.beginPath(),i.moveTo(u+66,78),i.quadraticCurveTo(u,24,u-130,30),i.quadraticCurveTo(u-50,60,u-44,88),i.quadraticCurveTo(u+10,108,u+66,78),i.fill(),i.lineWidth=6,i.stroke(),i.fillStyle=`#c22318`,i.beginPath(),i.arc(u+2,72,23,0,6.3),i.fill(),i.fillStyle=`#0b0b0b`,i.beginPath(),i.arc(u+4,72,13,0,6.3),i.fill(),i.fillStyle=`#fff`,i.beginPath(),i.arc(u+9,66,5,0,6.3),i.fill(),l=i.createLinearGradient(0,0,a(-10.6),0),l.addColorStop(0,e.bow2),l.addColorStop(1,e.bow),i.fillStyle=l,i.fillRect(0,0,a(-10.9),256);for(let t=0;t<12;t++)e1(i,60+t*84,130,104,0,e.c1,e.c2,e.ol);s(-10.9,-1);let d=(e,t,n)=>{i.save(),i.translate(a(e),0),r&&i.scale(-1,1),n(t),i.restore()};d(9.05,0,()=>{i.fillStyle=`#fbfaf4`,i.strokeStyle=`#c62a1e`,i.lineWidth=6,i.beginPath(),i.roundRect(-72,28,144,112,10),i.fill(),i.stroke(),i.fillStyle=`#c8241a`,i.font=`800 100px "Be Vietnam Pro"`,i.textAlign=`center`,i.fillText(String(t).padStart(2,`0`),0,121)});for(let t of[5.9,-6.2])d(t,0,()=>{i.fillStyle=e.plate||`#123c86`,i.strokeStyle=e.trim,i.lineWidth=5,i.beginPath(),i.roundRect(-420,32,840,100,14),i.fill(),i.stroke(),i.fillStyle=`#fff6d6`,i.textAlign=`center`,i.font=`62px Moul,"Noto Sans Khmer"`;let t=e.km||``,n=t?i.measureText(t).width:0;t&&i.fillText(t,-392+Math.min(360,n)/2,106,360),i.font=`800 50px "Be Vietnam Pro"`,i.fillText(e.name.toUpperCase(),t?200:0,100,t?410:780)});i.restore()}for(let e=0;e<900;e++){i.strokeStyle=`rgba(${o()<.5?`255,245,220`:`20,14,8`},${o()*.16})`,i.lineWidth=1+o()*2;let e=o()*n,t=o()*256*2;i.beginPath(),i.moveTo(e,t),i.lineTo(e+30+o()*140,t+o()*6-3),i.stroke()}return or(r,{rep:!1,aniso:16})}function n1(e,t,n,r,i,a){let o=[],s=[],c=[];for(let a=0;a<=r;a++){let c=H(t,n,a/r),l=Math.max(.02,m_(c)-e),u=h_(c)+0,d=g_(c)+e;for(let e=0;e<=i;e++){let t=Math.PI*e/i,n=Math.cos(t),r=l*Math.sign(n)*Math.abs(n)**.72,a=u-(u-d)*Math.sin(t)**.85;o.push(r,a,c*15);let f=e/i;s.push((c+1)/2,f<=.5?.5-f:1-(f-.5))}}for(let e=0;e<=r;e++)for(let t=0;t<=i;t++){let n=(e*(i+1)+t)*2+1,r=t/i;s[n]=r<=.5?.5-r:1-(1-r),r>.5&&(s[n]=.5+(r-.5))}for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=e*(i+1)+t,r=n+i+1;a?c.push(n,n+1,r,n+1,r+1,r):c.push(n,r,n+1,n+1,r,r+1)}let l=new le;return l.setAttribute(`position`,new it(o,3)),l.setAttribute(`uv`,new it(s,2)),l.setIndex(c),l.computeVertexNormals(),l}var r1;function i1(){if(r1)return r1;let e=dr(256,6,5,8),[t]=_n(256,e,(e,t,n)=>{let r=Math.sin(n*.5+e*9)*.5+.5,i=.6+e*.5+r*.14;return[150*i,104*i,62*i]});return r1={wood:new dn({map:or(t),roughness:.62,side:2}),nrm:mt(e,256,2),pole:new dn({color:0xb5483a,roughness:.6}),tas:new dn({color:1314830,roughness:1}),red:new dn({color:0xc81f1a,roughness:.85,side:2}),yel:new dn({color:0xf4b81c,roughness:.8}),grn:new dn({color:3897901,roughness:.8}),gold:new dn({color:0xd9a441,roughness:.35,metalness:.7})}}var a1={},o1=e=>a1[e]??=s1(e);function s1(e){let[t,n]=hn(256,170);if(e===`vn`){n.fillStyle=`#da251d`,n.fillRect(0,0,256,170),n.fillStyle=`#ffff00`,n.beginPath();for(let e=0;e<10;e++){let t=-Math.PI/2+e*Math.PI/5,r=e%2?20:51;n.lineTo(128+Math.cos(t)*r,85+Math.sin(t)*r)}n.fill()}else e===`phat`?[`#1c3f94`,`#f7d117`,`#d52b1e`,`#ffffff`,`#f08a24`].forEach((e,t)=>{n.fillStyle=e,n.fillRect(t*43,0,43,170),n.fillRect(215,t*34,41,34)}):(n.fillStyle=e,n.fillRect(0,0,256,170));return or(t,{rep:!1})}var c1=(e,t,n={})=>{let r=new dn({map:e,side:2,roughness:.8,...n});return r.onBeforeCompile=e=>{e.uniforms.uT=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT;`).replace(`#include <begin_vertex>`,`vec3 transformed=position;{float o=0.;
  #ifdef USE_INSTANCING
  o=instanceMatrix[3].x*1.7+instanceMatrix[3].z;
  #endif
  transformed.z+=sin(position.x*7.-uT*7.+o)*.09*uv.x;transformed.y-=uv.x*uv.x*.05;}`)},r.customProgramCacheKey=()=>`wave`,r};function l1(e,t){let n=Object.hasOwn(e,`onBeforeCompile`)?e.onBeforeCompile:null,r=n?e.customProgramCacheKey():``,i=n?e:e.clone();return i.onBeforeCompile=(e,r)=>{n?.call(i,e,r),e.uniforms.uBo=t.uBo,e.uniforms.uBe=t.uBe,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec4 uBo;uniform vec2 uBe;`).replace(`#include <project_vertex>`,`
#ifdef CREW
{float hB=max(0.,transformed.y-.04);transformed.z+=uBe.y*.34*hB;transformed.y-=uBe.y*.13*hB;}
#endif
#include <project_vertex>
{vec4 qB=vec4(transformed,1.);
#ifdef USE_INSTANCING
qB=instanceMatrix*qB;
#endif
qB=modelMatrix*qB;float aB=dot(qB.xz-uBo.xy,uBo.zw)/15.;mvPosition.xyz+=mat3(viewMatrix)*vec3(0.,uBe.x*(1.6*aB*aB-.16),0.);gl_Position=projectionMatrix*mvPosition;}`)},i.customProgramCacheKey=()=>`cong`+r,i}var u1=class{constructor(e,t,n,r){let i=i1();this.T=e,this.num=t,this.group=new mn,this.hull=new mn,this.group.add(this.hull);let a=(e,t,n=!0)=>{let r=new J(e,t);return r.castShadow=n,r.receiveShadow=!0,this.hull.add(r),r};this.tex=t1(e,t),a(n1(0,-1,1,110,18,!1),new N({map:this.tex,roughness:.34,clearcoat:.55,clearcoatRoughness:.25})),a(n1(.035,-.985,.985,90,12,!0),i.wood);let o=new dn({color:e.trim,roughness:.45});for(let e of[1,-1]){let t=[];for(let n=0;n<=60;n++){let r=H(-.995,.995,n/60);t.push(new K(e*(m_(r)-.012),h_(r)+.004,r*15))}a(new ur(new h(t),120,.026,6),o)}let s=(e,t,n)=>{let r=[],i=[];for(let n=0;n<=14;n++){let a=H(e,t,n/14),o=m_(a)-.01,s=h_(a)-.015;if(r.push(-o,s,a*15,0,s+.03,a*15,o,s,a*15),n){let e=n*3;i.push(e-3,e,e-2,e-2,e,e+1,e-2,e+1,e-1,e-1,e+1,e+2)}}let o=new le;o.setAttribute(`position`,new it(r,3)),o.setIndex(i),o.computeVertexNormals(),a(o,n)},c=new dn({color:e.bow2,roughness:.45,side:2});s(.865,.998,c),s(-.998,-.93,c);let l=new u,d=new pt(new z(1,.035,.15),i.wood,26);for(let e=0;e<26;e++){let t=p_-e*f_,n=(m_(t/15)-.03)*2;l.makeScale(n,1,1).setPosition(0,.205,t-.02),d.setMatrixAt(e,l)}d.castShadow=d.receiveShadow=!0,this.hull.add(d);let f=new h([[-12.4,.62],[-9,.36],[-5,.29],[-1,.2],[4,-.02],[9,-.08]].map(([e,t])=>new K(0,t,e)));this.pole=a(new ur(f,40,.085,8),i.pole);let p=new me;p.moveTo(-.1,-.08),p.bezierCurveTo(-.34,.2,-.1,.42,-.34,.98),p.bezierCurveTo(-.02,.74,.08,.5,.12,.3),p.bezierCurveTo(.17,.4,.24,.46,.33,.5),p.bezierCurveTo(.24,.26,.22,.1,.24,-.08);let m=new E(p,{depth:.05,bevelEnabled:!0,bevelSize:.014,bevelThickness:.014,bevelSegments:2});m.rotateY(-Math.PI/2),a(m,new dn({color:e.c1,roughness:.4})).position.set(.025,h_(-1)-.02,-14.85);let g=new J(new ce(1,.5,10,2).translate(.5,0,0),c1(o1(e.flag||`#d3231c`),r));g.position.set(0,h_(-.95)+1.45,-14.25),g.rotation.y=Math.PI/2,g.castShadow=!0,this.hull.add(g),a(new w(.013,.016,1.6,5),i.wood).position.set(0,h_(-.95)+.9,-14.25);let _=13.2,v=_/15,y=a(new w(1,1,.34,16,1,!0).rotateX(Math.PI/2),i.red);y.position.set(0,(h_(v)+g_(v))/2+.02,_),y.scale.set(m_(v)+.03,(h_(v)-g_(v))/2+.06,1);for(let e of[1,-1]){let t=a(new ce(.1,.62),i.red);t.position.set(e*(m_(v)+.05),h_(v)-.5,_),t.rotation.y=Math.PI/2;let n=a(new D(.085,14,10),new N({color:0xfff6dc,roughness:.2,clearcoat:1})),r=13.15/15-.003;n.scale.set(.45,.8,1.25),n.position.set(e*(m_(r)-.012),h_(r)-.15,13.405000000000001);let o=a(new D(.045,10,8),i.tas);o.scale.set(.5,1,1),o.position.copy(n.position).add(new K(e*.03,0,.01))}this.tassels=[-.07,.07].map((e,t)=>{let n=new mn;n.position.set(e,h_(.985)-.06,14.775);let r=new J(new sn(.055,.46,8).translate(0,-.32,0),i.tas),a=new J(new D(.04,8,6).translate(0,-.08,0),i.red);return n.add(r,a),r.castShadow=!0,this.hull.add(n),n});let b=12.35,x=h_(b/15);a(new w(.17,.12,.07,14),i.gold).position.set(0,x+.09,b);let S=U(t),C=new pt(new dt(.032,1),i.yel,46);for(let e=0;e<46;e++){let t=e/46,n=e*2.4,r=.15*(1-t);l.makeScale(1,.8,1).setPosition(Math.cos(n)*r,x+.15+t*.3,b+Math.sin(n)*r),C.setMatrixAt(e,l)}this.hull.add(C);for(let e=0;e<5;e++)a(new sn(.035,.22,5),i.grn).position.set(Math.cos(e*1.26)*.17,x+.18,b+Math.sin(e*1.26)*.17);[[`vn`,.16],[`phat`,-.16]].forEach(([e,t])=>{a(new w(.006,.006,.62,4),i.wood).position.set(t,x+.36,12.77);let n=new J(new ce(.3,.2,6,1).translate(.15,0,0),c1(o1(e),r));n.position.set(t,x+.57,12.77),n.rotation.y=Math.PI/2,this.hull.add(n)}),this.buildCrew(e,n,r,S),this.uBo={value:new nn(0,0,-1,0)},this.uBe={value:new er(0,0)};let T=new Map;this.hull.traverse(e=>{e.isMesh&&(T.has(e.material)||T.set(e.material,l1(e.material,this)),e.material=T.get(e.material))}),this.buildSplash(),this.hu=new d_(this.group,t)}buildCrew(e,t,n,r){let i=new G(e.shirt),a=new G(e.cap),o=new G(e.pants||`#1b1f2a`),s=(t,r={})=>oa({crew:!0,seat:t,time:n,trim:e.shirt2,paddle:e.paddle,...r}),c=(e,t,n,r,i=0)=>new u().compose(new K(e,t,n),new et().setFromAxisAngle(new K(0,1,0),i),new K(r,r,r)),l=(e,t,n={})=>({m:e,anim:t,skin:aa[r()*aa.length|0],shirt:i,cap:a,pants:o,...n}),d=[];for(let e=0;e<26;e++){let t=p_-e*f_,n=m_(t/15);for(let i of[1,-1])d.push(l(c(i*Math.min(.27,n-.2),.305,t,.97+r()*.06),[(i>0?0:1)+(e>=22?14:0),r()-.5,.3+r()*.1,+(e<4)]))}this.mP=s(!0),this.mS=s(!1),this.mC=s(!1),this.mB=s(!0);let f=new G(`#f2efe6`);this.crew=[ci(ca(t),this.mP,d),ci(sa(t),this.mS,[[-.22,-12.1,0],[.2,-12.15,.3],[0,-13.35,.15]].map(([e,t,n])=>l(c(e,h_(t/15)-.13,t,1),[6,n,.5,0]))),ci(ui(`cap`,Math.min(t,1)),this.mC,[l(c(0,.24,p_-8.5*f_,1,0),[7,0,.6,0],{shirt:new G(e.shirt2),cap:new G(`#f4f1e8`)})]),ci(ca(t),this.mB,[l(c(0,h_(.785)+.02,11.72,1.02),[8,0,.5,0],{shirt:f,cap:new G(`#c9281e`)})])];for(let e of[this.mS,this.mC,this.mB])e.U.uBlend.value=0;this.mP.U.uClip.value.set(0,2),this.mS.U.uClip.value.set(0,7),this.mC.U.uClip.value.set(0,6),this.mB.U.uClip.value.set(0,-4);for(let e of this.crew)e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,this.hull.add(e)}buildSplash(){let e=new Float32Array(2496),t=new Float32Array(3328),n=U(5+this.num),r=0;for(let i=0;i<26;i++)for(let a of[1,-1])for(let o=0;o<16;o++,r++){let o=p_-i*f_;e.set([a*(m_(o/15)+.34+n()*.16),-.02,o],r*3),t.set([n(),n(),n(),n()],r*4)}let i=new le;i.setAttribute(`position`,new ei(e,3)),i.setAttribute(`sd`,new ei(t,4)),this.sU={ph:{value:0},amt:{value:0},h:{value:800},col:{value:new G(0xf6efe0)}};let a=new C({uniforms:this.sU,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 sd;uniform float ph,amt,h;varying float a;void main(){float start=sd.x<.55?.02+sd.y*.14:.40+sd.y*.12;float t=fract(ph-start);float life=.34+sd.z*.3;float q=t/life;vec3 p=position;float sec=t*.78;float s=sign(p.x);bool en=sd.x<.55;
      vec3 v=en?vec3(s*(.5+sd.w*1.5),1.5+sd.z*2.5,.5-sd.w*1.9):vec3(s*(.2+sd.w*.8),1.3+sd.y*6.,-2.6-sd.z*2.4);p.z+=en?.95:.05;p+=v*sec*(.6+.6*amt);p.y-=4.9*sec*sec;a=(q<1.&&p.y>-.06)?(1.-q)*amt:0.;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=a>0.?h*(.03+sd.w*sd.w*.085)*(1.+q*1.3)/-mv.z:0.;}`,fragmentShader:`uniform vec3 col;varying float a;void main(){vec2 c=gl_PointCoord-.5;float d=dot(c,c)*4.;if(d>1.||a<.01)discard;gl_FragColor=vec4(col*.8,(1.-d)*a*.8);}`});this.splash=new c(i,a),this.splash.frustumCulled=!1,this.splash.renderOrder=5,this.group.add(this.splash)}animate(e){let t=e.blend,n=this.group,r=n.rotation.y;this.uBo.value.set(n.position.x,n.position.z,Math.sin(r),Math.cos(r)),this.uBe.value.set((e.cong||0)*.5,B(e.cong||0,-.7,1.1)*(1-t)),this.sU.ph.value=e.phase,this.sU.amt.value=(1-t)*(e.power??1),this.sU.h.value=innerHeight;for(let t of[this.mP,this.mS,this.mC,this.mB])t.U.uPhase.value=e.phase,t.U.uDesync.value=e.desync;this.mP.U.uBlend.value=t,this.mP.U.uClip.value.y=e.win?4:2,this.mP.U.uRise.value=e.rise;for(let n of[this.mS,this.mC,this.mB])n.U.uBlend.value=e.win?t:0;let i=Math.sin(e.phase*6.2832);this.tassels.forEach((t,n)=>{t.rotation.x=.25*i+.2,t.rotation.z=Math.sin(e.t*3+n)*.12}),this.pole.position.y=e.rise*.05*Math.cos((e.phase-.18)*6.2832)}dispose(){this.hu.dispose(),this.group.traverse(e=>{(e.isPoints||e.isLine)&&e.geometry.dispose(),e.isMesh&&(e.geometry.dispose?.(),e.isInstancedMesh&&e.dispose())}),this.tex.dispose()}},d1={teams:[],pagodas:[],races:[]};async function f1(){let e=await(await fetch(`data/content.json`)).json();Object.assign(d1,e),d1.teams.forEach(e=>{e.livery=_1(e),e.rating=e0(e)}),d1.byId=Object.fromEntries(d1.teams.map(e=>[e.id,e])),d1.pagById=Object.fromEntries(d1.pagodas.map(e=>[e.id,e]))}var p1=[[`#15110e`,`#0b0908`,`#f0b52c`,`#c2281d`,`#2f9a5a`,`#140c06`,`#f3ecd6`,`#b3241a`,`#d8392a`,`flame`],[`#1d6f3e`,`#0f4526`,`#ffd84a`,`#e07a1f`,`#f3f0e4`,`#0a2214`,`#ffcf3a`,`#c5281c`,`#e0402c`,`flame`],[`#b9251b`,`#7d130d`,`#ffd23e`,`#f08a24`,`#1f8a4c`,`#3d0805`,`#ffe9a8`,`#1c6b3a`,`#d8a024`,`flame`],[`#1b5a9c`,`#0f3766`,`#ffd84a`,`#e8579a`,`#ffffff`,`#08182e`,`#fff4d8`,`#c5281c`,`#e0402c`,`scale`],[`#e2a21c`,`#b3740f`,`#c5281c`,`#8c1a10`,`#1c6b3a`,`#4a2404`,`#c5281c`,`#1c6b3a`,`#c5281c`,`flame`],[`#12100f`,`#080707`,`#3fae62`,`#1c6b3a`,`#ffd23e`,`#06120a`,`#ffcf3a`,`#1c6b3a`,`#2f9a5a`,`scale`],[`#7a2b7f`,`#4a1650`,`#ffd84a`,`#e8579a`,`#7fd0e8`,`#22082a`,`#fff4d8`,`#c5281c`,`#e0402c`,`flame`],[`#0f6b72`,`#073f45`,`#ffd23e`,`#f3f0e4`,`#e07a1f`,`#04262a`,`#fff4d8`,`#b3241a`,`#d8392a`,`scale`],[`#8d1d15`,`#520d08`,`#f3ecd6`,`#f0b52c`,`#1b5a9c`,`#220402`,`#ffcf3a`,`#14110f`,`#b3241a`,`wave`]],m1=[[`#c4231d`,`#ffd23e`,`#f2efe6`,`#a63d22`],[`#e9b51c`,`#c4231d`,`#c4231d`,`#3a7a3c`],[`#1f7a45`,`#ffd23e`,`#f2efe6`,`#8a5a2a`],[`#e06a1c`,`#1b2f5a`,`#c4231d`,`#a63d22`],[`#2b62b8`,`#ffd23e`,`#f2efe6`,`#2f6f9c`],[`#7b3a94`,`#ffd23e`,`#ffd23e`,`#8a5a2a`],[`#e7e3d8`,`#c4231d`,`#c4231d`,`#a63d22`],[`#d9487f`,`#ffffff`,`#f2efe6`,`#3a7a3c`],[`#1a8f94`,`#ffd23e`,`#ffd23e`,`#8a5a2a`]],h1={"tum-nup":[1,2],"prek-on-dok":[0,0],"prek-ta-cuol":[3,4],"sro-lon":[2,1],"rach-giong":[7,3],"kos-thum":[6,5],"ngan-dua":[4,0],khleang:[4,6],"day-ta-suos":[8,3],champa:[4,3]};function g1(e){let t=7;for(let n of e)t=Math.imul(t,31)+n.charCodeAt(0)|0;return t>>>0}function _1(e){let t=U(g1(e.id)),n=h1[e.id],r=p1[n?n[0]:t()*p1.length|0],i=m1[n?n[1]:t()*m1.length|0],[a,o,s,c,l,u,d,f,p,m]=r,[h,g,_,v]=i;return{hull:a,hull2:o,c1:s,c2:c,c3:l,ol:u,trim:d,bow:f,bow2:p,style:m,shirt:h,shirt2:g,cap:_,paddle:v,name:e.name,km:e.km||``}}function e0(e){let t=0;for(let n of e.best)t+=({1:10,2:7,3:5,4:4}[n.place]||0)*(1-Math.max(0,2026-n.year)*.16);return t+=e.years.length*.6,Math.min(1,t/26)}var t0=(e,t)=>d1.teams.filter(e=>e.gender.includes(t)).sort((e,t)=>t.rating-e.rating).slice(0,e),{cos:n0,sin:r0,hypot:i0,PI:a0,max:o0,min:s0,abs:c0,round:l0,ceil:u0}=Math,d0=class{constructor(e=1){this.net=e,this.n=0,this.cap=4096,this.P=new Float32Array(this.cap*3),this.Nn=new Int8Array(this.cap*4),this.U=new Float32Array(this.cap*2),this.A=new Uint8Array(this.cap*4),this.B=new Uint8Array(this.cap*4),this.L=new Uint8Array(this.cap*4),this.I=[],this.M=[1,0,0,0,1,0,0,0,1,0,0,0]}lon(){let e=this.cap*=2,t=(t,n,r)=>{let i=new t(e*r);return i.set(n),i};this.P=t(Float32Array,this.P,3),this.Nn=t(Int8Array,this.Nn,4),this.U=t(Float32Array,this.U,2),this.A=t(Uint8Array,this.A,4),this.B=t(Uint8Array,this.B,4),this.L=t(Uint8Array,this.L,4)}o(e,t,n,r,i,a=1){let o=this.M,s=n0(r)*a,c=r0(r)*a,l=[s,0,-c,0,a,0,c,0,s],u=Array(12);for(let e=0;e<3;e++)for(let t=0;t<3;t++)u[e*3+t]=o[t]*l[e*3]+o[3+t]*l[e*3+1]+o[6+t]*l[e*3+2];for(let r=0;r<3;r++)u[9+r]=o[r]*e+o[3+r]*t+o[6+r]*n+o[9+r];return this.M=u,i(this),this.M=o,this}mt(){let e=this.M;return new u().set(e[0],e[3],e[6],e[9],e[1],e[4],e[7],e[10],e[2],e[5],e[8],e[11],0,0,0,1)}d(e,t,n,r,i,a,o,s,c){this.n>=this.cap&&this.lon();let l=this.n++,u=this.M,d=i0(u[0],u[1],u[2])||1;this.P[l*3]=u[0]*e+u[3]*t+u[6]*n+u[9],this.P[l*3+1]=u[1]*e+u[4]*t+u[7]*n+u[10],this.P[l*3+2]=u[2]*e+u[5]*t+u[8]*n+u[11],this.Nn[l*4]=(u[0]*r+u[3]*i+u[6]*a)/d*127,this.Nn[l*4+1]=(u[1]*r+u[4]*i+u[7]*a)/d*127,this.Nn[l*4+2]=(u[2]*r+u[5]*i+u[8]*a)/d*127,this.U[l*2]=o,this.U[l*2+1]=s;let f=this.A,p=this.B,m=l*4;return f[m]=c.a[0],f[m+1]=c.a[1],f[m+2]=c.a[2],f[m+3]=c.r,p[m]=c.b[0],p[m+1]=c.b[1],p[m+2]=c.b[2],p[m+3]=c.m,this.L[m]=c.l,this.L[m+1]=c.p,l}q(e,t,n,r,i,a){let o=t[0]-e[0],s=t[1]-e[1],c=t[2]-e[2],l=r[0]-e[0],u=r[1]-e[1],d=r[2]-e[2],f=s*d-c*u,p=c*l-o*d,m=o*u-s*l,h=i0(f,p,m);if(h<1e-9){let t=n[0]-e[0],r=n[1]-e[1],i=n[2]-e[2];f=s*i-c*r,p=c*t-o*i,m=o*r-s*t,h=i0(f,p,m)||1}f/=h,p/=h,m/=h;let g=i0(o,s,c)*i.s,_=i0(l,u,d)*i.s,[v,y,b,x]=a??[0,0,g,_],S=this.d(...e,f,p,m,v,y,i);return this.d(...t,f,p,m,b,y,i),this.d(...n,f,p,m,b,x,i),this.d(...r,f,p,m,v,x,i),this.I.push(S,S+1,S+2,S,S+2,S+3),this}t3(e,t,n,r,i=[[0,0],[1,0],[.5,1]]){let a=t[0]-e[0],o=t[1]-e[1],s=t[2]-e[2],c=n[0]-e[0],l=n[1]-e[1],u=n[2]-e[2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=i0(d,f,p)||1,h=this.d(...e,d/m,f/m,p/m,...i[0],r);return this.d(...t,d/m,f/m,p/m,...i[1],r),this.d(...n,d/m,f/m,p/m,...i[2],r),this.I.push(h,h+1,h+2),this}hop(e,t,n,r,i,a,o,s={}){let c=r/2,l=a/2,u=s.bo??`d`,d=t+i,f=s.tren??o,p=s.uv,m=(r,i,a)=>[e+r*c,i?d:t,n+a*l];return u.includes(`f`)||this.q(m(-1,0,1),m(1,0,1),m(1,1,1),m(-1,1,1),o,p),u.includes(`b`)||this.q(m(1,0,-1),m(-1,0,-1),m(-1,1,-1),m(1,1,-1),o,p),u.includes(`r`)||this.q(m(1,0,1),m(1,0,-1),m(1,1,-1),m(1,1,1),o,p),u.includes(`l`)||this.q(m(-1,0,-1),m(-1,0,1),m(-1,1,1),m(-1,1,-1),o,p),u.includes(`t`)||this.q(m(-1,1,1),m(1,1,1),m(1,1,-1),m(-1,1,-1),f),u.includes(`d`)||this.q(m(-1,0,-1),m(1,0,-1),m(1,0,1),m(-1,0,1),f),this}xoay(e,t,n,r,i,a,o={}){let s=o.v??0;i=o0(5,l0(i*this.net));for(let o=0;o<r.length-1;o++){let[c,l,u]=r[o],[d,f]=r[o+1],p=u??a,m=i0(d-c,f-l)||1,h=(c-d)/m,g=(f-l)/m,_=o0(c,d),v=p.dai,y=v?o0(1,l0(_*2*a0/(m*(p.ti??1)))):o0(1,l0(_*2*a0*p.s)),b=v?0:l*p.s+s,x=v?1:b+m*p.s,S=this.n;for(let r=0;r<=i;r++){let a=r/i*a0*2,o=r0(a),s=n0(a);this.d(e+o*c,t+l,n+s*c,o*g,h,s*g,r/i*y,b,p),this.d(e+o*d,t+f,n+s*d,o*g,h,s*g,r/i*y,x,p)}for(let e=0;e<i;e++){let t=S+e*2;c>1e-4&&this.I.push(t,t+2,t+1),d>1e-4&&this.I.push(t+1,t+2,t+3)}}return this}vuong(e,t,n,r,i,a={}){let o=a.g??0,s=[],c=a.e??.13;if(!o)s.push([1,1],[-1,1],[-1,-1],[1,-1]);else{let e=[];for(let t=o;t>=0;t--){let n=1-c*t,r=1-c*(o-t);e.length&&e.push([e.at(-1)[0],r]),e.push([n,r])}for(let t=0;t<4;t++)for(let[n,r]of e){let e=[[r,n],[-n,r],[-r,-n],[n,-r]][t];s.push(e)}}let l=s.length,u=s.map((e,t)=>{let n=s[(t+1)%l];return i0(n[0]-e[0],n[1]-e[1])});for(let a=0;a<r.length-1;a++){let[o,c,d]=r[a],[f,p]=r[a+1],m=d??i,h=i0(f-o,p-c);if(!(h<1e-5))for(let r=0;r<l;r++){let i=s[r],a=s[(r+1)%l],d=u[r]*o0(o,f),g=m.dai,_=m.ca?1:g?o0(1,l0(d/(h*(m.ti??1)))):d*m.s,v=g||m.ca?1:h*m.s;d<.004||this.q([e+a[0]*o,t+c,n+a[1]*o],[e+i[0]*o,t+c,n+i[1]*o],[e+i[0]*f,t+p,n+i[1]*f],[e+a[0]*f,t+p,n+a[1]*f],m,[0,g||m.ca?0:c*m.s,_,g||m.ca?v:c*m.s+v])}}return this}chay(e,t,n,r,i,a,o,s={}){let c=s.bo??``;for(let s=0;s<a.length-1;s++){let[l,u,d]=a[s],[f,p]=a[s+1],m=d??o,h=i0(f-l,p-u);if(h<1e-5)continue;let g=t+u,_=t+p,v=(e,t,n,r,i)=>{let a=m.dai?o0(1,l0(i/(h*(m.ti??1)))):i*m.s;this.q(e,t,n,r,m,[0,m.dai?0:u*m.s,a,m.dai?1:u*m.s+h*m.s])},y=r+l,b=i+l,x=r+f,S=i+f;c.includes(`f`)||v([e-y,g,n+b],[e+y,g,n+b],[e+x,_,n+S],[e-x,_,n+S],y*2),c.includes(`b`)||v([e+y,g,n-b],[e-y,g,n-b],[e-x,_,n-S],[e+x,_,n-S],y*2),c.includes(`r`)||v([e+y,g,n+b],[e+y,g,n-b],[e+x,_,n-S],[e+x,_,n+S],b*2),c.includes(`l`)||v([e-y,g,n-b],[e-y,g,n+b],[e-x,_,n+S],[e-x,_,n-S],b*2)}return this}tam(e,t,n,r,i={}){let a=e.map(e=>new er(e[0],e[1]));x.isClockWise(a)&&(a.reverse(),e=[...e].reverse());let o=x.triangulateShape(a,[]),s=e.map(e=>e[0]),c=e.map(e=>e[1]),l=s0(...s),u=o0(...s),d=s0(...c),f=o0(...c),p=e=>i.met?[e[0]*r.s,e[1]*r.s]:[(e[0]-l)/(u-l),(e[1]-d)/(f-d)],m=i.canh??r;for(let a of i.mot?[1]:[1,-1]){let i=t+a*n/2,s=this.n;e.forEach(e=>this.d(e[0],e[1],i,0,0,a,...p(e),r));for(let e of o)a>0?this.I.push(s+e[0],s+e[1],s+e[2]):this.I.push(s+e[2],s+e[1],s+e[0])}return e.forEach((r,i)=>{let a=e[(i+1)%e.length];i0(r[0]-a[0],r[1]-a[1])>.01&&this.q([r[0],r[1],t+n/2],[r[0],r[1],t-n/2],[a[0],a[1],t-n/2],[a[0],a[1],t+n/2],m,m.dai?[0,0,1,1]:void 0)}),this}ong(e,t,n,r,i={}){n=o0(4,l0(n*this.net));let a=e.length,o=this.n,s=0,c=i.phai??[0,0,1];for(let o=0;o<a;o++){let l=e[o0(0,o-1)],u=e[s0(a-1,o+1)],d=[u[0]-l[0],u[1]-l[1],u[2]-l[2]],f=i0(...d)||1;d=d.map(e=>e/f);let p=[c[1]*d[2]-c[2]*d[1],c[2]*d[0]-c[0]*d[2],c[0]*d[1]-c[1]*d[0]];f=i0(...p)||1,p=p.map(e=>e/f);let m=[d[1]*p[2]-d[2]*p[1],d[2]*p[0]-d[0]*p[2],d[0]*p[1]-d[1]*p[0]];c=m,o&&(s+=i0(e[o][0]-e[o-1][0],e[o][1]-e[o-1][1],e[o][2]-e[o-1][2]));let h=t[o]??t.at(-1),g=i.det??1;for(let t=0;t<=n;t++){let a=t/n*a0*2,c=n0(a),l=r0(a)*g,u=c*p[0]+l*m[0],d=c*p[1]+l*m[1],f=c*p[2]+l*m[2];this.d(e[o][0]+u*h,e[o][1]+d*h,e[o][2]+f*h,u,d,f,s*r.s,t/n*(i.v??1),r)}}for(let e=0;e<a-1;e++)for(let t=0;t<n;t++){let r=o+e*(n+1)+t,i=r+n+1;this.I.push(r,r+1,i,r+1,i+1,i)}return this}geo(){let e=new le,t=this.n,n=(e,n,r)=>new ei(e.slice(0,t*n),n,r);return e.setAttribute(`position`,n(this.P,3)),e.setAttribute(`normal`,n(this.Nn,4,!0)),e.setAttribute(`uv`,n(this.U,2)),e.setAttribute(`aA`,n(this.A,4,!0)),e.setAttribute(`aB`,n(this.B,4,!0)),e.setAttribute(`aL`,n(this.L,4)),e.setIndex(new ei(t>65535?new Uint32Array(this.I):new Uint16Array(this.I),1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}},f0,p0,m0=new Map,h0=[`#d9a13a`,.62,.34],g0=(e,t={})=>Array.from({length:8},(n,r)=>t[r]??e),_0={vang:g0(h0,{1:[`#cf9530`,.6,.38],3:[`#b98524`,.6,.45],5:[`#a8431c`,.2,.5]}),phat:g0(h0,{0:[`#e3b04c`,.6,.3],1:[`#d59a30`,.55,.36],3:[`#2a2c44`,.1,.5],5:[`#c98a3a`,.5,.34]}),phatSon:g0(h0,{0:[`#f0d9b8`,0,.42],1:[`#e0921c`,.05,.5],3:[`#1d1a1c`,0,.6],5:[`#d59683`,0,.5]}),phatDa:g0([`#a9a79f`,0,.85],{3:[`#8f8d86`,0,.9],2:[`#b5b3aa`,0,.85]}),phatNam:g0([`#c9ccca`,0,.7],{0:[`#f1ebe2`,0,.5],1:[`#bfc5c4`,0,.62],2:[`#cdb06a`,.35,.45],3:[`#26262b`,0,.7],5:[`#d9a99c`,0,.5]}),naga:g0(h0,{4:[`#2f7a56`,.05,.45],5:[`#b3261c`,0,.5],6:[`#f4f0e4`,0,.5],3:[`#141210`,0,.4],0:[`#2f7a56`,.05,.45]}),nagaVang:g0(h0,{4:[`#c98f2c`,.55,.4],5:[`#a3321c`,0,.5],6:[`#f4f0e4`,0,.5],3:[`#141210`,0,.4]}),nagaDa:g0([`#b9bab5`,0,.82],{2:[`#cfcfc8`,0,.8],5:[`#a89f94`,0,.8]}),nagaLam:g0(h0,{4:[`#37a39a`,0,.4],5:[`#c23a26`,0,.5],6:[`#fbf8ee`,0,.5],3:[`#141210`,0,.4]}),krud:g0(h0,{0:[`#c7772f`,.1,.5],1:[`#a62b1e`,0,.5],4:[`#2d6e4a`,.05,.5],5:[`#b3261c`,0,.5],6:[`#f4f0e4`,0,.5],3:[`#141210`,0,.4]}),keynor:g0(h0,{0:[`#eec39c`,0,.5],1:[`#2e8460`,0,.45],4:[`#2a7f8c`,0,.5],3:[`#1a1412`,0,.5],5:[`#cf7a68`,0,.5]}),keynorDo:g0(h0,{0:[`#f0cba8`,0,.5],1:[`#c0392b`,0,.45],4:[`#d6612f`,0,.5],3:[`#1a1412`,0,.5],5:[`#cf7a68`,0,.5]}),tien:g0(h0,{0:[`#efc7a4`,0,.5],1:[`#e8e2d2`,0,.5],3:[`#1a1412`,0,.5],5:[`#cf7a68`,0,.5]}),tienXanh:g0(h0,{0:[`#efc7a4`,0,.5],1:[`#2f8f6b`,0,.5],3:[`#1a1412`,0,.5],5:[`#cf7a68`,0,.5]}),suTu:g0(h0,{0:[`#e9e6dc`,0,.55],4:[`#cfc6ae`,0,.6],5:[`#b3261c`,0,.5],6:[`#fbf8ee`,0,.5],3:[`#141210`,0,.4]}),suTuDong:g0([`#8a6a3c`,.7,.42],{4:[`#7a5a30`,.7,.48],2:[`#a5803f`,.75,.38],6:[`#d8c79a`,.3,.4],3:[`#1c1510`,.2,.4],5:[`#6e3320`,.3,.5]}),suTuVang:g0(h0,{4:[`#bf8526`,.55,.42],6:[`#f8efd4`,0,.5],3:[`#141210`,0,.4],5:[`#a3321c`,0,.5]}),chan:g0(h0,{0:[`#3d8a5a`,0,.45],1:[`#a62b1e`,.05,.45],5:[`#b3261c`,0,.5],6:[`#fbf6e8`,0,.5],3:[`#141210`,0,.4]}),da:g0([`#9b9a92`,0,.88],{2:[`#a9a89f`,0,.86]}),hong:g0(h0,{0:[`#d98a7c`,0,.55],2:[`#e2b45e`,.4,.4]}),go:g0([`#4a3222`,.02,.55],{2:[`#5a3d29`,.02,.5]})},ev=new G;function tv(e,t=1,n=`vang`){let r=e+t+n;if(m0.has(r))return m0.get(r);let i=f0.j[e],a=i.lod[Math.min(t,i.lod.length-1)],o=a.n,s=a.o+(o*6+3&-4),c=s+o*4,l=c+o*2,u=new Uint16Array(f0.b,a.o,o*3),d=new Uint8Array(f0.b,c,o*2),f=new Float32Array(o*3),p=new Float32Array(o*3),m=new Float32Array(o*3),h=_0[n].map(([e,t,n])=>(ev.set(e),[ev.r,ev.g,ev.b,t,n]));for(let e=0;e<o;e++){for(let t=0;t<3;t++)f[e*3+t]=i.lo[t]+(i.hi[t]-i.lo[t])*u[e*3+t]/65535;let t=h[d[e*2]],n=d[e*2+1]/255;for(let n=0;n<3;n++)p[e*3+n]=t[n];m[e*3]=t[3],m[e*3+1]=t[4],m[e*3+2]=n}let g=new le;return g.setAttribute(`position`,new ei(f,3)),g.setAttribute(`normal`,new ei(new Int8Array(f0.b,s,o*4),4,!0)),g.setAttribute(`color`,new ei(p,3)),g.setAttribute(`aM`,new ei(m,3)),g.setIndex(new ei(new Uint16Array(f0.b,l,a.m),1)),g.computeBoundingSphere(),m0.set(r,g),g}function nv(e=e=>e){let t=new dn({vertexColors:!0,metalness:1,roughness:1});return t.customProgramCacheKey=()=>`tuong`,t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aM;varying vec3 vM;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vM=aM;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vM;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=vM.y;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=vM.x;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb*=mix(vec3(.62,.5,.42),vec3(1.),smoothstep(.1,.85,vM.z));`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
reflectedLight.indirectDiffuse*=vM.z;reflectedLight.indirectSpecular*=vM.z*vM.z;`)},e(t)}var rv=class{constructor(){this.m=new Map}dat(e,t,n,r,i,a,o,s=0,c=1,l=0){let d=[t,n,r].join(`|`);this.m.has(d)||this.m.set(d,[]),this.m.get(d).push(e.mt().multiply(new u().compose(new K(i,a,o),new et().setFromEuler(new b(l,s,0,`YXZ`)),new K(c,c,c))))}ra(e,t,n=0){for(let[r,i]of this.m){let[a,o,s]=r.split(`|`),c=new pt(tv(a,+s+n,o),t,i.length);i.forEach((e,t)=>c.setMatrixAt(t,e)),c.castShadow=c.receiveShadow=!0,c.computeBoundingSphere(),c.name=r,e.add(c)}return e}},iv={vang:`#d8a032`,tuong:`#e8c98a`,tuongTrong:`#eadfbf`,cot:`#d9a94a`,cotNen:null,cotHoa:`vua`,cotVien:null,de:`#d9b45e`,deVien:null,lan:`#e6d6a4`,lanTru:null,ngoi:`#9c4a2c`,kieuNgoi:`ngoiVay`,hoaNgoi:1,bung:`#c9a56a`,diem:`#a8321f`,hoi:`#8f2a1c`,hoiVien:null,cua:`#7d1f16`,khung:`#8f2a1c`,rang:null,bo:null,coMai:`#b5382a`,thap:null,thapVien:null,sanHien:`#c9a184`,sanHien2:`#8a3f30`,sanBac:`#b9a68c`,san:`#e4dccb`,san2:`#3c4a58`,cotTrong:`#1f1712`,cotTrongHoa:`rongCot`,tran:`#7c1f18`,bac:`#b8ab97`,da:0};function av(e={}){let t={...iv,...e},n=t.vang,r=t.kl??.5,i=(e,t,i={})=>q(e,t,{b:n,m:r,r:.7,...i}),a=(e,t={})=>q(`vua`,e,{r:.8,...t});q(`vua`,n,{r:.42,b:n,m:.5});let o=t.cotVien??n,s=t.hoiVien??n,c=t.bo??n,l=t.rang??n,u=t.deVien??t.de,d=t.thap??n,f=t.thapVien??n;return{vang:i(`khung`,n,{b:n,dai:1,r:.45}),bo:q(`vay`,c,{b:t.bo2??n,m:r*.7,r:.5,s:1.6}),ron:q(`ron`,t.ron??t.diem,{b:l,m:r,r:.55,dai:1}),rang:a(l,{r:.45}),via:a(t.via??l,{r:.45}),go:i(`khung`,t.diem,{dai:1}),ngoi:q(t.kieuNgoi,t.ngoi,{r:t.nhamNgoi??.62,p:t.hoaNgoi}),bungMai:a(t.bung),hoi:i(`hocheang`,t.hoi,{b:s,m:t.hoiKl??r,r:.6}),diem:i(`sen`,t.diem,{dai:1,b:t.diemVien??n}),tranHien:q(`tran`,t.tranHien??t.bung,{b:t.tranHien2??n,m:r*.5,r:.7,s:.5}),thap:i(t.thapHoa??`vua`,d,{b:f}),thapVien:q(`vua`,f,{r:.45,b:f,m:.4}),sen:i(`sen`,n,{dai:1}),coMai:i(`khung`,t.coMai,{dai:1}),lanVien:a(t.lanTru??t.lan),lanTru:i(`thoi`,t.lanTru??t.lan,{b:t.lanTruHoa??t.lanTru??t.lan,m:t.lanTruHoa?r:0,s:2.5}),lan:a(t.lan,{r:.55}),bup:t.bup?a(t.bup,{r:.5}):null,bacMat:q(t.bacHoa??`betong`,t.bac,{r:.85,s:.7,p:t.bacSoc?6:0}),bacDung:q(`vua`,t.bacDung??t.bac,{r:.85}),deThang:i(t.thangHoa??`vua`,t.thang??t.de,{b:t.thangHoa2??n,s:.9}),de:i(t.deHoa??`vua`,t.de,{b:t.deHoa2??n,s:1.2,r:.8}),deVien:a(u),deChan:a(t.deChan??u),deSen:i(`sen`,t.deSen??u,{dai:1,b:t.deSen2??t.deSen??u,m:t.deSen2?r:0}),vay:q(`vay`,t.vay??`#2f7a56`,{b:t.vay2??n,m:r,r:.5,s:1.4}),cot:i(t.cotHoa,t.cotNen??t.cot,{b:t.cotHoa2??n,m:t.cotHoaKl??r,s:t.cotHoa===`thoi`?1.5:.9,r:.6}),cotVien:a(o,{r:.45,b:o,m:.4}),cotDe:a(t.cotDe??o,{r:.55}),tuong:i(t.tuongHoa??`vua`,t.tuong,{r:.85,s:t.tuongHoa?.8:.35,p:t.tuongP??0}),tuongTrong:q(`vua`,t.tuongTrong,{r:.85,s:.35}),chanTuong:a(t.chanTuong??t.de),diemTuong:i(`day`,t.diemTuong??t.diem,{dai:1}),truAp:i(t.truApHoa??`vua`,t.truAp??t.tuong,{s:.9}),canhCua:i(`cua`,t.cua,{r:.5}),canhSo:i(`cuaSo`,t.cuaSo??t.cua,{r:.5}),song:a(t.song??n,{r:.5}),khung:i(`khung`,t.khung),tranCua:i(t.tranCuaHoa??`lua`,t.khung,{s:1}),bauCua:null,sanBac:q(`gachSan`,t.sanBac,{r:.85,s:.7,b:t.sanBac}),sanHien:q(`gachBong`,t.sanHien,{r:.5,s:.8,b:t.sanHien2,m:0}),daHien:i(`khung`,t.daHien??t.diem,{dai:1}),sanTrong:q(`gachBong`,t.san,{r:.32,s:.8,b:t.san2,m:0,p:t.sanCaro?5:0}),cotTrong:q(t.cotTrongHoa,t.cotTrong,{b:t.cotTrong2??n,m:.6,r:.28,s:.75}),tran:q(`tran`,t.tran,{b:n,m:.45,r:.6,s:.42}),diemTrong:i(`day`,t.tran,{dai:1}),xa:i(`khung`,t.tran,{dai:1}),tho:i(`day`,`#8c1f17`,{dai:1,r:.4}),thoSen:i(`sen`,`#a5231a`,{dai:1,b:n,r:.4}),thoDo:q(`khung`,`#a81f1c`,{b:n,m:.5,r:.55,s:1.2}),nen:a(`#fbf3da`,{r:.4}),binh:i(`lua`,`#2a5f8e`,{b:`#e9eef2`,m:0,r:.2,s:3}),la:a(`#3f7d3a`),hoaSen:a(`#e88fae`,{r:.5}),phuonXanh:a(`#2f66b0`),phuonLa:a(`#2f8a4a`),baoLam:q(`lua`,`#4a1a10`,{b:n,m:.6,r:.45,s:.55}),tham:q(`khung`,`#9c1b1b`,{b:`#c78a35`,m:0,r:.95,s:.6}),denSang:{...a(`#fff0c8`,{r:.3})},tuongPhu:q(`vua`,t.tuongPhu??`#e9dcb8`,{r:.88,s:.35}),khungPhu:a(t.khungPhu??`#b98a4a`),cuaPhu:i(`cua`,t.cuaPhu??`#6b3a22`,{b:t.cuaPhu2??`#a5703c`,m:0}),soPhu:i(`cuaSo`,t.soPhu??`#7a4a2a`,{b:t.cuaPhu2??`#a5703c`,m:0}),cotPhu:a(t.cotPhu??`#f0e6cb`),bungPhu:a(`#cdbb95`),maiTon:q(`ton`,t.maiTon??`#8f9a9c`,{r:.5,m:0,b:t.maiTon??`#8f9a9c`}),xiMang:q(`betong`,`#a8a294`,{r:.92,s:.5}),goMoc:i(`go`,`#5d3d24`,{b:`#7a5433`,m:0}),cotCo:a(t.cotCo??`#e2b13a`,{r:.45}),chieu:q(`gachBong`,`#c99a4a`,{b:`#9c3b2a`,m:0,r:.95,s:1.6}),tuongLang:[`#d9cdb0`,`#b9c9c4`,`#e2d9c8`,`#c9b79a`,`#a9b9c4`,`#dcc3a4`].map(e=>q(`vua`,e,{r:.9,s:.35})),tonLang:[`#8f9a9c`,`#a5a9a6`,`#7d8a90`,`#9a6a52`,`#5f7f94`].map(e=>q(`ton`,e,{r:.5,m:0,b:e})),ngoiLang:q(`ngoiVuong`,`#a5583a`,{r:.75,p:1}),cuaLang:i(`cua`,`#5f6f74`,{b:`#8a9a9c`,m:0}),chau:a(`#9a4a30`,{r:.6}),keAo:a(t.keAo??`#b9b2a2`),laSen:a(`#5d8f45`,{r:.5}),tranThap:i(`lua`,t.khung,{s:1}),dep:[`#2b2b30`,`#7a4a2a`,`#2f5f8a`,`#a83a34`,`#d8c49a`].map(e=>a(e)),thapCot:(t.thapCot??[[`#e9ddbc`,n,`#8c2a20`],[`#d9a23c`,`#a5321f`,`#5c1a12`],[`#7fb0c4`,`#e9ddbc`,`#a5321f`],[`#cf8f86`,n,`#5c1a12`]]).map(([e,t,n])=>[q(`vua`,e,{r:.75,s:.6}),q(`vua`,t,{r:.5,b:t,m:.25}),i(`cua`,n)]),cong:(([e,n,r,o,s])=>({a:a(e),b:a(n,{r:.5}),sen:i(`sen`,n,{dai:1,b:r}),hoa:i(t.congHoa??`day`,e,{b:r,s:.8}),banh:i(t.congBanh??`banhXe`,e,{b:r}),vom:i(`lua`,e,{b:r,s:.8}),tran:i(`lua`,e,{b:r,s:1}),t1:i(`vua`,o??n,{b:s??r}),t2:q(`vua`,s??r,{r:.45,b:s??r,m:.4})}))(t.cong??[`#d9a441`,`#a5321f`,n,`#d9a441`,n]),rao:(([e,n,r,i])=>({a:a(e),b:a(n),song:a(r),bup:a(i,{r:.5}),banh:q(t.raoHoa??`banhXe`,e,{b:r,m:0,r:.8})}))(t.rao??[`#e6cf96`,`#c9862e`,`#e9e0c4`,`#d9777f`]),tNagaCo:t.tNagaCo,tRong:t.tRong??`nagaVang`,tNaga:t.tNaga??`naga`,tSuTu:t.tSuTu??`suTu`,tChan:t.tChan??`chan`,tKrud:t.tKrud??`krud`,tKeynor:t.tKeynor??`keynor`,tMat:t.tMat??`vang`}}var ov=`uniform sampler2D uV1,uV2;uniform vec3 uV1o,uV1c,uV2o,uV2c;uniform vec4 uV1n,uV2n;uniform mat4 uSite;uniform vec3 uHat;uniform float uVon;
  vec4 docO(sampler2D t,vec3 o,vec3 c,vec4 n,vec3 p){vec3 g=clamp((p-o)/c,vec3(.5),n.xyz-.5);float y=clamp(g.y-.5,0.,n.y-1.),j=min(floor(y),n.y-2.),f=y-j;vec2 S=vec2(n.w*n.x,ceil(n.y/n.w)*n.z);vec2 a=vec2(mod(j,n.w)*n.x,floor(j/n.w)*n.z),b=vec2(mod(j+1.,n.w)*n.x,floor((j+1.)/n.w)*n.z);return mix(texture2D(t,(a+g.xz)/S),texture2D(t,(b+g.xz)/S),f);}
  vec4 docTroi(vec3 p,vec3 n){vec4 b=docO(uV2,uV2o,uV2c,uV2n,p+n*uV2c*.9);vec3 q=(p-uV1o)/(uV1c*uV1n.xyz),e=min(q,1.-q);float k=smoothstep(0.,.05,min(e.x,min(e.y+.04,e.z)));if(k>0.){vec4 a=docO(uV1,uV1o,uV1c,uV1n,p+n*uV1c*.95);b=mix(b,a,k);}return b;}
  float thoang(vec4 v,vec3 n){return clamp((.62*v.a+dot(v.rgb,n))/(.62+.5*n.y),0.,1.);}`,sv=class{constructor(){let e=()=>({value:new K(1,1,1)}),t=()=>({value:new nn(1,2,1,1)});this.u={uV1:{value:null},uV2:{value:null},uV1o:e(),uV1c:e(),uV2o:e(),uV2c:e(),uV1n:t(),uV2n:t(),uSite:{value:new u},uHat:{value:new G(7031342)},uVon:{value:0}},this.rt=[],this.va=e=>this.vaVao(e)}vaVao(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.()??``;return e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),Object.assign(n.uniforms,this.u),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
`+ov).replace(`#include <opaque_fragment>`,`if(uVon>.5){vec3 wP=(uSite*vec4(cameraPosition+transpose(mat3(viewMatrix))*(-vViewPosition),1.)).xyz,wN=normalize(mat3(uSite)*inverseTransformDirection(normal,viewMatrix)),wG=normalize(mat3(uSite)*inverseTransformDirection(nonPerturbedNormal,viewMatrix));vec4 tv=docTroi(wP,wG);float o1=thoang(tv,wN);vec3 rf=normalize(mat3(uSite)*inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix));float o2=thoang(tv,rf);reflectedLight.indirectDiffuse=reflectedLight.indirectDiffuse*o1+uHat*diffuseColor.rgb*(1.-o1)*(.35+.65*tv.a);reflectedLight.indirectSpecular*=o2*o2;outgoingLight=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse+reflectedLight.directSpecular+reflectedLight.indirectSpecular+totalEmissiveRadiance;}
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>n+`+troi`,e}async nuong(e,t,n,r=40,i=[],a){let o=new _e,s=t.parent,c=t.matrix.clone(),l=t.matrixAutoUpdate,d=new fe({side:2,colorWrite:!1}),f=new ct(1024,1024,{depthTexture:new S(1024,1024,fn),minFilter:ln,magFilter:ln}),p=new F(-1,1,1,-1,0,1),m=new F(-1,1,1,-1,0,1),h=(e,t)=>{let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r},g=new C({depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:201,uniforms:{t:{value:f.depthTexture},L:{value:new u},o:{value:new K},c:{value:new K},n:{value:new nn},j:{value:new K},d:{value:new K},w:{value:0}},vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D t;uniform mat4 L;uniform vec3 o,c,j,d;uniform vec4 n;uniform float w;void main(){vec2 p=floor(gl_FragCoord.xy),k=floor(p/n.xz);float y=k.y*n.w+k.x;if(y>=n.y)discard;vec3 g=vec3(p.x-k.x*n.x,y,p.y-k.y*n.z)+.5+j;vec4 q=L*vec4(o+g*c,1.);vec3 u=q.xyz*.5+.5;float v=(u.x<0.||u.y<0.||u.x>1.||u.y>1.)?1.:step(u.z-.0006,texture2D(t,u.xy).r);gl_FragColor=vec4(d*v,v)*w;}`}),_=new J(new ce(2,2),g);_.frustumCulled=!1;let v=new _e;v.add(_);let y=[];t.traverse(e=>{e.userData.khongNuong&&e.visible&&(y.push(e),e.visible=!1)});let b={rt:e.getRenderTarget(),ac:e.autoClear,sh:e.shadowMap.enabled,tm:e.toneMapping,ca:e.getClearAlpha(),cc:e.getClearColor(new G)},x=[];for(let e=0;e<r;e++){let t=(e+.5)/r,n=Math.sqrt(1-t*t),i=e*2.39996;x.push(new K(Math.cos(i)*n,t,Math.sin(i)*n))}this.rt.forEach(e=>e.dispose()),this.rt=n.map(e=>{let[t,n,r]=e.n,i=Math.max(1,Math.floor(Math.sqrt(n*r/t))),a=new ct(i*t,Math.ceil(n/i)*r,{type:ar,minFilter:W,magFilter:W,depthBuffer:!1});return a.W=i,a});let w=(n,r)=>{s?.remove(t),t.matrixAutoUpdate=!1,t.matrix.identity(),o.add(t),t.updateMatrixWorld(!0),e.shadowMap.enabled=!1,e.toneMapping=0,o.overrideMaterial=d,r(),o.overrideMaterial=null,o.remove(t),t.matrix.copy(c),t.matrixAutoUpdate=l,s?.add(t),t.updateMatrixWorld(!0),e.setRenderTarget(b.rt),e.autoClear=b.ac,e.shadowMap.enabled=b.sh,e.toneMapping=b.tm,e.setClearColor(b.cc,b.ca)};w(0,()=>{e.setClearColor(0,0);for(let t of this.rt)e.setRenderTarget(t),e.clear()});for(let t=0;t<r;t+=8)w(t,()=>{for(let a=t;a<Math.min(r,t+8);a++)n.forEach((t,n)=>{let s=x[a],c=new K(...t.o).addScaledVector(new K(...t.s),.5),l=Math.hypot(...t.s)/2;p.position.copy(c).addScaledVector(s,l+40),p.up.set(0,s.y>.95?0:1,+(s.y>.95)),p.lookAt(c),p.left=p.bottom=-l,p.right=p.top=l,p.near=1,p.far=l*2+45,p.updateProjectionMatrix(),p.updateMatrixWorld(!0),i.forEach((e,t)=>{e.visible=(a+t)%i.length<i.length*.6}),e.autoClear=!0,e.setRenderTarget(f),e.setClearColor(0,1),e.clear(),e.render(o,p),e.autoClear=!1;let u=g.uniforms,_=this.rt[n];u.L.value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),u.o.value.set(...t.o),u.c.value.set(t.s[0]/t.n[0],t.s[1]/t.n[1],t.s[2]/t.n[2]),u.n.value.set(t.n[0],t.n[1],t.n[2],_.W),u.j.value.set(h(a+1,2)-.5,h(a+1,3)-.5,h(a+1,5)-.5).multiplyScalar(.9),u.d.value.copy(s),u.w.value=1/r,o.overrideMaterial=null,e.setRenderTarget(_),e.render(v,m),o.overrideMaterial=d})}),a&&await a(t/r);i.forEach(e=>{e.visible=!1}),y.forEach(e=>{e.visible=!0});let T=this.u;n.forEach((e,t)=>{let n=t+1;T[`uV`+n].value=this.rt[t].texture,T[`uV${n}o`].value.set(...e.o),T[`uV${n}c`].value.set(e.s[0]/e.n[0],e.s[1]/e.n[1],e.s[2]/e.n[2]),T[`uV${n}n`].value.set(e.n[0],e.n[1],e.n[2],this.rt[t].W)}),T.uVon.value=1,f.depthTexture.dispose(),f.dispose(),g.dispose(),_.geometry.dispose(),d.dispose()}dat(e){e.updateWorldMatrix(!0,!1),this.u.uSite.value.copy(e.matrixWorld).invert()}bo(){this.rt.forEach(e=>e.dispose()),this.rt=[],this.u.uVon.value=0}},cv=[`Đản sanh: Thái tử ra đời dưới cây sala`,`Xuất gia: Thái tử rời hoàng cung trong đêm`,`Nàng Sujata dâng bát cơm sữa`,`Thành đạo dưới cội bồ đề`,`Bài giảng đầu tiên cho năm vị tỳ kheo`,`Nhập Niết bàn giữa hai cây sala`,`Cội bồ đề sau bàn thờ`,`Rắn thần Mucalinda che mưa cho đức Phật`],lv=Math.PI*2,uv;function dv(e,t,n,r,i,a,o=`#6f8f4a`){let s=e.createLinearGradient(0,0,0,n*.72);s.addColorStop(0,r),s.addColorStop(1,i),e.fillStyle=s,e.fillRect(0,0,t,n);for(let r=0;r<9;r++){let r=a()*t,i=n*(.08+a()*.28),o=24+a()*46;e.fillStyle=`rgba(255,250,238,.5)`;for(let t=0;t<5;t++)e.beginPath(),e.ellipse(r+(t-2)*o*.7,i+Math.sin(t*2)*o*.15,o*.6,o*.3,0,0,lv),e.fill()}for(let[r,i,a,s]of[[.5,`#7f9db0`,60,3.1],[.58,`#6d8f88`,40,5.3],[.66,o,16,7.7]]){e.fillStyle=i,e.beginPath(),e.moveTo(0,n);for(let i=0;i<=t;i+=16)e.lineTo(i,n*r-a*(Math.sin(i/t*s*2+s)*.6+Math.sin(i/t*s*5+1)*.4));e.lineTo(t,n),e.fill()}for(let r=0;r<260;r++){let r=n*(.72+a()*.28),i=a()*t;e.strokeStyle=`rgba(${40+a()*60|0},${80+a()*60|0},30,.6)`,e.lineWidth=2,e.beginPath(),e.moveTo(i,r),e.lineTo(i+4-a()*8,r-8-a()*10),e.stroke()}}function fv(e,t,n,r,i,a={}){e.strokeStyle=a.go??`#5b4028`,e.lineCap=`round`;for(let i=0;i<5;i++)e.lineWidth=r*(.075-i*.01),e.beginPath(),e.moveTo(t+(i-2)*r*.018,n),e.bezierCurveTo(t+(i-2)*r*.03,n-r*.3,t+(i-2)*r*.1,n-r*.45,t+(i-2)*r*.2,n-r*.62),e.stroke();let o=r*(a.tan??.42);for(let s=0;s<(a.n??420);s++){let s=i()*lv,c=Math.sqrt(i()),l=t+Math.cos(s)*c*o*1.25,u=n-r*.72+Math.sin(s)*c*o*.62,d=i();e.fillStyle=`rgb(${(a.la?.[0]??40)+d*60|0},${(a.la?.[1]??92)+d*66|0},${(a.la?.[2]??36)+d*26|0})`,e.save(),e.translate(l,u),e.rotate(i()*lv);let f=r*.03*(a.co??1);e.beginPath(),e.moveTo(0,-f*1.5),e.quadraticCurveTo(f*1.5,-f*.4,0,f*1.1),e.quadraticCurveTo(-f*1.5,-f*.4,0,-f*1.5),e.fill(),e.restore(),a.hoa&&i()<.16&&(e.fillStyle=a.hoa,e.beginPath(),e.arc(l,u,r*.012,0,lv),e.fill())}}var pv=(e,t,n,r)=>{let i=e.createRadialGradient(t,n,r*.2,t,n,r);i.addColorStop(0,`rgba(255,250,214,.95)`),i.addColorStop(.72,`rgba(255,232,150,.8)`),i.addColorStop(.88,`rgba(255,196,84,.95)`),i.addColorStop(1,`rgba(255,196,84,0)`),e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,lv),e.fill()};function mv(e,t,n,r,i={}){let a=i.da??`#e9bd8e`;if(i.vong&&pv(e,t,n,r*2.1),e.fillStyle=a,e.fillRect(t-r*.24,n+r*.5,r*.48,r*.6),e.beginPath(),e.ellipse(t,n,r*.62,r*.82,0,0,lv),e.fill(),e.fillStyle=i.toc??`#231c22`,i.troc?e.fillStyle=a:(e.beginPath(),e.ellipse(t,n-r*.3,r*.68,r*.62,0,Math.PI,lv),e.fill(),e.beginPath(),e.arc(t,n-r*.92,r*.3,0,lv),e.fill()),i.mu){e.fillStyle=`#e3ab38`,e.beginPath(),e.moveTo(t-r*.7,n-r*.34),e.lineTo(t-r*.4,n-r*.95),e.lineTo(t,n-r*1.95),e.lineTo(t+r*.4,n-r*.95),e.lineTo(t+r*.7,n-r*.34),e.fill(),e.strokeStyle=`#9a6414`,e.lineWidth=r*.08;for(let i of[.5,.8,1.1])e.beginPath(),e.moveTo(t-r*(.62-i*.26),n-r*i),e.lineTo(t+r*(.62-i*.26),n-r*i),e.stroke()}e.strokeStyle=`#5a3520`,e.lineWidth=r*.07;for(let i of[-1,1])e.beginPath(),e.arc(t+i*r*.26,n-r*.02,r*.15,.15,Math.PI-.15),e.stroke(),e.beginPath(),e.arc(t+i*r*.26,n-r*.1,r*.2,Math.PI+.5,lv-.5),e.stroke();e.beginPath(),e.moveTo(t,n),e.lineTo(t+r*.04,n+r*.22),e.stroke(),e.strokeStyle=`#a34a3c`,e.beginPath(),e.arc(t,n+r*.32,r*.16,.3,Math.PI-.3),e.stroke()}function hv(e,t,n,r,i={}){let a=i.ao??`#e0861d`,o=i.dam??`#a8560f`,s=i.da??`#e9bd8e`;if(i.sen)for(let i=-5;i<=5;i++)e.fillStyle=i%2?`#e79ab5`:`#f3bdcf`,e.beginPath(),e.ellipse(t+i*r*.1,n+r*.05,r*.075,r*.12,i*.16,0,lv),e.fill();e.fillStyle=a,e.beginPath(),e.ellipse(t,n-r*.08,r*.5,r*.13,0,0,lv),e.fill(),e.beginPath(),e.moveTo(t-r*.3,n-r*.1),e.quadraticCurveTo(t-r*.34,n-r*.5,t-r*.2,n-r*.62),e.lineTo(t+r*.2,n-r*.62),e.quadraticCurveTo(t+r*.34,n-r*.5,t+r*.3,n-r*.1),e.fill(),i.lung||(e.fillStyle=s,e.beginPath(),e.moveTo(t-r*.2,n-r*.62),e.lineTo(t+r*.02,n-r*.62),e.lineTo(t-r*.22,n-r*.3),e.lineTo(t-r*.29,n-r*.4),e.fill(),e.lineWidth=r*.085,e.lineCap=`round`,e.strokeStyle=s,e.beginPath(),e.moveTo(t-r*.24,n-r*.56),e.lineTo(t-r*.32,n-r*.28),e.lineTo(t-r*(i.cham?.3:.06),n-r*(i.cham?.06:.16)),e.stroke(),e.beginPath(),e.moveTo(t+r*.1,n-r*.16),e.lineTo(t-r*.06,n-r*.15),e.stroke()),e.strokeStyle=o,e.lineWidth=r*.014;for(let i=0;i<6;i++)e.beginPath(),e.moveTo(t+r*(.1+i*.02),n-r*.6),e.quadraticCurveTo(t+r*(0+i*.05),n-r*.35,t-r*(.2-i*.08),n-r*.14),e.stroke();for(let i of[-1,1])e.beginPath(),e.ellipse(t+i*r*.2,n-r*.08,r*.24,r*.07,0,0,lv),e.stroke();mv(e,t,n-r*.8,r*.15,i)}function gv(e,t,n,r,i={}){e.fillStyle=i.ao??`#e0861d`,e.beginPath(),e.moveTo(t-r*.11,n-r*.78),e.lineTo(t+r*.11,n-r*.78),e.quadraticCurveTo(t+r*.15,n-r*.4,t+r*.13,n),e.lineTo(t-r*.13,n),e.quadraticCurveTo(t-r*.15,n-r*.4,t-r*.11,n-r*.78),e.fill(),e.strokeStyle=i.dam??`rgba(80,30,10,.5)`,e.lineWidth=r*.01;for(let i=-2;i<=2;i++)e.beginPath(),e.moveTo(t+i*r*.03,n-r*.7),e.quadraticCurveTo(t+i*r*.05,n-r*.3,t+i*r*.05,n-r*.02),e.stroke();i.khan&&(e.fillStyle=i.khan,e.fillRect(t-r*.13,n-r*.52,r*.26,r*.05)),e.strokeStyle=i.da??`#e9bd8e`,e.lineWidth=r*.042,e.lineCap=`round`;for(let a of[-1,1])e.beginPath(),e.moveTo(t+a*r*.1,n-r*.74),e.lineTo(t+a*r*.16,n-r*.56),e.lineTo(t+(i.dang?i.dang*r*.2:a*r*.02),n-r*.6),e.stroke();mv(e,t,n-r*.89,r*.07,i)}var _v=(e,t,n)=>{for(let[r,i]of[[16,`#7a1c14`],[9,`#d9a13a`],[2,`#7a4a10`]])e.strokeStyle=i,e.lineWidth=r*2,e.strokeRect(0,0,t,n)},ey=[(e,t,n,r)=>{dv(e,t,n,`#7fb2cf`,`#f6e6c4`,r),fv(e,t*.52,n*.92,n*.95,r,{hoa:`#f6d8a0`,n:520}),gv(e,t*.5,n*.92,n*.56,{ao:`#c9476a`,khan:`#e3ab38`,mu:1,dang:.6}),gv(e,t*.3,n*.93,n*.48,{ao:`#3b7f8c`,mu:1}),gv(e,t*.72,n*.93,n*.48,{ao:`#6a9a4c`,mu:1});for(let r=0;r<7;r++)e.fillStyle=`#f3a9c2`,e.beginPath(),e.ellipse(t*(.56+r*.035),n*(.94-r*.004),13,7,0,0,lv),e.fill();gv(e,t*.62,n*.93,n*.23,{ao:`#f2e3bd`,vong:1,dang:.5})},(e,t,n,r)=>{dv(e,t,n,`#17254a`,`#5f6fa0`,r,`#3c5548`),e.fillStyle=`#fbf3cf`,e.beginPath(),e.arc(t*.82,n*.2,34,0,lv),e.fill();for(let i=0;i<80;i++)e.fillRect(r()*t,r()*n*.45,2,2);e.fillStyle=`#b98a45`,e.fillRect(0,n*.42,t*.24,n*.5);for(let r=0;r<3;r++)e.fillStyle=[`#a8542c`,`#c06a35`,`#d8903f`][r],e.beginPath(),e.moveTo(-10,n*(.42-r*.1)),e.lineTo(t*.27-r*34,n*(.42-r*.1)),e.lineTo(t*.15-r*20,n*(.28-r*.1)),e.lineTo(0,n*(.28-r*.1)),e.fill();let i=t*.56,a=n*.62;e.fillStyle=`#f4f1ea`,e.beginPath(),e.ellipse(i,a,120,46,-.08,0,lv),e.fill(),e.lineWidth=20,e.strokeStyle=`#f4f1ea`,e.lineCap=`round`;for(let[t,n,r,o]of[[-80,20,-140,110],[-60,26,-70,122],[70,20,130,90],[84,14,168,70]])e.beginPath(),e.moveTo(i+t,a+n),e.lineTo(i+r,a+o),e.stroke();e.lineWidth=42,e.beginPath(),e.moveTo(i+90,a-16),e.lineTo(i+150,a-84),e.stroke(),e.lineWidth=30,e.beginPath(),e.moveTo(i+150,a-88),e.lineTo(i+196,a-66),e.stroke(),e.strokeStyle=`#c9c0ae`,e.lineWidth=12,e.beginPath(),e.moveTo(i+76,a-40),e.lineTo(i+132,a-108),e.stroke(),e.fillStyle=`#a8231d`,e.fillRect(i-46,a-48,84,26),hv(e,i,a-30,190,{ao:`#d9a13a`,mu:1,vong:1,lung:1}),gv(e,t*.3,n*.93,n*.42,{ao:`#7a4a2c`}),e.fillStyle=`rgba(190,215,235,.75)`,e.beginPath(),e.ellipse(t*.6,n*.93,t*.33,26,0,0,lv),e.fill()},(e,t,n,r)=>{dv(e,t,n,`#8fc0d6`,`#fbeecb`,r),fv(e,t*.64,n*.9,n*.98,r,{n:560}),hv(e,t*.64,n*.86,n*.5,{vong:1,sen:1}),gv(e,t*.36,n*.93,n*.5,{ao:`#b23c5c`,khan:`#e3ab38`,dang:.8}),e.fillStyle=`#e3ab38`,e.beginPath(),e.ellipse(t*.455,n*.62,26,14,0,0,Math.PI),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.ellipse(t*.455,n*.618,22,8,0,0,lv),e.fill(),gv(e,t*.24,n*.94,n*.44,{ao:`#4c7f8c`,khan:`#d98a2c`});for(let[r,i]of[[.1,1],[.87,.8]])e.fillStyle=`#efe7d8`,e.beginPath(),e.ellipse(t*r,n*.84,58*i,26*i,0,0,lv),e.fill(),e.fillRect(t*r-42*i,n*.85,9,38*i),e.fillRect(t*r+30*i,n*.85,9,38*i),e.beginPath(),e.ellipse(t*r-66*i,n*.8,20*i,15*i,.4,0,lv),e.fill()},(e,t,n,r)=>{dv(e,t,n,`#3f6fa3`,`#f7d9a0`,r),fv(e,t*.5,n*.9,n*1.12,r,{n:900,tan:.5,co:1.2}),hv(e,t*.5,n*.86,n*.62,{vong:1,sen:1,cham:1});for(let[r,i]of[[.16,`#3f8a5c`],[.27,`#b23c3c`],[.74,`#3b6f9c`],[.85,`#8a5a9c`]])gv(e,t*r,n*.93,n*.42,{ao:i,khan:`#e3ab38`,mu:1})},(e,t,n,r)=>{dv(e,t,n,`#86b7d3`,`#fdeccb`,r),fv(e,t*.2,n*.86,n*.8,r),fv(e,t*.84,n*.86,n*.74,r),hv(e,t*.5,n*.72,n*.5,{vong:1,sen:1});for(let r=0;r<5;r++)hv(e,t*(.18+r*.16),n*(.95-Math.abs(r-2)*.02),n*.32,{ao:[`#d9781d`,`#c9641a`,`#e08d2a`,`#c9641a`,`#d9781d`][r],troc:1,lung:r===2});for(let[r,i]of[[.31,1],[.69,-1]])e.strokeStyle=`#a86a36`,e.fillStyle=`#b97a42`,e.beginPath(),e.ellipse(t*r,n*.76,40,17,0,0,lv),e.fill(),e.lineWidth=12,e.beginPath(),e.moveTo(t*r+i*32,n*.75),e.lineTo(t*r+i*50,n*.69),e.stroke(),e.beginPath(),e.ellipse(t*r+i*56,n*.68,15,9,0,0,lv),e.fill()},(e,t,n,r)=>{dv(e,t,n,`#4b5f92`,`#eec59b`,r,`#5f7f4c`),fv(e,t*.2,n*.8,n*.92,r,{hoa:`#fbf3e2`}),fv(e,t*.82,n*.8,n*.92,r,{hoa:`#fbf3e2`}),e.fillStyle=`#8c2a20`,e.fillRect(t*.22,n*.66,t*.56,40),e.fillStyle=`#e3ab38`,e.fillRect(t*.22,n*.66,t*.56,9),pv(e,t*.31,n*.53,74),e.fillStyle=`#e0861d`,e.beginPath(),e.moveTo(t*.35,n*.65),e.quadraticCurveTo(t*.37,n*.44,t*.48,n*.5),e.lineTo(t*.74,n*.58),e.lineTo(t*.74,n*.65),e.fill(),e.strokeStyle=`#a8560f`,e.lineWidth=3;for(let r=0;r<7;r++)e.beginPath(),e.moveTo(t*(.4+r*.045),n*(.49+r*.012)),e.quadraticCurveTo(t*(.43+r*.045),n*.58,t*(.4+r*.05),n*.65),e.stroke();e.save(),e.translate(t*.315,n*.555),e.rotate(-1.15),mv(e,0,0,30),e.restore();for(let r=0;r<6;r++)hv(e,t*(.16+r*.136),n*.96,n*.3,{ao:r%2?`#c9641a`:`#d9781d`,troc:1,lung:r%3==1})},(e,t,n,r)=>{let i=e.createRadialGradient(t/2,n*.55,40,t/2,n*.55,t*.6);i.addColorStop(0,`#ffeeb4`),i.addColorStop(.45,`#7fb4c9`),i.addColorStop(1,`#1f4a78`),e.fillStyle=i,e.fillRect(0,0,t,n),e.fillStyle=`#5f8a4a`,e.beginPath(),e.ellipse(t/2,n*1.05,t*.7,n*.24,0,0,lv),e.fill();for(let r=0;r<28;r++)e.save(),e.translate(t/2,n*.55),e.rotate(r/28*lv),e.fillStyle=`rgba(255,236,170,.22)`,e.beginPath(),e.moveTo(0,0),e.lineTo(-16,-n),e.lineTo(16,-n),e.fill(),e.restore();fv(e,t*.5,+n,n*1.35,r,{n:1700,tan:.56,co:1.05}),pv(e,t*.5,n*.52,n*.3)},(e,t,n,r)=>{dv(e,t,n,`#4d6d86`,`#b9cdc9`,r,`#4f7a4a`),e.strokeStyle=`rgba(235,245,250,.4)`,e.lineWidth=2;for(let i=0;i<150;i++){let i=r()*t,a=r()*n*.8;e.beginPath(),e.moveTo(i,a),e.lineTo(i-5,a+26),e.stroke()}let i=t*.5,a=n*.9;for(let[t,n]of[[60,`#1f5c40`],[44,`#2f7a56`],[8,`#d9a13a`]])for(let r=0;r<3;r++)e.strokeStyle=n,e.lineWidth=t,e.beginPath(),e.ellipse(i,a-r*46,170-r*20,26,0,0,lv),e.stroke();e.fillStyle=`#2f7a56`,e.beginPath(),e.ellipse(i,n*.4,190,175,0,0,lv),e.fill(),e.strokeStyle=`#d9a13a`,e.lineWidth=8,e.stroke();for(let t=-3;t<=3;t++){let r=t*.36,a=i+Math.sin(r)*176,o=n*.42-Math.cos(r)*176;e.fillStyle=`#37906a`,e.beginPath(),e.ellipse(a,o,28,36,r,0,lv),e.fill(),e.fillStyle=`#e3ab38`,e.beginPath(),e.moveTo(a-12+Math.sin(r)*24,o-Math.cos(r)*24),e.lineTo(a+Math.sin(r)*74,o-Math.cos(r)*74),e.lineTo(a+12+Math.sin(r)*24,o-Math.cos(r)*24),e.fill();for(let t of[-10,10])e.fillStyle=`#fff`,e.beginPath(),e.arc(a+t,o,5,0,lv),e.fill(),e.fillStyle=`#111`,e.beginPath(),e.arc(a+t,o,2.5,0,lv),e.fill()}hv(e,i,n*.72,n*.48,{vong:1})}];function ty(e){let t=new le,n=[],r=[],i=[],a=[],o=new K,s=new K,c=new u,l=new K(0,1,0);for(let t of e){let e=t.m.clone().multiply(c.compose(new K(t.x,t.y,t.z),new et().setFromAxisAngle(l,t.q??0),new K(1,1,1))),u=n.length/3,d=t.o%2,f=t.o>>1,p=t.w/t.h,m=0,h=1,g=0,_=1;if(p<2){let e=p/2;m=.5-e/2,h=.5+e/2}else{let e=2/p;g=0,_=e}s.set(0,0,1).transformDirection(e);for(let[a,c]of[[0,0],[1,0],[1,1],[0,1]])o.set((a-.5)*t.w,c*t.h,0).applyMatrix4(e),n.push(o.x,o.y,o.z),r.push(s.x,s.y,s.z),i.push((d+m+(h-m)*a)/2,1-(f+1-(g+(_-g)*c))/4);a.push(u,u+1,u+2,u,u+2,u+3)}return t.setAttribute(`position`,new it(n,3)),t.setAttribute(`normal`,new it(r,3)),t.setAttribute(`uv`,new it(i,2)),t.setIndex(a),t}function ny(e=e=>e,t=!1){if(!uv){let e=t?.5:1,n=1024,r=document.createElement(`canvas`);r.width=r.height=2048*e;let i=r.getContext(`2d`);ey.forEach((t,r)=>{i.save(),i.scale(e,e),i.translate(r%2*n,(r>>1)*512),i.beginPath(),i.rect(0,0,n,512),i.clip(),t(i,n,512,U(r*97+11)),_v(i,n,512),i.restore()}),uv=or(r,{rep:!1,aniso:8})}return e(new dn({map:uv,roughness:.7}))}var{PI:ry,max:iy,min:ay,round:oy,hypot:sy,sin:cy,cos:ly,atan2:uy,floor:dy,abs:fy}=Math,py=(e,t,n)=>e+(t-e)*n,my=(e,t,n)=>iy(t,ay(n,e));function hy(e,t,n,r,i={}){let a=e.k,o=e.bm;a.chay(0,0,0,t,n,[[.08,0,o.deChan],[.08,r*.25,o.de],[0,r*.3],[0,r*.8,o.deVien],[.1,r*.9],[.1,r]],o.de),a.q([-t-.1,r,n+.1],[t+.1,r,n+.1],[t+.1,r,-n-.1],[-t-.1,r,-n-.1],i.mat??o.sanHien),ra(e,0,r,0,t+.1,n+.1)}function gy(e,t,n,r,i,a=0){let o=e.k,s=e.bm,c=iy(2,oy(i/.17)),l=c*.3;o.o(t,0,n,a,t=>{for(let e=0;e<c;e++){let n=i*(c-e)/c,a=l*e/c,o=l*(e+1)/c;t.q([-r/2,n,a],[-r/2,n,o],[r/2,n,o],[r/2,n,a],s.bacMat),t.q([-r/2,n-i/c,o],[r/2,n-i/c,o],[r/2,n,o],[-r/2,n,o],s.bacDung);for(let e of[-1,1])t.q(...e>0?[[r/2,0,o],[r/2,0,a],[r/2,n,a],[r/2,n,o]]:[[-r/2,0,a],[-r/2,0,o],[-r/2,n,o],[-r/2,n,a]],s.de)}ra(e,0,i,l/2,r/2,l/2,0),e.san.at(-1).doc=1})}function _y(e,t,n,r={}){let i=e.k,a=e.bm,o=r.nen??.8,s=r.hc??my(n*.26,3.6,5.2),c=t/2,l=n/2,u=ay(2.4,n*.2),d=c-1.6,f=l-.6-u,p=-l+1.1,m=o+s,h={H:o,yE:m};hy(e,c-.5,l-.5,o);let g=iy(3,oy(t/4)|1),_=c-.95,v=l-.95;for(let t=0;t<=g;t++)na(e,py(-_,_,t/g),o,v,s,.22,{kieu:r.cot??e.p.cot.kieu});for(let t of[-1,1])for(let n of[v-u])na(e,t*_,o,n,s,.22,{kieu:r.cot??e.p.cot.kieu});for(let n of[0])gy(e,n,l-.4,ay(5,t*.3),o);if(t>20)for(let n of[-1,1])gy(e,n*t*.32,l-.4,2.2,o);let y=f-p,b=(f+p)/2,x=s+.05,S=ay(3,s*.72),C=iy(2,oy(d*2/3.4)-3),w=[-1,0,1].map(e=>({c:e*d*.5,w:e?1.6:2.4,h:e?S:S+.15,loai:`cua`,mo:2.6,tran:.8}));for(let e of[-1,1])if(d>7)for(let t of[.25,.75])w.push({c:e*d*t*1.04,w:1.1,h:s*.4,y:1,loai:`song`,mo:0,tran:.7});i.o(0,o,f,0,()=>di(e,d*2,x,.24,w)),i.o(0,o,p,ry,()=>di(e,d*2,x,.24,Array.from({length:C+2},(e,t)=>({c:py(-d,d,(t+.5)/(C+2)),w:1.1,h:s*.4,y:1,loai:`canh`,mo:2,tran:.6}))));for(let t of[-1,1])i.o(t*d,o,b,t*ry/2,()=>di(e,y,x,.24,Array.from({length:iy(1,oy(y/3.6))},(e,t,n=iy(1,oy(y/3.6)))=>({c:py(-y/2,y/2,(t+.5)/n),w:1.1,h:s*.4,y:1,loai:`canh`,mo:2,tran:.6}))));if(i.q([-d,o+.012,f],[d,o+.012,f],[d,o+.012,p],[-d,o+.012,p],a.sanTrong),i.q([-d,m-.05,p],[d,m-.05,p],[d,m-.05,f],[-d,m-.05,f],a.tran),e.trong){let t=iy(3,oy(d*2/5)|1),n=y>7?[b-y*.22,b+y*.22]:[];for(let r=1;r<t;r++)for(let i of n)na(e,py(-d,d,r/t),o,i,s-.05,.2,{kieu:`tron`,b:a.cot});i.o(0,o,p+1.5,0,t=>{let n=ay(2.2,d*.4);t.chay(0,0,0,n,.95,[[.1,0,a.thoSen],[0,.28,a.tho],[0,.75,a.vang],[.08,.85]],a.tho),t.hop(0,.83,0,n*2+.16,.02,2.06,a.tho),t.vuong(0,.85,-.1,[[.75,0,a.thoSen],[.6,.2,a.vang],[.66,.3],[0,.31]],a.tho),e.t.dat(t,`phat-ngoi`,e.p.phat??`phat`,0,0,1.14,-.1,0,1.35);for(let e of[-1,1]){t.xoay(e*n*.72,.85,.3,[[.08,0],[.15,.1],[.12,.22],[.06,.3],[.09,.36]],8,a.binh);for(let r=0;r<4;r++){let i=r*1.7;t.xoay(e*n*.72+ly(i)*.1,1.3+r*.05,.3+cy(i)*.1,[[.02,0],[.07,.05],[.05,.1],[.005,.17]],6,a.hoaSen)}}hi(e,0,0,0,n+.1,1.05,2.4),h.tho=Y(e,0,1.8,0)});for(let e of[-1,1])i.q([e>0?1.3:-d+1,o+.03,b+.9],[e>0?d-1:-1.3,o+.03,b+.9],[e>0?d-1:-1.3,o+.03,b-.9],[e>0?1.3:-d+1,o+.03,b-.9],a.chieu);for(let t of d>9?[-.5,0,.5]:[0])e.den.push({p:Y(e,t*d,m-.9,b),m:0xffe6c0,i:42,r:iy(11,d)})}i.chay(0,m-.3,0,_+.2,v+.2,[[0,0,a.daHien],[0,.3]],a.daHien),i.chay(0,m-.3,0,_-.2,v-.2,[[0,.3],[0,0]],a.daHien);let T=2.1,E=m+T*.62;ta(e,{hx0:c,hz0:l,y0:m,hx1:c-T,hz1:l-T,y1:E,tran:[d,ay(f,-p),m-.02]});let D=c-T,O=l-T,k=E;i.chay(0,k-.2,0,D,O,[[-.05,0,a.coMai],[-.05,.5]],a.coMai),k+=.3;let A=ay(O*(r.doc??1.22),9),j=O+.35,M=D+.4,ee=ay(2.4,M*.2);pi(e,{x0:-M+ee,x1:M-ee,hz:j,y0:k,h:A,dau:[1,1],hoi:[0,0]});for(let t of[-1,1])pi(e,{x0:t>0?M-ee-.6:-M,x1:t>0?M:-M+ee+.6,hz:j-.07,y0:k-.02,h:A-.6,dau:t>0?[0,1]:[1,0],hoi:t>0?[0,1]:[1,0]});if(r.ngang!==0){let t=ay(M*.42,j*.75),n=A*.08,r=ay(t*1.3,A*.84-n),a=gi(j,n/A)+.6;i.o(0,0,0,ry/2,()=>pi(e,{x0:-a,x1:a,hz:t,y0:k+n,h:r}))}if(r.thap){let t=ay(1.6,j*.28),n=r.hThap??t*4.6;for(let o of r.thap===3?[0,-M*.52,M*.52]:[0])i.vuong(o,k+A*.6,0,[[t*.95,0],[t*.95,A*.32]],a.thap),mi(e,{x:o,y:k+A*.86,r:t*(o?.8:1),h:n*(o?.8:1),tang:5,kieu:r.kieuThap??`angkor`})}return h.dinh=k+A,h.truoc=Y(e,0,0,l+5),h.giua=Y(e,0,o+1.6,f-2.2),h}function e2(e,t,n,r={}){let i=e.k,a=e.bm,o=r.tang??1,s=3.4,c=.35,l=t/2,u=n/2,d=r.kieu===`ton`,f=n>6.5&&!d?1.9:0,p=u-.5-f,m=l-.5,h=-u+.5,g=r.tuong??a.tuongPhu,_=d?r.mai??a.maiTon:a.ngoi,v={...a,ngoi:_,...d?{bo:{..._,l:a.vang.l}}:0};i.chay(0,0,0,l-.3,u-.3,[[0,0],[0,c]],a.de),i.q([-l+.3,c,u-.3],[l-.3,c,u-.3],[l-.3,c,-u+.3],[-l+.3,c,-u+.3],a.sanHien),ra(e,0,c,0,l-.3,u-.3);let y=c+s*o,b=(e,t,n,r,o,s,c)=>i.o(e,t,s,o,e=>{e.hop(0,-.06,.03,n+.22,r+.16,.08,a.khungPhu,{bo:`bd`}),e.q([-n/2,0,.08],[n/2,0,.08],[n/2,r,.08],[-n/2,r,.08],c,[0,0,1,1])});i.chay(0,c,(p+h)/2,m,(p-h)/2,[[0,0],[0,s*o]],g),hi(e,0,0,(p+h)/2,m,(p-h)/2,y);let x=iy(2,oy(t/3.4));for(let t=0;t<o;t++){let r=c+t*s;for(let t=0;t<x;t++){let n=py(-m,m,(t+.5)/x),i=t%3==1||x<3&&t===0;b(n,r+(i?.02:1),i?1.2:1.1,i?2.3:1.35,0,p,i?a.cuaPhu:a.soPhu),e.net>.6&&b(n,r+1,1.1,1.35,ry,h,a.soPhu)}if(n>5)for(let e of[-1,1])b(e*m,r+1,1.1,1.35,e*ry/2,(p+h)/2,a.soPhu)}if(f){let n=iy(2,oy(t/3.8));for(let r=0;r<o;r++){let o=c+r*s;for(let t=0;t<=n;t++){let c=py(-l+.55,l-.55,t/n);i.vuong(c,o,u-.55,[[.17,0],[.17,.3],[.13,.34],[.13,2.9],[.2,3.1],[.2,s]],a.cotPhu),r||hi(e,c,0,u-.55,.17,.17,3)}r&&(i.hop(0,o-.22,u-.5-f/2,t-.6,.22,f+.3,g,{bo:``}),i.o(0,0,0,0,()=>{let t=e.vat.length;ea(e,-l+.55,u-.5,l-.55,u-.5,o,{h:.9}),e.vat.length=t}))}}let S=e.bm;e.bm=v;let C=d?u*.42:ay(u*.78,4.2);if(d)pi(e,{x0:-l,x1:l,hz:u,y0:y,h:C,c:0,dau:[0,0],hoi:[1,1],thut:.5,via:0,rong:0});else if(r.don===0){let t=ay(1.6,u*.4);ta(e,{hx0:l,hz0:u,y0:y,hx1:l-t,hz1:u-t,y1:y+t*.62,rong:0}),pi(e,{x0:-l+t-.3,x1:l-t+.3,hz:u-t+.25,y0:y+t*.62+.1,h:(u-t)*1.05,via:1.1,rong:0})}else pi(e,{x0:-l,x1:l,hz:u,y0:y,h:C,dau:[1,1],via:1.3,rong:0,thut:.7});return i.q([-l,y-.02,-u],[l,y-.02,-u],[l,y-.02,u],[-l,y-.02,u],a.bungPhu),e.bm=S,{dinh:y+C,truoc:Y(e,0,0,u+3)}}function t2(e,t,n,r={}){let i=e.k,a=e.bm,o=ay(t,n)/2,s=.55;r.tuong&&r.tuong!==`trong`&&e.den.push({p:Y(e,0,3.05,o*.62),m:0xffdca8,i:9,r:8}),hy(e,o-.3,o-.3,s),gy(e,0,o-.2,1.7,s);for(let t of[-1,1])for(let n of[-1,1])na(e,t*(o-.55),s,n*(o-.55),3.1,.15,{kieu:`tron`});let c=3.6500000000000004;return i.q([-o,3.6300000000000003,-o],[o,3.6300000000000003,-o],[o,3.6300000000000003,o],[-o,3.6300000000000003,o],a.tran),ta(e,{hx0:o,hz0:o,y0:c,hx1:o*.56,hz1:o*.56,y1:c+o*.5}),i.chay(0,c+o*.5-.1,0,o*.54,o*.54,[[0,0],[0,.5]],a.coMai),ta(e,{hx0:o*.72,hz0:o*.72,y0:c+o*.5+.4,hx1:.22,hz1:.22,y1:c+o*1.3+.4}),mi(e,{y:c+o*1.3+.3,r:.32,h:2.2,kieu:`kim`}),r.tuong===`phat-naga`?n2(e,0,s,-.1,1.7):r.tuong===`trong`?(i.o(0,1.8,0,0,e=>e.o(0,0,0,0,e=>{for(let t of[-1,1])e.hop(t*.75,-1.25,0,.12,1.7,.7,a.goMoc);e.ong([[-.7,0,0],[-.35,0,0],[0,0,0],[.35,0,0],[.7,0,0]],[.4,.5,.53,.5,.4],14,a.thoDo);for(let t of[-1,1])e.ong([[t*.7,0,0],[t*.701,0,0]],[.4,.001],14,a.nen)})),hi(e,0,s,0,.9,.5,1.8)):r.tuong&&(i.vuong(0,s,0,[[.75,0,a.thoSen],[.6,.3,a.tho],[.66,.5,a.vang],[0,.51]],a.tho),e.t.dat(i,r.tuong,r.bang??e.p.phat??`phat`,0,0,1.05,0,0,r.co??1.5),hi(e,0,s,0,.8,.8,2)),{dinh:c+o*1.3+2.4,truoc:Y(e,0,0,o+2.5)}}function n2(e,t,n,r,i,a){let o=e.k,s=e.bm;o.o(t,n,r,0,t=>{for(let e=0;e<3;e++)t.xoay(0,e*.17*i,0,[[.42-e*.035,0],[.47-e*.035,.085],[.42-e*.035,.17]].map(e=>[e[0]*i,e[1]*i]),12,s.vay);e.t.dat(t,`phat-ngoi`,a??`phatSon`,0,0,.5*i,.02*i,0,i*.9),e.t.dat(t,`naga`,s.tNaga,0,0,.3*i,-.32*i,0,i*1.05),hi(e,0,0,0,.5*i,.5*i,2)})}function r2(e,t,n={}){let r=e.k,i=e.bm,[a,o,s]=n.b??i.thapCot[(n.i??0)%i.thapCot.length],c=t*.17,l={...o,l:i.sen.l,dai:1,ti:2.2},u=+(e.net>.6);r.vuong(0,0,0,[[c*1.55,0,o],[c*1.55,t*.035,l],[c*1.42,t*.07,a],[c*1.42,t*.1,o],[c*1.5,t*.12,o],[c*1.2,t*.121,l],[c*1.1,t*.16,a],[c*1.1,t*.185,o],[c*1.18,t*.2,o],[c*.95,t*.201,a],[c*.92,t*.38,l],[c*1.1,t*.41,o],[c*1.12,t*.43,o],[c*.8,t*.45]],a,{g:u});for(let e=0;e<4;e++){let n=e*ry/2;r.o(cy(n)*c*.96,0,ly(n)*c*.96,n,e=>{e.q([-c*.34,t*.2,.02],[c*.34,t*.2,.02],[c*.34,t*.32,.02],[-c*.34,t*.32,.02],s,[0,0,1,1]),e.tam([[-c*.62,t*.33],[c*.62,t*.33],[c*.4,t*.4],[c*.16,t*.43],[0,t*.5],[-c*.16,t*.43],[-c*.4,t*.4]],.06,.08,i.tranThap,{canh:o})})}n.kieu===`chuong`?r.xoay(0,0,0,[[c*.86,t*.45,l],[c*.9,t*.5,a],[c*.7,t*.6,a],[c*.42,t*.67,l],[c*.5,t*.7,o],[c*.3,t*.73,a],[c*.24,t*.8,o],[c*.3,t*.81,o],[c*.15,t*.88,o],[c*.19,t*.89,o],[c*.06,t*.95,o],[.01,t]],10,a):n.kieu===`mat`?(r.vuong(0,0,0,[[c*.8,t*.45,a],[c*.7,t*.56,l],[c*.8,t*.59,o],[c*.6,t*.6]],a,{g:u}),e.t.dat(r,`bon-mat`,n.bang??`da`,1,0,t*.66,0,0,t*.42)):(e.bm={...i,thap:a,thapVien:o},mi(e,{y:t*.44,r:c*.84,h:t*.56,tang:4,kieu:n.kieu??`nhon`,b1:a,b2:o}),e.bm=i),hi(e,0,0,0,c*1.5,c*1.5,t*.4)}function i2(e,t={}){let n=e.k,r=e.bm,i=r.cong,a=t.w??4.6,o=t.h??4.6,s=.62,c=t.thap??3,l=a/2+s;for(let a of[-1,1]){n.vuong(a*l,0,0,[[s*1.25,0,i.a],[s*1.25,.5,i.sen],[s*1.05,.75,i.hoa],[s,o-.7,i.sen],[s*1.28,o-.35,i.b],[s*1.3,o]],i.a,{g:+(e.net>.6)}),hi(e,a*l,0,0,s*1.2,s*1.2,o);let c=a*(l+s+1.15);if(n.hop(c,0,0,1.9,o*.62,.5,i.a),n.q([c-.8,.5,.26],[c+.8,.5,.26],[c+.8,o*.56,.26],[c-.8,o*.56,.26],i.banh,[0,0,1,1]),n.q([c+.8,.5,-.26],[c-.8,.5,-.26],[c-.8,o*.56,-.26],[c+.8,o*.56,-.26],i.banh,[0,0,1,1]),hi(e,c,0,0,1,.3,3),n.vuong(a*(l+s+2.3),0,0,[[.42,0],[.42,o*.66,i.sen],[.5,o*.7,i.b],[.5,o*.74]],i.a),hi(e,a*(l+s+2.3),0,0,.45,.45,3),mi(e,{x:a*(l+s+2.3),y:o*.74,r:.42,h:2.1,tang:3,kieu:t.kieu??`angkor`,b1:i.t1,b2:i.t2}),t.canh){let o=t.canh,s=1.77,c=a*(l+.3);if(n.hop(c,0,s,1,.85,1.2,i.a),hi(e,c,0,s,.55,.65,2.4),o===`naga`){let i=[],o=t.dai??9;for(let e=0;e<=10;e++){let t=e/10;i.push([c+a*1.2*t*0,.75+cy(t*ry*4)*.16,2.07+(1-t)*0+o*(1-t)*0+(t-1)*-0])}e.t.dat(n,`naga`,r.tNaga,0,c,.75,2.12,0,1.5)}else e.t.dat(n,o,o===`chan`?r.tChan:r.tSuTu,0,c,.85,s,0,o===`chan`?2.2:1.7)}}n.hop(0,o,0,a+s*4.6,.3,s*2.7,i.b,{bo:``}),n.hop(0,o+.3,0,a+s*4,1.25,s*2.1,i.a,{bo:`d`}),n.chay(0,o+1.55,0,a/2+s*2,s*1.05,[[0,0,i.sen],[.25,.3,i.b],[.28,.42],[0,.43]],i.b),n.q([-a/2-s*2,o+1.98,s*1.05],[a/2+s*2,o+1.98,s*1.05],[a/2+s*2,o+1.98,-.651],[-a/2-s*2,o+1.98,-.651],i.a);for(let t of[1,-1])e.bien.push({m:n.mt(),x:0,y:o+.93,z:t*.671,w:a+1.4,h:1.02,q:t>0?0:ry});for(let e of[-1,1])n.o(0,o,e*s*.7,e>0?0:ry,e=>e.tam([[-a/2,0],[-a/2,-1.2],[-a*.36,-.62],[-a*.14,-.46],[0,-.16],[a*.14,-.46],[a*.36,-.62],[a/2,-1.2],[a/2,0]],0,.1,i.vom,{met:1}));let u=o+1.96,d=t.kieu??`angkor`,f=t.hThap??4.4,p=(t,r)=>{let a=.95*r;n.vuong(t,u,0,[[a*1.12,0,i.sen],[+a,.35,i.a],[a*.95,1.05*r,i.b],[a*1.1,1.2*r],[a,1.21*r]],i.a);for(let e=0;e<4;e++)n.o(t+cy(e*ry/2)*a*.99,u+.35,ly(e*ry/2)*a*.99,e*ry/2,e=>e.tam([[-a*.7,0],[a*.7,0],[a*.62,.55*r],[a*.3,.95*r],[0,1.5*r],[-a*.3,.95*r],[-a*.62,.55*r]],.04,.06,i.tran,{canh:i.b}));mi(e,{x:t,y:u+1.2*r,r:a,h:f*r,tang:5,kieu:d,b1:i.t1,b2:i.t2})};if(p(0,1.12),c>=3)for(let e of[-1,1])p(e*(a/2+s*.9),.82);if(c>=5)for(let e of[-1,1])p(e*(a/4+s*.5),.62);return e.sanCong=[a,s],{dinh:u+f*1.4,rong:a+s*2+6.4,truoc:Y(e,0,0,7)}}function a2(e,t,n=[],r={}){let i=e.k,a=e.bm.rao,o=e.net<=.6,s=1.55;for(let c=0;c<t.length-1;c++){let[l,u]=t[c],[d,f]=t[c+1],p=sy(d-l,f-u),m=iy(1,oy(p/3.2)),h=-uy(f-u,d-l);for(let t=0;t<m;t++){let c=t/m,g=(t+1)/m;py(l,d,c),py(u,f,c);let _=py(l,d,(c+g)/2),v=py(u,f,(c+g)/2),y=p/m;n.some(e=>sy(e[0]-_,e[1]-v)<e[2]+y*.3)||i.o(_,0,v,h,t=>{if(t.hop(0,0,0,y,.5,.2,a.a,{bo:`dlr`}),t.hop(0,1.3900000000000001,0,y,.1,.16,a.b,{bo:`lr`}),r.kieu)t.q([-y/2,.5,.05],[y/2,.5,.05],[y/2,1.3900000000000001,.05],[-y/2,1.3900000000000001,.05],a.banh,[0,0,oy(y/1.1),1]),t.q([y/2,.5,-.05],[-y/2,.5,-.05],[-y/2,1.3900000000000001,-.05],[y/2,1.3900000000000001,-.05],a.banh,[0,0,oy(y/1.1),1]);else{let e=o?5:9;for(let n=0;n<e;n++)t.vuong(py(-y/2,y/2,(n+1)/(e+1)),.5,0,o?[[.035,0],[.035,.93]]:[[.03,0],[.045,.3],[.03,.55],[.03,.89]],a.song)}t.vuong(-y/2,0,0,[[.2,0],[.2,.55],[.17,.56],[.17,s],[.24,1.61],[.24,1.71],[.1,1.73]],a.a),o?t.vuong(-y/2,1.72,0,[[.06,0],[.15,.12],[.01,.46]],a.bup):t.xoay(-y/2,1.72,0,[[.06,0],[.17,.1],[.14,.26],[.01,.5]],7,a.bup),hi(e,0,0,0,y/2,.15,s)})}}}function o2(e,t=13){let n=e.k,r=e.bm;n.vuong(0,0,0,[[1.5,0,r.deChan],[1.5,.3,r.deSen],[1.3,.55,r.de],[1.3,.85,r.deVien],[1.4,.95,r.vang],[0,.96]],r.de,{g:1});for(let t=0;t<4;t++){let i=t*ry/2;e.t.dat(n,`naga5`,r.tNagaCo??r.tNaga,1,cy(i)*.75,.9,ly(i)*.75,i,.95)}n.xoay(0,.9,0,[[.3,0,r.vay],[.26,2.2,r.vang],[.32,2.35,r.vang],[.1,2.5,r.cotCo],[.06,t-1],[.12,t-.95,r.vang],[.02,t-.4]],8,r.cotCo),hi(e,0,0,0,1.45,1.45,2),e.co.push({p:Y(e,.06,t-2.1,0),kieu:`phat`})}function s2(e,t){let n=e.k,r=e.bm,i=16.4,a=2.5;n.q([-16.4,.05,a],[i,.05,a],[i,.05,-2.5],[-16.4,.05,-2.5],r.xiMang),ra(e,0,.05,0,i,a);for(let t=0;t<=6;t++)for(let i of[-1,1]){let a=py(-16.4+.4,15.999999999999998,t/6);n.vuong(a,0,i*2.2,[[.16,0],[.16,.4],[.1,.45],[.1,2.7],[.18,2.9],[.18,3]],r.cotPhu),hi(e,a,0,i*2.2,.16,.16,3)}for(let e=0;e<6;e++){let t=py(-11,11,e/5);for(let e of[-1,1])n.hop(t,.05,e*.62,.1,.85,.1,r.goMoc);n.hop(t,.62,0,.12,.1,1.5,r.goMoc,{bo:``})}return hi(e,0,0,0,15.2,.75,2),pi(e,{x0:-16.4,x1:i,hz:2.85,y0:3,h:1.9,dau:[1,1],hoi:[1,1],thut:.4,via:1.2,rong:0}),n.hop(0,2.8,2.2,i*2-.6,.2,.14,r.goMoc,{bo:``}),n.hop(0,2.8,-2.2,i*2-.6,.2,.14,r.goMoc,{bo:``}),e.ghe={m:n.mt(),y:.98},{truoc:Y(e,6,0,5.7),giua:Y(e,3,1,0)}}function c2(e,t,n,r={}){let i=e.k,a=e.bm,o=t/2,s=n/2;i.chay(0,0,0,o,s,[[.35,0],[.35,.42],[0,.43]],a.keAo),i.chay(0,0,0,o,s,[[0,.43],[0,0]],a.keAo),hi(e,0,0,0,o+.3,s+.3,1),e.nuoc.push({m:i.mt(),a:o,b:s});let c=7,l=()=>(c=c*16807%0x7fffffff)/0x7fffffff,u=ay(e.net>.6?90:36,t*n*.22|0);for(let e=0;e<u;e++){l()*6.3;let t=(l()*2-1)*(o-.6),n=(l()*2-1)*(s-.6);if(r.giua&&sy(t,n)<2.4)continue;let c=.28+l()*.3,u=.14+(e%4==0?.3+l()*.25:0);if(i.xoay(t,u,n,[[c,.05],[c*.5,.02],[0,0]],8,a.laSen),u>.2&&i.xoay(t,.05,n,[[.012,0],[.012,u-.05]],5,a.laSen),e%5==0){let e=.5+l()*.35;i.xoay(t+.3,.05,n+.2,[[.012,0],[.012,e]],5,a.laSen),i.xoay(t+.3,e,n+.2,[[.03,0],[.13,.08],[.11,.18],[.01,.3]],7,a.hoaSen)}}r.giua&&(i.vuong(0,0,0,[[1.5,0,a.de],[1.5,.5,a.deSen],[1.2,.85,a.deVien],[1.3,.95,a.vang],[0,.96]],a.de,{g:1}),n2(e,0,.95,0,1.9))}function l2(e,t,n=`phatSon`){let r=e.k,i=e.bm,a=t*.19;r.vuong(0,0,0,[[a*1.7,0],[a*1.7,.5,i.deSen],[a*1.5,1,i.deVien],[a*1.55,1.2],[a*1.2,1.21]],i.de,{g:1}),ra(e,0,1.2,0,a*1.5,a*1.5);for(let e=0;e<3;e++)r.xoay(0,1.2+e*.35,0,[[a*(1-e*.08),0,{...i.hoaSen,l:i.sen.l,dai:1,ti:1.1}],[a*(1.2-e*.1),.5],[a*(.95-e*.08),.52]],18,i.hoaSen);e.t.dat(r,`phat-dung`,n,0,0,2.3,0,0,t),hi(e,0,0,0,a*1.7,a*1.7,4)}function u2(e,t,n={}){let r=e.k,i=e.bm,a=t/3.01,o=n.h??5.5,s=t/2+2,c=8.5,l=oy(s*2/4.6);hy(e,s+1.5,10,.45,{mat:i.sanBac}),gy(e,0,10.1,9,.45),r.chay(0,.45,0,s-1.6,6.7,[[0,0],[0,o-.45]],i.tuong),hi(e,0,0,0,s-1.6,6.7,o);for(let t of[-1,1])r.o(0,.45,t*8.1,t>0?0:ry,t=>{for(let n=0;n<=l;n++){let r=py(-s+.5,s-.5,n/l);if(t.vuong(r,0,0,[[.42,0],[.42,.5],[.32,.55],[.32,o-2.1],[.46,o-1.8],[.46,o-1.5]],i.cot),hi(e,r,0,0,.42,.42,3),n<l){let n=(s*2-1)/l,a=[[0,o-1.5]];for(let e=0;e<=10;e++){let t=e/10;a.push([n*t,o-2.6+cy(t*ry)*1])}a.push([n,o-1.5]),t.o(r,0,0,0,e=>e.tam(a,0,.5,i.tuong,{met:1})),e.net>.6&&fi(t,r+n/2,o-.45,.1,0,1.2,1,i.vang)}}t.hop(0,o-1.5,0,s*2-.4,.6,.9,i.diemTuong,{bo:``})});r.hop(0,o-.5,0,s*2+.6,.5,17.6,i.lanVien,{bo:``});let u=e.vat.length,d=e.san.length;for(let t of[-1,1])ea(e,-s,t*c,s,t*c,o,{h:1.1});for(let t of[-1,1])ea(e,t*s,-8.5,t*s,c,o,{h:1.1});e.vat.length=u,e.san.length=d,r.chay(0,o,0,s-2.2,5.6,[[.2,0,i.deSen],[0,.7,i.vang],[.1,.9]],i.de),r.hop(0,o+.88,0,s*2-4.2,.03,11.4,i.vang),e.t.dat(r,`phat-nam`,`phatNam`,0,0,o+.9,0,0,a),e.dac.push({ten:`phat-nam`,p:Y(e,0,o+8,0),t:Y(e,2,0,50.5),mep:[Y(e,-26,0,0),Y(e,26,0,0)]})}function d2(e,t=25){let n=e.k,r=e.bm,i=6.2,a=3.4;for(let t=0;t<3;t++){let o=i+(2-t)*1.5,s=t*a/3,c=a/3;n.vuong(0,s,0,[[o+.15,0,r.deChan],[o+.15,c*.25,r.deSen],[o,c*.45,r.de],[o,c*.75,r.deVien],[o+.15,c*.9],[o+.15,c],[t<2?o-1.4:0,c]],r.de),ra(e,0,s+c,0,o,o)}for(let t=0;t<4;t++)ia(e,cy(t*ry/2)*i,ly(t*ry/2)*i,t*ry/2,2.4,a,{run:5.2,canh:`naga`,co:1.25});for(let t of[-1,1])for(let n of[-1,1])for(let[r,o,s,c]of[[t*i*.96,n*i*.96,t*1.9,n*i*.96],[t*i*.96,n*i*.96,t*i*.96,n*1.9]])ea(e,r,o,s,c,a);let o=3.3,s=4.6;n.vuong(0,a,0,[[o*1.14,0,r.deSen],[o*1.02,.6,r.tuong],[o,s,r.deSen],[o*1.14,5.1,r.vang],[o*1.16,5.3],[o*.8,5.319999999999999]],r.tuong,{g:2}),hi(e,0,a,0,o*1.12,o*1.12,s);for(let t=0;t<4;t++)n.o(cy(t*ry/2)*o,a,ly(t*ry/2)*o,t*ry/2,t=>{for(let t of[-1,1])na(e,t*1.25,0,1.2,3.1,.16,{kieu:`tron`});li(e,0,0,1.4,2.7,{loai:`cua`,tran:1.2}),t.q([-.7,0,.04],[.7,0,.04],[.7,2.7,.04],[-.7,2.7,.04],r.canhCua,[0,0,1,1]),t.o(0,0,0,-ry/2,()=>pi(e,{x0:-.4,x1:1.8,hz:1.75,y0:3.1,h:2.5,dau:[0,1],hoi:[0,1],via:1.1,rong:1}))});let c=8.7;for(let t of[-1,1])for(let n of[-1,1])mi(e,{x:t*o*.82,y:c,z:n*o*.82,r:.62,h:3.6,tang:4,kieu:`angkor`});n.vuong(0,c,0,[[o*.8,0,r.tuong],[o*.76,1.7,r.deSen],[o*.9,2.1,r.vang],[o*.9,2.25],[o*.6,2.3]],r.tuong,{g:2}),mi(e,{y:10.899999999999999,r:o*.72,h:t-c-2.2,tang:7,kieu:`nhon`}),e.dac.push({ten:`bao-thap`,p:Y(e,0,9,0),t:Y(e,3,0,21.2)})}function f2(e,t,n,r,i=7){let a=e.k,o=e.bm;a.o(t,0,n,r,e=>{for(let t=0;t<i;t++)for(let n of[-1,1])e.o((t-i/2)*.42+n*.07,.02,cy(t*5.3)*.12,cy(t*9.7+n)*.16,e=>e.hop(0,0,0,.095,.03,.25,o.dep[t%o.dep.length],{bo:`d`}))})}var p2=(e,t)=>[`doi`,e,t],Q=(e,t)=>[`giua`,e,t],m2=`#d8a032`,h2={khleang:{nguon:`anh`,co:[.55,.3],loai:[9,8,7,0,10],san:`#b9ab96`,hd:{bac:3,hb:1,hCot:5.4,cot:{kieu:`tron`,r:.23},do:{canh:`krud`,goc:`krud`,co:1.3},kieuSo:`song`,lanBac:1,thang:{"+x":p2(`chan`),"-x":p2(`trơn`),"+z":Q(`trơn`),"-z":Q(`trơn`)},mai:{tang:3,doan:3,doc:1.85,ha:.75,ngang:0}},mau:{tuong:`#d98f78`,cot:`#cf7c69`,ngoi:`#a5562f`,coMai:`#8a4a2a`,diem:`#9a3a22`,hoi:`#8a5a1e`,de:`#d2a878`,deSen:`#a8321f`,deSen2:m2,lan:`#d8a24a`,bup:null,khung:`#a5281c`,cua:`#6b1c14`,tuongTrong:`#d9945a`,tran:`#3a1a12`,san:`#d8c4a0`,san2:`#8a4a34`,cong:[`#d9a441`,`#8f5a1f`,`#f0c860`,`#c98a34`,`#f0c860`],rao:[`#e0bd78`,`#a5642c`,`#e8d6a0`,`#d9a441`],thapCot:[[`#d9a23c`,`#a5321f`,`#5c1a12`],[`#cf8a4a`,m2,`#8c2a20`]],tChan:`chan`},cong:{thap:3,kieu:`angkor`,canh:null},sala:{thap:0}},"sro-lon":{nguon:`anh`,co:[.12,.22],loai:[0,10,7,3],caro:1,san:`#d8d4c8`,hd:{bac:2,hb:1,hCot:5.2,cot:{kieu:`tron`,r:.3},do:{canh:`keynor`,goc:`krud`,co:1.3},kieuSo:`song`,truAp:1,lanBac:1,thang:{"+x":Q(`naga`,4.6),"-x":Q(`trơn`),"+z":Q(`trơn`),"-z":Q(`trơn`)},mai:{tang:3,doan:3,doc:1.7,ngang:0,thap:{kieu:`kim`,h:5.5,r:.5}}},mau:{tuong:`#dfe9e2`,tuongHoa:`gom`,tuongP:4,tuongTrong:`#efe9d8`,cot:`#d8e6e6`,cotHoa:`gom`,cotHoa2:`#3f7fa8`,cotHoaKl:0,cotVien:`#e8d9a8`,ngoi:`#a8482c`,hoaNgoi:3,diem:`#c26a8a`,hoi:`#d98aa0`,de:`#e6e2d2`,deHoa:`gom`,deHoa2:`#d9772c`,deSen:`#4a9ab0`,lan:`#f2f0e6`,khung:`#d9772c`,cua:`#8a3a1c`,sanCaro:0,thang:`#eae4d2`,thangHoa:`gom`,thangHoa2:`#3f7fa8`,cong:[`#d9b45a`,`#b5382a`,`#e8d9a8`,`#d98aa0`,m2],rao:[`#c2477f`,`#7a3a8a`,`#e88fae`,`#f2d24a`],raoHoa:`song`,tuongPhu:`#ecd98a`,cuaPhu:`#a5321f`,tNagaCo:`nagaLam`,cotCo:`#37a39a`,tSuTu:`da`,vay:`#37a39a`},mn:[`#e9e4d2`,`#3f7fa8`,`#7fb7c9`,`#c2477f`,`#5f9a6a`,`#d98a4a`],cong:{thap:3,kieu:`angkor`,canh:`su-tu`},rao:2,aoCo:1,hangTuong:`tien-nu`,nha2:1},mahatup:{nguon:`anh`,co:[.85,.85],loai:[8,8,11,7,10],san:`#c4bba6`,hd:{bac:2,hb:.85,hCot:5,cot:{kieu:`tron`,r:.25},do:{canh:`keynor`,goc:`keynor`,co:1.35},kieuSo:`song`,thang:{"+x":p2(`trơn`),"-x":p2(`trơn`),"+z":Q(`naga`),"-z":Q(`naga`)},mai:{tang:3,doan:3,doc:1.65,ngang:0,thap:{kieu:`kim`,h:4,r:.5}}},mau:{tuong:`#efe2bd`,cot:`#f3ecd9`,cotVien:m2,ngoi:`#a8502e`,hoaNgoi:2,diem:`#a5321f`,hoi:`#7a2a18`,de:`#4f88a8`,deHoa:`day`,deHoa2:`#e2b44a`,deSen:`#3a6f92`,deSen2:m2,deVien:`#d9e2e0`,lan:`#f0ead6`,khung:`#b5862e`,cua:`#7d2a18`,cotTrong:`#c9962e`,cotTrongHoa:`thoi`,cotTrong2:`#f0cc6a`,tran:`#4a2018`,san:`#efeee8`,san2:`#20242a`,sanCaro:1,tuongTrong:`#dfc78f`,cong:[`#e8cf8a`,`#b5382a`,m2],rao:[`#ead9a8`,`#b5382a`,`#f0ead6`,`#d9777f`]},mn:[`#2f7a4a`,`#d8a032`,`#b5382a`,`#e9e4d2`,`#2a5f8e`,`#d98aa0`],cong:{thap:3,kieu:`nhon`,canh:`su-tu`},doi:1,sala:{thap:0}},"som-rong":{nguon:`anh`,co:[.45,.35],loai:[0,1,7,10,11],san:`#cfc8ba`,hd:{bac:2,hb:.95,hCot:5.6,cot:{kieu:`vuong`,r:.27},do:{canh:`krud`,goc:`krud`,co:1.35},kieuSo:`canh`,thang:{"+x":Q(`su-tu`,3),"-x":Q(`trơn`),"+z":Q(`trơn`),"-z":Q(`trơn`)},mai:{tang:3,doan:3,doc:1.6,thap:{kieu:`nhon`,h:9.5,r:1.35}}},mau:{tuong:`#df8f45`,cot:`#e2a04e`,cotHoa:`thoi`,cotHoa2:`#b5281f`,cotHoaKl:0,ngoi:`#c4604e`,diem:`#a8321f`,hoi:`#a5321f`,de:`#e2b886`,deSen:`#d9777f`,lan:`#eab0a6`,bup:`#e88fae`,khung:`#b5452c`,thap:`#dd9a8c`,thapVien:m2,cong:[`#e6d8b4`,`#b0a898`,m2,`#d8d2c2`,m2],tSuTu:`suTuDong`,rao:[`#e8d9b4`,`#c9862e`,`#f0ead6`,`#d9777f`]},cong:{thap:3,kieu:`angkor`,canh:`su-tu`},sala:{thap:1,mau:{tuong:`#c9cbc6`,cot:`#d5d7d2`,cotVien:`#e4e4de`,ngoi:`#a34f49`,de:`#bfc0ba`,deSen:`#d5d7d2`,diem:`#9a9c97`,hoi:`#8b8d88`,vang:`#dcdcd4`,kl:0,thap:`#c9cbc6`,thapVien:`#e4e4de`,khung:`#a9aba6`,cua:`#5d3d24`}},dacMau:{tuong:`#c3c6c2`,cot:`#cdd0cc`,cotVien:`#dfe1dc`,de:`#b4b7b2`,deSen:`#cdd0cc`,deVien:`#d9dbd6`,diem:`#a4a7a2`,hoi:`#9b9e99`,ngoi:`#8f928d`,vang:`#d9dad2`,kl:0,thap:`#c3c6c2`,thapVien:`#dfe1dc`,khung:`#a4a7a2`,cua:`#6a4a30`,lan:`#cdd0cc`,lanTru:`#c3c6c2`,tNaga:`nagaDa`,tRong:`da`,vay:`#b9bab5`,vay2:`#cfcfc8`,bac:`#a9aba4`,coMai:`#a4a7a2`,bup:null}},"chroi-tum-chas":{nguon:`anh`,co:[.8,.55],loai:[8,8,11,0],san:`#d0c8b8`,hd:{bac:3,hb:1.15,hCot:6.4,cot:{kieu:`dai`,r:.3},do:{canh:`keynor`,goc:`krud`,co:1.45},kieuSo:`song`,lanBac:1,coNaga:1.1,thang:{"+x":p2(`naga`),"-x":p2(`naga`),"+z":Q(`naga`),"-z":Q(`naga`)},mai:{tang:3,doan:3,doc:1.7,ngang:2,rongNgang:.7,thap:{kieu:`nhon`,h:17,r:2}}},mau:{tuong:`#f3ece0`,cot:`#d9a23a`,cotHoa:`rongCot`,cotHoa2:`#f0cc6a`,ngoi:`#c9512c`,diem:`#c2452a`,hoi:`#1f6b45`,de:`#dd7434`,deSen:`#d9477a`,deSen2:m2,deVien:`#efc070`,lan:`#3f9a66`,lanTru:`#e88a4a`,bup:`#e88fae`,khung:`#d9693a`,cua:`#7d2016`,tKeynor:`keynor`,cong:[`#e88a5a`,`#d9477a`,m2],rao:[`#efc38a`,`#d9693a`,`#f0ead6`,`#e88fae`]},cong:{thap:3,kieu:`nhon`,canh:`naga`}},"pres-buone-pres-phek":{nguon:`anh`,co:[.75,.8],loai:[8,0,1,7,10],san:`#c9bda6`,hd:{bac:3,hb:.9,hCot:5.4,cot:{kieu:`dai`,r:.26},do:{canh:`keynor`,goc:`krud`,co:1.35},kieuSo:`song`,lanBac:1,thang:{"+x":p2(`naga`),"-x":p2(`naga`),"+z":Q(`naga`),"-z":Q(`naga`)},tuongChinh:[`bon-mat`,`phatDa`,2.7,.46],mai:{tang:3,doan:3,doc:1.6,ngang:1,thap:{kieu:`nhon`,h:10,r:1.05}}},mau:{tuong:`#e0b448`,cot:`#dba638`,cotHoa:`thoi`,cotHoa2:`#f3d27a`,ngoi:`#96432a`,diem:`#b5672a`,hoi:`#a86a1e`,de:`#e2b04a`,deSen:`#c98a2c`,deSen2:`#f3d27a`,lan:`#ecc766`,khung:`#c98a2c`,cua:`#8a4a1c`,thang:`#e6bb55`,cotTrong:`#c9962e`,cotTrongHoa:`thoi`,cotTrong2:`#f3d27a`,tran:`#efe6d0`,tuongTrong:`#d9b46a`,cong:[`#e0b04a`,`#b5452c`,`#f3d27a`,`#e0b04a`,`#b5452c`],congHoa:`banhXe`,rao:[`#e6bd62`,`#b5672a`,`#f0ddaa`,`#e0b04a`],thapCot:[[`#dba638`,`#b5382a`,`#5c1a12`],[`#4f86a8`,`#c23a26`,`#5c1a12`],[`#e9ddbc`,m2,`#8c2a20`],[`#d98a7c`,m2,`#5c1a12`]]},cong:{thap:3,kieu:`nhon`,canh:`naga`},aoTuong:1},"hluong-basac":{nguon:`anh`,co:[.3,.4],loai:[9,8,11,7],san:`#d6cfc0`,hd:{bac:2,hb:1,hCot:5.6,cot:{kieu:`tron`,r:.28},do:{canh:`krud`,goc:`krud`,co:1.35},kieuSo:`canh`,truAp:1,thang:{"+x":p2(`trơn`),"-x":p2(`trơn`),"+z":Q(`trơn`),"-z":Q(`trơn`)},mai:{tang:3,doan:3,doc:1.55,thap:{kieu:`nhon`,h:9,r:1.4,mat:1}}},mau:{tuong:`#dda79c`,cot:`#d98f86`,cotVien:`#c9a24a`,ngoi:`#7d8890`,diem:`#2f62a0`,hoi:`#8c2a20`,de:`#d2b4a4`,deSen:`#a8506a`,lan:`#dfe8f0`,lanTru:`#7fa6c4`,ron:`#a5321f`,khung:`#a8464a`,cua:`#6b2018`,thap:`#d9c089`,cong:[m2,`#7d1f16`,`#f0cc6a`],rao:[`#e0b04a`,`#7d1f16`,`#f0ddaa`,m2],tMat:`da`},cong:{thap:3,kieu:`angkor`,canh:`su-tu`},sala:{thap:3,mau:{tuong:`#d9a441`,cot:`#8c2018`,cotHoa:`day`,de:`#a5321f`,ngoi:`#a5452c`,bac:`#a8382a`}},thapKieu:`mat`},"sang-ke":{nguon:`anh`,co:[.4,.3],loai:[0,10,11,7],san:`#cdb7a4`,hd:{bac:2,hb:1.1,hCot:5.3,cot:{kieu:`tron`,r:.27},do:{canh:`keynor`,goc:`krud`,co:1.35},kieuSo:`canh`,thang:{"+x":p2(`trơn`),"-x":p2(`trơn`),"+z":Q(`naga`),"-z":0},mai:{tang:3,doan:3,doc:1.6,thap:{kieu:`nhon`,h:8,r:1.25}}},mau:{tuong:`#f4f0e6`,cot:`#d9772c`,cotHoa:`thoi`,cotHoa2:`#f0cc6a`,ngoi:`#b5533a`,hoaNgoi:2,diem:`#b5281f`,hoi:`#a5281f`,de:`#efeade`,deSen:`#c9862e`,deVien:`#f8f5ec`,lan:`#f5f1e6`,khung:`#c9862e`,cua:`#7d2016`,cong:[`#a8281f`,`#7d1a14`,`#f0c050`,`#a8281f`,`#f0c050`],rao:[`#a8281f`,m2,`#f3efe2`,m2]},mn:[`#2f8a5a`,`#e2b13a`,`#c23a2a`,`#f3efe2`,`#2f8a5a`,`#e2b13a`],cong:{thap:3,kieu:`nhon`,canh:null},rao:1,aoTuong:1},"pitu-khosa-rangsay":{nguon:`anh`,co:[.12,0],loai:[10,3],san:`#c9c2b4`,hd:{bac:1,hb:.9,hCot:4.6,lau:2,cot:{kieu:`tron`,r:.28},do:{canh:`keynor`,goc:`krud`,co:1.1},kieuSo:`canh`,lui:.6,cuaSo:5,thang:{"+x":Q(`trơn`,4),"-x":0,"+z":0,"-z":0},mai:{tang:3,doan:3,doc:1.6,thap:{kieu:`nhon`,h:11,r:1.5,tang:7}}},mau:{tuong:`#ecdcae`,cot:`#e4c987`,cotHoa:`sen`,ngoi:`#d9772c`,bo:`#2f8a4a`,diem:`#b5672a`,hoi:`#8a3a1c`,de:`#d9cfb8`,lan:`#f5f1e6`,khung:`#b5742a`,cua:`#7a3a1c`,cong:[`#e4c987`,`#b5672a`,m2],san:`#e8ddc4`,san2:`#a5563a`},cong:{thap:1,kieu:`nhon`,canh:`su-tu`,w:3.4}},"rach-giong":{nguon:`anh`,co:[.3,.55],loai:[7,3,4,0],ruong:.3,san:`#c9bfae`,hd:{bac:3,hb:1.05,hCot:6,cot:{kieu:`dai`,r:.28},do:{canh:`krud`,goc:`krud`,co:1.4},kieuSo:`song`,lanBac:1,coNaga:1.15,thang:{"+x":Q(`naga`,3.4),"-x":p2(`naga`),"+z":Q(`naga`),"-z":Q(`naga`)},mai:{tang:3,doan:3,doc:1.65,ngang:1,thap:{kieu:`nhon`,h:14,r:1.6}}},mau:{tuong:`#c8532e`,cot:`#dba23a`,cotHoa:`day`,cotHoa2:`#f3d27a`,ngoi:`#a8442a`,diem:`#a5281f`,hoi:`#a5321f`,de:`#d9843c`,deSen:`#a8281f`,deSen2:m2,lan:`#efc070`,khung:m2,cua:`#7d2016`,thap:m2,cong:[`#b5301f`,`#8c1f14`,`#f0c050`],rao:[`#d98a3c`,`#a5281f`,`#f0ddaa`,`#e2b13a`],tuongPhu:`#ecd488`},cong:{thap:3,kieu:`nhon`,canh:`naga`}},"peam-buol-thmay":{nguon:`anh`,co:[.15,.3],loai:[10,3,0],san:`#d6cbb6`,hd:{bac:2,hb:.9,hCot:5.4,cot:{kieu:`tron`,r:.27},do:{canh:`keynor`,goc:`krud`,co:1.3},kieuSo:`canh`,thang:{"+x":p2(`naga`),"-x":p2(`naga`),"+z":0,"-z":0},mai:{tang:3,doan:3,doc:1.6,thap:{kieu:`nhon`,h:12,r:1.3}}},mau:{tuong:`#f6f3ec`,cot:`#f3efe4`,cotHoa:`thoi`,cotHoa2:`#e2bd62`,ngoi:`#b5402e`,diem:`#c9952e`,hoi:`#efe9da`,de:`#f2eee2`,deSen:`#e2bd62`,lan:`#f8f6ef`,khung:`#d9ac48`,cua:`#8a4a1c`,cong:[`#f3efe4`,`#e2bd62`,m2],rao:[`#f3efe4`,`#d9ac48`,`#f8f6ef`,`#e2bd62`],tuongPhu:`#f6f3ec`,khungPhu:`#d9ac48`,cuaPhu:`#a5703c`},cong:{thap:3,kieu:`nhon`,canh:`naga`},sala:{mau:{ngoi:`#b5402e`}},nha2:3},"prek-chek":{nguon:`anh`,co:[.12,.3],loai:[3,0,10],ruong:.5,san:`#d2cabc`,hd:{bac:2,hb:1,hCot:5.4,cot:{kieu:`tron`,r:.26},do:{canh:`krud`,goc:`krud`,co:1.3},thang:{"+x":p2(`su-tu`),"-x":p2(`trơn`),"+z":Q(`naga`),"-z":Q(`naga`)},mai:{tang:3,doan:3,doc:1.6,thap:{kieu:`nhon`,h:8,r:1.2}}},mau:{tuong:`#ecd9a0`,cot:`#d9a23a`,ngoi:`#c06a2c`,diem:`#a5281f`,hoi:`#a5281f`,de:`#e6cf96`,deSen:`#a5281f`,cong:[`#a8281f`,`#7d1a14`,`#f0c050`,m2,`#a8281f`],rao:[`#a8281f`,`#2f7a56`,`#e2b13a`,`#e2b13a`],tSuTu:`suTuVang`},cong:{thap:5,kieu:`angkor`,canh:`su-tu`},rao:1},"kos-tung":{nguon:`anh`,co:[.2,.4],loai:[3,0,10,4],san:`#cbb7a0`,hd:{bac:2,hb:1,hCot:5.6,cot:{kieu:`tron`,r:.28},do:{canh:`keynor`,goc:`krud`,co:1.35},thang:{"+x":p2(`naga`),"-x":p2(`naga`),"+z":Q(`trơn`),"-z":Q(`trơn`)},mai:{tang:3,doan:3,doc:1.6,thap:{kieu:`nhon`,h:9,r:1.4}}},mau:{tuong:`#f0dfae`,cot:`#dba638`,ngoi:`#cf8a3a`,diem:`#b5672a`,hoi:`#a5571c`,de:`#e8d9b0`,deSen:`#c98a2c`,tuongPhu:`#8fd0c4`,cong:[`#dba638`,`#b5452c`,`#f3d27a`]},cong:{thap:3,kieu:`angkor`,canh:`naga`},nha2:2},champa:{nguon:`anh`,co:[.55,.5],loai:[8,8,0,9,11],san:`#cfc6b6`,hd:{bac:1,hb:1.05,hCot:5.4,cot:{kieu:`tron`,r:.27},do:{canh:`keynor`,goc:`krud`,co:1.3},thang:{"+x":p2(`su-tu`),"-x":p2(`trơn`),"+z":Q(`trơn`),"-z":Q(`trơn`)},tranhTruoc:3,mai:{tang:3,doan:3,doc:1.6,thap:{kieu:`nhon`,h:12,r:1.35}}},mau:{tuong:`#f0e6cc`,cot:`#f3eee0`,cotVien:m2,cotHoa:`thoi`,cotHoa2:`#e2bd62`,ngoi:`#c9572c`,diem:`#a8321f`,hoi:`#a5321f`,de:`#f0ebdc`,deSen:`#d9ac48`,lan:`#f5f1e6`,khung:`#c98a2c`,cong:[`#a9a69c`,`#8b887f`,`#c9c6ba`,`#a9a69c`,`#c9c6ba`],rao:[`#b2afa4`,`#8b887f`,`#c9c6ba`,`#a9a69c`],thapCot:[[`#4a4844`,`#6a665e`,`#2a2824`],[`#e9ddbc`,m2,`#8c2a20`]]},cong:{thap:3,kieu:`angkor`,canh:`su-tu`}},"tum-nup":{nguon:`vetinh`,co:[.5,.55],loai:[0,1,8,7],san:`#b9a890`,hd:{bac:3,hb:1,hCot:6,do:{canh:`keynor`,goc:`krud`,co:1.4},cot:{kieu:`dai`,r:.28},lanBac:1,thang:{"+x":p2(`naga`),"-x":p2(`naga`),"+z":Q(`naga`),"-z":Q(`naga`)},mai:{tang:3,doan:3,doc:1.7,thap:{kieu:`nhon`,h:15,r:1.7}}},mau:{ngoi:`#d07a3c`,tuong:`#efdcae`,cot:`#dba638`,de:`#d9c49a`,diem:`#b5382a`,hoi:`#8f2a1c`},cong:{thap:3,kieu:`nhon`,canh:`naga`}},"prek-on-dok":{nguon:`anh`,co:[.45,.6],loai:[8,0,1,7],ruong:.5,san:`#c98a5a`,hd:{bac:2,hb:.75,hCot:5.2,lanBac:1,cot:{kieu:`tron`,r:.26},do:{canh:`krud`,goc:`krud`,co:1.3},thang:{"+x":p2(`su-tu`),"-x":p2(`trơn`),"+z":Q(`trơn`),"-z":Q(`trơn`)},mai:{tang:3,doan:3,doc:1.65,ngang:1,thap:{kieu:`kim`,h:4.5,r:.5}}},mau:{ngoi:`#b5653a`,tuong:`#ecca7c`,cot:`#d9a23a`,de:`#dba84a`,deSen:`#a5321f`,deVien:`#ecc766`,lan:`#ecc766`,cong:[`#dba84a`,`#a5321f`,`#f3d27a`],rao:[`#e0b45a`,`#a5321f`,`#f0ddaa`,`#d9777f`]},cong:{thap:3,kieu:`angkor`,canh:`su-tu`}},"serey-kandal":{nguon:`anh`,co:[.25,.45],loai:[0,3,10,11],san:`#c9bba4`,hd:{bac:2,hb:.9,hCot:5,cot:{kieu:`tron`,r:.25},do:{canh:`krud`,goc:`krud`,co:1.25},mai:{tang:3,doan:3,doc:1.55,ngang:0}},mau:{ngoi:`#a8402e`,tuong:`#efdcae`,cot:`#d9a23a`,diem:`#a5281f`,hoi:`#7a2418`,de:`#dcc48e`},cong:{thap:3,kieu:`angkor`,canh:`su-tu`},sala:{thap:3,mau:{ngoi:`#c9743c`}}},"peng-som-rach":{nguon:`vetinh`,co:[.7,.85],loai:[8,1,0,11],san:`#8f8674`,mau:{ngoi:`#cf6f3c`,tuong:`#efe0b8`,cot:`#dba638`},hd:{bac:2,lanBac:1,hCot:5.2,mai:{tang:3,doan:3,ngang:1}},sala:{mau:{ngoi:`#b9b8b0`}}},"prek-ta-cuol":{nguon:`vetinh`,co:[.35,.6],loai:[0,3,10,7],san:`#c9b28e`,mau:{ngoi:`#c06a3e`,tuong:`#e9d3a0`,cot:`#cf9a3a`,diem:`#a5321f`},hd:{bac:1,hb:1.05,hCot:5.4,mai:{tang:3,doan:3,ngang:2}},cong:{thap:3,kieu:`nhon`,canh:`su-tu`}},"phono-kom-both":{nguon:`vetinh`,co:[.45,.4],loai:[1,0,11,7],san:`#c9b89c`,mau:{ngoi:`#8a5a48`,tuong:`#ecd9ae`,cot:`#cf9a3a`,de:`#cf8a56`,sanBac:`#c98a62`},hd:{bac:3,hb:.8,lanBac:1,hCot:5,mai:{tang:3,doan:3,ngang:0}}},"po-thi-thlang":{nguon:`vetinh`,co:[.35,.6],loai:[0,5,3,10],san:`#c2b49e`,mau:{ngoi:`#d9773c`,tuong:`#f2e6c8`,cot:`#dba638`},hd:{bac:1,hb:.95,hCot:5.2,mai:{tang:3,doan:2,ngang:1,thap:{kieu:`nhon`,h:7,r:1.1}}}},"tac-gong":{nguon:`vetinh`,co:[.75,.75],loai:[8,1,0,11],san:`#b8a890`,mau:{ngoi:`#b5583e`,tuong:`#efe0b8`,cot:`#dba638`,thap:`#efe6d0`,thapVien:m2},hd:{bac:2,hb:.9,hCot:5.4,mai:{tang:3,doan:3,ngang:1,thap:{kieu:`angkor`,h:7.5,r:1.25,phu:[[-4.2,0],[4.2,0]]}}}},"kos-thum":{nguon:`vetinh`,co:[.3,.7],loai:[3,4,5,0],san:`#cdbfb0`,mau:{ngoi:`#7d3a44`,tuong:`#efdcae`,cot:`#dba638`,diem:`#8c2a30`,hoi:`#6b1c22`},hd:{bac:1,hb:1,hCot:5.6,mai:{tang:3,doan:3,ngang:0}},hangChau:1,cong:{thap:3,kieu:`nhon`,canh:`naga`}},"wath-pich":{nguon:`vetinh`,co:[.12,.4],loai:[3,0,10],san:`#d2c4aa`,mau:{ngoi:`#b5a03c`,hoaNgoi:3,tuong:`#f0e6c8`,cot:`#dba638`,bo:`#b5281f`},mn:[`#4f8a4a`,`#e2c24a`,`#c2452a`,`#f0e6c8`,`#4f8a4a`,`#e2c24a`],hd:{bac:1,hb:1,hCot:5,mai:{tang:3,doan:3,ngang:1}}},"om-pu-year":{nguon:`vetinh`,co:[.15,.75],loai:[0,3,10],san:`#d6c6a6`,mau:{ngoi:`#d98a5a`,tuong:`#f3e9d2`,cot:`#e4c987`,de:`#e2b0a0`,sanBac:`#d9a898`},hd:{bac:2,hb:.85,hCot:5,mai:{tang:3,doan:3,ngang:1,thap:{kieu:`nhon`,h:7,r:1.1}}}},"phno-kanh-cho-thmay":{nguon:`vetinh`,co:[.2,.12],loai:[0,3,10],ruong:1,san:`#d6cbb4`,mau:{ngoi:`#8f8a86`,tuong:`#efe6d2`,cot:`#d9b45a`,de:`#e2ddd0`,diem:`#a5452c`},hd:{bac:2,hb:.85,hCot:5,mai:{tang:3,doan:3,ngang:0}}},"ca-nhung":{nguon:`vetinh`,co:[.45,.75],loai:[1,0,5,3],san:`#a89880`,mau:{ngoi:`#8c3a34`,tuong:`#e9d3a0`,cot:`#cf9a3a`},hd:{bac:1,hb:1,hCot:5,mai:{tang:3,doan:3,ngang:0}}},"pothi-satharam":{nguon:`vetinh`,co:[.4,.7],loai:[0,8,1,10],san:`#b5a48c`,mau:{ngoi:`#d06a3c`,tuong:`#efdcae`,cot:`#dba638`},hd:{bac:1,hb:1,hCot:5.4,mai:{tang:3,doan:3,ngang:2,rongNgang:.7}}},"dom-ompil":{nguon:`vetinh`,co:[.25,.2],loai:[10,0,3],san:`#d9b8a4`,mau:{ngoi:`#a88a4a`,tuong:`#f3ecd9`,cot:`#dba638`,de:`#f3efe4`,deSen:m2,lan:`#f8f5ec`,sanBac:`#e9e5da`},hd:{bac:2,hb:1.05,lanBac:1,hCot:5.8,mai:{tang:3,doan:3,ngang:2,thap:{kieu:`angkor`,h:7,r:1.4,phu:[[-4.6,0],[4.6,0]]}}},cong:{thap:3,kieu:`angkor`,canh:`naga`}},settodor:{nguon:`vetinh`,co:[.25,.08],loai:[0,10,3],san:`#b5a08a`,mau:{ngoi:`#7a3a34`,tuong:`#e9cf98`,cot:`#cf9a3a`},hd:{bac:1,hb:.9,hCot:4.6,mai:{tang:2,doan:3,ngang:0}},cong:{thap:1,kieu:`nhon`,canh:`su-tu`,w:3.6}},"kompong-trop":{nguon:`vetinh`,co:[.45,.6],loai:[1,0,10,8],san:`#cbb9a0`,mau:{ngoi:`#c9a56a`,tuong:`#f3ecd9`,cot:`#dba638`},hd:{bac:1,hb:1.05,hCot:5.4,mai:{tang:3,doan:3,ngang:1,thap:{kieu:`nhon`,h:8,r:1.2}}}},"day-ta-suos":{nguon:`vetinh`,co:[.25,.55],loai:[5,3,0,4],san:`#c7ab88`,mau:{ngoi:`#c9472e`,tuong:`#efdcae`,cot:`#dba638`,de:`#a8a49a`},hd:{bac:2,hb:.85,hCot:5,mai:{tang:3,doan:2,ngang:0}}},phnoroka:{nguon:`vetinh`,co:[.4,.35],loai:[9,1,0,8],san:`#d2b48e`,mau:{ngoi:`#b5533a`,tuong:`#ecd9ae`,cot:`#d9a23a`},hd:{bac:2,hb:.85,hCot:5.2,mai:{tang:3,doan:3,ngang:0}}},"pothi-khsach":{nguon:`vetinh`,co:[.3,.2],loai:[0,10,7],san:`#c9b89c`,mau:{ngoi:`#c08a42`,tuong:`#ecca7c`,cot:`#d9a23a`,de:`#dcb878`},hd:{bac:2,hb:.9,hCot:5.2,mai:{tang:3,doan:3,ngang:2,thap:{kieu:`nhon`,h:8,r:1.2}}}},"day-om-pu":{nguon:`anh`,co:[.35,.5],loai:[7,7,0,3],ruong:.7,hd:{bac:2,hb:1,hCot:5.6,cot:{kieu:`dai`,r:.28},do:{canh:`keynor`,goc:`krud`,co:1.4},thang:{"+x":p2(`su-tu`),"-x":p2(`trơn`),"+z":Q(`naga`),"-z":Q(`naga`)},mai:{tang:3,doan:3,ngang:1,thap:{kieu:`angkor`,h:8,r:1.35,phu:[[-4.4,0],[4.4,0]]}}},mau:{tuong:`#e09a34`,tuongHoa:`day`,cot:`#e2a63e`,cotHoa:`day`,cotHoa2:`#f6d88a`,ngoi:`#c9782c`,diem:`#c9782c`,hoi:`#b5641c`,de:`#dd9a3a`,deHoa:`lua`,lan:`#ecc05a`,khung:`#c9862e`,cua:`#7a3a14`,tKeynor:`keynor`,tSuTu:`suTuVang`,cong:[`#e2a63e`,`#b5641c`,`#f6d88a`],rao:[`#e2a63e`,`#b5641c`,`#f0ddaa`,`#e2b13a`]},cong:{thap:3,kieu:`angkor`,canh:`su-tu`}},"cao-dan":{nguon:`anh`,co:[.35,.5],loai:[3,0,10],hd:{bac:1,hb:1,hCot:5,mai:{tang:3,doan:3,ngang:0}},mau:{tuong:`#e8dcc0`,ngoi:`#9a5a44`,cot:`#cfae6a`,rao:[`#b5382a`,`#2f7a56`,`#e2b13a`,`#e2b13a`]},rao:1},buppharam:{nguon:`anh`,co:[.45,.5],loai:[0,1,7,10],hd:{bac:1,hb:1,hCot:5,mai:{tang:3,doan:3,ngang:0}},mau:{ngoi:`#8a5238`},sala:{ngang:0,cot:`vuong`,mau:{tuong:`#5a3a26`,tuongHoa:`go`,cot:`#4a2f20`,cotHoa:`go`,cotVien:`#6a4630`,vang:`#7a5433`,kl:0,ngoi:`#7a4a34`,khung:`#4a2f20`,cua:`#3a2418`,diem:`#5a3a26`,hoi:`#4a2f20`,de:`#d99a92`,bac:`#d98a86`,tran:`#4a3020`,tRong:`go`,tKrud:`go`,coMai:`#4a2f20`}}},"prek-om-pu":{nguon:`anh`,co:[.4,.45],loai:[7,8,0,11],hd:{bac:2,hb:1.05,hCot:5.2,cuaSo:5,mai:{tang:3,doan:3,ngang:1,thap:{kieu:`angkor`,h:7,r:1.3,phu:[[-4.4,0],[4.4,0]]}}},mau:{tuong:`#f0ebe0`,cot:`#efe6d2`,ngoi:`#8f5a48`,thap:`#8a857a`,thapVien:`#b0aa9c`,cong:[`#c9735a`,`#8f4a38`,`#efc38a`],tKeynor:`hong`},cong:{thap:3,kieu:`nhon`,canh:null}}},g2=[{tuong:`#efdcae`,cot:`#dba638`,ngoi:`#b5562f`},{tuong:`#f3ece0`,cot:`#e4c987`,ngoi:`#c9572c`,de:`#e6decb`},{tuong:`#ecca7c`,cot:`#d9a23a`,ngoi:`#96432a`,de:`#dba84a`},{tuong:`#e6b59a`,cot:`#d98f76`,ngoi:`#a5502e`,de:`#d9b896`},{tuong:`#f0e6cc`,cot:`#dba638`,ngoi:`#a8502e`,hoaNgoi:2},{tuong:`#e9d3a0`,cot:`#cf9a3a`,ngoi:`#b5653a`,hoaNgoi:3}],_2=[[`#2f7a4a`,m2,`#b5382a`,`#e9e4d2`,`#2a5f8e`,`#d98aa0`],[`#a5452c`,m2,`#2f7a4a`,`#e9e4d2`,`#2a5f8e`,`#d98aa0`]],e4=[[`#d9a441`,`#a5321f`,`#f0cc6a`],[`#b5382a`,`#7d1a14`,`#f0c050`],[`#e8d9b4`,`#c9862e`,m2],[`#d98a6a`,`#a5452c`,`#f0cc6a`]],t4=e=>{let t=7;for(let n of e)t=Math.imul(t,31)+n.charCodeAt(0)|0;return t>>>0};function n4(e){let t=h2[e]??{},n=U(t4(e)),r=n()*g2.length|0,i=n(),a=[`naga`,`su-tu`,`chan`,`naga`][n()*4|0],o={bac:1+(n()*2.4|0),hb:.9+n()*.15,hCot:5+n()*.7,cot:{kieu:[`tron`,`tron`,`dai`,`vuong`][n()*4|0],r:.26},do:{canh:n()<.5?`krud`:`keynor`,goc:`krud`,co:1.32},kieuSo:n()<.5?`song`:`canh`,thang:{"+x":p2(a),"-x":p2(`trơn`),"+z":Q(n()<.5?`naga`:`trơn`),"-z":Q(`trơn`)},mai:{tang:3,doan:3,doc:1.55+n()*.15,ngang:n()*2.4|0,thap:i<.55?{kieu:`nhon`,h:7+n()*3,r:1.2}:i<.75?{kieu:`kim`,h:4.5,r:.5}:{kieu:`khong`}}},s=t.hd??{};return{nguon:`mau`,co:[.42,.5],loai:[0,1,3,7,10],san:`#c9bba4`,ruong:t.nguon?0:.5,...t,hd:{...o,...s,mai:{...o.mai,...t.nguon&&t.nguon!==`vetinh`?{thap:{kieu:`khong`}}:{},...s.mai}},mau:{...g2[r],cong:e4[n()*e4.length|0],...t.mau},mn:t.mn??_2[r%2],cong:{thap:n()<.75?3:1,kieu:n()<.5?`angkor`:`nhon`,canh:[`naga`,`su-tu`,null][n()*3|0],...t.cong},sala:{thap:0,...t.sala}}}function r4(e){let t=U(t4(e)^77),n=(e,n)=>+(e+(n-e)*t()).toFixed(1),r=t()<.5?-1:1,i=+(t()*.24-.12).toFixed(3),a=n(25,30),o=+(a*.6).toFixed(1),s=46*r,c=[];for(let e=0;e<26;e++){let i=-150+e*12+n(-2,2);t()<.3||(c.push([i,+(s+26*r+n(-2,2)).toFixed(1),n(6,9),n(11,17),n(1.5,1.65)]),t()<.4&&c.push([i+n(-3,3),+(s+50*r+n(-6,6)).toFixed(1),n(6,9),n(8,14),n(1.4,1.7)]))}return{cd:[20,n(-6,2),a,o,i],nha:[[`s`,-20,n(-9,-2),n(22,28),n(14,17),i+Math.PI/2],[`k`,-46,n(-26,-18),n(18,26),n(8,10),Math.PI/2+i],[`k`,-46,n(8,16),n(18,24),n(8,10),Math.PI/2+i],[`k`,n(-8,4),-30*r,n(18,26),n(7,9),i],[`p`,2,24*r,8,8,0]],tc:[[38,22*r],[46,22*r],[30,24*r],[48,14*r]],cong:[0,s,r>0?Math.PI/2:-Math.PI/2],san:[[0,6*r,12,74,0],[-2,0,30,34,0],[18,16*r,40,8,0]],kv:[-58,-44,58,46].map((e,t)=>t===1&&r<0?-46:e),co:[0,12*r],ho:t()<.5?[[-12,32*r,14,11,0]]:void 0,lg:c,duong:[[6,[-240,s+12*r,240,s+12*r]]],nuoc:t()<.6?[[9,[-240,-70*r,-60,-66*r,80,-72*r,240,-64*r]]]:[]}}var{PI:i4,cos:a4,sin:$,hypot:o4,atan2:s4,max:c4,min:l4,abs:u4,round:d4}=Math,f4,p4,m4=()=>p4??=fetch(`data/chua.json`).then(e=>e.json()).then(e=>f4=e).catch(e=>{throw p4=null,e}),h4=e=>!!f4?.[e],g4=e=>f4?.[e],_4={};function e3(){if(_4.co)return _4;let e=dr(256,5,5,91,.55),t=dr(256,24,3,17,.55),n=dr(256,90,1,5,.5),r=new Uint8Array(262144);for(let i=0;i<65536;i++)r[i*4]=e[i]*255,r[i*4+1]=t[i]*255,r[i*4+2]=n[i]*255,r[i*4+3]=255;let i=_4.n=new ai(r,256,256);i.wrapS=i.wrapT=M,i.minFilter=tn,i.magFilter=W,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0;let[a,o]=hn(512,512),s=U(8);o.fillStyle=`#56652f`,o.fillRect(0,0,512,512);for(let e=0;e<9e3;e++){let e=s()*512,t=s()*512,n=7+s()*13,r=s()*6.3,i=s();o.strokeStyle=`rgb(${66+i*74|0},${84+i*62|0},${34+i*30|0})`,o.lineWidth=1+s()*1.5;for(let i of e<22?[0,512]:e>490?[0,-512]:[0])for(let a of t<22?[0,512]:t>490?[0,-512]:[0])o.beginPath(),o.moveTo(e+i,t+a),o.lineTo(e+i+a4(r)*n,t+a+$(r)*n),o.stroke()}for(let e=0;e<260;e++)o.fillStyle=`rgba(${150+s()*40|0},${120+s()*30|0},${64+s()*20|0},.8)`,o.beginPath(),o.ellipse(s()*512,s()*512,4,2,s()*6,0,7),o.fill();return _4.co=or(a,{aniso:8}),_4}var t3,n3=()=>{if(t3)return t3;let e=2048,[t,n]=hn(e,256),r=U(77),i=(t,i,a,o,s)=>{for(let c=0;c<o;c++){let o=r()*6.3,c=Math.sqrt(r())*a,l=.75+r()*.5-$(o)*.22;n.fillStyle=`rgb(${s[0]*l|0},${s[1]*l|0},${s[2]*l|0})`,n.beginPath(),n.ellipse(((t+a4(o)*c)%e+e)%e,i+$(o)*c*.8,2+r()*4,1.5+r()*2.5,r()*3,0,7),n.fill()}};for(let t=0;t<150;t++){let a=r()*e,o=26+r()*46,s=r(),c=232-o*(.6+r()*.9);if(t%6==0){n.strokeStyle=`#5d5138`,n.lineWidth=4;let e=40+r()*70;n.beginPath(),n.moveTo(a,256),n.quadraticCurveTo(a+8,153.6,a+5,e),n.stroke();for(let t=0;t<15;t++){let i=-i4*(t/14)+(r()-.5)*.2,o=34+r()*14;n.strokeStyle=`rgb(${70+r()*30|0},${92+r()*28|0},44)`,n.lineWidth=5,n.beginPath(),n.moveTo(a+5,e),n.quadraticCurveTo(a+5+a4(i)*o*.7,e+$(i)*o*.7-7,a+5+a4(i)*o,e+$(i)*o*.5+13),n.stroke()}}else i(a,c,o,o*26,[62+s*34,82+s*30,38+s*14])}for(let t=0;t<e;t+=16)i(t,242,26,240,[52,68,34]);return t3=or(t,{aniso:4}),t3.wrapT=ie,t3},r3=480;function i3(e,t,n,r,i,a){let o=i||a?1024:2048,s=o/r3,c=(e.kv[0]+e.kv[2])/2-r3/2,l=(e.kv[1]+e.kv[3])/2-r3/2,u=e=>(e-c)*s,d=e=>(e-l)*s,[f,p]=hn(o,o),m=p,h=s;p.fillStyle=`#000`,p.fillRect(0,0,o,o),p.lineCap=`round`,p.lineJoin=`round`,p.globalCompositeOperation=`lighter`;let g=512/r3,[_,v]=hn(512,512);v.fillStyle=`#000`,v.fillRect(0,0,512,512),v.lineCap=`round`,v.lineJoin=`round`,v.globalCompositeOperation=`lighter`;let y=(e,t,n,r=m,i=h)=>{r.strokeStyle=n,r.lineWidth=t*i,r.beginPath();for(let t=0;t<e.length;t+=2)r[t?`lineTo`:`moveTo`]((e[t]-c)*i,(e[t+1]-l)*i);r.stroke()},b=([e,t,n,r,i],a,o=0,s=m,u=h)=>{s.save(),s.translate((e-c)*u,(t-l)*u),s.rotate(i),s.fillStyle=a,s.fillRect((-n/2-o)*u,(-r/2-o)*u,(n+2*o)*u,(r+2*o)*u),s.restore()},x=(e,t,n)=>y(e,t,n,v,g),S=(e,t,n)=>b(e,t,n,v,g);for(let[t,n]of e.duong)t<3?x(n,t+.9,`rgb(0,170,0)`):x(n,t+2.6,`rgb(0,120,0)`);for(let[t,n]of e.nuoc)t===`p`?x([...n,n[0],n[1]],7,`rgb(0,200,0)`):x(n,t+6,`rgb(0,200,0)`);for(let t of e.lg)S(t,`rgb(0,150,0)`,2.2);for(let[t,...n]of e.nha)S(n,`rgb(0,120,0)`,2.4);for(let[t,n]of e.tc)v.fillStyle=`rgb(0,130,0)`,v.beginPath(),v.arc((t-c)*g,(n-l)*g,4*g,0,7),v.fill();p.imageSmoothingQuality=`high`,p.drawImage(_,0,0,o,o);for(let[t,n]of e.duong)t>=3&&y(n,t,`rgb(0,0,255)`);for(let t of e.san)b(t,`rgb(255,0,0)`);b(e.cd,`rgb(255,0,0)`,t.hd.bac*1.2+6.5);let C=e.cong,w=a4(C[2]),T=$(C[2]),E=e.san[0]??e.cd,D=1e9;for(let t of e.san){let e=o4(t[0]-C[0],t[1]-C[1])-l4(t[2],t[3])/2;e<D&&(D=e,E=t)}D>2&&y([C[0],C[1],E[0],E[1]],4.6,`rgb(255,0,0)`);let O=null,k=60;for(let[t,n]of e.duong)if(t>=3)for(let e=2;e<n.length;e+=2)for(let t=0;t<=1;t+=.05){let r=H(n[e-2],n[e],t),i=H(n[e-1],n[e+1],t),a=o4(r-C[0]-w*6,i-C[1]-T*6);a<k&&(k=a,O=[r,i])}y([C[0],C[1],C[0]+w*9,C[1]+T*9,...O??[C[0]+w*40,C[1]+T*40]],5,`rgb(255,0,0)`),p.globalCompositeOperation=`source-over`;let A=p.getImageData(0,0,o,o).data,j=(e,t)=>{let n=(l4(o-1,c4(0,d(t)|0))*o+l4(o-1,c4(0,u(e)|0)))*4;return[A[n],A[n+1],A[n+2]]},M=or(f,{srgb:!1,rep:!1,aniso:4}),ee=e3(),te=new dn({roughness:1,transparent:!!i}),ne={uMo:{value:+!!i},uS:{value:M},uG:{value:ee.co},uN:{value:ee.n},uO:{value:new er(c,l)},uSan:{value:new G(t.san)},uKv:{value:new nn(...e.kv)},uRu:{value:t.ruong??0},uCaro:{value:+!!t.caro}};te.customProgramCacheKey=()=>`dat`,te.onBeforeCompile=e=>{Object.assign(e.uniforms,ne,{uA:{value:r.hoaVan}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=position.xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
    uniform mediump sampler2DArray uA;uniform sampler2D uS,uG,uN;uniform vec2 uO;uniform vec3 uSan;uniform vec4 uKv;uniform float uRu,uCaro,uMo;varying vec2 vW;float nhamD=1.;`).replace(`#include <map_fragment>`,`{vec2 s=(vW-uO)/${r3}.;vec2 tr=step(0.,s)*step(s,vec2(1.));vec3 sp=texture2D(uS,vec2(s.x,1.-s.y)).rgb*tr.x*tr.y;float n1=texture2D(uN,vW*.0083).r,n2=texture2D(uN,vW*.043+.3).g,n3=texture2D(uN,vW*.31).b,n4=texture2D(uN,vW*.19).g;
    vec3 co=texture2D(uG,vW*.41).rgb*mix(vec3(.72,.86,.7),vec3(1.45,1.3,1.05),smoothstep(.3,.7,n1*.6+n2*.4));vec3 dat=vec3(.33,.235,.15)*(.62+.5*n3+.35*n4);
    float ng=min(min(vW.x-uKv.x,uKv.z-vW.x),min(vW.y-uKv.y,uKv.w-vW.y));float ru=uRu*smoothstep(8.,14.,-ng)*(1.-sp.g);if(ru>.01){vec2 f=vec2(vW.x*.94+vW.y*.34,vW.y*.94-vW.x*.34)/vec2(58.,24.);vec2 id=floor(f),e=abs(fract(f)-.5)*2.;float h=fract(sin(dot(id,vec2(12.98,78.2)))*43758.5);vec3 lua=mix(vec3(.16,.26,.05),vec3(.42,.36,.12),h*h)*(.7+.6*n3)*(.85+.3*n2);float bo=max(smoothstep(.955,.985,e.x),smoothstep(.9,.955,e.y));co=mix(co,mix(lua,co*.8,bo),step(1.-ru,h*.35+.65*n1+.18));}
    float d=smoothstep(.5,.72,n2*.55+n4*.45+sp.g*.62-.04);vec3 k=mix(co,dat,d);
    float y=smoothstep(.38,.62,sp.r+(n4-.5)*.12);vec4 g=texture(uA,vec3(vW*.62,${lr.gachSan}.));vec3 v=uSan*(g.r*1.05)*(.74+.32*n2+.16*n3);if(uCaro>.5){vec2 q=floor(vW*.5);float a=mod(q.x+q.y,2.);v=mix(v,vec3(.05,.055,.06)*(.7+.7*n3),a*.92);}v=mix(v,dat*.9,smoothstep(.62,.8,n2)*.28);k=mix(k,v,y);
    float r=smoothstep(.4,.6,sp.b)*(1.-y);k=mix(k,vec3(.155,.15,.145)*(.75+.4*n3+.22*n2),r);diffuseColor.rgb=k;if(uMo>.5)diffuseColor.a=1.-smoothstep(.26,.35,length(s-.5));nhamD=mix(1.,.82,y);}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=nhamD;`)};let re=new J(new ce(i?r3*.72:3200,i?r3*.72:3200,1,1).rotateX(-i4/2).translate(c+r3/2,0,l+r3/2),n.va(te));return re.receiveShadow=!0,re.userData.ts=M,re.name=`dat`,{mesh:re,doc:j,ts:M}}function a3(e,t,n,r,i){let a=e3().n,o=new dn({color:5854266,roughness:.09,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return o.customProgramCacheKey=()=>`nuocchua`,o.onBeforeCompile=e=>{Object.assign(e.uniforms,{uT:t,uMo:{value:+!!i},uN:{value:a},uS:{value:n},uO:{value:r}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=position.xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uN,uS;uniform float uT,uMo;uniform vec2 uO;varying vec2 vW;`).replace(`#include <map_fragment>`,`{vec2 s=(vW-uO)/${r3}.;if(uMo>.5&&uO.x<9e3&&length(s-.5)>.31)discard;vec3 sp=texture2D(uS,vec2(s.x,1.-s.y)).rgb*step(0.,s.x)*step(s.x,1.)*step(0.,s.y)*step(s.y,1.);if(uO.x<9e3&&(sp.r>.45||sp.b>.6))discard;}`).replace(`#include <normal_fragment_maps>`,`{vec2 a=texture2D(uN,vW*.11+uT*vec2(.012,.007)).gb-.5,b=texture2D(uN,vW*.23-uT*vec2(.009,.015)).gb-.5;normal=normalize(normal+(viewMatrix*vec4((a.x+b.x)*.16,0.,(a.y+b.y)*.16,0.)).xyz);}`)},e.va(o)}function o3(e,t){let n=[],r=[],i=(e,t)=>(n.push(e[0],t,e[1]),n.length/3-1);for(let[t,a]of e.nuoc){let e=[];for(let t=0;t<a.length;t+=2)e.push([a[t],a[t+1]]);if(t===`p`){let t=e.map(e=>new er(e[0],e[1]));t[0].equals(t.at(-1))&&t.pop();let a=n.length/3;t.forEach(e=>i([e.x,e.y],.07));for(let e of x.triangulateShape(t,[])){let[n,i,o]=e.map(e=>t[e]);(i.x-n.x)*(o.y-n.y)-(i.y-n.y)*(o.x-n.x)<0?r.push(a+e[0],a+e[1],a+e[2]):r.push(a+e[0],a+e[2],a+e[1])}}else{let n;e.forEach((a,o)=>{let s=e[c4(0,o-1)],c=e[l4(e.length-1,o+1)],l=o4(c[0]-s[0],c[1]-s[1])||1,u=-(c[1]-s[1])/l*t*.4,d=(c[0]-s[0])/l*t*.4,f=i([a[0]+u,a[1]+d],.07),p=i([a[0]-u,a[1]-d],.07);n&&r.push(n[0],f,n[1],n[1],f,p),n=[f,p]})}}let a=(e,t)=>{let n=new le;return n.setAttribute(`position`,new it(e,3)),n.setAttribute(`normal`,new it(new Float32Array(e.length).map((e,t)=>+(t%3==1)),3)),n.setIndex(t),n},o=r.length?a(n,r):null;n.length=0;let s=[];for(let e of t){let t=new K,r=n.length/3;for(let[r,i]of[[-1,1],[1,1],[1,-1],[-1,-1]])t.set(r*e.a,.15,i*e.b).applyMatrix4(e.m),n.push(t.x,t.y,t.z);s.push(r,r+1,r+2,r,r+2,r+3)}return[o,s.length?a(n,s):null]}function s3(e,t,n){let r=e.k,i=e.bm;for(let[e,a,o,s,c]of t){let t=o,l=s,u=-c;l>t&&([t,l]=[l,t],u+=i4/2);let d=n(),f=3.1*(n()<.16?2:1)+n()*.6,p=i.tuongLang[n()*i.tuongLang.length|0],m=d<.74?i.tonLang[n()*i.tonLang.length|0]:i.ngoiLang,h=l*.5*(d<.74?.34:.62),g=t/2,_=l/2;r.o(e,0,a,u,e=>{e.chay(0,0,0,g-.3,_-.4,[[0,0],[0,f]],p);let n=f-.15;e.q([-g,n,_],[g,n,_],[g,n+h,0],[-g,n+h,0],m),e.q([g,n,-_],[-g,n,-_],[-g,n+h,0],[g,n+h,0],m);for(let t of[-1,1])e.t3(...t>0?[[g-.3,n,_],[g-.3,n,-_],[g-.3,n+h,0]]:[[-g+.3,n,-_],[-g+.3,n,_],[-g+.3,n+h,0]],p);for(let n of[-1,1])if(e.o(n*(g-.28),0,0,n*i4/2,e=>{e.q([-1,.1,0],[1,.1,0],[1,2.3,0],[-1,2.3,0],i.cuaLang,[0,0,2,1])}),t>9)for(let r of[-.3,.3])e.o(r*t,1,n*(_-.38),n>0?0:i4,e=>e.q([-.6,0,0],[.6,0,0],[.6,1.2,0],[-.6,1.2,0],i.soPhu,[0,0,1,1]))})}}var c3=(e,t,n)=>{let r=-e;return $(r)*t+a4(r)*n<0&&(r+=i4),r},l3=(e,t,[n,r,i,a,o],s=0)=>{let c=a4(o),l=$(o),u=(e-n)*c+(t-r)*l,d=-(e-n)*l+(t-r)*c;return u4(u)<i/2+s&&u4(d)<a/2+s};function u3(e,t,n,r,i){let a=new dn({color:2759959,roughness:.8,side:2}),o=new pr([[0,0],[.03,-.02],[.075,-.1],[.085,-.2],[.06,-.3],[.035,-.34],[.04,-.38],[.02,-.42],[0,-.43]].map(e=>new er(...e)),7),s=new pt(o,a,l4(420,n.length*14)),c=new u,l=new et,d=new b,f=new K,p=new K,m=0;for(let e of n)for(let t=0;t<14&&m<s.instanceMatrix.count;t++){let t=r()*6.3,n=(1.4+r()*2.6)*e[4];f.set(e[0]+a4(t)*n,(10+r()*9)*e[4],e[2]+$(t)*n),d.set((r()-.5)*.3,r()*6,(r()-.5)*.3);let i=.9+r()*.5;s.setMatrixAt(m++,c.compose(f,l.setFromEuler(d),p.set(i,i,i)))}s.count=m,s.userData.khongNuong=1,s.frustumCulled=!1,t.add(s),(e.rieng??=[]).push(o);let h=new le;h.setAttribute(`position`,new it([0,0,.22,0,0,-.2,.34,.16,.12,.34,.16,-.16,.72,.05,-.1,0,0,.22,0,0,-.2,-.34,.16,.12,-.34,.16,-.16,-.72,.05,-.1],3)),h.setIndex([0,1,2,1,3,2,2,3,4,5,7,6,6,7,8,7,9,8]),h.computeVertexNormals();let g=new pt(h,a,16),_=Array.from({length:16},()=>({R:14+r()*34,y:21+r()*9,w:(.1+r()*.1)*(r()<.5?-1:1),p:r()*6.3,f:9+r()*4,x:(r()-.5)*40,z:(r()-.5)*40}));g.frustumCulled=!1,g.userData.khongNuong=1,t.add(g),e.rieng.push(h),e.hoat=e=>{_.forEach((t,n)=>{let r=t.p+e*t.w;f.set(i[0]+t.x+a4(r)*t.R,t.y+$(e*.7+t.p)*1.4,i[1]+t.z+$(r)*t.R),d.set(0,-r+(t.w>0?0:i4),t.w*2),g.setMatrixAt(n,c.compose(f,l.setFromEuler(d),p.set(1,.2+$(e*t.f+t.p)*1.9,1)))}),g.instanceMatrix.needsUpdate=!0},e.hoat(0)}async function d3(e,t={}){let n=[performance.now()],r=e=>{let t=performance.now();n.push([e,Math.round(t-n[0])])},{R:i,net:a=1,map:o=!1,time:s={value:0},dens:c=1,ha:l=0,doi:d=null,nhip:f=async()=>{},S:p=512,aniso:m=8,bao:h=()=>{}}=t,g=rr(p,m,e=>h(.1+e*.5));await Promise.all([p0??=Promise.all([fetch(`data/tuong.json`).then(e=>e.json()),fetch(`data/tuong.bin`).then(e=>e.arrayBuffer())]).then(([e,t])=>{f0={j:e,b:t}}).catch(e=>{throw p0=null,e}),m4(),g]);let _=await g;h(.62),r(`hoa văn`);let v=!!f4[e.id],y=structuredClone(f4[e.id]??r4(e.id)),b=n4(e.id),x=U([...e.id].reduce((e,t)=>e*31+t.charCodeAt(0)|0,7)>>>0),S=new mn,C=new sv;S.name=`chua-`+e.id;let T={k:new d0(a),t:new rv,net:a,p:b.hd,san:[],vat:[],tranh:[],den:[],lua:[],bien:[],co:[],nuoc:[],dac:[],trong:!o},E={id:e.id,that:v,nguon:b.nguon,g:S,as:C,X:T,diem:[],trongNha:[]};t.trong&&(y.nha=y.nha.filter(([,e,n,r,i,a])=>{for(let o of[-.5,0,.5])for(let s of[-.5,0,.5])if(t.trong(e+o*r*a4(a)-s*i*$(a),n+o*r*$(a)+s*i*a4(a)))return!1;return!0})),T.bm=av({...b.mau,sanCaro:b.mau.sanCaro});let D=(e,t)=>{let n=T.bm;e&&(T.bm=av({...b.mau,...e}));let r=t();return T.bm=n,r},O=y.san[0]??[(y.kv[0]+y.kv[2])/2,(y.kv[1]+y.kv[3])/2],k=T.k;{let[e,t,n]=y.cong;y.lg=y.lg.filter(r=>{for(let i=0;i<=17;i+=2.5)for(let a of[-6,0,6])if(l3(e+a4(n)*i-$(n)*a,t+$(n)*i+a4(n)*a,r,1))return!1;return!y.nha.some(e=>o4(e[1]-r[0],e[2]-r[1])<4)&&!l3(y.cd[0],y.cd[1],r)})}let A=-y.cd[4];a4(A)<0&&(A+=i4);let j=[y.cd[2],y.cd[3]],M=(e,t=0)=>[y.cd[0]+a4(A)*(j[0]/2+e)+$(A)*t,y.cd[1]-$(A)*(j[0]/2+e)+a4(A)*t],ee=(e,t,n)=>[...y.duong.filter(e=>e[0]>=3),...y.nuoc.filter(e=>e[0]!==`p`)].some(([r,i])=>{for(let a=2;a<i.length;a+=2){let o=i[a-2],s=i[a-1],c=i[a]-o,l=i[a+1]-s,u=B(((e-o)*c+(t-s)*l)/(c*c+l*l||1));if(o4(e-o-c*u,t-s-l*u)<r/2+n)return!0}return!1});{let e=[...y.kv];for(let e=5;e<=19;e++){let t=[-1,0,1].map(t=>M(e,t*j[1]*.4));if(e>9&&t.some(([e,t])=>ee(e,t,1.2)||y.lg.some(n=>l3(e,t,n,1))))break;for(let[e,n]of t)y.kv[0]=l4(y.kv[0],e),y.kv[1]=l4(y.kv[1],n),y.kv[2]=c4(y.kv[2],e),y.kv[3]=c4(y.kv[3],n)}for(let t=0;t<4;t++)y.kv[t]!==e[t]&&u4(y.cong[t&1]-e[t])<5&&(y.cong[t&1]+=y.kv[t]-e[t]);let[t,n,r,i]=y.kv;y.lg=y.lg.filter(e=>!(e[0]>t-1&&e[0]<r+1&&e[1]>n-1&&e[1]<i+1&&M(5).concat(M(16)).length&&[5,8,11,14,17].some(t=>[-.4,0,.4].some(n=>l3(...M(t,n*j[1]),e,1)))))}b.hd.L=j[0],b.hd.W=j[1],k.o(y.cd[0],0,y.cd[1],A,()=>{E.H=_i(T,b.hd),E.H.bacR=(b.hd.bac-1)*1.2,E.H.ngoai=Y(T,j[0]/2+E.H.run+11,0,5.5),E.H.goc=Y(T,j[0]/2+13,0,j[1]/2+13),E.H.chan=Y(T,j[0]/2+E.H.run+1.6,0,b.hd.thang[`+x`]?.[0]===`doi`?E.H.dz:0),E.H.hien=Y(T,j[0]/2+E.H.bacR+4.2,0,j[1]*.5+1.5),E.H.cot=Y(T,E.H.cx,E.H.H0+b.hd.hCot-.9,E.H.cz),E.H.vao=Y(T,E.H.cx-1,E.H.H0,E.H.dz),E.H.trong=Y(T,E.H.wx*.15,E.H.H0,0),E.H.xemTranh=Y(T,E.H.xg,E.H.H0,E.H.wz*.2),E.H.tuongTranh=Y(T,E.H.xg,E.H.H0+4.2,-E.H.wz),E.H.mai=Y(T,0,E.H.noc-3,0),E.H.tam=[y.cd[0],y.cd[1]];let e=b.hd.thang[`+x`];o||f2(T,j[0]/2+E.H.run+1.2,(e?.[0]===`doi`?E.H.dz:0)+(e?.[2]??2.2)/2+1.7,i4/2,8)}),E.trongNha.push({x:y.cd[0],z:y.cd[1],q:A,hx:E.H.wx,hz:E.H.wz,k:1,kin:1},{x:y.cd[0],z:y.cd[1],q:A,hx:E.H.cx,hz:E.H.cz,k:.4}),await f();let te=null,ne=0,re=(e,t,n)=>{let r=O[0],i=O[1],a=1e9;for(let n of y.san){let o=o4(n[0]-e,n[1]-t);o<a&&(a=o,r=n[0],i=n[1])}return c3(n,r-e,i-t)};for(let[e,t,n,r,i,a]of y.nha){let o=r,s=i,c=a;s>o&&([o,s]=[s,o],c+=i4/2),k.o(t,0,n,re(t,n,c),()=>{if(e===`s`){let e=D(b.sala.mau,()=>_y(T,o,s,b.sala));te||(te=e,E.trongNha.push({x:t,z:n,q:re(t,n,c),hx:o/2-1.6,hz:s/2-2,k:.6}))}else e===`p`?(t2(T,o,s,{tuong:ne++===0?`phat-naga`:ne===2?`trong`:`phat-ngoi`}),ne===1&&(E.choi=Y(T,0,1.6,0),E.choiT=Y(T,0,0,l4(o,s)/2+3))):e===`t`?e2(T,o,s,{kieu:`ton`}):e2(T,o,s,{tang:e===`h`?b.nha2??2:b.nha2===3&&o>24?3:1,don:o*s>260?0:1})})}await f();let ie=y.tc.map(([e,t],n)=>{let r=9;return y.tc.forEach(([i,a],o)=>{n!==o&&(r=l4(r,o4(i-e,a-t)))}),r});y.tc.forEach(([t,n],r)=>k.o(t,0,n,-(y.cd[4]||0),()=>r2(T,B(ie[r]*1.5,5,9.5)*(.85+x()*.3),{i:r+(e.id.length&1),kieu:b.thapKieu&&r%2==0?b.thapKieu:[`nhon`,`chuong`,`nhon`,`angkor`][r%4]})));for(let[e,t,n,r,i,a]of y.dac??[])D(b.dacMau,()=>{let i=e===`phat-nam`?-a+($(-a)*(O[0]-t)+a4(-a)*(O[1]-n)<0?i4:0):e===`phat-dung`?s4(O[0]-t,O[1]-n):-a;k.o(t,0,n,i,()=>{e===`phat-nam`?u2(T,r):e===`bao-thap`?d2(T,25):(l2(T,17,`phatSon`),T.dac.push({ten:`phat-dung`,p:Y(T,0,9,0),t:Y(T,2,0,24)}))})});(y.ho??[]).forEach(([e,t,n,r,i],a)=>k.o(e,0,t,-i,()=>{let e=!a&&(b.aoTuong||n*r>130&&!b.aoCo);n>24||(c2(T,n,r,{giua:e}),e&&(E.ao=Y(T,0,2.2,0),E.aoT=Y(T,0,0,r/2+4)))}));let ae=(e,t,n)=>![y.cd,...y.nha.map(e=>e.slice(1)),...(y.dac??[]).map(e=>e.slice(1)),...y.ho??[]].some((r,i)=>l3(e,t,r,n+(i?0:E.H.run)))&&!y.tc.some(r=>o4(r[0]-e,r[1]-t)<n+2.4)&&o4(y.cong[0]-e,y.cong[1]-t)>n+5,N=y.co;if(b.aoCo&&y.ho&&(N=[y.ho[0][0],y.ho[0][1]]),!N)for(let e=0;e<90&&!N;e++){let t=y.san[e%c4(1,y.san.length)]??O,n=t[0]+(x()-.5)*t[2]*.7,r=t[1]+(x()-.5)*t[3]*.7;n>y.kv[0]+5&&n<y.kv[2]-5&&r>y.kv[1]+5&&r<y.kv[3]-5&&ae(n,r,4)&&(N=[n,r])}N&&k.o(N[0],0,N[1],0,()=>{o2(T,12.5),E.co=Y(T,0,5.5,0),E.coT=Y(T,5.5,0,6.5)});let oe=(e,t)=>{let n=e-y.cd[0],r=t-y.cd[1],i=n*a4(A)-r*$(A),a=n*$(A)+r*a4(A);return i>0&&i<j[0]/2+21&&u4(a)<j[1]*.7};if(d&&!o){let e=null,t=1e9;for(let n=0;n<1600;n++){let n=H(y.kv[0]+6,y.kv[2]-6,x()),r=H(y.kv[1]+6,y.kv[3]-6,x()),i=y.cd[4]+(x()<.5?0:i4/2),a=a4(i),o=$(i),s=1;for(let e=-17;e<=17&&s;e+=3.4)for(let t of[-3.4,0,3.4]){let i=n+e*a-t*o,c=r+e*o+t*a;if(i<y.kv[0]+1.5||i>y.kv[2]-1.5||c<y.kv[1]+1.5||c>y.kv[3]-1.5||!ae(i,c,.8)||oe(i,c)||N&&o4(N[0]-i,N[1]-c)<3){s=0;break}}if(!s)continue;let c=l4(...[0,1,2,3].map(e=>u4((e&1?r:n)-y.kv[e])))+(y.san.some(e=>l3(n,r,e,1))?14:0);c<t&&(t=c,e=[n,r,i])}if(e){let[t,n,r]=e;E.ngGhe=[t,n,34,6.6,r],k.o(t,0,n,re(t,n,r),()=>{E.nhaGhe=s2(T)})}}let P=y.cong,F=s4(a4(P[2]),$(P[2]));k.o(P[0],0,P[1],F,()=>{E.cong=i2(T,b.cong),E.cong.ngoai=Y(T,0,0,13),E.cong.cao=Y(T,0,5.5,0),E.cong.trongT=Y(T,0,0,-5)});let[I,se,L,R]=y.kv,ue=[[I,se],[L,se],[L,R],[I,R],[I,se]],de=0,pe=1e9;for(let e=0;e<4;e++){let t=e&1?u4(P[0]-ue[e][0]):u4(P[1]-ue[e][1]);t<pe&&(pe=t,de=e)}let me=E.cong.rong/2,he=a4(F),ge=-$(F),_e=[P[0]-he*me,P[1]-ge*me],tt=[P[0]+he*me,P[1]+ge*me],nt=(e,t)=>o4(e[0]-t[0],e[1]-t[1]),[rt,at]=nt(_e,ue[de])<nt(tt,ue[de])?[_e,tt]:[tt,_e],ot=[at,ue[de+1]];for(let e=1;e<4;e++)ot.push(ue[(de+1+e)%4]);ot.push(rt);let st=[];if(t.boRao)for(let e=0;e+1<ot.length;e++){let n=ot[e],r=ot[e+1],i=Math.ceil(o4(r[0]-n[0],r[1]-n[1])/1.5);for(let e=0;e<=i;e++){let a=H(n[0],r[0],e/i),o=H(n[1],r[1],e/i);t.boRao(a,o)&&st.push([a,o,1.4])}}e.id===`pitu-khosa-rangsay`&&o||a2(T,ot,e.id===`pitu-khosa-rangsay`?st:[...[5,9,13].map(e=>[...M(e),j[1]*.36]),...st],{kieu:b.rao??0}),await f();let ct=[];{let e=(e,t,n=2.6)=>e&&t&&ct.push([e[0],e[2],t[0],t[2],n]);e(E.cong.ngoai,E.cong.trongT,3.6),e(E.H.ngoai,E.H.chan,4.5);for(let t of T.dac){e(t.t,t.p,5);for(let n of t.mep??[])e(t.t,n,4)}te&&e(te.truoc,te.giua,3.4),e(E.aoT,E.ao),e(E.coT,E.co),E.nhaGhe&&e(E.nhaGhe.truoc,E.nhaGhe.giua,3),e(E.choiT,E.choi),e(E.H.goc,E.H.mai,2.4),e(E.H.hien,E.H.cot,2),y.tc[0]&&e([y.tc[0][0]+6,0,y.tc[0][1]+7],[y.tc[0][0],0,y.tc[0][1]])}E.nhin=ct;let lt=(e,t,n)=>ct.some(([r,i,a,o,s])=>{let c=a-r,l=o-i,u=B(((e-r)*c+(t-i)*l)/(c*c+l*l||1));return o4(e-r-c*u,t-i-l*u)<s+n*.8});if(b.hangTuong&&y.san[0]){let e=y.san[0];for(let t=0;t<6;t++)for(let n of[-1,1]){let r=(t-2.5)*5.2,i=n*(e[3]/2-1),a=e[0]+r*a4(e[4])-i*$(e[4]),o=e[1]+r*$(e[4])+i*a4(e[4]);ae(a,o,1.2)&&k.o(a,0,o,-e[4]+(n>0?i4:0),e=>{e.vuong(0,0,0,[[.42,0],[.42,.7,T.bm.deSen],[.36,.95],[0,.96]],T.bm.de),T.t.dat(e,b.hangTuong,t%2?`tien`:`tienXanh`,0,0,.95,0,0,1.6),hi(T,0,0,0,.42,.42,2)})}}let ut=[];for(let e of y.san){let t=c4(3,l4(b.hangChau?26:7,e[2]/(b.hangChau?3:7)|0));for(let n=0;n<t;n++)for(let r of[-1,1]){let i=((n+.5)/t-.5)*e[2],a=r*(e[3]/2-.7),o=e[0]+i*a4(e[4])-a*$(e[4]),s=e[1]+i*$(e[4])+a*a4(e[4]);ut.length<90&&ae(o,s,1.4)&&!lt(o,s,.6)&&(!E.ngGhe||!l3(o,s,E.ngGhe,1))&&!ut.some(e=>o4(e[0]-o,e[1]-s)<2)&&ut.push([o,s])}}for(let[e,t]of ut)k.o(e,0,t,0,e=>{e.xoay(0,0,0,[[.2,0],[.3,.12],[.36,.34],[.3,.46],[.34,.5],[.28,.5],[.26,.44],[0,.43]],8,T.bm.chau),hi(T,0,0,0,.3,.3,1)});r(`khối`),h(.7);let z=k.geo(),ft=rn(C.va,b.mn),mt=new J(z,ft);if(mt.castShadow=mt.receiveShadow=!0,S.add(mt),E.lua=T.lua,T.t.ra(S,nv(C.va),l),T.tranh.length&&!o){let e=new J(ty(T.tranh),ny(C.va,p<512));e.receiveShadow=!0,S.add(e)}r(`lưới`);let ht=new d0(.5);if(s3({k:ht,bm:T.bm,net:.5},t.pho?[]:o?y.lg.filter(e=>o4(e[0],e[1])<130):y.lg,x),ht.n){let e=new J(ht.geo(),ft);e.castShadow=e.receiveShadow=!0,S.add(e),E.lang=e}await f(),r(`làng`);let V=i3(y,b,C,{hoaVan:_},o,t.nhe);if(t.pho){let[e,t,n,r]=y.kv;V.mesh.geometry.dispose(),V.mesh.geometry=new ce(n-e,r-t).rotateX(-i4/2).translate((e+n)/2,-.012,(t+r)/2)}S.add(V.mesh),E.dat=V.mesh,E.time=s;let[gt,_t]=o3(y,T.nuoc);if(gt&&!t.pho){let e=new J(gt,a3(C,s,V.ts,new er((y.kv[0]+y.kv[2])/2-r3/2,(y.kv[1]+y.kv[3])/2-r3/2),o));e.receiveShadow=!0,e.userData.khongNuong=1,S.add(e)}if(_t){let e=new J(_t,a3(C,s,V.ts,new er(1e4,1e4)));e.receiveShadow=!0,e.userData.khongNuong=1,S.add(e)}if(r(`đất`),!o){let t=n3();for(let[n,r,i,a]of[[330,14,30,0],[470,18,36,.37],[720,24,44,.71]]){let o=new w(n,n,r,96,1,!0),s=o.attributes.normal,c=o.attributes.uv,l=o.attributes.position;for(let t=0;t<l.count;t++){let n=s4(l.getX(t),l.getZ(t)),i=1+.1*$(n*3+a*9)+.07*$(n*7+a*20+e.id.length)+.03*$(n*17+a);l.setXYZ(t,l.getX(t)*i+(I+L)/2,l.getY(t)+r/2-.6,l.getZ(t)*i+(se+R)/2)}for(let e=0;e<s.count;e++)s.setXYZ(e,s.getX(e)*-.35,.94,s.getZ(e)*-.35),c.setX(e,c.getX(e)*i/4+a);let u=new J(o,new dn({map:t,alphaTest:.4,side:1,roughness:1,envMapIntensity:.6}));u.userData.khongNuong=1,S.add(u),(E.rang??=[]).push(u)}}if(T.bien.length){let[t,n]=hn(1024,160),r=n.createLinearGradient(0,0,0,160),i=b.mau.cong??[`#d9a441`,`#7d1a14`,`#f0cc6a`];r.addColorStop(0,`#6e1712`),r.addColorStop(1,`#4d0f0b`),n.fillStyle=r,n.fillRect(0,0,1024,160),n.strokeStyle=i[2],n.lineWidth=7,n.strokeRect(9,9,1006,142),n.fillStyle=`#f6d57a`,n.textAlign=`center`,n.textBaseline=`middle`;let a=/[\u1780-\u17ff]/.test(e.name_khmer??``)?e.name_khmer.replace(/\s*\([^)]*\)/g,``):`វត្ត`;n.font=`46px Moul,"Noto Sans Khmer"`,n.fillText(a,512,50,940),n.font=`800 46px "Be Vietnam Pro"`,n.fillText((e.name_vi??e.name_short).toUpperCase(),512,118,960);let o=E.bien=or(t,{rep:!1}),s=[],c=[],l=[],d=[],f=new K;for(let e of T.bien){let t=e.m.clone().multiply(new u().makeRotationY(e.q).setPosition(e.x,e.y,e.z)),n=s.length/3;for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])f.set(n*e.w/2,r*e.h/2,0).applyMatrix4(t),s.push(f.x,f.y,f.z),c.push(n*.5+.5,r*.5+.5),f.set(0,0,1).transformDirection(t),d.push(f.x,f.y,f.z);l.push(n,n+1,n+2,n,n+2,n+3)}let p=new le;p.setAttribute(`position`,new it(s,3)),p.setAttribute(`normal`,new it(d,3)),p.setAttribute(`uv`,new it(c,2)),p.setIndex(l);let m=new J(p,C.va(new dn({map:o,roughness:.6})));m.receiveShadow=!0,S.add(m)}for(let e of T.co){let t=new J(new ce(2.6,1.7,12,2).translate(1.3,0,0),c1(o1(e.kieu),s));t.position.set(...e.p),t.castShadow=!0,t.userData.khongNuong=1,t.frustumCulled=!1,S.add(t)}if(T.ghe&&d){let t=E.boat=new u1(d.livery,1+e.id.length*7%60,1,s);for(let e of t.crew)e.visible=!1;t.splash.visible=!1,T.ghe.m.decompose(t.group.position,t.group.quaternion,new K),t.group.position.y+=T.ghe.y,t.group.rotateY(i4/2),t.group.traverse(e=>{e.userData.khongNuong=1}),S.add(t.group)}r(`cờ, ghe`),h(.8),await f();let en=[];if(!t.khongCay){let n=[(I+L)/2,(se+R)/2],r=gg(),i=c4(L-I,R-se)/2,a=t.pho?i:o?i+26:i+120,s=o?330:1500,l=b.loai,d={0:2.8,1:3.6,2:2.4,3:2,4:2,5:1.4,6:1.2,7:1.6,8:3.6,9:5.6,10:1.9,11:2.8},f=new Map,p=(e,t)=>`${e/8|0},${t/8|0}`,m=(e,t,n)=>{let r=e/8|0,i=t/8|0;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)for(let s of f.get(`${r+a},${i+o}`)??[])if(o4(s[0]-e,s[2]-t)<(n+s[6])*.72)return!0;return!1},h=y.lg,g=a4(A),_=-$(A),v=(e,t,n)=>{let r=(e-y.cd[0])*g+(t-y.cd[1])*_,i=-(e-y.cd[0])*_+(t-y.cd[1])*g;return r>0&&r<j[0]/2+E.H.run+17&&u4(i)<j[1]*.36+n*.8};for(let r=0;r<s*3&&en.length<s;r++){let r=x()*i4*2,o=Math.sqrt(x())*a*1.25,s=n[0]+a4(r)*o,c=n[1]+$(r)*o,u=s>I+1.5&&s<L-1.5&&c>se+1.5&&c<R-1.5;if(!u&&t.pho||t.boRao?.(s,c)||!u&&s>I-2&&s<L+2&&c>se-2&&c<R+2)continue;let[g,_,S]=V.doc(s,c);if(g>60||S>60)continue;if(_>150&&y.nuoc.length){let e=0;for(let[t,n]of y.nuoc)if(t!==`p`)for(let r=2;r<n.length&&!e;r+=2){let i=n[r-2],a=n[r-1],o=n[r]-i,l=n[r+1]-a,u=B(((s-i)*o+(c-a)*l)/(o*o+l*l||1));o4(s-i-o*u,c-a-l*u)<t*.4+1.5&&(e=1)}else{let t=0;for(let e=0,r=n.length-2;e<n.length;r=e,e+=2)n[e+1]>c!=n[r+1]>c&&s<(n[r]-n[e])*(c-n[e+1])/(n[r+1]-n[e+1])+n[e]&&(t^=1);t&&(e=1)}if(e)continue}let C=u?b.co[0]:b.co[1]*(o4(s-n[0],c-n[1])>i+80?.7:1),w=$(s*.061+1.3)*a4(c*.053+e.id.length)*.5+.5;if(x()>C*(.45+w*.9))continue;let D=u?l[x()*x()*l.length*1.25|0]??l[0]:[0,1,3,4,5,6,2,0,l[0]][x()*9|0],O=(D===8?.8:.72)+x()*.5,k=d[D]*O;if(!ae(s,c,l4(k*.75,3.4)+(D===9?2:0))||E.ngGhe&&l3(s,c,E.ngGhe,1.6)||N&&o4(N[0]-s,N[1]-c)<5||h.some(e=>u4(e[0]-s)<24&&u4(e[1]-c)<24&&l3(s,c,e,.8))||m(s,c,k)||u&&v(s,c,k)||lt(s,c,k))continue;let A=[s,0,c,D<3?D+12:D,O,x()*6.3,k];en.push(A);let j=p(s,c);f.has(j)?f.get(j).push(A):f.set(j,[A]),u&&D!==6&&D!==5&&T.vat.push({x:s,z:c,q:0,hx:D===9?.8:.3,hz:D===9?.8:.3,y0:0,y1:4})}for(let[e,t]of ut)en.push([e,.36,t,x()<.3?10:6,x()<.3?.32:.34+x()*.16,x()*6,0]);E.cay=en,E.pools=[];let C=new K(0,1,0),w=new u,D=new et,O=c<1?en.filter((e,t)=>e[6]===0||o4(e[0]-n[0],e[2]-n[1])<i*.9||t%10<c*10):en,k=[],M=new mn;S.add(M),E.nhomCay=M,r.types.forEach((e,t)=>{let n=O.filter(e=>e[3]===t);if(!n.length)return;let i=new Float32Array(n.length*16),a=new Float32Array(n.length*3);n.forEach((e,t)=>{let n=l4(e[4],1.4);w.compose(new K(e[0],e[1]-.03,e[2]),D.setFromAxisAngle(C,e[5]),new K(n,n,n)).toArray(i,t*16);let r=$(e[0]*12.9+e[2]*78.2)*.5+.5;a.set([.8+r*.36,.84+r*.26,.74+r*.2],t*3)});let o=e.lods.map((t,n)=>t.map((t,i)=>t?{geo:t,mat:i?r.bark:e.mat[0],depth:i?null:e.mat[1],cast:n<2,tint:!i}:null).filter(Boolean));E.pools.push(new ig(M,n.length,i,{instanceColor:{size:3,array:a}},o,{keep:60,r:7}))});let ee=new dt(1,1);(E.rieng??=[]).push(ee);let te=O.filter(e=>![5,6,10].includes(e[3])&&e[6]&&o4(e[0]-n[0],e[2]-n[1])<i*1.5);for(let e=0;e<3;e++){let t=te.filter((t,n)=>n%3===e);if(!t.length)continue;let n=new pt(ee,new fe,t.length),r={12:[6,2.4],13:[7.6,3],14:[4.6,1.8],3:[9.5,1.4],4:[9.5,1.4],7:[12.5,1.4],8:[15,4.6],9:[8.6,3.6],11:[10.4,3.6]};t.forEach((e,t)=>{let[i,a]=r[e[3]];n.setMatrixAt(t,w.compose(new K(e[0],i*e[4],e[2]),D.identity(),new K(e[6]*.72,a*e[4]*.8,e[6]*.72)))}),n.visible=!1,n.frustumCulled=!1,S.add(n),k.push(n)}E.tan=k}if(b.doi&&!o&&!t.khongCay&&u3(E,S,en.filter(e=>e[3]===8&&e[0]>I&&e[0]<L&&e[2]>se&&e[2]<R),x,[y.cd[0],y.cd[1]]),r(`cây`),i){h(.88);let e=y.cd[0],t=y.cd[1],n=o4(j[0],j[1])/2+7,r=l4(E.H.dinh+4,34),s=(I+L)/2,c=(se+R)/2,l=L-I+40,u=R-se+40,d=a<=.6;await C.nuong(i,S,[{o:[e-n,0,t-n],s:[n*2,r,n*2],n:o?[56,30,56]:d?[72,34,72]:[88,42,88]},{o:[s-l/2,0,c-u/2],s:[l,30,u],n:o?[64,10,64]:d?[110,12,110]:[150,16,150]}],o?24:40,E.tan??[],f),C.dat(S),E.tan?.forEach(e=>{S.remove(e),e.dispose()})}return r(`ánh sáng`),E.do=n.slice(1),E.d=y,E.hd=b,E.sala=te,E.tich=cv,E.update=(e,t=1)=>{let n=new K;e.getWorldDirection(n),n.y=0,n.normalize();let r=a4(l4(1.5,Math.atan(Math.tan(e.fov*i4/360)*e.aspect)+.16));for(let i of E.pools??[])i.update(e.position.x,e.position.z,n.x,n.z,[26*t,85*t,900],r)},E.bo=()=>{S.parent?.remove(S),E.pools?.forEach(e=>e.bo()),E.boat?.dispose(),E.boat&&S.remove(E.boat.group),S.traverse(e=>{e.isInstancedMesh?e.dispose():e.isMesh&&e.geometry.dispose()}),E.rieng?.forEach(e=>e.dispose()),z.dispose(),E.lang?.geometry.dispose(),E.dat.geometry.dispose(),E.dat.material.dispose(),V.ts.dispose(),E.bien?.dispose(),E.rang?.forEach(e=>{e.geometry.dispose(),e.material.dispose()}),C.bo()},h(1),E}var f3=`https://vjol.info.vn/tcvanhoanghethuat/article/view/139269`,p3=`https://www.tapchinghiencuuphathoc.vn/2pdf/tim-hieu-y-nghia-bieu-tuong-kien-truc-chua-nam-tong-khmer`,m3=e=>`https://mia.vn/cam-nang-du-lich/`+e,h3={kl:`https://kienthuc.net.vn/kho-tri-thuc/ngoi-chua-co-dep-ngat-ngay-cua-nguoi-khmer-o-soc-trang-1194148.html`,ck1:`https://thesaigontimes.vn/chua-chen-kieu-o-soc-trang/`,ck2:m3(`kham-pha-chua-sa-lon-voi-net-kien-truc-dac-sac-nhat-mien-song-nuoc-10615`),ck3:`https://baohatinh.vn/ngoi-chua-doc-nhat-vo-nhi-dung-9000-chiec-chen-dia-op-tuong-post147030.html`,cd1:`https://daidoanket.vn/chua-doi-10041843.html`,cd2:`https://vnexpress.net/chua-doi-o-soc-trang-4059264.html`,sr1:`https://vietnamnet.vn/chua-som-rong-noi-tieng-soc-trang-chiem-nguong-tuong-phat-nam-lon-nhat-viet-nam-2198734.html`,sr2:`https://e.vnexpress.net/photo/places/the-beauty-of-som-rong-pagoda-a-khmer-masterpiece-4189224.html`,tt:`https://baovanhoa.vn/doi-song-van-hoa/soc-trang-khanh-thanh-chanh-dien-chua-khmer-chroi-tum-chas-72863.html`,bm1:m3(`chua-bon-mat-soc-trang-ngoi-co-tu-500-tuoi-voi-kien-truc-doc-dao-10453`),bm2:`https://vietbao.vn/ngoi-chua-mien-tay-co-bao-vat-gan-500-nam-tuoi-gan-voi-truyen-thuyet-lap-lang-574320.html`,lb:m3(`ngam-chua-luong-bassac-bai-xau-voi-phong-cach-thiet-ke-hien-dai-10667`),sk:m3(`chua-sang-ke-soc-trang-21748`),tv1:m3(`chua-tam-vu-net-tin-nguong-day-tu-hao-cua-nguoi-khmer-tai-soc-trang-10551`),tv2:`https://vov.vn/van-hoa/le-kiet-gioi-sima-chanh-dien-moi-tai-chua-prek-om-pu-hon-360-nam-tuoi-o-can-tho-post1279183.vov`,pk1:`https://baolaocai.vn/ngoi-chua-luu-giu-bau-vat-cua-dong-bao-khmer-nam-bo-post379920.html`,pk2:`https://mytour.vn/vi/blog/bai-viet/chua-pitu-khosa-rangsay-can-tho-su-doc-dao-trong-kien-truc-cua-nguoi-khmer.html`,rg:m3(`chua-rach-giong-co-tu-lau-doi-bac-nhat-cua-nguoi-khmer-10197`),oc:`https://vietnam.vnanet.vn/english/print/o-chum-pagoda-during-festival-days-359788.html`,pb1:`https://baovanhoa.vn/diem-den/chiem-nguong-nhung-ngoi-chua-khmer-dep-xep-top-o-soc-trang-51872.html`,pb2:m3(`chua-peam-buol-thmay-va-ve-dep-nhu-cung-dien-giua-long-soc-trang-10692`),caodan:m3(`chua-cao-dan-di-tich-gan-lien-voi-phong-trao-cach-mang-tai-ca-mau-10191`),kt:m3(`kham-pha-ve-dep-chua-kos-tung-dam-chat-van-hoa-khmer-10689`),dop:`https://vnexpress.net/4-ngoi-chua-khmer-hut-khach-4209674.html`,cp:m3(`doc-dao-ngoi-chua-champa-mang-danh-loai-hoa-tuyet-sac-10618`),cdu:`https://chuaantho.com/tin-tuc/chiem-bai-chua-can-duoc-soc-trang.html`,tn:`https://giacngo.vn/soc-trang-khanh-thanh-chua-bo-tum-reng-say-tum-nup-post12084.html`,bp1:`https://www.vietnamplus.vn/doc-dao-ngoi-sala-bang-go-cua-cong-dong-khmer-nam-bo-tai-ca-mau-post1132897.vnp`,bp2:`https://nguoiquansat.vn/giang-duong-110-tuoi-dung-tu-tram-cot-go-quy-mang-van-hoa-dac-sac-cua-mot-dan-toc-thieu-so-bi-giac-dot-pha-van-ven-nguyen-216772.html`},g3={cong:[`Cổng chùa`,`Cổng chùa Khmer thường đội một, ba hoặc năm ngọn tháp. Tên chùa ghi bằng chữ Khmer và chữ Việt. Qua cổng là vào đất chùa: đi chậm, nói khẽ, mặc kín vai và gối.`,[f3]],co:[`Cột cờ`,`Cột cờ giữa sân thường có rắn thần Naga quấn quanh. Trên cột treo cờ Phật giáo năm màu.`,[]],hall:[`Chánh điện`,`Chánh điện quay mặt về hướng đông, chiều dài gấp đôi chiều rộng và chiều cao xấp xỉ chiều dài. Hai cửa phía đông, hai cửa phía tây, không có cửa ở chính giữa.`,[f3]],thang:[`Bậc thềm`,`Nền chánh điện cao từ một mét trở lên, chia thành nhiều bậc, có thềm ở cả bốn phía. Để giày dép ở dưới, bỏ mũ rồi mới bước lên.`,[f3]],hien:[`Đầu cột`,`Chim thần Krud thường đỡ mái ở bốn góc, tiên nữ mình chim Keynor đỡ ở các cột còn lại. Dãy cột tạo thành hành lang đi vòng quanh điện.`,[f3,p3]],trong:[`Bên trong chánh điện`,`Chùa Nam tông Khmer chỉ thờ đức Phật Thích Ca. Bàn thờ đặt gần tường phía tây, tượng Phật nhìn ra hướng đông. Khách ngồi xếp chân sang một bên, không chĩa bàn chân về phía tượng.`,[f3]],tranh:[`Tranh tường`,`Tranh trên tường kể cuộc đời đức Phật: đản sanh, xuất gia, thành đạo, giảng bài pháp đầu tiên, nhập Niết bàn. Các bức ở đây do game vẽ lại theo những tích thường gặp, không phải tranh thật của chùa.`,[f3]],mai:[`Bộ mái`,`Mái chồng ba cấp, mỗi cấp chia ba nếp, dốc rất gắt. Góc mái là đầu rắn Naga; chóp nóc vươn lên những đuôi cong gọi là chi-via.`,[f3]],sala:[`Sala`,`Sala là nhà hội của cả phum sóc: nơi dâng cơm cho sư, nghe pháp, học chữ, họp mặt trong lễ Chôl Chnăm Thmây, Sene Đôlta và Ok Om Bok.`,[p3]],salat:[`Trong sala`,`Sala có bàn thờ Phật nhỏ hơn chánh điện, còn lại là khoảng nền rộng trải chiếu để bà con ngồi. Nhiều chùa mở lớp dạy chữ Khmer cho trẻ em trong vùng, nhất là dịp hè.`,[]],tc:[`Tháp cốt`,`Tháp cốt, tiếng Khmer là chedi, giữ tro cốt các vị sư và người trong phum sóc. Người Khmer hoả táng rồi gửi cốt vào chùa để được gần đức Phật.`,[p3]],ao:[`Ao trong chùa`,`Ao trữ nước và giữ mát cho sân chùa. Tượng Phật ngồi dưới tán rắn thần Mucalinda nhắc tích rắn che mưa cho Ngài bảy ngày đêm.`,[p3]],choi:[`Phật ngồi dưới tán Naga`,`Rắn thần Mucalinda xoè nhiều đầu che mưa gió khi đức Phật thiền định. Đây là hình tượng thường gặp nhất ở sân chùa Khmer.`,[p3]],ghe:[`Nhà để ghe ngo`,`Ghe ngo là vật thiêng, cất ở chùa quanh năm và chỉ hạ thuỷ khi vào mùa lễ, sau khi làm lễ cúng. Vị trí nhà ghe trong mô hình là minh hoạ.`,[]],"phat-nam":[`Phật nhập Niết bàn`,`Đức Phật nằm nghiêng bên phải, tay đỡ đầu, lúc nhập Niết bàn.`,[]],"bao-thap":[`Bảo tháp`,`Bảo tháp thờ xá lợi, bốn mặt có bốn lối lên.`,[]],"phat-dung":[`Tượng Phật đứng`,`Tượng đức Phật Thích Ca đứng trên toà sen ngoài trời.`,[]]},_3={khleang:{cong:[`Cổng chùa Kh'leang đội ba ngọn tháp trang trí hoa văn Khmer.`,`kl`],hall:[`Điện dựng trên ba bậc nền, mỗi bậc cao khoảng một mét, có 60 cột chia sáu hàng.`,`kl`],thang:[`Hai bên bậc thềm là tượng Chằn (Yeak) đứng canh. Bốn cửa gỗ của điện chạm cảnh cái thiện đánh cái ác.`,`kl`],trong:[`Điện thờ khoảng 45 pho tượng Thích Ca, phần lớn sơn son thiếp vàng. Cột đen vẽ rồng vàng là nét pha trộn Khmer, Hoa và Kinh.`,`kl`],mai:[`Mái xây ba nếp, nếp giữa lớn hơn hai nếp bên và không có tháp trên nóc.`,`kl`],tc:[`Phía trước chánh điện có hai tháp cốt.`,`kl`]},"sro-lon":{cong:[`Hai sư tử đá trên bệ cao nhìn ra lộ. Trên cổng có ba ngọn tháp, tháp giữa cao hơn và đặt tượng Phật ngồi thiền. Dọc lối vào có hai hàng tượng Keynor.`,`ck1 ck2`],hall:[`Tường và cột ốp chén, đĩa, gạch men đủ màu, nên chùa có tên Chén Kiểu.`,`ck1`],hien:[`Mái điện đặt trên 16 hàng cột lớn ốp gạch men.`,`ck1`],mai:[`Nóc chùa gồm ba mái so le, mái trên cùng nhỏ nhất.`,`ck3`],co:[`Cột cờ đứng giữa hồ sen, quấn quanh là rắn Naga năm đầu.`,`ck1`],sala:[`Dãy nhà ngang hai tầng bên phải cổng giữ bộ đồ gỗ của gia đình Công tử Bạc Liêu.`,`ck1`]},mahatup:{cong:[`Quanh chùa là rừng sao, dầu cổ thụ. Ban ngày dơi quạ treo mình kín trên cành.`,`cd2`],hall:[`Chánh điện dài 20,8 m, rộng 11,3 m, có bốn lối vào. Năm 1960 chùa đổi từ gỗ sang bê tông, lợp ngói.`,`cd1`],hien:[`Mỗi cột quanh điện có một tượng tiên nữ Kemnar chắp tay trước ngực.`,`cd1`],trong:[`Tượng Phật thiếp vàng cao khoảng 2 m, ngồi trên bệ đắp hoa sen cao 1,5 m.`,`cd1`],mai:[`Bốn lớp mái chồng nhau, lợp ngói nhiều màu, bốn đầu mái hình Naga.`,`cd1`]},"som-rong":{hall:[`Mái ba tầng chồng nhau, góc mái trang trí rồng cách điệu. Khuôn viên rộng khoảng 5 ha.`,`sr1`],"phat-nam":[`Pho tượng ngoài trời dài 63 m, cao 22,5 m; có nguồn khác ghi dài 73 m.`,`sr1`],"bao-thap":[`Bảo tháp xám cao 25 m có bốn mặt, bốn lối đi, hai bên lối lên là rắn Naga; trên tháp đặt tượng Phật ngồi thiền.`,`sr2`],sala:[`Ngôi sala mới khởi công năm 2017, rộng hơn 1.100 m².`,`sr1`]},"chroi-tum-chas":{hall:[`Chánh điện xây lại từ tháng 8-2018: ngang 18 m, dài 30 m, cao 43 m, nổi bật màu cam và hồng.`,`tt`],hien:[`Tường trong và ngoài đắp phù điêu, có chim thần Garuda và Keynor tô màu rực rỡ.`,`tt`],cong:[`Khuôn viên có hàng trăm cây sao lớn.`,`tt`]},"pres-buone-pres-phek":{cong:[`Cổng có ba ngọn tháp tròn, mỗi ngọn năm tầng, đắp Reahu, Naga và chim Krud.`,`bm1`],trong:[`Giữa điện là tượng Phật đá bốn mặt, gốc của tên chùa Bốn Mặt.`,`bm2`],ao:[`Ao Mách Cha Ling có ngọn tháp cao 20 m ở giữa.`,`bm2`],tc:[`Quanh chùa có rất nhiều bảo tháp đủ màu.`,`bm2`]},"hluong-basac":{hall:[`Chánh điện tông hồng đã hơn 100 năm tuổi.`,`lb`],mai:[`Trên đỉnh tháp là thần bốn mặt Maha Prum.`,`lb`],tc:[`Tháp cốt đế vuông có cửa nhỏ, thân nhỏ dần, trên đỉnh đặt đầu thần bốn mặt.`,`lb`],sala:[`Sala và nhà khách nằm đối diện chánh điện. Trong sân có cây bồ đề hơn 200 năm.`,`lb`]},"sang-ke":{cong:[`Cổng nền đỏ, hoa văn nhũ vàng; trên cổng có hai tượng Phật đản sinh quay về hai phía.`,`sk`],hall:[`Trên nền cao của chánh điện còn có một thư viện nhỏ làm cùng kiểu.`,`sk`],mai:[`Mái ba cấp, tháp vuông trên nóc, ngói men xanh, vàng, đỏ, trắng xen nhau.`,`sk`],tranh:[`Chánh điện thật có tranh đời Phật và rắn Naga quấn đuôi rồng kiểu Việt - Hoa trên diềm.`,`sk`]},"prek-om-pu":{cong:[`Cổng chùa thật quay về hướng nam, sơn màu gạch tôm, giữa cổng đắp hai vị sư đỡ bánh xe pháp.`,`tv1`],hall:[`Năm 2026 chùa khánh thành chánh điện mới, thay ngôi điện hai tầng ba tháp trước đó.`,`tv2`],tc:[`Qua cổng là hai tháp cốt.`,`tv1`]},"pitu-khosa-rangsay":{hall:[`Chánh điện một trệt ba lầu và một chóp tháp, dựng trên khu đất chỉ 645 m² giữa thành phố.`,`pk1`],trong:[`Tầng trệt thờ tượng Phật bằng đồng cao 1,7 m trên bục cao 2 m.`,`pk2`],mai:[`Mái ba cấp, mỗi cấp ba nếp, đúng lối chùa Khmer truyền thống.`,`pk1`],hien:[`Đầu và chân cột đắp hoa văn lửa Phanhi; tiên nữ Keynor và chim Krud đỡ đà và mái.`,`pk1`]},"rach-giong":{hall:[`Chánh điện khánh thành năm 2012, rộng hơn 1.000 m², cao 36 m.`,`rg`],tranh:[`Trong điện thật, tranh đời Phật vẽ kín các mặt tường.`,`rg`],"phat-dung":[`Tượng đức Phật Thích Ca đứng cao 17 m trên toà sen.`,`rg`]},"prek-chek":{hall:[`Chánh điện mới khánh thành đầu năm 2023.`,`oc`],ghe:[`Đội ghe tập ngay trên khúc sông trước chùa.`,`oc`]},"peam-buol-thmay":{hall:[`Chùa khởi công năm 1964, tường trắng, đường nét mềm và rồng trang trí dài, cong.`,`pb2`],sala:[`Sala và tăng xá xây theo phong cách Thái Lan, màu trắng điểm vàng, vì vậy còn gọi là chùa Trắng.`,`pb1`],trong:[`Tượng Thích Ca trong điện theo phong cách Thái Lan.`,`pb2`]},"cao-dan":{hall:[`Chùa dựng năm 1922 ở nơi khác, dời về đây năm 1958 và xây mới năm 1998.`,`caodan`]},"kos-tung":{hall:[`Chánh điện nằm giữa khuôn viên, quanh là các điện thờ phụ và nhiều cây xanh gần sông.`,`kt`]},"day-om-pu":{hall:[`Chùa lập năm 1951, khánh thành năm 1957, nổi bật màu vàng và những hàng thốt nốt.`,`dop`]},champa:{hall:[`Nền cao khoảng một mét, giữa mái xếp tầng là ngọn tháp cao.`,`cp`],mai:[`Bốn góc mái là rồng Khmer thân dài, đuôi hướng lên.`,`cp`],cong:[`Chùa lập năm 1686, về vị trí hiện nay năm 1974. Khuôn viên khoảng 6 ha, nhiều sao, dầu và hai cây me cổ thụ.`,`cp`]},"prek-on-dok":{hall:[`Chánh điện ở giữa khuôn viên 3 ha, trên nền cao 1,5 m. Chùa dựng bằng gỗ năm 1783, xây lại bằng bê tông từ năm 1960.`,`cdu`],sala:[`Quanh chánh điện có sala, thư viện, trường Pali và tăng xá.`,`cdu`]},"tum-nup":{hall:[`Chánh điện khánh thành ngày 12-2-2011, mặt bằng 15 x 25 m, cao 39 m.`,`tn`],hien:[`Đầu cột có tượng Kemnar nâng mái.`,`tn`],mai:[`Góc mái uốn hình Naga.`,`tn`]},buppharam:{sala:[`Sala dựng năm 1915, làm hoàn toàn bằng gỗ, dài 21 m, đứng trên hàng trăm cột gỗ quý.`,`bp2`],salat:[`Ngôi sala gỗ này là công trình riêng nhất của chùa.`,`bp1`]}},e6={anh:[`Dựng theo ảnh`,`Hình dáng và màu sắc dựng theo ảnh chụp và bài viết; vị trí, kích thước nhà lấy từ bản đồ. Hoa văn nhỏ, cây và nội thất là minh hoạ.`],anh0:[`Dựng theo ảnh`,`Hình dáng và màu sắc dựng theo ảnh chụp và bài viết. Chưa có mặt bằng khuôn viên nên các nhà xếp theo kiểu thường gặp.`],vetinh:[`Theo ảnh vệ tinh`,`Vị trí, kích thước nhà và màu mái đúng theo bản đồ và ảnh vệ tinh. Chưa có ảnh rõ của chùa nên kiểu dáng chi tiết theo lối thường gặp.`],mau:[`Kiểu thường gặp`,`Chưa tìm được ảnh hay mặt bằng của chùa này. Đây là khuôn viên kiểu thường gặp ở vùng Sóc Trăng, không phải hình dáng thật của chùa.`]},t6=(e,t)=>e===`anh`&&!t?`anh0`:e;function n6(e,t){let n=g3[t],r=_3[e]?.[t];return n?{ten:n[0],chu:r?r[0]:n[1],them:r?n[1]:``,nguon:r?[...r[1].split(` `).map(e=>h3[e]),...n[2]]:n[2]}:null}var{PI:r6,cos:i6,sin:a6,hypot:o6,atan2:s6,min:c6,max:l6,abs:u6,floor:d6,round:f6}=Math,p6=1.62,m6=.4,h6=.46,g6={thap:{net:.5,S:256,bong:1024,tam:45,den:2,k:.55,dens:.55,ha:1},vua:{net:.75,S:512,bong:2048,tam:55,den:3,k:.8,dens:.8,ha:0},cao:{net:1,S:512,bong:4096,tam:65,den:4,k:1.1,dens:1,ha:0}},_6=e=>{for(;e>r6;)e-=2*r6;for(;e<-r6;)e+=2*r6;return e},eb=e=>e<.5?2*e*e:1-(2-2*e)**2/2,tb=class{constructor(e){let[t,n,r,i]=e.d.kv,a=e.cong.ngoai;this.x0=c6(t,a[0])-8,this.z0=c6(n,a[2])-8,this.w=Math.ceil((l6(r,a[0])+8-this.x0)/m6),this.h=Math.ceil((l6(i,a[2])+8-this.z0)/m6);let o=this.w*this.h;this.y=new Float32Array(o),this.c=new Uint8Array(o),this.V=e,this.kho=new Map,this.khoS=new Map;let s=(e,t,n)=>{let r=o6(t.hx,t.hz)+n;for(let n=d6((t.x-r)/4);n<=d6((t.x+r)/4);n++)for(let i=d6((t.z-r)/4);i<=d6((t.z+r)/4);i++){let r=n*4096+i;e.has(r)?e.get(r).push(t):e.set(r,[t])}};for(let t of e.X.san)s(this.khoS,t,.3),this.quet(t,0,(e,n,r)=>{let i=H(t.y0,t.y1,B((r/t.hz+1)/2));i>this.y[e]&&(this.y[e]=i)});for(let t of e.X.vat)s(this.kho,t,.5),this.quet(t,.24,e=>{let n=this.y[e];t.y1>n+h6&&t.y0<n+1.7&&(this.c[e]=1)});for(let e=0;e<this.h;e++)for(let o=0;o<this.w;o++){let s=this.x0+(o+.5)*m6,c=this.z0+(e+.5)*m6;!(s>t+.6&&s<r-.6&&c>n+.6&&c<i-.6)&&o6(s-a[0],c-a[2])>18&&(this.c[e*this.w+o]=1)}this.toa(a)}quet(e,t,n){let r=o6(e.hx,e.hz)+t,i=i6(e.q),a=a6(e.q),o=l6(0,d6((e.x-r-this.x0)/m6)),s=c6(this.w-1,d6((e.x+r-this.x0)/m6)),c=l6(0,d6((e.z-r-this.z0)/m6)),l=c6(this.h-1,d6((e.z+r-this.z0)/m6));for(let r=c;r<=l;r++)for(let c=o;c<=s;c++){let o=this.x0+(c+.5)*m6-e.x,s=this.z0+(r+.5)*m6-e.z,l=o*i-s*a,u=o*a+s*i;u6(l)<=e.hx+t&&u6(u)<=e.hz+t&&n(r*this.w+c,l,u)}}o(e,t){return B(d6((t-this.z0)/m6),0,this.h-1)*this.w+B(d6((e-this.x0)/m6),0,this.w-1)}tam(e){return[this.x0+(e%this.w+.5)*m6,this.z0+(d6(e/this.w)+.5)*m6]}ke(e,t){let n=this.w,r=e%n,i=this.y[e];for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){if(!o&&!a||r+o<0||r+o>=n)continue;let s=e+a*n+o;s<0||s>=this.c.length||this.c[s]||u6(this.y[s]-i)>h6||o&&a&&(this.c[e+o]||this.c[e+a*n])||t(s,o&&a?1.414:1)}}toa(e){let t=this.r=new Uint8Array(this.c.length),n=this.o(e[0],e[2]);if(this.c[n])for(let t=1;t<40;t++){let r=this.o(e[0]+i6(t*2.4)*t*.2,e[2]+a6(t*2.4)*t*.2);if(!this.c[r]){n=r;break}}let r=[n];for(t[n]=1;r.length;){let e=r.pop();this.ke(e,e=>{t[e]||(t[e]=1,r.push(e))})}}gan(e,t,n=null,r=14){let i=-1,a=1e9,o=d6((e-this.x0)/m6),s=d6((t-this.z0)/m6),c=Math.ceil(r/m6);for(let e=0;e<=c&&e*m6-.6<a;e++)for(let t=-e;t<=e;t++)for(let r=-e;r<=e;r+=u6(t)===e?1:2*e||1){let e=o+r,c=s+t;if(e<0||c<0||e>=this.w||c>=this.h)continue;let l=c*this.w+e;if(!this.r[l])continue;let u=o6(r,t)*m6+(n===null?0:u6(this.y[l]-n)*3);u<a&&(a=u,i=l)}return i}thang(e,t){let[n,r]=this.tam(e),[i,a]=this.tam(t),o=o6(i-n,a-r),s=Math.ceil(o/(m6*.5)),c=this.y[e];for(let e=1;e<=s;e++){let t=this.o(H(n,i,e/s),H(r,a,e/s));if(this.c[t]||!this.r[t]||u6(this.y[t]-c)>h6)return!1;c=this.y[t]}return!0}duong(e,t){let n=this.c.length,r=this.g??=new Float32Array(n),i=this.p??=new Int32Array(n),a=[],o=[],[s,c]=[t%this.w,d6(t/this.w)],l=e=>o6(e%this.w-s,d6(e/this.w)-c);r.fill(1e9);let u=(e,t)=>{let n=a.length;for(a.push(e),o.push(t);n;){let e=n-1>>1;if(o[e]<=t)break;a[n]=a[e],o[n]=o[e],n=e}a[n]=e,o[n]=t},d=()=>{let e=a[0],t=a.pop(),n=o.pop();if(a.length){let e=0;for(;;){let t=2*e+1;if(t>=a.length||(t+1<a.length&&o[t+1]<o[t]&&t++,o[t]>=n))break;a[e]=a[t],o[e]=o[t],e=t}a[e]=t,o[e]=n}return e};r[e]=0,i[e]=-1,u(e,l(e));let f=!1;for(;a.length;){let e=d();if(e===t){f=!0;break}this.ke(e,(t,n)=>{let a=r[e]+n;a<r[t]-1e-4&&(r[t]=a,i[t]=e,u(t,a+l(t)))})}if(!f)return null;let p=[];for(let e=t;e>=0;e=i[e])p.push(e);p.reverse();let m=[p[0]],h=0;for(;h<p.length-1;){let e=c6(p.length-1,h+90);for(;e>h+1&&!this.thang(p[h],p[e]);)e=e-1-(e-h>24?3:0);e=l6(h+1,e),m.push(p[e]),h=e}return m.map(e=>this.tam(e))}cao(e,t,n){let r=0;for(let i of this.khoS.get(d6(e/4)*4096+d6(t/4))??[]){let a=e-i.x,o=t-i.z,s=i6(i.q),c=a6(i.q),l=a*s-o*c,u=a*c+o*s;if(u6(l)>i.hx+.06||u6(u)>i.hz+.06)continue;let d=H(i.y0,i.y1,B((u/i.hz+1)/2));d<=n+h6+.06&&d>r&&(r=d)}return r}day(e,t,n=.3){let r=e[0],i=e[1];for(let e=0;e<3;e++)for(let e of this.kho.get(d6(r/4)*4096+d6(i/4))??[]){if(e.y1<=t+h6||e.y0>=t+1.7)continue;let a=r-e.x,o=i-e.z,s=i6(e.q),c=a6(e.q),l=a*s-o*c,u=a*c+o*s,d=B(l,-e.hx,e.hx),f=B(u,-e.hz,e.hz),p=l-d,m=u-f,h=o6(p,m),g,_;h>=n||(h<1e-4?e.hx-u6(l)<e.hz-u6(u)?(g=(l<0?-1:1)*(e.hx+n),_=u):(g=l,_=(u<0?-1:1)*(e.hz+n)):(g=d+p/h*n,_=f+m/h*n),r=e.x+g*s+_*c,i=e.z-g*c+_*s)}return[r,i]}},nb=class{constructor(e,t,n){this.E=e,this.snd=t,this.layer=n,this.cam=new T(60,1,.08,9e3),this.ph={},this.on=!1,this.em=matchMedia(`(prefers-reduced-motion:reduce)`).matches;let r=e.renderer.domElement,i=this.tay=new Map;this.can=document.createElement(`div`),this.can.className=`tq-can`,this.can.innerHTML=`<i></i>`,this.can.hidden=!0,n.append(this.can),r.addEventListener(`pointerdown`,e=>{if(!this.on)return;let t=e.pointerType===`touch`&&e.clientX<innerWidth*.4&&this.keo()&&![...i.values()].some(e=>e.di);i.set(e.pointerId,{x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,t:performance.now(),di:t,xa:0});try{r.setPointerCapture(e.pointerId)}catch{}this.che===`mo`&&this.xongMo()}),r.addEventListener(`pointermove`,e=>{let t=i.get(e.pointerId);if(!this.on||!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,t.xa+=u6(n)+u6(r),t.di){if(t.xa>8){this.can.hidden=!1,this.can.style.transform=`translate(${t.x0}px,${t.y0}px)`;let e=c6(1,46/(o6(t.x-t.x0,t.y-t.y0)||1));this.can.firstChild.style.transform=`translate(${(t.x-t.x0)*e}px,${(t.y-t.y0)*e}px)`}return}let a=[...i.values()].filter(e=>!e.di);if(a.length>1){let[e,t]=a,n=o6(e.x-t.x,e.y-t.y);this.chum&&this.thu(this.chum/n),this.chum=n}else t.xa>6&&this.nhinXoay(n,r)});let a=e=>{let t=i.get(e.pointerId);t&&(i.delete(e.pointerId),this.chum=0,t.di&&(this.can.hidden=!0),this.on&&e.type===`pointerup`&&t.xa<9&&performance.now()-t.t<420&&this.cham(e.clientX,e.clientY))};for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])r.addEventListener(e,a);r.addEventListener(`wheel`,e=>{this.on&&(e.preventDefault(),this.thu(Math.exp(e.deltaY*.0011)))},{passive:!1}),r.addEventListener(`contextmenu`,e=>{this.on&&e.preventDefault()});let o={KeyW:`t`,ArrowUp:`t`,KeyS:`s`,ArrowDown:`s`,KeyA:`l`,KeyD:`r`,ArrowLeft:`xl`,ArrowRight:`xr`,ShiftLeft:`nhanh`,ShiftRight:`nhanh`};addEventListener(`keydown`,e=>{if(!this.on||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;let t=o[e.code];t&&(this.ph[t]=1,e.preventDefault(),this.che===`mo`&&this.xongMo())}),addEventListener(`keyup`,e=>{let t=o[e.code];t&&(this.ph[t]=0)}),addEventListener(`blur`,()=>{this.ph={}})}keo(){return this.che===`di`}thu(e){this.che===`cao`?this.xa=B(this.xa*e,25,190):this.fov=B(this.fov*e,24,72)}nhinXoay(e,t){if(this.che===`cao`){this.yaw-=e*.005,this.pit=B(this.pit+t*.004,.12,1.35),this.tu=0;return}let n=this.fov*345e-7*(900/l6(500,innerHeight))*1.9;this.yaw+=e*n,this.pit=B(this.pit+t*n,-1.35,1.35),this.luiNhin=1.6,this.huong=null}async vao(e,t,n=()=>{}){let r=this.E,i=this.M=g6[r.quality],a=d1.pagById[e];this.bo(),this.id=e,this.S??=new _e,this.sky||(this.sky=tg(this.S,r.renderer),this.sky.sun.shadow.mapSize.set(i.bong,i.bong),this.bongDen=Array.from({length:i.den},()=>{let e=new si(0xffd9a0,0,14,2);return this.S.add(e),e}),this.time={value:0},gg(),this.kit=gg()),this.datGio(t);let o=()=>new Promise(e=>setTimeout(e,0)),s=this.V=await d3(a,{R:r.renderer,net:i.net,S:i.S,dens:i.dens,ha:i.ha,time:this.time,doi:d1.byId[a.team]??d1.teams.find(t=>t.pag===e),aniso:r.quality===`thap`?2:8,bao:n,nhip:o,nhe:r.quality===`thap`});this.S.add(s.g),await o(),this.L=new tb(s),this.tramDung(),r.renderer.shadowMap.autoUpdate=!1,this.bongO=null,this.fov=this.fov0(),this.sang=1,this.t=0,this.chimT=2,this.i=-1,this.moc();let c=s.d.cd,l=s.d.kv;this.tamCao=[(l[0]+l[2])/2*.4+c[0]*.6,5,(l[1]+l[3])/2*.4+c[1]*.6];let u=this.tram[0];return this.datO(u.o),this.nhinToi(u.p,!0),this.cam.position.set(this.x,this.y+p6,this.z),this.cam.updateMatrixWorld(),s.update(this.cam,1),await Promise.race([r.renderer.compileAsync(this.S,this.cam).catch(()=>{}),new Promise(e=>setTimeout(e,9e3))]),s}chonCho(e,t,n=2.6){let r=this.L,i=this.V.d.kv,a=e[0],o=1e9;return e.forEach((e,s)=>{let c=r.gan(e[0],e[2],e[1],3);if(c<0)return;let[l,u]=r.tam(c),d=[l,r.y[c]+p6,u],f=o6(t[0]-l,t[2]-u),p=c6(5,f*.6)/f,m=s*.6+o6(l-e[0],u-e[2])*2;(l<i[0]+1.5||l>i[2]-1.5||u<i[1]+1.5||u>i[3]-1.5)&&(m+=9);for(let e of[[t[0],t[1],t[2]],[t[0],n,t[2]]])this.che2(...e,d,.75)&&(m+=12);this.che2(l+(t[0]-l)*p,.9+r.y[c],u+(t[2]-u)*p,[l,r.y[c]+.9,u],1,.5)&&(m+=14),m<o&&(o=m,a=[l,r.y[c],u])}),a}tramDung(){let e=this.V,t=e.H,n=[],r=this.L,i=(e,t,i,a={})=>{if(!t||!i)return;let o=r.gan(t[0],t[2],t[1],a.R??9);if(o<0)return;let s=n6(this.id,e);s&&n.push({k:e,...s,o,p:i,...a})};i(`cong`,e.cong.ngoai,e.cong.cao),e.co&&i(`co`,e.coT,[e.co[0],4.2,e.co[2]]);let[a,o,s,c]=e.d.cd,l=e.trongNha[0].q,u=(e,t)=>[a+e*i6(l)+t*a6(l),0,o-e*a6(l)+t*i6(l)],d=s/2,f=[a+i6(l)*d*.8,t.H0+6,o-a6(l)*d*.8];t.ngoai=this.chonCho([t.ngoai,...[[13,5.5],[13,-5.5],[11,0],[11,4],[11,-4],[9,3],[9,-3],[16,5],[16,-5],[8,0]].map(([e,t])=>u(d+e,t))],f,t.H0+1.5),t.goc=this.chonCho([t.goc,...[13,10,16,8].flatMap(e=>[[1,1],[1,-1],[-1,1],[-1,-1]].map(([t,n])=>u(t*(d+e),n*(c/2+e))))],[a,t.H0+5,o],t.H0+2.5),i(`hall`,t.ngoai,[a,t.H0+6,o]),i(`thang`,t.chan,[t.vao[0],t.H0+2,t.vao[2]]),i(`hien`,t.hien,t.cot,{R:4}),i(`trong`,t.trong,e.X.phat,{R:4}),i(`tranh`,t.xemTranh,t.tuongTranh,{R:4}),i(`mai`,t.goc,t.mai);let p=n.splice(0),m=[],h=(...e)=>{i(...e),n.length&&m.push(n.pop())};if(e.sala){h(`sala`,e.sala.truoc,[e.sala.giua[0],e.sala.giua[1]+1.6,e.sala.giua[2]]);let t=m.at(-1);t?.k===`sala`&&(i(`salat`,e.sala.giua,e.sala.tho,{R:4}),t.sau=n.pop(),t.sau&&u6(r.y[t.sau.o]-e.sala.H)>.4&&(t.sau=null))}if(e.d.tc[0]){let t=null,n=-1;for(let r of e.d.tc){let i=c6(...[...e.d.tc.filter(e=>e!==r),e.d.cd,...e.d.nha.map(e=>e.slice(1))].map(e=>o6(e[0]-r[0],e[1]-r[1])));i>n&&(n=i,t=r)}let[r,i]=t;h(`tc`,this.chonCho([[6,7],[-6,7],[6,-7],[-6,-7],[9,0],[0,9],[-9,0],[0,-9]].map(([e,t])=>[r+e,0,i+t]),[r,3.2,i],2),[r,3.2,i])}h(`ao`,e.aoT,e.ao),h(`choi`,e.choiT,e.choi);for(let t of e.X.dac)h(t.ten,t.t,t.p,{R:16});e.nhaGhe&&h(`ghe`,e.nhaGhe.truoc,[e.nhaGhe.giua[0],1.2,e.nhaGhe.giua[2]]);let g=p.at(-1)??m[0];for(;m.length;){let[e,t]=r.tam(g.o),n=0,i=1e9;m.forEach((a,o)=>{let[s,c]=r.tam(a.o),l=o6(s-e,c-t);l<i&&(i=l,n=o)}),g=m.splice(n,1)[0],p.push(g),g.sau&&p.push(g.sau)}this.tram=p}fov0(){return innerWidth<innerHeight?70:60}datGio(e){this.gio=e,this.sky.setTime(e),this.exp=this.E.renderer.toneMappingExposure,this.bongO=null}datO(e){let[t,n]=this.L.tam(e);this.x=t,this.z=n,this.y=this.ym=this.L.y[e],this.di=null}nhinToi(e,t){let n=e[0]-this.x,r=e[1]-(this.y+p6),i=e[2]-this.z,a={yaw:s6(-n,-i),pit:Math.atan2(r,o6(n,i))};t?(this.yaw=a.yaw,this.pit=B(a.pit,-1.2,1.2),this.huong=null):this.huong={...a,y0:this.yaw,p0:this.pit,t:0}}mo(e){this.on=!0,this.xongM=e,this.che=`mo`,this.moT=0;let t=this.tram[0],[n,r]=this.L.tam(t.o);this.yCuoi=this.yaw,this.pCuoi=this.pit,this.moDen=[n,this.y+p6,r],this.em&&this.xongMo()}xongMo(){this.che===`mo`&&(this.che=`di`,this.yaw=this.yCuoi,this.pit=this.pCuoi,this.bongO=null,this.xongM?.())}tuTren(e){if(e){this.che=`cao`,this.di=null,this.luu=[this.yaw,this.pit];let e=this.V.d.kv;this.xa=B(l6(e[2]-e[0],e[3]-e[1])*.78,55,130)*(innerWidth<innerHeight?1.25:1),this.yaw=2.5,this.pit=.62,this.tu=1}else this.che=`di`,[this.yaw,this.pit]=this.luu??[0,0];this.bongO=null,this.onChe?.(this.che)}den(e,t){let n=this.tram[e];n&&(this.che===`cao`&&this.tuTren(!1),this.i=e,this.onTram?.(e,n),this.fov=this.fov0(),t?(this.datO(n.o),this.nhinToi(n.p,!0),this.bongO=null,this.onDen?.(e)):this.toi(n.o,()=>{this.nhinToi(n.p),this.snd.gong(.16,392),this.onDen?.(e)}))}toi(e,t){let n=this.L.gan(this.x,this.z,this.y,3),r=n>=0&&this.L.duong(n,e);if(!r){this.datO(e),t?.();return}r[0]=[this.x,this.z];let i=[0];for(let e=1;e<r.length;e++)i.push(i[e-1]+o6(r[e][0]-r[e-1][0],r[e][1]-r[e-1][1]));this.di={P:r,d:i,s:0,v:0,V:B(i.at(-1)/8,2.1,9),xong:t,i:0},this.huong=null,i.at(-1)<.3&&(this.di=null,t?.())}cham(e,t){if(this.che!==`di`)return;let n=new K(e/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(this.cam).sub(this.cam.position).normalize(),r=this.cam.position,i=this.L;for(let e=.8;e<70;e+=.14){let t=r.x+n.x*e,a=r.y+n.y*e,o=r.z+n.z*e;if(t<i.x0||o<i.z0||t>i.x0+i.w*m6||o>i.z0+i.h*m6)return;let s=i.o(t,o);if(a<=i.y[s]+.02||i.c[s]&&a<i.y[s]+1.4){let e=i.gan(t,o,i.c[s]?null:i.y[s],5);if(e>=0){let[t,n]=i.tam(e);this.dau(t,i.y[e],n),this.toi(e)}return}}}dau(e,t,n){if(!this.vet){let e=new P(.26,.36,32).rotateX(-r6/2);this.vet=new J(e,new fe({color:0xffd27a,transparent:!0,depthWrite:!1,fog:!1})),this.vet.renderOrder=6,this.S.add(this.vet)}this.vet.position.set(e,t+.04,n),this.vet.visible=!0,this.vetT=1.4}moc(){for(let e of this.nhan??[])e.remove();this.nhan=this.tram.map((e,t)=>{let n=document.createElement(`button`);return n.className=`ml tq-moc`,n.textContent=e.ten,n.onclick=()=>{this.snd.init(),this.den(t)},n.tabIndex=-1,this.layer.append(n),n})}che2(e,t,n,r,i=.96,a=1.6){let o=r?{x:r[0],y:r[1],z:r[2]}:this.cam.position,s=e-o.x,c=t-o.y,l=n-o.z;for(let e of this.V.X.vat){if(e.y1-e.y0<a||c6(e.hx,e.hz)>40)continue;let t=i6(e.q),n=a6(e.q),r=o.x-e.x,u=o.z-e.z,d=r*t-u*n,f=r*n+u*t,p=s*t-l*n,m=s*n+l*t,h=.02,g=i;for(let[t,n,r,i]of[[d,p,-e.hx,e.hx],[f,m,-e.hz,e.hz],[o.y,c,e.y0,e.y1]]){if(u6(n)<1e-6){if(t<r||t>i){h=2;break}continue}let e=(r-t)/n,a=(i-t)/n;if(e>a&&([e,a]=[a,e]),h=l6(h,e),g=c6(g,a),h>g)break}if(h<=g)return!0}return!1}veMoc(){let e=new K,t=innerWidth,n=innerHeight,r=this.che===`cao`,i=[],a=this.che===`mo`||this.di;this.tram.forEach((o,s)=>{let c=this.nhan[s],[l,u]=this.L.tam(o.o);o.nd=o6(l-this.x,u-this.z);let d=!a&&(r?![`trong`,`tranh`,`hien`,`salat`,`thang`,`mai`].includes(o.k):o.nd>5&&o.nd<75&&s!==this.i);if(d){e.set(r?o.p[0]:l,r?o.p[1]+2:this.L.y[o.o]+1.75,r?o.p[2]:u).project(this.cam),(d=e.z<1&&u6(e.x)<.95&&u6(e.y)<.9)&&!r&&(o.kt&&(this.fr+s)%12!=0||(o.kt=1,o.khuat=this.che2(l,this.L.y[o.o]+1.5,u)),d=!o.khuat);let i=this.oThe,a=(e.x*.5+.5)*t,c=(-e.y*.5+.5)*n;d&&i&&a>i.left-50&&a<i.right+50&&c>i.top&&c<i.bottom+34&&(d=!1)}d?i.push([r?s:o.nd,c,(e.x*.5+.5)*t,(-e.y*.5+.5)*n]):(c.style.opacity=0,c.style.pointerEvents=`none`)}),i.sort((e,t)=>e[0]-t[0]);let o=[],s=0;for(let[,e,t,n]of i){let i=e.w??=e.offsetWidth+8,a=(r||s<4)&&!o.some(e=>u6(e[0]-t)<(e[2]+i)/2&&u6(e[1]-n)<34);e.style.opacity=+!!a,e.style.pointerEvents=a?`auto`:`none`,a&&(s++,o.push([t,n,i]),e.style.transform=`translate(${t.toFixed(1)}px,${n.toFixed(1)}px) translate(-50%,-100%)`)}}update(e){if(!this.on||!this.V)return;let t=this.cam,n=this.V,r=this.E,i=this.ph;if(this.t+=e,this.time.value+=e,this.kit.time.value=this.time.value,this.che===`mo`){this.moT+=e/5.2;let r=eb(c6(1,this.moT)),i=this.tamCao,a=H(B(l6(n.d.kv[2]-n.d.kv[0],n.d.kv[3]-n.d.kv[1])*.62,50,95),0,r),o=s6(this.moDen[0]-i[0],this.moDen[2]-i[2])+(1-r)*1.15,s=this.moDen;t.position.set(H(i[0]+a6(o)*a,s[0],r*r),H(46,s[1],r**.8),H(i[2]+i6(o)*a,s[2],r*r));let c=new K(i[0],H(4,7,r),i[2]),l=this.tram[0].p;c.lerp(new K(...l),r*r*r),t.lookAt(c),this.moT>=1&&this.xongMo()}else if(this.che===`cao`){this.tu&&(this.yaw+=e*.05);let n=this.tamCao,r=this.xa;t.position.set(n[0]+a6(this.yaw)*i6(this.pit)*r,n[1]+a6(this.pit)*r,n[2]+i6(this.yaw)*i6(this.pit)*r),t.lookAt(n[0],n[1],n[2])}else{let r=+!!i.r-!!i.l,a=+!!i.t-!!i.s;for(let e of this.tay.values())e.di&&e.xa>8&&(r+=B((e.x-e.x0)/46,-1,1),a-=B((e.y-e.y0)/46,-1,1));(i.xl||i.xr)&&(this.yaw+=(+!!i.xl-!!i.xr)*e*1.7,this.huong=null);let o=u6(r)+u6(a)>.08;o&&(this.di||this.huong)&&(this.di=null,this.huong=null),this.luiNhin=l6(0,(this.luiNhin??0)-e);let s=0;if(this.di){let t=this.di,n=t.d.at(-1);for(t.v=c6(t.V,t.v+e*5,.6+rb(n-t.s)*2.2),t.s=c6(n,t.s+t.v*e);t.i<t.P.length-2&&t.s>t.d[t.i+1];)t.i++;let r=B((t.s-t.d[t.i])/(t.d[t.i+1]-t.d[t.i]||1)),i=t.P[t.i],a=t.P[t.i+1];if(this.x=H(i[0],a[0],r),this.z=H(i[1],a[1],r),this.y=this.L.cao(this.x,this.z,this.y),s=t.v,!this.luiNhin&&n-t.s>1){let r=c6(n,t.s+3.2),i=t.i;for(;i<t.P.length-2&&r>t.d[i+1];)i++;let a=B((r-t.d[i])/(t.d[i+1]-t.d[i]||1)),o=H(t.P[i][0],t.P[i+1][0],a),s=H(t.P[i][1],t.P[i+1][1],a),c=_6(s6(this.x-o,this.z-s)-this.yaw);this.yaw+=c*(1-Math.exp(-e*3.2));let l=this.L.o(o,s);this.pit+=(B((this.L.y[l]-this.y)*.18,-.3,.3)-this.pit)*(1-Math.exp(-e*2.4))}t.s>=n-.01&&(this.di=null,t.xong?.())}else if(o){let t=l6(1,o6(r,a)),o=(i.nhanh?4.6:2.7)*e/t,c=a6(this.yaw),l=i6(this.yaw),u=this.x+(r*l-a*c)*o,d=this.z+(-r*c-a*l)*o,f=this.L.day([u,d],this.y);this.L.o(f[0],f[1]);let p=this.L.cao(f[0],f[1],this.y),m=this.V.d.kv,h=n.cong.ngoai;(f[0]>m[0]+.5&&f[0]<m[2]-.5&&f[1]>m[1]+.5&&f[1]<m[3]-.5||o6(f[0]-h[0],f[1]-h[2])<18.6)&&this.y-p<.62&&(s=o6(f[0]-this.x,f[1]-this.z)/e,[this.x,this.z]=f,this.y=p)}if(this.huong){let t=this.huong;t.t=c6(1,t.t+e/1.1);let n=eb(t.t);this.yaw=t.y0+_6(t.yaw-t.y0)*n,this.pit=H(t.p0,B(t.pit,-1.2,1.2),n),t.t>=1&&(this.huong=null)}this.ym+=(this.y-this.ym)*(1-Math.exp(-e*11)),this.buocS=(this.buocS??0)+s*e,this.buocS>1.35&&(this.buocS=0,this.snd.buoc(this.y>.2));let c=this.em?0:c6(1,s/2.5)*.022;t.position.set(this.x,this.ym+p6+a6(this.buocS/1.35*r6*2)*c,this.z),t.rotation.set(this.pit,this.yaw,0,`YXZ`)}let a=this.che===`di`?this.fov:innerWidth<innerHeight?62:50;if((u6(t.fov-a)>.05||t.aspect!==innerWidth/innerHeight)&&(t.fov+=(a-t.fov)*c6(1,e*9),t.aspect=innerWidth/innerHeight),this.lech!==void 0){let e=innerHeight,n=innerWidth;this.lech.y||this.lech.x?t.setViewOffset(n,e,this.lech.x,this.lech.y,n,e):t.clearViewOffset()}t.updateProjectionMatrix(),t.updateMatrixWorld();let o=0;if(this.che===`di`)for(let e of n.trongNha){let t=this.x-e.x,n=this.z-e.z,r=t*i6(e.q)-n*a6(e.q),i=t*a6(e.q)+n*i6(e.q);o=l6(o,B((e.hx+.4-u6(r))/1.6)*B((e.hz+.4-u6(i))/1.6)*(e.k??1))}this.sang+=(1+o*1.05-this.sang)*(1-Math.exp(-e*2)),r.renderer.toneMappingExposure=this.exp*this.sang*1.12;let s=this.che!==`di`,c=s?120:this.M.tam,l=this.bongO,u=t.position,d=s?this.tamCao[0]:this.x,f=s?this.tamCao[2]:this.z;(!l||o6(l[0]-d,l[1]-f)>7||l[2]!==c)&&(this.bongO=[d,f,c],this.sky.follow({x:d,z:f},c),r.renderer.shadowMap.needsUpdate=!0),(this.fr=(this.fr??0)+1&3)&&l===this.bongO||n.update(t,this.M.k*(s?.8:1)),n.hoat?.(this.t);let p=this.denG??=[];n.X.den.length&&(p.length=0,n.X.den.forEach(e=>p.push([o6(e.p[0]-u.x,e.p[2]-u.z),e])),p.sort((e,t)=>e[0]-t[0]),this.den2(p)),this.vet?.visible&&(this.vetT-=e,this.vet.material.opacity=B(this.vetT),this.vet.scale.setScalar(1+(1.4-this.vetT)*.25),this.vetT<=0&&(this.vet.visible=!1)),(this.chimT-=e)<0&&(this.chimT=1.6+Math.random()*5,Math.random()<.82?this.snd.chim():this.snd.gio()),this.sky.update(this.time.value,t),this.veMoc(),this.onVe?.(),r.present(this.S,t,e)}den2(e){this.bongDen.forEach((t,n)=>{let r=e[n]?.[1];!r||e[n][0]>34?t.intensity=0:(t.position.set(...r.p),t.color.setHex(r.m),t.distance=r.r,t.intensity=r.i*B((34-e[n][0])/8))})}thoi(){this.on=!1,this.ph={},this.tay.clear(),this.can.hidden=!0,this.E.renderer.shadowMap.autoUpdate=!0,this.E.renderer.shadowMap.needsUpdate=!0;for(let e of this.nhan??[])e.remove();this.nhan=[],this.bo()}bo(){this.V?.bo(),this.V=null,this.L=null,this.di=null,this.huong=null,this.vet&&(this.vet.visible=!1)}},rb=e=>Math.sqrt(l6(0,e));function ib(e,t,n){let r=e.d,[i,a,o,s]=r.kv,c=o-i+16,l=s-a+16,u=n/l6(c,l),d=c*u,f=l*u,p=c6(2,devicePixelRatio||1);t.width=d*p,t.height=f*p,t.style.width=d+`px`,t.style.height=f+`px`;let m=t.getContext(`2d`);m.scale(p,p);let h=e=>(e-i+8)*u,g=e=>(e-a+8)*u,_=([e,t,n,r,i],a,o)=>{m.save(),m.translate(h(e),g(t)),m.rotate(i),m.fillStyle=a,m.fillRect(-n/2*u,-r/2*u,n*u,r*u),o&&(m.strokeStyle=o,m.lineWidth=1,m.strokeRect(-n/2*u,-r/2*u,n*u,r*u)),m.restore()};m.fillStyle=`#33401f`,m.fillRect(0,0,d,f);for(let[e,t]of r.nuoc){m.fillStyle=m.strokeStyle=`#4f6f74`,m.lineWidth=l6(1.5,e*u),m.beginPath();for(let e=0;e<t.length;e+=2)m[e?`lineTo`:`moveTo`](h(t[e]),g(t[e+1]));e===`p`?m.fill():m.stroke()}for(let[e,t]of r.duong)if(e>=3){m.strokeStyle=`#6d6a62`,m.lineWidth=l6(1.5,e*u),m.beginPath();for(let e=0;e<t.length;e+=2)m[e?`lineTo`:`moveTo`](h(t[e]),g(t[e+1]));m.stroke()}m.strokeStyle=`#e2c27a`,m.lineWidth=1,m.strokeRect(h(i),g(a),(o-i)*u,(s-a)*u);for(let e of r.san)_(e,`#a89c86`);for(let e of r.ho??[])_(e,`#4f8790`);for(let[e,...t]of r.nha)_(t,e===`s`?`#b5522f`:`#8a5a45`);for(let[e,...t]of r.dac??[])_(t,`#c9ccc6`);e.ngGhe&&_(e.ngGhe,`#7a3a24`),_(r.cd,`#e2902c`,`#fff3d6`),m.fillStyle=`#f2c95a`;for(let[e,t]of r.tc)m.beginPath(),m.arc(h(e),g(t),l6(1.4,1.9*u),0,7),m.fill();return m.fillStyle=`#c8201a`,m.beginPath(),m.arc(h(r.cong[0]),g(r.cong[1]),3.4,0,7),m.fill(),{X:h,Z:g,w:d,h:f,ra:(e,t)=>[e/u+i-8,t/u+a-8]}}var ab=`modulepreload`,ob=function(e,t){return new URL(e,t).href},sb={},cb={},lb=function(e){return e.pathname.endsWith(`.css`)},ub=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},db=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=ob(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=lb(i);return ub(sb,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?cb[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:ab,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete cb[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(cb[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};export{th as A,a_ as C,eg as D,ig as E,dh as F,uh as I,ih as L,sh as M,ch as N,tg as O,rh as P,lh as R,o_ as S,gg as T,o1 as _,t6 as a,n_ as b,d3 as c,av as d,d0 as f,u1 as g,t0 as h,e6 as i,oh as j,nh as k,m4 as l,f1 as m,nb as n,h4 as o,d1 as p,ib as r,g4 as s,db as t,n4 as u,__ as v,t_ as w,r_ as x,c1 as y,eh as z};