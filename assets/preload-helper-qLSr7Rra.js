import{$ as e,A as t,Ar as n,At as r,B as i,Bn as a,C as o,Cr as s,Ct as c,D as l,Dr as u,E as d,Er as f,F as p,Fr as m,Ft as h,G as g,Gt as _,H as v,I as y,It as b,J as x,Jn as S,Jt as C,K as w,Kn as T,Kt as E,L as D,Ln as O,Lt as k,M as A,Mn as j,Mr as M,Mt as N,N as P,Nn as ee,Nr as te,Nt as ne,O as re,Or as ie,Ot as F,P as ae,Pn as oe,Pr as I,Pt as se,Q as ce,Qn as le,Rn as ue,Rt as de,S as L,Sr as fe,St as pe,T as me,Tr as he,Tt as ge,U as _e,Ut as et,V as tt,Vn as nt,Vt as rt,W as it,Wt as at,X as ot,Xn as st,Xt as ct,Y as lt,Yn as ut,Z as dt,_ as ft,_r as pt,_t as mt,a as R,at as ht,br as gt,c as _t,cr as en,ct as tn,dt as z,en as nn,er as B,et as V,f as rn,fr as an,ft as on,g as sn,gr as cn,gt as ln,h as un,hr as dn,i as fn,ir as pn,it as mn,jr as hn,jt as gn,kr as _n,kt as H,l as er,lr as tr,lt as nr,m as U,mr as rr,mt as ir,n as W,nn as ar,nt as or,o as sr,or as cr,ot as lr,p as ur,pt as dr,q as fr,qn as pr,qt as mr,r as hr,s as gr,sr as _r,t as ei,tn as ti,tr as ni,tt as ri,u as ii,ur as ai,ut as oi,v as G,vr as si,wr as ci,wt as li,x as ui,xr as di,xt as fi,y as pi,yr as K,z as mi,zn as hi,zt as gi}from"./vatlieu-Dwcuu3zG.js";import{D as _i,M as ea,N as ta,O as na,P as ra,S as ia,T as aa,_ as oa,a as sa,b as ca,c as la,d as ua,f as da,g as fa,h as pa,i as q,l as ma,m as ha,n as ga,o as _a,p as eo,r as to,s as no,t as ro,u as io,x as ao}from"./chanhdien-BYX48JFm.js";function oo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function so(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},co=class extends fe{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new tt(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new d(5,5,5),a=new ut({name:`CubemapFromEquirect`,uniforms:ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let o=new r(i,a),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=fi),new mi(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},lo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new mi(1,10,null),this._boxMesh=new r(new d(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=mo(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=po(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mo(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=po(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uo(e,t,n){return new co(e,{minFilter:pe,generateMipmaps:t,type:nr,colorSpace:li,depthBuffer:n})}function fo(e,t,n){return new ut({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function po(e){return fo(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function mo(e){return fo(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ho=256,go=256,_o=512,es=class{constructor(e){this._cubeMapGenerator=new lo(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ie(6/i),16),ho),o=Math.min(2*a,go),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=uo(a,!1,!1),n.texture.minFilter=fi);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ts());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ie(n),go),_o);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ts(){return fo(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Y={common:{diffuse:{value:new p(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new F}},envmap:{envMap:{value:null},envMapRotation:{value:new F},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new F}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new F}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new F},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new F},normalScale:{value:new si(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new F},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new F}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new F}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new F}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new p(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new p(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0},uvTransform:{value:new F}},sprite:{diffuse:{value:new p(0xffffff)},opacity:{value:1},center:{value:new si(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}}},ns={basic:{uniforms:M([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:M([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new p(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:M([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new p(0)},specular:{value:new p(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:M([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new p(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:M([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new p(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:M([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:M([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:M([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:M([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:M([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:M([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new F},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new F}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:M([Y.common,Y.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:M([Y.lights,Y.fog,{color:{value:new p(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};ns.physical={uniforms:M([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new F},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new F},clearcoatNormalScale:{value:new si(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new F},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new F},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new F},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new F},sheen:{value:0},sheenColor:{value:new p(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new F},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new F},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new F},transmissionSamplerSize:{value:new si},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new F},attenuationDistance:{value:0},attenuationColor:{value:new p(0)},specularColor:{value:new p(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new F},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new F},anisotropyVector:{value:new si},anisotropyMap:{value:null},anisotropyMapTransform:{value:new F}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var rs={r:0,b:0,g:0},is=new H,as=new F;as.set(-1,0,0,0,1,0,0,0,1);function os(e,t,i,a,o,s){let c=new p(0),l=o===!0?0:1,u,f,m=null,h=0,g=null,v=new WeakMap,b=null;function x(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?S(e):t.get(n)}return n}function S(t){let n=t.background,r=v.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},v.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;b===null&&(b=new es(e)),r.renderTarget=b.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function C(t,r){t.getRGB(rs,n(e)),i.buffers.color.setClear(rs.r,rs.g,rs.b,r,s)}return{getClearColor:function(){return c},setClearColor:function(e,t=1){c.set(e),l=t,C(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(e){l=e,C(c,l)},render:function(t){let n=!1,r=x(t);r===null?C(c,l):r&&r.isColor&&(C(r,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?i.buffers.color.setClear(0,0,0,1,s):a===`alpha-blend`&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||n)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=x(n);i&&i.isCubeTexture?(f===void 0&&(f=new r(new d(1,1,1),new ut({name:`BackgroundCubeMaterial`,uniforms:ci(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute(`normal`),f.geometry.deleteAttribute(`uv`),f.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(f)),f.material.uniforms.envMap.value=i,f.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(is.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(as),f.material.toneMapped=y.getTransfer(i.colorSpace)!==pr,(m!==i||h!==i.version||g!==e.toneMapping)&&(f.material.needsUpdate=!0,m=i,h=i.version,g=e.toneMapping),f.layers.enableAll(),t.unshift(f,f.geometry,f.material,0,0,null)):i&&i.isTexture&&(u===void 0&&(u=new r(new _(2,2),new ut({name:`BackgroundMaterial`,uniforms:ci(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(u)),u.material.uniforms.t2D.value=i,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.toneMapped=y.getTransfer(i.colorSpace)!==pr,i.matrixAutoUpdate===!0&&i.updateMatrix(),u.material.uniforms.uvTransform.value.copy(i.matrix),(m!==i||h!==i.version||g!==e.toneMapping)&&(u.material.needsUpdate=!0,m=i,h=i.version,g=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null))},dispose:function(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),v=new WeakMap,b!==null&&(b.dispose(),b=null)}}}function ss(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function cs(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ls(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function us(e){let t=this,n=null,r=0,i=!1,a=!1,o=new at,s=new F,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ds=256,fs=3,ps=20,ms=256,hs=16,gs=3,_s=new K,ec=new p,tc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lo(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_s}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ec));let h=new mi(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ds,ie(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ds:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uo(e,!1,!1),n=Math.log2(e)-fs;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uo(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nc(),this._integrationMaterial=rc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gs)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ms*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ic());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function nc(){return fo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ms}u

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
	`)}function rc(){return fo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hs}},`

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
	`)}function ic(){return fo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ps}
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
	`)}function ac(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new co(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new tc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new tc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function oc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&m(`WebGLRenderer: `+e+` extension not supported.`),t}}}function sc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?en:_r)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function cc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function lc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:u(`WebGLInfo: Unknown draw mode:`,r)}}}}function uc(e,t,n){let r=new WeakMap,i=new gt;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new it(h,p,m,u);g.type=or,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new si(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function dc(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var fc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function pc(e,t,n,i,a,o){let s=new fe(t,n,{type:e,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new re;d.setAttribute(`position`,new ri([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new ri([0,2,0,0,2,0],2));let f=new oe({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new r(d,f),m=new rt(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,b=null,S=[],C=!1,w=performance.now();this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=s.width,n=s.height;S.length>0&&c===null&&(c=new fe(t,n,{type:nr,depthBuffer:!1,stencilBuffer:!1}),l=new fe(t,n,{type:nr,depthBuffer:!1,stencilBuffer:!1}));let r=a===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&u===null&&(u=new x(t,n),o===!0&&(u.format=fr,u.type=an)),s.dispose(),s.depthTexture=r?u:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(_||e.toneMapping===0&&S.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(s),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-w)/1e3;w=t;let r=s,i=c;for(let t=0;t<S.length;t++){let a=S[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},y.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=fc[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(p,m),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),f.dispose()}}var mc=new pn,hc=new x(1,1),gc=new i(1),_c=new it,el=new _e,tl=new tt,nl=[],rl=[],il=new Float32Array(16),al=new Float32Array(9),ol=new Float32Array(4);function sl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=nl[i];if(a===void 0&&(a=new Float32Array(i),nl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function cl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ll(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ul(e,t){let n=rl[t];n===void 0&&(n=new Int32Array(t),rl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function dl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cl(n,t))return;e.uniform2fv(this.addr,t),ll(n,t)}}function pl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(cl(n,t))return;e.uniform3fv(this.addr,t),ll(n,t)}}function ml(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cl(n,t))return;e.uniform4fv(this.addr,t),ll(n,t)}}function hl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ll(n,t)}else{if(cl(n,r))return;ol.set(r),e.uniformMatrix2fv(this.addr,!1,ol),ll(n,r)}}function gl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ll(n,t)}else{if(cl(n,r))return;al.set(r),e.uniformMatrix3fv(this.addr,!1,al),ll(n,r)}}function _l(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ll(n,t)}else{if(cl(n,r))return;il.set(r),e.uniformMatrix4fv(this.addr,!1,il),ll(n,r)}}function eu(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cl(n,t))return;e.uniform2iv(this.addr,t),ll(n,t)}}function nu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cl(n,t))return;e.uniform3iv(this.addr,t),ll(n,t)}}function ru(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cl(n,t))return;e.uniform4iv(this.addr,t),ll(n,t)}}function iu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function au(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cl(n,t))return;e.uniform2uiv(this.addr,t),ll(n,t)}}function ou(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cl(n,t))return;e.uniform3uiv(this.addr,t),ll(n,t)}}function su(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cl(n,t))return;e.uniform4uiv(this.addr,t),ll(n,t)}}function cu(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function lu(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?cu(hc):mc,n.setTexture2D(t||a,i)}function uu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||el,i)}function du(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?cu(gc):tl,n.setTextureCube(t||a,i)}function fu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_c,i)}function pu(e){switch(e){case 5126:return dl;case 35664:return fl;case 35665:return pl;case 35666:return ml;case 35674:return hl;case 35675:return gl;case 35676:return _l;case 5124:case 35670:return eu;case 35667:case 35671:return tu;case 35668:case 35672:return nu;case 35669:case 35673:return ru;case 5125:return iu;case 36294:return au;case 36295:return ou;case 36296:return su;case 35678:case 36198:case 36298:case 36306:case 35682:return lu;case 35679:case 36299:case 36307:return uu;case 35680:case 36300:case 36308:case 36293:return du;case 36289:case 36303:case 36311:case 36292:return fu}}function mu(e,t){e.uniform1fv(this.addr,t)}function hu(e,t){let n=sl(t,this.size,2);e.uniform2fv(this.addr,n)}function gu(e,t){let n=sl(t,this.size,3);e.uniform3fv(this.addr,n)}function _u(e,t){let n=sl(t,this.size,4);e.uniform4fv(this.addr,n)}function ed(e,t){let n=sl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function td(e,t){let n=sl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function nd(e,t){let n=sl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function rd(e,t){e.uniform1iv(this.addr,t)}function id(e,t){e.uniform2iv(this.addr,t)}function ad(e,t){e.uniform3iv(this.addr,t)}function od(e,t){e.uniform4iv(this.addr,t)}function sd(e,t){e.uniform1uiv(this.addr,t)}function cd(e,t){e.uniform2uiv(this.addr,t)}function ld(e,t){e.uniform3uiv(this.addr,t)}function ud(e,t){e.uniform4uiv(this.addr,t)}function dd(e,t,n){let r=this.cache,i=t.length,a=ul(n,i),o;cl(r,a)||(e.uniform1iv(this.addr,a),ll(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?cu(hc):mc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function fd(e,t,n){let r=this.cache,i=t.length,a=ul(n,i);cl(r,a)||(e.uniform1iv(this.addr,a),ll(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||el,a[e])}function pd(e,t,n){let r=this.cache,i=t.length,a=ul(n,i),o;cl(r,a)||(e.uniform1iv(this.addr,a),ll(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?cu(gc):tl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function md(e,t,n){let r=this.cache,i=t.length,a=ul(n,i);cl(r,a)||(e.uniform1iv(this.addr,a),ll(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_c,a[e])}function hd(e){switch(e){case 5126:return mu;case 35664:return hu;case 35665:return gu;case 35666:return _u;case 35674:return ed;case 35675:return td;case 35676:return nd;case 5124:case 35670:return rd;case 35667:case 35671:return id;case 35668:case 35672:return ad;case 35669:case 35673:return od;case 5125:return sd;case 36294:return cd;case 36295:return ld;case 36296:return ud;case 35678:case 36198:case 36298:case 36306:case 35682:return dd;case 35679:case 36299:case 36307:return fd;case 35680:case 36300:case 36308:case 36293:return pd;case 36289:case 36303:case 36311:case 36292:return md}}var gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pu(t.type)}},_d=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hd(t.type)}},ef=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},tf=/(\w+)(\])?(\[|\.)?/g;function nf(e,t){e.seq.push(t),e.map[t.id]=t}function rf(e,t,n){let r=e.name,i=r.length;for(tf.lastIndex=0;;){let a=tf.exec(r),o=tf.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){nf(n,l===void 0?new gd(s,e,t):new _d(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ef(s),nf(n,e)),n=e}}}var af=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);rf(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function of(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var sf=37297,cf=0;function lf(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var uf=new F;function df(e){y._getMatrix(uf,y.workingColorSpace,e);let t=`mat3( ${uf.elements.map(e=>e.toFixed(4))} )`;switch(y.getTransfer(e)){case ge:return[t,`LinearTransferOETF`];case pr:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ff(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+lf(e.getShaderSource(t),r)}return i}var pf={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},mf=new K;function hf(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function gf(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function _f(e){return e!==``}function ep(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var np=/^[ \t]*#include +<([\w\d./]+)>/gm;function rp(e){return e.replace(np,ip)}function ip(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return rp(n)}var ap=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(e){return e.replace(ap,sp)}function sp(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function cp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var lp={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},up={302:`ENVMAP_MODE_REFRACTION`},dp={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fp(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return lp[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,d=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:up[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,f=n.envMap===!1?`ENVMAP_BLENDING_NONE`:dp[n.combine]||`ENVMAP_BLENDING_NONE`,p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(_f).join(`
`),m=hf(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(_f).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(_f).join(`
`)).length>0&&(_+=`
`)):(g=[cp(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(_f).join(`
`),_=[cp(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=pf[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=df(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(y.getLuminanceCoefficients(mf),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mf.x.toFixed(4)}, ${mf.y.toFixed(4)}, ${mf.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(_f).join(`
`)),o=rp(o),o=ep(o,n),o=tp(o,n),s=rp(s),s=ep(s,n),s=tp(s,n),o=op(o),s=op(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let b=v+g+o,x=v+_+s,S=of(i,i.VERTEX_SHADER,b),C=of(i,i.FRAGMENT_SHADER,x);i.attachShader(h,S),i.attachShader(h,C),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(S)||``,a=i.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,d=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,S,C);else{let e=ff(i,S,`vertex`),n=ff(i,C,`fragment`);u(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(d=!1):I(`WebGLProgram: Program Info Log:`,o);d&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(S),i.deleteShader(C),T=new af(i,h),E=gf(i,h)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(h,sf)),D},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cf++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=S,this.fragmentShader=C,this}var pp=0,mp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hp(e),t.set(e,n)),n}},hp=class{constructor(e){this.id=pp++,this.code=e,this.usedTimes=0}};function gp(e,t,n,r,i,a){let o=new mt,s=new mp,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=f[i.type],w=r.precision;i.precision!==null&&(w=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,w,`instead.`);let T=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(v.morphAttributes.position!==void 0&&(D=1),v.morphAttributes.normal!==void 0&&(D=2),v.morphAttributes.color!==void 0&&(D=3),C){let e=ns[C];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),P=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!S,ie=re&&S.isPMREMTexture===!0,F=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,L=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,et=i.transmission>0,tt=L&&!!i.anisotropyMap,nt=fe&&!!i.clearcoatMap,rt=fe&&!!i.clearcoatNormalMap,it=fe&&!!i.clearcoatRoughnessMap,at=pe&&!!i.diffuseRoughnessMap,ot=ge&&!!i.iridescenceMap,st=ge&&!!i.iridescenceThicknessMap,ct=_e&&!!i.sheenColorMap,lt=_e&&!!i.sheenRoughnessMap,ut=!!i.specularMap,dt=!!i.specularColorMap,ft=!!i.specularIntensityMap,pt=et&&!!i.transmissionMap,mt=et&&!!i.thicknessMap,R=!!i.gradientMap,ht=!!i.alphaMap,gt=i.alphaTest>0,_t=!!i.alphaHash,en=!!i.extensions,tn=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(tn=e.toneMapping);let z=ie?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,nn={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:w,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:P,instancingColor:P&&m.instanceColor!==null,instancingMorph:P&&m.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:y.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&S.mapping,envMapPMREM:ie,envMapMaxLod:ie?z.length-1:null,envMapSize:ie?z[0].width:null,aoMap:F,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:L,anisotropyMap:tt,clearcoat:fe,clearcoatMap:nt,clearcoatNormalMap:rt,clearcoatRoughnessMap:it,diffuseRoughness:pe,diffuseRoughnessMap:at,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:ot,iridescenceThicknessMap:st,sheen:_e,sheenColorMap:ct,sheenRoughnessMap:lt,specularMap:ut,specularColorMap:dt,specularIntensityMap:ft,transmission:et,transmissionMap:pt,thicknessMap:mt,gradientMap:R,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ht,alphaTest:gt,alphaHash:_t,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:F&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:tt&&p(i.anisotropyMap.channel),clearcoatMapUv:nt&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:rt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:st&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:lt&&p(i.sheenRoughnessMap.channel),specularMapUv:ut&&p(i.specularMap.channel),specularColorMapUv:dt&&p(i.specularColorMap.channel),specularIntensityMapUv:ft&&p(i.specularIntensityMap.channel),transmissionMapUv:pt&&p(i.transmissionMap.channel),thicknessMapUv:mt&&p(i.thicknessMap.channel),alphaMapUv:ht&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||L),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||ht),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:tn,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&y.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&y.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:en&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(en&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ns[t];n=tr.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new fp(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function _p(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function em(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function tm(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nm(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||em),r.length>1&&r.sort(t||tm),i.length>1&&i.sort(t||tm)}}}function rm(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new nm,e.set(t,[i])):n>=r.length?(i=new nm,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function im(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new p};break;case`SpotLight`:n={position:new K,direction:new K,color:new p,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new p,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new p,groundColor:new p};break;case`RectAreaLight`:n={color:new p,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function am(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new si};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new si,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var om=0;function sm(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function cm(e){let t=new im,n=am(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new H,o=new H;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(sm);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=om++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function lm(e){let t=new cm(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function um(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new lm(e),t.set(n,[a])):r>=i.length?(a=new lm(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var dm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fm=`uniform sampler2D shadow_pass;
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
}`,pm=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],mm=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],hm=new H,gm=new K,_m=new K;function eh(e,t,n){let a=new ht,o=new si,s=new si,c=new gt,u=new N,d=new ne,f={},p=n.maxTextureSize,m={0:1,1:0,2:2},h=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new si},radius:{value:4}},vertexShader:dm,fragmentShader:fm}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new re;_.setAttribute(`position`,new l(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new r(_,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,r){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let m=b!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],d=u.shadow;if(d===void 0){I(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;o.copy(d.mapSize);let h=d.getFrameExtents();o.multiply(h),s.copy(d.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(s.x=Math.floor(p/h.x),o.x=s.x*h.x,d.mapSize.x=s.x),o.y>p&&(s.y=Math.floor(p/h.y),o.y=s.y*h.y,d.mapSize.y=s.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new fe(o.x,o.y,{format:j,type:nr,minFilter:fi,magFilter:fi,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new x(o.x,o.y,or),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=w,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=k,d.map.depthTexture.magFilter=k}else u.isPointLight?(d.map=new co(o.x),d.map.depthTexture=new i(o.x,rr)):(d.map=new fe(o.x,o.y),d.map.depthTexture=new x(o.x,o.y,rr)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=w,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=fi,d.map.depthTexture.magFilter=fi):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=k,d.map.depthTexture.magFilter=k);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==o.x||d.map.height!==o.y)&&d.map.setSize(o.x,o.y);let _=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,r);let v=d.camera.layers.mask&0xfffffffe?d.camera.layers:r.layers;for(let t=0;t<_;t++){let i=d.getCamera(t);if(u.isPointLight){let e=d.camera,n=d.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),gm.setFromMatrixPosition(u.matrixWorld),e.position.copy(gm),_m.copy(e.position),_m.add(pm[t]),e.up.copy(mm[t]),e.lookAt(_m),e.updateMatrixWorld(),n.makeTranslation(-gm.x,-gm.y,-gm.z),hm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(hm,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),f.viewport(c)}a=d.getFrustum(t),T(n,r,i,u,v,this.type)}d.isPointLightShadow!==!0&&this.type===3&&S(d,r),d.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(l,u,d)};function S(n,r){let i=t.update(v);h.defines.VSM_SAMPLES!==n.blurSamples&&(h.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),n.mapPass===null?n.mapPass=new fe(o.x,o.y,{format:j,type:nr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),h.uniforms.shadow_pass.value=n.map.depthTexture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,h,v,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,g,v,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?d:u,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=f[e];r===void 0&&(r={},f[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,r,i,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(a))){n.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,n.matrixWorld);let a=t.update(n),s=n.material;if(Array.isArray(s)){let t=a.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,r,i,a,t,u),e.renderBufferDirect(i,null,a,t,n,u),n.onAfterShadow(e,n,r,i,a,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,r,i,a,t,null),e.renderBufferDirect(i,null,a,t,n,null),n.onAfterShadow(e,n,r,i,a,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],r,i,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in f){let n=f[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function th(e,t){let n=new function(){let t=!1,n=new gt,r=null,i=new gt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,o=null,s=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=s;s=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=a[t]),o!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}o=t}},setLocked:function(e){n=e},setClear:function(t){s!==t&&(s=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,o=null,s=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},o={},s=new WeakMap,c={},l={},d={},f=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new p(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),F=new gt().fromArray(re),ae=new gt().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let I={};I[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),I[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),I[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),L(!1),fe(1),se(e.CULL_FACE),de(0);function se(t){c[t]!==!0&&(e.enable(t),c[t]=!0)}function ce(t){c[t]!==!1&&(e.disable(t),c[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,d){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(se(e.BLEND),g=!0),t!==5){if(t!==_||d!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),d)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:u(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:u(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:u(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:u(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=d}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(le[n],le[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function L(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function fe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function pe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(A!==n||j!==i)&&(A=n,j=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?d[e.DRAW_FRAMEBUFFER]===n&&d[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),d[e.DRAW_FRAMEBUFFER]=n,d[e.READ_FRAMEBUFFER]=n,!0):d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),d[t]||null},drawBuffers:function(t,n){let r=m,i=!1;if(t){(r=f.get(n))===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return h!==t&&(e.useProgram(t),h=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),L(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:L,setCullFace:fe,setLineWidth:function(t){t!==k&&(N&&e.lineWidth(t),k=t)},setPolygonOffset:pe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+M-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+M-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||I[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){u(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){u(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){u(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){u(`WebGLState:`,e)}},pixelStorei:function(t,n){l[t]!==n&&(e.pixelStorei(t,n),l[t]=n)},getParameter:function(t){return l[t]===void 0?e.getParameter(t):l[t]},updateUBOMapping:function(t,n){let r=s.get(n);r===void 0&&(r=new WeakMap,s.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=s.get(n).get(t);o[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),o[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){u(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){u(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){u(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){u(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){u(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){u(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},l={},te=null,ne={},d={},o={},f=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new p(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,F.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function nh(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new si,p=new WeakMap,h=new Set,g,_=new WeakMap,v=new Set,x=new FinalizationRegistry(e=>v.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):f(`canvas`)}function w(e,t,n){let r=1,i=dt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);g===void 0&&(g=C(n,a));let o=t?C(n,a):g;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ge:y.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=new WeakRef(e);r.get(e).__ref=t,v.add(t),x.register(e,t,t)}function N(e){let t=r.get(e).__ref;t!==void 0&&(v.delete(t),x.unregister(t))}function P(e){te(e.target)}function ee(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,P),N(e),re(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&h.delete(e)}function ne(e){e.removeEventListener(`dispose`,ee),N(e),F(e)}function re(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=_.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&_.delete(n)}r.remove(e)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=_.get(i);delete a[n.__cacheKey],o.memory.textures--}function F(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let oe=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{tt(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?nt(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ue={[hi]:e.REPEAT,[ae]:e.CLAMP_TO_EDGE,[b]:e.MIRRORED_REPEAT},L={[k]:e.NEAREST,[gi]:e.NEAREST_MIPMAP_NEAREST,[de]:e.NEAREST_MIPMAP_LINEAR,[fi]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[pe]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&m(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=k,s=s!==1003&&s!==1006&&a.mipmaps.length>0?gi:k),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,L[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,L[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,P),M(n));let i=n.source,a=_.get(i);a===void 0&&(a={},_.set(i,a));let s=se(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function et(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function tt(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=he(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=y.getPrimaries(y.workingColorSpace),r=o.colorSpace===``?null:y.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=w(o.image,!1,i.maxTextureSize);r=ut(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=O(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);me(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,b=d.__version===void 0||l===!0,x=u.dataReady,S=j(o,r);if(o.isDepthTexture)m=A(o.format===fr,o.type),b&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(_.length>0){v&&b&&n.texStorage2D(e.TEXTURE_2D,S,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,p,g.data):n.texImage2D(e.TEXTURE_2D,t,m,g.width,g.height,0,f,p,g.data);o.generateMipmaps=!1}else v?(b&&n.texStorage2D(e.TEXTURE_2D,S,m,r.width,r.height),x&&et(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,m,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(f!==null){if(v){if(x){if(o.layerUpdates.size>0){let r=_n(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,f,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,g.width,g.height,r.depth,0,g.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,f,p,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,g.width,g.height,r.depth,0,f,p,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&b&&n.texStorage2D(e.TEXTURE_2D,S,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,p,g.data):n.texImage2D(e.TEXTURE_2D,t,m,g.width,g.height,0,f,p,g.data):f===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,m,r.width,r.height,r.depth),x){if(o.layerUpdates.size>0){let t=_n(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)v?(b&&n.texStorage3D(e.TEXTURE_3D,S,m,r.width,r.height,r.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(b){if(v)n.texStorage2D(e.TEXTURE_2D,S,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<S;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),h.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of h)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(b||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&b){let t=dt(_[0]);n.texStorage2D(e.TEXTURE_2D,S,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,g):n.texImage2D(e.TEXTURE_2D,t,m,f,p,g);o.generateMipmaps=!1}else if(v){if(b){let t=dt(r);n.texStorage2D(e.TEXTURE_2D,S,m,t.width,t.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(o)&&o.mipmapsAutoUpdate===!0&&E(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function nt(t,o,s){if(o.image.length!==6)return;let c=he(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=y.getPrimaries(y.workingColorSpace),r=o.colorSpace===``?null:y.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ut(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=O(o.internalFormat,g,_,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,x=u.__version===void 0||c===!0,S=l.dataReady,C=j(o,h),D;if(me(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=A(o.format===fr,o.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,C,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let i=D[r];o.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(D=o.mipmaps,b&&x){D.length>0&&C++;let t=dt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,C,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(o)&&o.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function rt(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=O(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),lt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ct(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function it(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;lt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ct(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ct(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=O(o.internalFormat,c,l,o.normalized,o.colorSpace);lt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ct(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ct(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function at(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):ce(i.depthTexture,0);let u=c.__webglTexture,d=ct(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)lt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)lt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ot(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)at(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?at(i.__webglFramebuffer[0],t,0):at(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),it(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),it(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let st=[];function ct(e){return Math.min(i.maxSamples,e.samples)}function lt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ut(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(y.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):u(`WebGLTextures: Unsupported texture color space:`,n)),t}function dt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=oe;return e>=i.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?tt(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?tt(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=le,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&rt(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ot(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ee),M(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&lt(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ct(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),it(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)rt(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else rt(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),me(c,a),rt(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),T(a)&&E(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),me(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)rt(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else rt(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ot(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(lt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(st.length=0,st.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&st.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,st))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=lt,this.dispose=function(){for(let e of v){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}v.clear(),h.clear()}}function rh(e,t){return{convert:function(n,r=``){let i,a=y.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ih=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ah=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let r=new e(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:ih,fragmentShader:ah,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new r(new _(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends ce{constructor(t,n){super();let r=this,i=null,a=1,o=null,c=`local-floor`,l=1,u=null,d=null,f=null,p=null,m=null,h=null,g=typeof XRWebGLBinding<`u`,_=new oh,v={},y=n.getContextAttributes(),b=null,S=null,C=[],T=[],E=new si,D=null,O=null,k=new et;k.viewport=new gt;let A=new et;A.viewport=new gt;let j=[k,A],M=new me,N=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new s,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new s,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new s,C[e]=t),t.getHandSpace()};function ee(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){i.removeEventListener(`select`,ee),i.removeEventListener(`selectstart`,ee),i.removeEventListener(`selectend`,ee),i.removeEventListener(`squeeze`,ee),i.removeEventListener(`squeezestart`,ee),i.removeEventListener(`squeezeend`,ee),i.removeEventListener(`end`,te),i.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=T[e];t!==null&&(T[e]=null,C[e].disconnect(t))}N=null,P=null,_.reset();for(let e in v)delete v[e];if(t.setRenderTarget(b),m=null,p=null,f=null,i=null,S=null,ae.stop(),r.isPresenting=!1,t.setPixelRatio(D),t.setSize(E.width,E.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,r.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,r.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(i,n)),f},this.getFrame=function(){return h},this.getSession=function(){return i},this.setSession=async function(e){if((i=e)!==null){if(b=t.getRenderTarget(),i.addEventListener(`select`,ee),i.addEventListener(`selectstart`,ee),i.addEventListener(`selectend`,ee),i.addEventListener(`squeeze`,ee),i.addEventListener(`squeezestart`,ee),i.addEventListener(`squeezeend`,ee),i.addEventListener(`end`,te),i.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await n.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(E),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let e=null,r=null,o=null;y.depth&&(o=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,e=y.stencil?fr:w,r=y.stencil?an:rr);let s={colorFormat:n.RGBA8,depthFormat:o,scaleFactor:a};f=this.getBinding(),p=f.createProjectionLayer(s),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new fe(p.textureWidth,p.textureHeight,{format:ti,type:ai,depthTexture:new x(p.textureWidth,p.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,e),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let e={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(i,n,e),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new fe(m.framebufferWidth,m.framebufferHeight,{format:ti,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await i.requestReferenceSpace(c),ae.setContext(i),ae.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=A.near=k.near=t,M.far=A.far=k.far=n,(N!==M.near||P!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,P=M.far),M.layers.mask=e.layers.mask|6,k.layers.mask=M.layers.mask&-5,A.layers.mask=M.layers.mask&-3;let r=e.parent,a=M.cameras;re(M,r);for(let e=0;e<a.length;e++)re(a[e],r);M.projectionMatrix.copy(k.projectionMatrix),M.projectionMatrixInverse.copy(k.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,M,r)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ct*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(p!==null||m!==null)return l},this.setFoveation=function(e){l=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let F=null,ae=new oo;ae.setAnimationLoop(function(n,a){if(d=a.getViewerPose(u||o),h=a,d!==null){let n=d.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let a=!1;n.length!==M.cameras.length&&(M.cameras.length=0,a=!0);for(let e=0;e<n.length;e++){let r=n[e],i=null;if(m!==null)i=m.getViewport(r);else{let n=f.getViewSubImage(p,r);i=n.viewport,e===0&&(t.setRenderTargetTextures(S,n.colorTexture,n.depthStencilTexture),t.setRenderTarget(S))}let o=j[e];o===void 0&&(o=new et,o.layers.enable(e),o.viewport=new gt,j[e]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(i.x,i.y,i.width,i.height),e===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),a===!0&&M.cameras.push(o)}let o=i.enabledFeatures;if(o&&o.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&g){f=r.getBinding();let e=f.getDepthInformation(n[0]);e&&e.isValid&&e.texture&&_.init(e,i.renderState)}if(o&&o.includes(`camera-access`)&&g){t.state.unbindTexture(),f=r.getBinding();for(let t=0;t<n.length;t++){let r=n[t].camera;if(r){let t=v[r];t||(t=new e,v[r]=t);let n=f.getCameraImage(r);t.sourceTexture=n}}}}for(let e=0;e<C.length;e++){let t=T[e],n=C[e];t!==null&&n!==void 0&&n.update(t,a,u||o)}F&&F(n,a),a.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:a}),h=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},ch=new H,lh=new F;lh.set(-1,0,0,0,1,0,0,0,1);function uh(e,t){function r(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function i(e,n){e.opacity.value=n.opacity,n.color&&e.diffuse.value.copy(n.color),n.emissive&&e.emissive.value.copy(n.emissive).multiplyScalar(n.emissiveIntensity),n.map&&(e.map.value=n.map,r(n.map,e.mapTransform)),n.alphaMap&&(e.alphaMap.value=n.alphaMap,r(n.alphaMap,e.alphaMapTransform)),n.bumpMap&&(e.bumpMap.value=n.bumpMap,r(n.bumpMap,e.bumpMapTransform),e.bumpScale.value=n.bumpScale,n.side===1&&(e.bumpScale.value*=-1)),n.normalMap&&(e.normalMap.value=n.normalMap,r(n.normalMap,e.normalMapTransform),e.normalScale.value.copy(n.normalScale),n.side===1&&e.normalScale.value.negate()),n.displacementMap&&(e.displacementMap.value=n.displacementMap,r(n.displacementMap,e.displacementMapTransform),e.displacementScale.value=n.displacementScale,e.displacementBias.value=n.displacementBias),n.emissiveMap&&(e.emissiveMap.value=n.emissiveMap,r(n.emissiveMap,e.emissiveMapTransform)),n.specularMap&&(e.specularMap.value=n.specularMap,r(n.specularMap,e.specularMapTransform)),n.alphaTest>0&&(e.alphaTest.value=n.alphaTest);let i=t.get(n),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ch.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(lh),e.reflectivity.value=n.reflectivity,e.ior.value=n.ior,e.refractionRatio.value=n.refractionRatio),n.lightMap&&(e.lightMap.value=n.lightMap,e.lightMapIntensity.value=n.lightMapIntensity,r(n.lightMap,e.lightMapTransform)),n.aoMap&&(e.aoMap.value=n.aoMap,e.aoMapIntensity.value=n.aoMapIntensity,r(n.aoMap,e.aoMapTransform))}function a(e,t,n,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*n,e.scale.value=i*.5,t.map&&(e.map.value=t.map,r(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,r(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,r(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,r(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function s(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,r(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,r(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function c(e,t,n){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,r(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,r(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,r(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,r(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,r(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,r(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,r(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,r(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=n.texture,e.transmissionSamplerSize.value.set(n.width,n.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,r(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,r(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,r(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,r(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,r(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,r){r.color.getRGB(t.fogColor.value,n(e)),r.isFog?(t.fogNear.value=r.near,t.fogFar.value=r.far):r.isFogExp2&&(t.fogDensity.value=r.density)},refreshMaterialUniforms:function(e,n,l,u,d){n.isNodeMaterial?n.uniformsNeedUpdate=!1:n.isMeshBasicMaterial?i(e,n):n.isMeshLambertMaterial?(i(e,n),n.envMap&&(e.envMapIntensity.value=n.envMapIntensity)):n.isMeshToonMaterial?(i(e,n),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,n)):n.isMeshPhongMaterial?(i(e,n),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,n),n.envMap&&(e.envMapIntensity.value=n.envMapIntensity)):n.isMeshStandardMaterial?(i(e,n),s(e,n),n.isMeshPhysicalMaterial&&c(e,n,d)):n.isMeshMatcapMaterial?(i(e,n),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,n)):n.isMeshDepthMaterial?i(e,n):n.isMeshDistanceMaterial?(i(e,n),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,n)):n.isMeshNormalMaterial?i(e,n):n.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,r(t.map,e.mapTransform))}(e,n),n.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,n)):n.isPointsMaterial?a(e,n,l,u):n.isSpriteMaterial?o(e,n):n.isShadowMaterial?(e.color.value.copy(n.color),e.opacity.value=n.opacity):n.isShaderMaterial&&(n.uniformsNeedUpdate=!1)}}}function dh(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var fh=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ph=null;function mh(){return ph===null&&(ph=new g(fh,16,16,j,nr),ph.name=`DFG_LUT`,ph.minFilter=fi,ph.magFilter=fi,ph.wrapS=ae,ph.wrapT=ae,ph.generateMipmaps=!1,ph.needsUpdate=!0),ph}var hh=class{constructor(e={}){let{canvas:t=he(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=ai}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=a;let g=m,_=new Set([ar,ee,ue]),v=new Set([ai,rr,pt,an,dn,cn]),b=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,E=[],D=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,A=!1,j=null,M=null,N=null,P=null;this._outputColorSpace=T;let ne=0,re=0,ie=null,F=-1,ae=null,oe=new gt,se=new gt,ce=null,le=new p(0),de=0,L=t.width,me=t.height,ge=1,_e=null,et=null,tt=new gt(0,0,L,me),nt=new gt(0,0,L,me),rt=!1,it=new ht,at=new lr,ot=!1,st=!1,ct=new H,lt=new K,ut=new gt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function mt(){return ie===null?ge:1}let R=n;function _t(e,n){return t.getContext(e,n)}let en,tn,z,nn,B,V,rn,on,sn,ln,un,fn,pn,mn,gn,_n,er,tr,U,ir,W,or,sr;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,dr,!1),t.addEventListener(`webglcontextrestored`,fr,!1),t.addEventListener(`webglcontextcreationerror`,pr,!1),R===null){let t=`webgl2`;if((R=_t(t,e))===null)throw _t(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cr()}catch(e){throw t.removeEventListener(`webglcontextlost`,dr,!1),t.removeEventListener(`webglcontextrestored`,fr,!1),t.removeEventListener(`webglcontextcreationerror`,pr,!1),u(`WebGLRenderer: `+e.message),e}function cr(){en=new oc(R),en.init(),W=new rh(R,en),tn=new ls(R,en,e,W),z=new th(R,en),tn.reversedDepthBuffer&&f&&z.buffers.depth.setReversed(!0),M=R.createFramebuffer(),N=R.createFramebuffer(),P=R.createFramebuffer(),nn=new lc(R),B=new _p,V=new nh(R,en,z,B,tn,W,nn),rn=new ac(k),on=new so(R),or=new ss(R,on),sn=new sc(R,on,nn,or),ln=new dc(R,sn,on,or,nn),tr=new uc(R,tn,V),gn=new us(B),un=new gp(k,rn,en,tn,or,gn),fn=new uh(k,B),pn=new rm,mn=new um(en),er=new os(k,rn,z,ln,h,s),_n=new eh(k,ln,tn),sr=new dh(R,nn,tn,z),U=new cs(R,en,nn),ir=new cc(R,en,nn),nn.programs=un.programs,k.capabilities=tn,k.extensions=en,k.properties=B,k.renderLists=pn,k.shadowMap=_n,k.state=z,k.info=nn}g!==1009&&(O=new pc(g,t.width,t.height,o,r,i));let ur=new sh(k,R);this.xr=ur,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=en.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=en.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&e!==ge&&(ge=e,this.setSize(L,me,!1))},this.getSize=function(e){return e.set(L,me)},this.setSize=function(e,n,r=!0){ur.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(L=e,me=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(L*ge,me*ge).floor()},this.setDrawingBufferSize=function(e,n,r){L=e,me=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)u(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}O.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(tt)},this.setViewport=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),z.viewport(oe.copy(tt).multiplyScalar(mt()).round())},this.getScissor=function(e){return e.copy(nt)},this.setScissor=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),z.scissor(se.copy(nt).multiplyScalar(mt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(e){z.setScissorTest(rt=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){et=e},this.getClearColor=function(e){return e.copy(er.getClearColor())},this.setClearColor=function(){er.setClearColor(...arguments)},this.getClearAlpha=function(){return er.getClearAlpha()},this.setClearAlpha=function(){er.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ie!==null){let t=ie.texture.format;e=_.has(t)}if(e){let e=ie.texture.type,t=v.has(e),n=er.getClearColor(),r=er.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(b[0]=i,b[1]=a,b[2]=o,b[3]=r,R.clearBufferuiv(R.COLOR,0,b)):(x[0]=i,x[1]=a,x[2]=o,x[3]=r,R.clearBufferiv(R.COLOR,0,x))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dr,!1),t.removeEventListener(`webglcontextrestored`,fr,!1),t.removeEventListener(`webglcontextcreationerror`,pr,!1),O!==null&&O.dispose(),er.dispose(),pn.dispose(),mn.dispose(),V.dispose(),B.dispose(),rn.dispose(),ln.dispose(),sn.dispose(),or.dispose(),sr.dispose(),un.dispose(),ur.dispose(),ur.removeEventListener(`sessionstart`,_r),ur.removeEventListener(`sessionend`,ei),ti.stop()};function dr(e){e.preventDefault(),hn(`WebGLRenderer: Context Lost.`),A=!0}function fr(){hn(`WebGLRenderer: Context Restored.`),A=!1;let e=nn.autoReset,t=_n.enabled,n=_n.autoUpdate,r=_n.needsUpdate,i=_n.type;cr(),nn.autoReset=e,_n.enabled=t,_n.autoUpdate=n,_n.needsUpdate=r,_n.type=i}function pr(e){u(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mr(e){let t=e.target;t.removeEventListener(`dispose`,mr),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){un.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&un.releaseShaderCache(e)})(e),B.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=dt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=pi(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=sn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;or.setup(i,r,s,n,c);let h,g=U;if(c!==null&&(h=on.get(c),(g=ir).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*mt()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*mt()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(en.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?on.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function hr(e,t,n,r){j!==null&&e.isNodeMaterial&&j.setObject(r,e),ot===!0&&gn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ci(e,t,r),e.side=0,e.needsUpdate=!0,ci(e,t,r),e.side=2):ci(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),j!==null&&j.renderStart(e,t,n),w=mn.get(n),w.init(t),D.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),j!==null&&j.updateLights(w.state.lightsArray),st=this.localClippingEnabled,(ot=gn.init(this.clippingPlanes,st))===!0&&gn.setGlobalState(this.clippingPlanes,t),j!==null&&_n.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hr(o,n,t,e),r.add(o)}else hr(i,n,t,e),r.add(i)}}),w=D.pop(),j!==null&&j.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}en.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gr=null;function _r(){ti.stop()}function ei(){ti.start()}let ti=new oo;ti.setAnimationLoop(function(e){gr&&gr(e)}),typeof self<`u`&&ti.setContext(self),this.setAnimationLoop=function(e){gr=e,ur.setAnimationLoop(e),e===null?ti.stop():ti.start()},ur.addEventListener(`sessionstart`,_r),ur.addEventListener(`sessionend`,ei),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){u(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(A===!0)return;j!==null&&j.renderStart(e,t);let n=ur.enabled===!0&&ur.isPresenting===!0,r=O!==null&&(ie===null||n)&&O.begin(k,ie);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ur.enabled===!0&&ur.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ur.cameraAutoUpdate===!0&&ur.updateCamera(t),t=ur.getCamera()),e.isScene===!0&&e.onBeforeRender(k,e,t,ie),w=mn.get(e,D.length),w.init(t),w.state.textureUnits=V.getTextureUnits(),D.push(w),ct.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?at.setFromArrayCamera(t):it.setFromProjectionMatrix(ct,di,t.reversedDepth),st=this.localClippingEnabled,ot=gn.init(this.clippingPlanes,st),C=pn.get(e,E.length),C.init(),E.push(C),this.info.render.frame++,ur.enabled===!0&&ur.isPresenting===!0){let e=k.xr.getDepthSensingMesh();e!==null&&ni(e,t,-1/0,k.sortObjects)}ni(e,t,0,k.sortObjects),C.finish(),j!==null&&j.updateLights(w.state.lightsArray),k.sortObjects===!0&&C.sort(_e,et),(ft=ur.enabled===!1||ur.isPresenting===!1||ur.hasDepthSensing()===!1)&&er.addToRenderList(C,e),this.info.autoReset===!0&&this.info.reset(),ot===!0&&gn.beginShadows();let i=w.state.shadowsArray;if(_n.render(i,e,t),ot===!0&&gn.endShadows(),(r&&O.hasRenderPass())===!1){let n=C.opaque,r=C.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ii(n,r,e,i[t]);ft&&er.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ri(C,e,n,n.viewport)}}else r.length>0&&ii(n,r,e,t),ft&&er.render(e),ri(C,e,t)}ie!==null&&re===0&&(V.updateMultisampleRenderTarget(ie),V.updateRenderTargetMipmap(ie)),r&&O.end(k),e.isScene===!0&&e.onAfterRender(k,e,t),or.resetDefaultState(),F=-1,ae=null,D.pop(),D.length>0?(w=D[D.length-1],V.setTextureUnits(w.state.textureUnits),ot===!0&&gn.setGlobalState(k.clippingPlanes,w.state.camera)):w=null,E.pop(),C=E.length>0?E[E.length-1]:null,j!==null&&j.renderEnd()};function ni(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?at:it;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ut.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ct);let i=ln.update(e),a=e.material;a.visible&&C.push(e,i,a,n,ut.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?at:it;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ln.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ut.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ut.copy(e.boundingSphere.center)),ut.applyMatrix4(e.matrixWorld).applyMatrix4(ct)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&C.push(e,i,c,n,ut.z,s,t)}}else a.visible&&C.push(e,i,a,n,ut.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ni(i[e],t,n,r)}function ri(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),ot===!0&&gn.setGlobalState(k.clippingPlanes,n),r&&z.viewport(oe.copy(r)),i.length>0&&oi(i,t,n),a.length>0&&oi(a,t,n),o.length>0&&oi(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function ii(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=en.has(`EXT_color_buffer_half_float`)||en.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new fe(1,1,{generateMipmaps:!0,type:e?nr:ai,minFilter:pe,samples:Math.max(4,tn.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:y.workingColorSpace})}let a=w.state.transmissionRenderTarget[r.id],o=r.viewport||oe;a.setSize(o.z*k.transmissionResolutionScale,o.w*k.transmissionResolutionScale);let s=k.getRenderTarget(),c=k.getActiveCubeFace(),l=k.getActiveMipmapLevel();k.setRenderTarget(a),k.getClearColor(le),(de=k.getClearAlpha())<1&&k.setClearColor(0xffffff,.5),k.clear(),ft&&er.render(n);let u=k.toneMapping;k.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),ot===!0&&gn.setGlobalState(k.clippingPlanes,r),oi(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),en.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,G(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}k.setRenderTarget(s,c,l),k.setClearColor(le,de),d!==void 0&&(r.viewport=d),k.toneMapping=u}function oi(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&G(o,t,n,s,l,c)}}function G(e,t,n,r,i,a){j!==null&&i.isNodeMaterial&&j.setObject(e,i),e.onBeforeRender(k,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(k,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=2):k.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(k,t,n,r,i,a)}function si(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ci(e,t,n){t.isScene!==!0&&(t=dt);let r=B.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=un.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=un.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=rn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return fi(e,s),d}else s.uniforms=un.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,k),d=un.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=gn.uniform),fi(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=si(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function li(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ci(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ui(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=af.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function fi(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pi(e,t,n,r,i){t.isScene!==!0&&(t=dt),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ie===null?k.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:y.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=rn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(h=k.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=w.state.lights;if(ot===!0&&(st===!0||e!==ae)){let t=e===ae&&r.id===F;gn.setState(r,e,t)}let x=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==gn.numPlanes||v.numIntersection!==gn.numIntersection)?x=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===si(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):x=!0:x=!0:(x=!0,v.__version=r.version);let T=v.currentProgram;(x===!0||C===!0)&&(T=C===!0?li(r,t,i,s,h):ci(r,t,i),j&&r.isNodeMaterial&&j.onUpdateProgram(r,T,v));let E=!1,D=!1,O=!1,A=T.getUniforms(),M=v.uniforms;if(z.useProgram(T.program)&&(O=D=E=!0),r.id!==F&&(F=r.id,D=!0),E||ae!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,lt.setFromMatrixPosition(e.matrixWorld)),tn.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ae!==e&&(ae=e,O=D=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,V),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,V),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,V),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,V)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,V),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,V),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0)&&tr.update(i,n,T),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=mh()),D){if(A.setValue(R,`toneMappingExposure`,k.toneMappingExposure),v.needsLights&&mi(M,O),a&&r.fog===!0&&fn.refreshFogUniforms(M,a),fn.refreshMaterialUniforms(M,r,ge,me,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}af.upload(R,ui(v),M,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(af.upload(R,ui(v),M,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sr.update(n,T),sr.bind(n,T)}}return T}function mi(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ie=e,ne=t,re=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest,z.viewport(oe),z.scissor(se),z.setScissorTest(ce),F=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest}else oe.copy(tt).multiplyScalar(ge).round(),se.copy(nt).multiplyScalar(ge).round(),ce=rt;if(n!==0&&(r=M),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(oe),z.scissor(se),z.setScissorTest(ce),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}F=-1};function hi(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=tn.textureFormatReadable(e.format),t.__typeReadable=tn.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){u(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=hi(o);if(d.__formatReadable===!1){u(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(d.__typeReadable===!1){u(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,W.convert(c),W.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=hi(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,W.convert(u),W.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await te(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=W.convert(t.format),_=W.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,N),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,P);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ne=0,re=0,ie=null,z.reset(),or.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=y._getDrawingBufferColorSpace(e),t.unpackColorSpace=y._getUnpackColorSpace()}},gh=1.75,_h=1.9,eg={};async function tg(){Object.assign(eg,await(await fetch(`data/race-area.json`)).json()),eg.x1=eg.x0+(eg.zn.length-1)*eg.step}var ng=(e,t)=>{let n=U((t-eg.x0)/eg.step,0,e.length-1.001),r=n|0;return e[r]+(e[r+1]-e[r])*(n-r)},rg=e=>ng(eg.zn,e),ig=e=>ng(eg.zs,e),ag=e=>(rg(e)+ig(e))/2,og=e=>(ag(e+8)-ag(e-8))/16,sg=e=>e>240&&e<1400,cg=(e,t)=>e>0||t<1400,lg=512,ug=new gt;function dg(e,t){let n=e.value;Object.defineProperty(e,"value",{get:()=>n,set:e=>{m(t),n=e}})}var fg=class e extends r{constructor(){let t=e.SkyShader,n=new ut({name:t.name,uniforms:tr.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new d(1,1,1),n),dg(n.uniforms.turbidity,`Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.`),this.isSky=!0,this._noiseTarget=new fe(lg,lg,{type:nr,format:O,depthBuffer:!1,generateMipmaps:!0,minFilter:pe,magFilter:fi,wrapS:hi,wrapT:hi});let i=new re;i.setAttribute(`position`,new ri([-1,3,0,-1,-1,0,3,-1,0],3)),i.setAttribute(`uv`,new ri([0,2,0,0,2,0],2)),this._noiseMesh=new r(i,new ut({name:pg.name,vertexShader:pg.vertexShader,fragmentShader:pg.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let a=new rt(-1,1,1,-1,0,1),o=this._noiseTarget,s=this._noiseMesh,c=!0;n.uniforms.noiseMap.value=o.texture,n.onBeforeRender=function(e,t,r){c===!0&&(c=!1,l(e,r)),e.getCurrentViewport(ug),n.uniforms.pixelAngle.value=2/(r.projectionMatrix.elements[5]*ug.w),n.uniforms.cameraDirection.value.setFromMatrixColumn(r.matrixWorld,2).negate()};function l(e,t){let n=e.getRenderTarget(),r=e.getActiveCubeFace(),i=e.getActiveMipmapLevel(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(o),e.render(s,a),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(n,r,i);let u=t.viewport;u!==void 0&&e.state.viewport(u)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},pg={name:`SkyNoiseShader`,vertexShader:`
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

		}`};fg.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new p(.451084,.681483,1)},mieAlbedo:{value:new p(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new p(.3125,1,.04375)},sunPosition:{value:new K},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new K(0,0,-1)}},vertexShader:`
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

		const float NOISE_SIZE = ${lg}.0;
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

		}`};function mg(e){let t=9.607*Math.PI/180,n=-20.6*Math.PI/180,r=(e+(105.996-105)/15+13.4/60-12)*Math.PI/12,i=Math.cos(t)*Math.sin(n)-Math.sin(t)*Math.cos(n)*Math.cos(r),a=Math.sin(t)*Math.sin(n)+Math.cos(t)*Math.cos(n)*Math.cos(r),o=-Math.cos(n)*Math.sin(r);return new K(o,a,-i).normalize()}var hg={sang:{label:`Buổi sáng`,hour:8.3,sun:0xffe2b8,sunI:4.3,hemi:.48,cov:.4,dens:.42,ray:1.4,mie:.0038,fog:0xd3d9da,fogD:45e-5,exp:.58,env:.92,water:0xa59c80},trua:{label:`Trưa nắng`,hour:13,sun:0xfff1dc,sunI:4.3,hemi:.5,cov:.42,dens:.5,ray:1.3,mie:.004,fog:0xc3d2de,fogD:42e-5,exp:.56,env:.85,water:0xa39a80},chieu:{label:`Chiều vàng`,hour:16,sun:0xffc68a,sunI:4.1,hemi:.4,cov:.46,dens:.45,ray:1.7,mie:.0042,fog:0xdcc4a4,fogD:5e-4,exp:.62,env:.95,water:0xa89a7c},am:{label:`Trời dịu`,hour:14.6,sun:0xfff3e4,sunI:2.1,hemi:.75,cov:.72,dens:.8,ray:1.5,mie:.006,fog:0xc9d0d4,fogD:55e-5,exp:.64,env:1.05,water:0xa59c84},toi:{label:`Buổi tối`,hour:18.05,trang:[.42,.78,.46],nenToi:1714764,sun:0xa9bfe8,sunI:1.15,hemi:1.5,hemiC:7308984,cov:.3,dens:.4,ray:2.2,mie:.004,fog:1844278,fogD:7e-4,exp:.95,env:.9,water:3817544}},gg=[{gain:.74,cov:.6,dens:.7,sunI:.95,hemi:.5,fog:0xa3b6ba,fogD:.001,env:.82,exp:1,toi:0,water:7571066},{gain:.15,cov:.97,dens:.95,sun:0xaab8d8,sunI:.13,hemiC:9676744,hemi:.85,fog:2963523,fogD:.0024,env:.3,exp:1.12,toi:725017,water:5003088},{gain:.012,cov:.28,dens:.4,sun:0xb4c8ef,sunA:1.5,hemiC:7308984,hemi:1.35,fog:1581887,fogD:8e-4,env:.2,expA:.95,toi:1451594,water:3753039,sao:1},{gain:.26,cov:.95,dens:.92,sun:0xcfe0d6,sunI:.32,hemiC:0xa3bcb8,hemi:.7,fog:5070946,fogD:.0016,env:.42,exp:1.05,toi:529168,water:6124393},{gain:.27,cov:.5,dens:.5,sun:0xff9d55,sunI:.62,hemiC:0xa894cc,hemi:1.05,fog:5587023,fogD:.001,env:.46,exp:1.2,toi:2759990,water:6049106,sao:.4},{gain:.05,cov:.3,dens:.35,sun:0xffb070,sunI:.1,hemiC:8752320,hemi:1.15,fog:5585466,fogD:8e-4,env:.24,exp:1.25,toi:1774640,water:4209736,sao:.9},{gain:.72,cov:.82,dens:.8,sun:0xffe0b4,sunI:.5,hemiC:0xcfc2a2,hemi:.62,fog:0xb09d7e,fogD:.0019,env:.7,exp:1,toi:0,water:8747616}];function _g(e,t){let n=new fg;n.scale.setScalar(9e3),n.frustumCulled=!1,n.renderOrder=-10,e.add(n);let i=n.material.uniforms;i.uGain={value:.4},i.uHaze={value:new p},i.uToi={value:new p(0)},i.uSao={value:0},i.uTrang={value:new K(-1,.2,0)},i.uTrangR={value:.08},i.uTrangK={value:0},i.uGiong={value:new si},i.uThuc={value:new K(-1,.3,0)},i.uThucK={value:0},i.uThucP={value:1},n.material.fragmentShader=n.material.fragmentShader.replace(`void main() {`,`uniform float uGain,uSao,uTrangR,uTrangK,uThucK,uThucP;uniform vec3 uThuc;uniform vec2 uGiong;uniform vec3 uHaze,uToi,uTrang;
float bS(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float nS(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bS(vec3(i,1.)),bS(vec3(i+vec2(1.,0.),1.)),f.x),mix(bS(vec3(i+vec2(0.,1.),1.)),bS(vec3(i+1.,1.)),f.x),f.y);}
// sao đêm và mặt trăng rằm: chỉ hiện khi có tuyệt kỹ đổi trời
vec3 dem(vec3 d,vec3 c){if(uSao>.003){vec3 q=d*170.,i=floor(q),f=fract(q)-.5;float h=bS(i);float s=smoothstep(.24,.02,length(f-(vec3(bS(i+3.),bS(i+5.),bS(i+9.))-.5)*.5))*smoothstep(.975,1.,h);c+=vec3(.85,.92,1.)*s*(1.1+1.6*bS(i+7.))*uSao*smoothstep(.02,.22,d.y)*(.7+.3*sin(time*3.+h*900.));}
// nhật thực: uThucP từ 1 (chưa che) về 0 (che kín) rồi sang âm (nhả ra)
if(uThucK>.003){float t=dot(d,uThuc);if(t>0.){vec3 tx=normalize(cross(vec3(0.,1.,0.),uThuc)),ty=cross(uThuc,tx);vec2 m=vec2(dot(d,tx),dot(d,ty))/.088,lech=vec2(2.25,.75);float r=length(m);vec2 q=m-lech*uThucP;float den=smoothstep(1.03,.985,length(q)),mt=smoothstep(1.,.97,r),kin=smoothstep(.34,.02,abs(uThucP));vec2 h=m/max(r,.01);float tia=nS(h*2.4+vec2(4.,7.))*.55+nS(h*6.5+vec2(1.,time*.1))*.3+nS(h*15.+9.)*.2;float x=max(r-1.,0.),cor=exp(-x*1.25)*pow(tia*1.35,2.2)*1.7+.55*exp(-x*7.)+.16*pow(max(0.,1.-x*.055),4.);c+=(vec3(1.,.93,.84)*cor+vec3(1.,.40,.12)*exp(-abs(r-1.04)*22.)*.8)*uThucK*kin;c+=vec3(1.,.82,.55)*pow(max(0.,1.-x*.07),3.)*.45*uThucK*(1.-kin);c=mix(c,vec3(3.4,2.9,2.1),mt*uThucK*(1.-den));c=mix(c,vec3(.004,.003,.008),den*uThucK*max(mt,smoothstep(.15,.02,abs(uThucP))));float nh=smoothstep(.015,.07,abs(uThucP))*smoothstep(.32,.12,abs(uThucP));vec2 k=m+normalize(lech)*sign(uThucP);c+=vec3(1.,.95,.86)*nh*(3.*exp(-dot(k,k)*6.)+.7*exp(-length(k)*.8))*uThucK;}}
if(uTrangK>.003){float t=dot(d,uTrang);if(t>0.){vec3 tx=normalize(cross(vec3(0.,1.,0.),uTrang)),ty=cross(uTrang,tx);vec2 m=vec2(dot(d,tx),dot(d,ty))/uTrangR;float r=length(m);float e=smoothstep(1.,.965,r);float b=nS(m*2.1+4.)*.6+nS(m*4.7+9.)*.3+nS(m*11.)*.16;float mat=mix(1.,.56,smoothstep(.42,.66,b));mat*=.9+.1*nS(m*26.);vec3 mt=vec3(1.,.93,.77)*mat*(1.3-.32*r*r);c+=(vec3(.5,.6,.95)*.17*pow(max(0.,1.-(r-1.)*.075),4.)+vec3(1.,.84,.55)*.34*exp(-max(r-1.,0.)*2.6))*uTrangK*(1.-e);c=mix(c,mt,e*uTrangK);}}
// mây giông: từng tảng đen xám cuộn thấp, đáy sáng lên khi có chớp
if(uGiong.x>.003){float y=max(d.y,0.);vec2 q=d.xz/(y+.11);vec2 v=q*.62+vec2(time*.035,time*.012);float a=nS(v),b=nS(v*2.3+a*1.4+3.),e=nS(v*5.1+b*1.8+7.),g=nS(v*11.+e*2.);float m=a*.38+b*.32+e*.2+g*.12;float dam=smoothstep(.34,.70,m);vec3 k=mix(vec3(.022,.028,.040),vec3(.15,.175,.205),dam);k=mix(k,k*1.9+vec3(.03),smoothstep(.62,.86,b)*.5);k+=vec3(.6,.65,1.)*uGiong.y*(.05+1.3*pow(m,3.2));float phu=uGiong.x*smoothstep(-.02,.09,d.y);c=mix(c,k,phu*.94);}return c;}
void main() {`).replace(/gl_FragColor = vec4\( ([^;]+), 1\.0 \);/,`vec3 cc = min( ( $1 ) * uGain, vec3( 4.0 ) ); float hz = exp( -max( direction.y, 0.0 ) * 8.5 ) * ( 1.0 - 0.7 * smoothstep( 0.55, 1.0, cosTheta ) ); cc = mix( cc, uHaze, hz * 0.82 ); cc += uToi * ( 1.25 - max( direction.y, 0.0 ) ); cc = dem( direction, cc ); gl_FragColor = vec4( cc, 1.0 );`);let a=new lt(0xffffff,4);a.castShadow=!0,e.add(a,a.target),a.shadow.mapSize.set(4096,4096),a.shadow.bias=-25e-5,a.shadow.normalBias=.06,a.shadow.radius=2.2;let s=new oi(0xbcd4ee,8221271,.5);e.add(s),e.fog=new mn(0xffffff,5e-4);let c=new tc(t),l,u,d={sky:n,sun:a,hemi:s,dir:new K(0,1,0),size:70};d.setTime=o=>{let f=hg[o];d.t=f,d.hien=null,d.goc=null;let m=mg(f.hour);if(f.trang?d.dir.set(...f.trang).normalize():d.dir.copy(m),s.color.set(f.hemiC??0xbcd4ee),i.sunPosition.value.copy(m),i.rayleigh.value=f.ray,i.mieCoefficient.value=f.mie,i.mieDirectionalG.value=.78,i.cloudCoverage.value=f.cov,i.cloudDensity.value=f.dens,i.cloudElevation.value=.55,i.cloudScale.value=2e-4,i.cloudSpeed.value=12e-6,i.uToi.value.set(f.nenToi??0),i.uHaze.value.set(f.fog).multiplyScalar(1.05),a.color.set(f.sun),a.intensity=f.sunI,s.intensity=f.hemi,e.fog.color.set(f.fog),e.fog.density=f.fogD,t.toneMappingExposure=f.exp,i.uSao.value=i.uTrangK.value=i.uThucK.value=0,i.uGiong.value.set(0,0),i.uGain.value=.4,e.environmentIntensity=f.env,i.showSunDisc.value=1,u===o)return;u=o,i.showSunDisc.value=0;let h=new S,g=n.parent;h.add(n);let _=new r(new P(4e3,24).rotateX(-Math.PI/2),new gn({color:new p(f.fog).multiplyScalar(.42)}));_.position.y=-40,h.add(_),l?.dispose(),l=c.fromScene(h,0,1,2e4),e.environment=l.texture,e.environmentIntensity=f.env,g.add(n),i.showSunDisc.value=1,_.geometry.dispose(),_.material.dispose()},d.follow=(e,t=d.size)=>{let n=a.shadow.camera;n.right!==t&&(n.left=-t,n.right=t,n.top=t,n.bottom=-t,n.near=1,n.far=420,n.updateProjectionMatrix());let r=t*2/a.shadow.mapSize.x*4;a.target.position.set(Math.round(e.x/r)*r,0,Math.round(e.z/r)*r),a.position.copy(a.target.position).addScaledVector(d.dir,200)};let f=new p,m=new p,h=d.H={sun:new p,hemiC:new p,fog:new p,toi:new p,water:new p};return d.doi=(n,r=0,c,l,u=1)=>{let p=d.t;if(!(r>.003)&&!n.some(e=>e>.002)){d.hien&&(d.hien=null,d.dir.copy(d.goc),i.uSao.value=i.uTrangK.value=i.uThucK.value=0,i.uGiong.value.set(0,0),i.showSunDisc.value=1,i.uGain.value=.4,i.cloudCoverage.value=p.cov,i.cloudDensity.value=p.dens,i.uToi.value.set(p.nenToi??0),i.uHaze.value.set(p.fog).multiplyScalar(1.05),a.color.set(p.sun),a.intensity=p.sunI,s.color.set(p.hemiC??0xbcd4ee),s.intensity=p.hemi,e.fog.color.set(p.fog),e.fog.density=p.fogD,t.toneMappingExposure=p.exp,e.environmentIntensity=p.env,d.nuoc?.(f.set(p.water)));return}d.goc??=d.dir.clone();let g={gain:.4,cov:p.cov,dens:p.dens,sunI:p.sunI,hemi:p.hemi,fogD:p.fogD,env:p.env,exp:p.exp,sao:0,tr:+!!p.trang};h.sun.set(p.sun),h.hemiC.set(p.hemiC??0xbcd4ee),h.fog.set(p.fog),h.toi.set(p.nenToi??0),h.water.set(p.water),gg.forEach((e,t)=>{let r=n[t];if(!(r>.002))return;let i=(e,t)=>e+(t-e)*r;g.gain=i(g.gain,.4*e.gain),g.cov=i(g.cov,e.cov),g.dens=i(g.dens,e.dens),g.sunI=i(g.sunI,e.sunA??p.sunI*e.sunI),g.hemi=i(g.hemi,e.hemi),g.fogD=i(g.fogD,e.fogD),g.env=i(g.env,e.env),g.exp=i(g.exp,e.expA??p.exp*e.exp),g.sao=i(g.sao,e.sao||0),g.tr=i(g.tr,+!!e.sunA),e.sun&&h.sun.lerp(m.set(e.sun),r),e.hemiC&&h.hemiC.lerp(m.set(e.hemiC),r),h.fog.lerp(m.set(e.fog),r),h.toi.lerp(m.set(e.toi),r),h.water.lerp(m.set(e.water),r)}),i.showSunDisc.value=1-o(.1,.7,Math.max(n[1],n[2],n[3],(n[5]||0)*2)),i.uThucK.value=o(.02,.2,n[5]||0),l&&(i.uThuc.value.copy(l),i.uThucP.value=u),i.uGiong.value.set(Math.min(1,n[1]+n[3]*.85)*(1-n[2]),r);let _=n[2];c&&(d.dir.copy(_>.5?c:d.goc),_>.002&&(g.sunI*=o(.04,.42,Math.abs(_-.5))),i.uTrang.value.copy(c)),i.uTrangK.value=o(.25,.9,_),i.uSao.value=g.sao,i.uGain.value=g.gain,i.cloudCoverage.value=g.cov,i.cloudDensity.value=g.dens,a.color.copy(h.sun),a.intensity=g.sunI+r*1.6,s.color.copy(h.hemiC),s.intensity=g.hemi+r*3.4,h.fog.lerp(m.set(0x9fb2dc),Math.min(.5,r*.34)),e.fog.color.copy(h.fog),e.fog.density=g.fogD,i.uHaze.value.copy(h.fog).multiplyScalar(1.05),i.uToi.value.copy(h.toi).add(m.setRGB(.26*r,.3*r,.46*r)),t.toneMappingExposure=g.exp,e.environmentIntensity=g.env,d.nuoc?.(h.water);let v=d.hien??={};v.sun=h.sun,v.sunI=g.sunI+r*1.6,v.fog=h.fog,v.fogD=g.fogD,v.env=g.env+r*.8,v.trang=g.tr>.5},d.update=(e,t)=>{i.time.value=e,n.position.copy(t.position)},d.bo=()=>{l?.dispose(),c.dispose(),a.shadow.map?.dispose(),a.shadow.map=null,n.geometry.dispose(),n.material.dispose()},d}var e_={value:new K(0,1,0)},t_={value:new p(1,1,1)},n_={value:new p(.5,.5,.5)},r_={value:0},i_={value:new p(1,1,1)},a_={value:5e-4},o_={nuoc:null,wake:null,luoi:null},s_,c_=()=>{if(s_)return s_;let e=sn(256,8,5,31,.62),t=sn(256,16,4,12,.6),n=sn(256,4,4,5,.55),r=new Uint8Array(262144);for(let i=0;i<65536;i++)r[i*4]=U((1-Math.abs(e[i]*2-1)*2.2)*.6+t[i]*.45)*255,r[i*4+1]=U(1-Math.abs(t[i]*2-1)*3)*255,r[i*4+2]=n[i]*255,r[i*4+3]=255;return s_=ui(new g(r,256,256),!1)};function l_(){let[e,n]=rn(512,512),r=L(77),i=(e,t)=>{n.save(),n.beginPath(),n.rect((e&1)*256,(e>>1)*256,256,256),n.clip(),n.translate((e&1)*256+128,(e>>1)*256+128),t(),n.restore()},a=(e,t,r,i)=>{n.fillStyle=`rgba(255,255,255,${i})`,n.beginPath(),n.arc(e,t,r,0,6.3),n.fill()};n.clearRect(0,0,512,512),i(0,()=>{for(let e=0;e<620;e++){let e=r()*6.283,t=r()**.8*116,n=1-t/122;a(Math.cos(e)*t,Math.sin(e)*t*.95,.5+r()**3*4.6*(.4+n),.25+.7*r()*(.35+n))}for(let e=0;e<26;e++){let e=r()*6.283,t=r()*50;n.strokeStyle=`rgba(255,255,255,${.12+r()*.3})`,n.lineWidth=.8+r()*2.4,n.beginPath(),n.moveTo(Math.cos(e)*t,Math.sin(e)*t),n.quadraticCurveTo(Math.cos(e+.3)*(t+24),Math.sin(e+.3)*(t+24),Math.cos(e+.15)*(t+34+r()*34),Math.sin(e+.15)*(t+34+r()*34)),n.stroke()}}),i(1,()=>{for(let e=0;e<70;e++){let e=r()*6.283,t=r()**.9*74,i=22+r()*40,a=Math.cos(e)*t,o=Math.sin(e)*t,s=n.createRadialGradient(a,o,0,a,o,i);s.addColorStop(0,`rgba(255,255,255,${.05+r()*.1})`),s.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=s,n.fillRect(-128,-128,256,256)}}),i(2,()=>{for(let e=0;e<34;e++){let e=(r()-.5)*120,t=-100+r()*60,i=70+r()*110,a=2+r()*11;n.strokeStyle=`rgba(255,255,255,${.12+r()*.4})`,n.lineWidth=a,n.lineCap=`round`,n.beginPath(),n.moveTo(e*.5,t+i),n.bezierCurveTo(e*.7,t+i*.6,e*1.1+(r()-.5)*26,t+i*.3,e*1.25,t),n.stroke()}n.globalCompositeOperation=`destination-out`;for(let e=0;e<60;e++)a((r()-.5)*190,(r()-.5)*220,2+r()*11,.5+r()*.5);n.globalCompositeOperation=`source-over`;for(let e=0;e<230;e++)a((r()-.5)*220,-118+r()**1.4*230,.6+r()**3*5,.3+r()*.7)}),i(3,()=>{for(let e=0;e<15;e++){let e=r()*6.283,t=Math.sqrt(r())*98,i=Math.cos(e)*t,a=Math.sin(e)*t,o=3+r()**2*11,s=n.createRadialGradient(i-o*.3,a-o*.3,0,i,a,o);s.addColorStop(0,`rgba(255,255,255,1)`),s.addColorStop(.5,`rgba(255,255,255,.42)`),s.addColorStop(.88,`rgba(255,255,255,.75)`),s.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=s,n.beginPath(),n.arc(i,a,o,0,6.3),n.fill()}});let o=new t(e);return o.anisotropy=2,o.generateMipmaps=!0,o.minFilter=pe,o}var u_=`uniform vec3 uSan,uNang,uNen,uSuong;uniform float uSuongD;`,d_=e=>({uSan:e_,uNang:t_,uNen:n_,uSuong:i_,uSuongD:a_,uT:r_,...e}),f_=class{constructor(e,t=1){this.muc=t;let n=this.N=Math.round(4800*t),i=new dr;i.setAttribute(`position`,new l(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]),i.instanceCount=n,this.A=[`aP`,`aV`,`aS`].map(e=>{let t=new on(new Float32Array(n*4),4);return t.setUsage(ot),i.setAttribute(e,t),t}),this.A[0].array.fill(-99),this.i=0,this.song=-9,this.r=L(5);let a=new ut({uniforms:d_({tA:{value:l_()}}),transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aP,aV,aS;uniform float uT;uniform vec3 uSan;varying vec2 vU;varying vec4 vC;varying float vF,vB;
      void main(){float t=uT-aP.w,L=aV.w;gl_Position=vec4(2.,2.,2.,1.);if(t<0.||t>L)return;float m=step(.5,aS.y)*step(aS.y,1.5),k=mix(.55,1.5,m),g=mix(9.4,.35,m);vec3 v=aV.xyz,p=aP.xyz+v*(1.-exp(-k*t))/k;p.y-=.5*g*t*t*(1.-.18*t*(1.-m));vec3 w=v*exp(-k*t);w.y-=g*t;
        float u=t/L,s=aS.x*(mix(.42+1.25*pow(u,.55),.5+1.9*pow(u,.6),m));vec4 q=viewMatrix*vec4(p,1.);vec3 e=(viewMatrix*vec4(w,0.)).xyz;vec2 d=e.xy;float l=length(d);d=l>.01?d/l:vec2(0.,1.);float a=aS.z*6.283+t*(aS.z-.5)*2.;vec2 c=position.xy;
        if(m>.5||aS.y>2.5){float C=cos(a),S=sin(a);c=vec2(c.x*C-c.y*S,c.x*S+c.y*C);}else{float dai=1.+min(l*.05,1.1)*aS.w;c=vec2(c.x,c.y*dai);c=vec2(c.x*d.y+c.y*d.x,-c.x*d.x+c.y*d.y);}
        q.xy+=c*s;gl_Position=projectionMatrix*q;vU=(position.xy*.5+.5+vec2(mod(aS.y,2.),1.-floor(aS.y*.5)))*.5;float gan=smoothstep(1.2,5.,-q.z);float nuoc=smoothstep(-.25,.35,p.y+s*.5);
        vC=vec4(aS.y,u,gan*nuoc,mix(smoothstep(0.,.05,u)*pow(1.-u,1.2),smoothstep(0.,.18,u)*pow(1.-u,1.5)*.3,m));vF=-q.z;vB=clamp(.5+.5*c.y,0.,1.)*.55+.45*fract(aS.z*7.3)+.12*clamp(p.y*.2,0.,1.);}`,fragmentShader:`uniform sampler2D tA;${u_}varying vec2 vU;varying vec4 vC;varying float vF,vB;void main(){float a=texture2D(tA,vU).a;a*=vC.w*vC.z;if(vC.x<.5||vC.x>1.5)a=smoothstep(vC.y*.42,vC.y*.42+.5,a*1.15)*min(1.,a*1.5);if(a<.012)discard;
        vec3 V=normalize((vec4(0.,0.,-1.,0.)*viewMatrix).xyz);float nguoc=pow(max(dot(V,uSan),0.),5.);vec3 c=mix(vec3(.62,.68,.7),vec3(.98,.99,1.),smoothstep(.15,.85,vB))*(uNen*mix(.55,1.15,vB)+uNang*(mix(.22,.86,vB)+nguoc*.9));float f=1.-exp(-uSuongD*uSuongD*vF*vF);c=mix(c,uSuong,f);gl_FragColor=vec4(c,a);}`});this.m=new r(i,a),this.m.frustumCulled=!1,this.m.renderOrder=8,this.m.visible=!1,e.add(this.m)}phun(e,t,n,r,{v:i=[0,4,0],toe:a=2,len:o=.5,co:s=.8,doi:c=1.1,loai:l=0,tre:u=0,vung:d=.4,vungZ:f=d,keo:p=1}={}){let m=this.r,[h,g,_]=this.A,v=this.N,y=r*this.muc,b=Math.floor(y)+ +(m()<y%1);for(let r=0;r<b;r++){let r=this.i;this.i=(r+1)%v;let y=m()*6.283,b=Math.sqrt(m()),x=1-o*m(),S=c*(.65+m()*.7),C=m()*6.283,w=Math.sqrt(m());h.array.set([e+Math.cos(C)*w*d,t,n+Math.sin(C)*w*f,r_.value+u*(.7+.6*m())],r*4),g.array.set([i[0]*x+Math.cos(y)*b*a,i[1]*x*(.7+.3*(1-b)),i[2]*x+Math.sin(y)*b*a,S],r*4),_.array.set([s*(.55+m()*.9),l,m(),p],r*4),this.ban??=[r,0],this.ban[1]++,this.song=Math.max(this.song,r_.value+u*1.3+S)}}update(e,t){if(r_.value=e,t){let e=t.hien??t.t;if(e_.value.copy(t.dir),t_.value.set(e.sun).multiplyScalar(e.sunI/Math.PI),n_.value.set(e.fog).multiplyScalar(e.trang?1.1:.26*e.env),!e.trang){let t=.3*e.env;n_.value.r+=t*.82,n_.value.g+=t*.93,n_.value.b+=t}i_.value.set(e.fog),a_.value=e.fogD}if(this.ban){let[e,t]=this.ban;for(let n of this.A)t>=this.N?n.addUpdateRange(0,this.N*4):(n.addUpdateRange(e*4,Math.min(t,this.N-e)*4),e+t>this.N&&n.addUpdateRange(0,(e+t-this.N)*4)),n.needsUpdate=!0;this.ban=null}this.m.visible=r_.value<this.song||this.nong>0,this.nong>0&&this.nong--}};function p_(){let e=[],t=[],n=[];for(let r of[-1,1]){let i=e.length/3;for(let a=0;a<=72;a++)for(let o=0;o<=9;o++)if(e.push(r,o/9,a/72),n.push(r),a&&o){let e=i+a*10+o;t.push(e,e-1,e-9-1,e-1,e-9-2,e-9-1)}}let i=new re;i.setAttribute(`position`,new ri(e,3)),i.setIndex(t);let a=d_({tV:{value:c_()},uC:{value:0},uM:{value:new p(`#5fe6d2`)},uX:{value:0}}),o=new r(i,new ut({uniforms:a,transparent:!0,depthWrite:!1,side:2,vertexShader:`uniform sampler2D tV;uniform float uT,uC,uX;varying vec2 vU;varying float vH,vF;varying vec3 vN,vW;
    vec3 cho(float s,float v,float u){float z=16.2-u*36.,b=.66*pow(max(0.,1.-pow(min(1.,abs(z)/15.4),2.4)),.7);float n=texture2D(tV,vec2(u*2.1-uT*.62-uX*.11,s*.31+v*.12)).b,n2=texture2D(tV,vec2(u*5.3-uT*1.5,s*.7+.2)).b;float h=uC*(smoothstep(0.,.075,u)*(1.05-.62*smoothstep(.12,.95,u)))*(.35+1.35*n)*(.72+.56*n2)*smoothstep(1.,.86,u);float o=b+.16+u*2.3+h*v*(.34+.95*v)*(.7+.6*n2);return vec3(s*o,-.12+h*(v*1.32-.42*v*v),z-v*v*h*.5);}
    void main(){float s=position.x,v=position.y,u=position.z;vec3 p=cho(s,v,u),a=cho(s,v+.06,u)-cho(s,v-.06,u),b=cho(s,v,u+.012)-cho(s,v,u-.012);vN=normalize((modelMatrix*vec4(cross(a,b)+vec3(s*2e-5,1e-5,0.),0.)).xyz);vU=vec2(u,v);vH=p.y;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vec4 q=viewMatrix*w;vF=-q.z;gl_Position=projectionMatrix*q;}`,fragmentShader:`uniform sampler2D tV;uniform float uT,uC,uX;uniform vec3 uM;${u_}varying vec2 vU;varying float vH,vF;varying vec3 vN,vW;void main(){float u=vU.x,v=vU.y;vec2 q=vec2(u*15.-uT*2.6-uX*.45,v*.62-uT*.62);vec3 a=texture2D(tV,q).rgb,b=texture2D(tV,q*vec2(2.6,2.1)+vec2(uT*.7,-uT*.5)).rgb;float n=a.r*.52+b.r*.6;float mo=smoothstep(v*.86+.02,v*.62+.42,n*1.12+.16*(1.-v));mo*=smoothstep(0.,.03,u)*smoothstep(1.,.8,u)*min(1.,uC*2.2)*smoothstep(-.12,.1,vH);if(mo<.02)discard;
      vec3 V=normalize(cameraPosition-vW),N=normalize(vN+vec3(0.,1e-4,0.));if(dot(N,V)<0.)N=-N;N=normalize(N+vec3(a.g-.5,b.g-.5,a.r-.5)*.7);float bot=smoothstep(.12,.62,v*.7+n*.75-.16);float d=max(dot(N,uSan),0.),x=pow(max(dot(-V,uSan),0.),3.);vec3 c=mix(uM*.12+vec3(.17,.19,.17),vec3(.95,.97,.98),bot);vec3 o=c*(uNen*(1.05+.4*N.y)+uNang*(d*.75+x*.9*(1.-bot*.4)+.24));vec3 H=normalize(V+uSan);o+=uNang*pow(max(dot(N,H),0.),70.)*1.3*(1.-bot*.6);float f=1.-exp(-uSuongD*uSuongD*vF*vF);o=mix(o,uSuong,f);gl_FragColor=vec4(o,mo*mix(.5,.92,bot));}`}));return o.frustumCulled=!1,o.renderOrder=6,o.visible=!1,o.u=a,o}function m_(e,t){let n={...d_({}),tV:{value:c_()},uTan:{value:1},uM:{value:new p(t)},uD:{value:new gt},uMo:{value:1},uMN:{value:0}},r=new h({color:0xffffff,roughness:.1,metalness:0,transparent:!0,side:0});return r.customProgramCacheKey=()=>`linhvat`+e,r.envMapIntensity=1.5,r.onBeforeCompile=t=>{Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
    attribute vec2 aM;uniform float uT;uniform vec4 uD;varying vec2 vM;varying vec3 vL,vWd;${e===5?`vec3 tam(float s){float a=smoothstep(7.5,0.,s);float y=-.55+1.75*sin(s*.56-uD.y)*smoothstep(4.5,9.,s);return vec3(sin(s*.4-uD.y*.7)*.75*smoothstep(0.,5.,s),mix(y,uD.x,pow(max(a,1e-4),1.1)),-s*(.42+.5*smoothstep(0.,9.,s)));}`:``}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
    float idx=aM.x*255.;vec3 dv=vec3(0.);
    ${[``,`float k1=position.z*.75;dv.y=uD.x*sin(k1+uD.y)*.16-uD.z*position.z*position.z*.05;if(position.z<-1.1)dv.x=sin(uT*5.+position.z*2.)*.16*(-position.z-1.1);`,`if(idx>4.5&&idx<5.5){float r=abs(position.x)-.3;dv.x=sign(position.x)*r*.35*uD.x;dv.z=-r*(.5+.5*uD.x)*.9;}if(position.z>1.2){float r=position.z-1.;dv.y=uD.y*r*.32;dv.x=sin(uT*2.6+position.y*2.)*.12*r;}`,`float r3=smoothstep(.0,1.,-position.y+1.15);dv.z=(position.z>0.?1.:-1.)*uD.x*r3*.34;dv.y=max(0.,uD.y*(position.z>0.?1.:-1.))*r3*.2;if(idx>1.5&&idx<2.5){float q3=max(0.,1.2-position.z)*.55;dv.y+=sin(uT*9.+position.z*5.+position.x*4.)*.09*q3;dv.x+=sin(uT*7.+position.z*4.)*.1*q3;}`,`float r4=max(0.,abs(position.x)-.18);float g4=uD.x*(.55+.18*r4);dv.y=sin(g4)*r4-uD.y*r4*r4*.09;dv.x=-sign(position.x)*(1.-cos(g4))*r4;dv.z=-uD.z*r4*.22;objectNormal=normalize(vec3(objectNormal.x*cos(g4)-sign(position.x)*sin(g4)*objectNormal.y,objectNormal.y*cos(g4)+sign(position.x)*sin(g4)*objectNormal.x,objectNormal.z));`,`float s5=position.z;vec3 c5=tam(s5),t5=normalize(tam(s5-.06)-tam(s5+.06));vec3 r5=normalize(cross(vec3(0.,1.,.001),t5)),h5=cross(t5,r5);float b5=uD.z*(1.-.93*pow(s5/30.,2.4))*(.86+.14*smoothstep(0.,3.,s5));dv=c5+(r5*position.x+h5*position.y)*b5-position;objectNormal=normalize(r5*objectNormal.x+h5*objectNormal.y);`][e]}`).replace(`#include <begin_vertex>`,`vec3 transformed=position+dv;float g0=sin(dot(position,vec3(5.1,7.3,6.7))+uT*6.)+.6*sin(dot(position,vec3(-9.,5.,11.))-uT*8.);transformed+=objectNormal*g0*(idx>2.5&&idx<4.5?.0:idx>1.5&&idx<2.5?.022:.011);vM=vec2(idx,aM.y);vL=position;vWd=(modelMatrix*vec4(transformed,1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
    uniform sampler2D tV;uniform float uT,uTan,uMo,uMN;uniform vec3 uM,uSan,uNang,uNen;varying vec2 vM;varying vec3 vL,vWd;float gBot,gEye,gFr;vec3 gA,gB;`).replace(`#include <map_fragment>`,`
    {vec2 q1=vec2(vL.z*${e===5?`.27`:`.62`}+uT*.55,vL.y*${e===5?`.4`:`.62`}-uT*.32),q2=vec2(vL.z*${e===5?`.27`:`.62`}+uT*.5,vL.x*${e===5?`.45`:`.7`}+uT*.12);gA=texture2D(tV,q1).rgb*.55+texture2D(tV,q2).rgb*.45;gB=texture2D(tV,q1*2.9+vec2(uT*.4,-uT*.6)).rgb;
    float tan1=gA.b*.65+gB.r*.35;float c0=tan1-uTan*1.25+.12;if(c0<0.)discard;float mep=smoothstep(.16,.0,c0)*step(.01,uTan);
    float mao=vM.x>1.5&&vM.x<2.5?1.:0.,canh=vM.x>4.5?1.:0.,rang=vM.x>3.5&&vM.x<4.5?1.:0.;gEye=vM.x>2.5&&vM.x<3.5?1.:0.;float chan=smoothstep(1.7,.0,vWd.y+(gA.r-.5)*1.4);
    gBot=clamp(smoothstep(.8,1.12,gA.r*.72+gB.r*.55+mao*.2+canh*.08+chan*.5+mep*.7-.1*(1.-vM.y))+rang*.85,0.,1.)*(1.-gEye);}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=mix(.075,.62,gBot);`).replace(`#include <normal_fragment_maps>`,`{vec3 nw=normalize((vec4(normal,0.)*viewMatrix).xyz);nw=normalize(nw+(vec3(gA.g,gB.g,gA.b)-.5)*vec3(.7,.55,.7)*(1.-gEye));normal=normalize((viewMatrix*vec4(nw,0.)).xyz);
    vec3 V=normalize(cameraPosition-vWd);gFr=pow(1.-clamp(dot(V,nw),0.,1.),2.2);float qua=pow(max(dot(-V,uSan),0.),2.5);vec3 sau=uM*.07+vec3(.006,.024,.026),nong=uM*.44+vec3(.05,.09,.088);vec3 c=mix(sau,nong,clamp(gFr*.9+qua*.5+(gA.b-.5)*.7,0.,1.));${e===1?`float so=sin(vL.z*15.+sin(vL.y*8.+vL.x*6.+vL.z*2.)*1.25+abs(vL.x)*5.)+.35*sin(vL.y*19.+vL.z*4.);so=smoothstep(.3,.62,so)*smoothstep(.5,.8,vL.y);gBot*=1.-so;gFr*=1.-so*.85;c=mix(c*1.25,vec3(.03,.012,.006),so*.94);totalEmissiveRadiance+=vec3(1.,.42,.08)*.17*(1.-so)*(1.-gBot);`:``}${e===5?`if(vM.x<.5){float a5=atan(vL.x,vL.y)*3.5,z5=vL.z*3.2;vec2 e5=vec2(a5+mod(floor(z5),2.)*.5,z5);e5=fract(e5)-.5;float v5=smoothstep(.62,.2,length(e5*vec2(1.,.9)+vec2(0.,.22)));c*=.55+.75*v5;c+=uM*.12*smoothstep(-.35,-.8,vL.y);}`:``}if(vM.x>.5&&vM.x<1.5)c*=.35;
    c*=1.-.45*qua;diffuseColor.rgb=mix(c,mix(vec3(.9,.94,.95),uM*.5+.12,qua*.75),gBot);diffuseColor.a=uMo*mix(mix(${e===2?`.91`:`.82`},.98,gFr),.97,max(gBot,gEye));totalEmissiveRadiance+=uM*uM*(gFr*.2+qua*.1)*(1.-gBot)*(.35+.65*dot(uNang+uNen,vec3(.4)))+gEye*(uM*1.6+vec3(1.6,1.35,.7))+uM*uMN*.5;}`),t.fragmentShader=t.fragmentShader.replace(`#include <fog_fragment>`,`#ifdef USE_FOG
vec3 cSach=gl_FragColor.rgb;
#include <fog_fragment>
gl_FragColor.rgb=mix(cSach,gl_FragColor.rgb,.35);
#endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.indirectSpecular*=${e===1?`.55+gFr*2.`:`1.+gFr*3.5*(1.-gBot)`};`)},{m:r,u:n}}function h_(){return o_.cho??=Promise.all([fetch(`data/linhvat.json`).then(e=>e.json()),fetch(`data/linhvat.bin`).then(e=>{if(!e.ok)throw Error(e.status);return e.arrayBuffer()})]).then(([e,t])=>{let n={};for(let r in e){let i=e[r],a=i.lod[0],o=a.n,s=a.o+(o*6+3&-4),c=s+o*4,u=c+o*2,d=new Uint16Array(t,a.o,o*3),f=new Float32Array(o*3);for(let e=0;e<o*3;e++)f[e]=i.lo[e%3]+(i.hi[e%3]-i.lo[e%3])*d[e]/65535;let p=new re;p.setAttribute(`position`,new l(f,3)),p.setAttribute(`normal`,new l(new Int8Array(t,s,o*4),4,!0)),p.setAttribute(`aM`,new l(new Uint8Array(t,c,o*2),2,!0)),p.setIndex(new l(new Uint16Array(t,u,a.m),1)),p.computeBoundingSphere(),n[r]=p}o_.luoi=n}).catch(()=>{o_.cho=null})}function g_(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new re;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=__(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=__(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function __(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?or:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new l(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var e1=class{constructor(e,t,n,r,i,a={}){this.n=t,this.m=n,this.attrs=r,this.giu=1,this.h=Float32Array.from({length:t},(e,t)=>t*.618034%1),this.cnt=i.map(()=>0),this.keep=a.keep??60,this.r=a.r??4,this.x=new Float32Array(t),this.z=new Float32Array(t);for(let e=0;e<t;e++)this.x[e]=n[e*16+12],this.z[e]=n[e*16+14];this.buf=i.map((e,n)=>{let i=a.cap?.[n]?Math.min(t,a.cap[n]):t,o={cap:i,m:new on(new Float32Array(i*16),16).setUsage(ot),a:{}};for(let e in r)o.a[e]=new on(new Float32Array(i*r[e].size),r[e].size).setUsage(ot);return o}),this.mesh=i.map((t,n)=>t.map(t=>{let i=new dr;i.index=t.geo.index;for(let e in t.geo.attributes)i.setAttribute(e,t.geo.attributes[e]);let a=this.buf[n],o=new ir(i,t.mat,1);o.instanceMatrix=a.m;for(let e in r)e===`instanceColor`?t.tint!==!1&&(o.instanceColor=a.a[e]):i.setAttribute(e,a.a[e]);if(t.depth&&(o.customDepthMaterial=t.depth),o.castShadow=!!t.cast,o.receiveShadow=t.recv!==!1,o.frustumCulled=!1,o.count=0,t.tang!==void 0){let e=t.geo.tang,n=e.length-1;ra(o,e,(e,r)=>r?Math.min(n,Math.max(r===1?2:1,t.tang+1)):t.tang)}return e.add(o),o})),this.ds=Object.keys(r).map(e=>[r[e].array,r[e].size,this.buf.map(t=>t.a[e].array)]),this.bm=this.buf.map(e=>e.m.array)}bo(){this.mesh.forEach(e=>e.forEach(e=>{let t=e.geometry;for(let e in t.attributes)this.attrs[e]||t.deleteAttribute(e);t.index=null,t.dispose(),e.parent?.remove(e),e.dispose()}))}update(e,t,n,r,i,a){let o=this.cnt,s=o.length,c=this.keep*this.keep,l=this.ds,u=l.length,d=this.m,f=this.giu,p=a*a,m=i.map(e=>e*e);o.fill(0);for(let i=0;i<this.n;i++){if(f<1&&this.h[i]>f)continue;let a=this.x[i]-e,h=this.z[i]-t,g=a*a+h*h,_=0;for(;_<s&&g>m[_];)_++;if(_===s)continue;if(g>c){let e=a*n+h*r+this.r*2;if(e<0||e*e<p*g)continue}let v=this.buf[_];for(;o[_]>=v.cap&&_<s-1;)v=this.buf[++_];if(o[_]>=v.cap)continue;let y=o[_]++;for(let e=0,t=i*16,n=y*16,r=this.bm[_];e<16;e++)r[n+e]=d[t+e];for(let e=0;e<u;e++){let[t,n,r]=l[e],a=r[_];for(let e=0,r=i*n,o=y*n;e<n;e++)a[o+e]=t[r+e]}}this.buf.forEach((e,t)=>{for(let n of[e.m,...Object.values(e.a)])n.clearUpdateRanges(),n.addUpdateRange(0,o[t]*n.itemSize),n.needsUpdate=!0;for(let e of this.mesh[t])e.count=o[t],e.visible=o[t]>0})}};function t1(e){let t=e===`tan`?2:1,[n,r]=rn(512*t,512*t),i=L(e.length*13+5);if(r.scale(t,t),e===`palm`){for(let e=0;e<74;e++){let t=e/73,n=14+t*484,a=200*Math.sin(Math.PI*(t*.86+.1))**.7+14;for(let e of[-1,1]){let t=r.createLinearGradient(n,256,n+60,256+e*a);t.addColorStop(0,`#5d7230`),t.addColorStop(1,`rgb(${52+i()*30|0},${78+i()*28|0},28)`),r.fillStyle=t,r.beginPath(),r.moveTo(n-4,256),r.quadraticCurveTo(n+30,256+e*a*.5,n+74,256+e*a),r.quadraticCurveTo(n+40,256+e*a*.45,n+5,256),r.fill()}}r.strokeStyle=`#a99c58`,r.lineWidth=7,r.beginPath(),r.moveTo(0,256),r.lineTo(506,256),r.stroke()}else if(e===`banana`){r.fillStyle=`#5f7f2e`,r.beginPath(),r.moveTo(0,256),r.bezierCurveTo(90,110,380,120,508,256),r.bezierCurveTo(380,392,90,402,0,256),r.fill(),r.strokeStyle=`rgba(56,84,24,.5)`;for(let e=20;e<500;e+=11)for(let t of[-1,1])r.lineWidth=1+i()*2,r.beginPath(),r.moveTo(e,256),r.lineTo(e+26,256+t*150),r.stroke();r.globalCompositeOperation=`destination-out`;for(let e=0;e<26;e++){let e=40+i()*420,t=i()<.5?-1:1;r.beginPath(),r.moveTo(e,256+t*(30+i()*50)),r.lineTo(e+24,256+t*170),r.lineTo(e+34+i()*8,256+t*170),r.fill()}r.globalCompositeOperation=`source-over`,r.strokeStyle=`#97a45c`,r.lineWidth=8,r.beginPath(),r.moveTo(0,256),r.lineTo(500,256),r.stroke()}else if(e===`quat`){for(let e=0;e<34;e++){let t=-Math.PI*.5+(e/33-.5)*4.9,n=236-Math.abs(e/33-.5)*60+i()*14,a=.078,o=r.createRadialGradient(256,256,10,256,256,n);o.addColorStop(0,`#6f7d3a`),o.addColorStop(1,`rgb(${70+i()*30|0},${98+i()*26|0},${44+i()*14|0})`),r.fillStyle=o,r.beginPath(),r.moveTo(256,256),r.lineTo(256+Math.cos(t-a)*n*.74,256+Math.sin(t-a)*n*.74),r.lineTo(256+Math.cos(t)*n,256+Math.sin(t)*n),r.lineTo(256+Math.cos(t+a)*n*.74,256+Math.sin(t+a)*n*.74),r.fill(),r.strokeStyle=`rgba(196,200,130,.55)`,r.lineWidth=2,r.beginPath(),r.moveTo(256,256),r.lineTo(256+Math.cos(t)*n*.9,256+Math.sin(t)*n*.9),r.stroke()}r.strokeStyle=`#8d9150`,r.lineWidth=15,r.beginPath(),r.moveTo(256,256),r.lineTo(256,512),r.stroke()}else if(e===`su`)for(let e=0;e<5;e++){let t=256+Math.cos(e*1.26)*118*!!e,n=256+Math.sin(e*1.26)*118*!!e;for(let e=0;e<10;e++){let a=e*.63+i()*.3,o=74+i()*34,s=i();r.save(),r.translate(t,n),r.rotate(a),r.fillStyle=`rgb(${50+s*34|0},${74+s*32|0},${34+s*12|0})`,r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(o*.6,-o*.3,o*1.25,0),r.quadraticCurveTo(o*.6,o*.3,0,0),r.fill(),r.strokeStyle=`rgba(168,180,120,.4)`,r.lineWidth=2,r.beginPath(),r.moveTo(0,0),r.lineTo(o*1.15,0),r.stroke(),r.restore()}for(let e=0;e<4;e++){let e=t+(i()-.5)*60,a=n+(i()-.5)*60;for(let t=0;t<5;t++)r.fillStyle=`#fbf6e6`,r.beginPath(),r.ellipse(e+Math.cos(t*1.257)*11,a+Math.sin(t*1.257)*11,12,7,t*1.257,0,7),r.fill();r.fillStyle=`#f2c23e`,r.beginPath(),r.arc(e,a,7,0,7),r.fill()}}else if(e===`tan`){r.lineCap=`round`;let e=[],t=(n,a,o,s,c,l)=>{for(let u=0;u<s;u++){let d=n+Math.cos(o)*c,f=a+Math.sin(o)*c;r.strokeStyle=`#4a3b26`,r.lineWidth=l*(1-u/s*.7),r.beginPath(),r.moveTo(n,a),r.lineTo(d,f),r.stroke();for(let t of[-1,1])e.push([d,f,o+t*(.75+i()*.5)]);l>3&&u>0&&i()<.75&&t(d,f,o+(i()<.5?-1:1)*(.6+i()*.5),4+i()*3|0,c*.82,l*.5),n=d,a=f,o+=(i()-.5)*.45}e.push([n,a,o])};for(let e=0;e<9;e++)t(256+(i()-.5)*90,256+(i()-.5)*90,e*.7+i()*.5,8,21,4);for(let[t,n,a]of e.sort(()=>i()-.5)){let e=15+i()*10,o=i();r.save(),r.translate(t,n),r.rotate(a);let s=r.createLinearGradient(0,0,e*1.6,0);s.addColorStop(0,`rgb(${52+o*40|0},${76+o*42|0},${28+o*14|0})`),s.addColorStop(1,`rgb(${74+o*62|0},${102+o*50|0},${36+o*20|0})`),r.fillStyle=s,r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(e*.6,-e*.52,e*1.7,0),r.quadraticCurveTo(e*.6,e*.52,0,0),r.fill(),r.restore()}}else{r.lineCap=`round`;let e=[];for(let t=0;t<7;t++){let n=256+(i()-.5)*120,a=256+(i()-.5)*120,o=t*.9+i()*.7,s=5+i()*3|0;for(let t=0;t<s;t++){let c=n+Math.cos(o)*34,l=a+Math.sin(o)*34;r.strokeStyle=`#4d3f28`,r.lineWidth=5-t*.5,r.beginPath(),r.moveTo(n,a),r.lineTo(c,l),r.stroke(),e.push([c,l,o+.9+i()*.4],[c,l,o-.9-i()*.4]),t===s-1&&e.push([c,l,o]),n=c,a=l,o+=(i()-.5)*.7}}for(let[t,n,a]of e){let e=40+i()*24,o=i();r.save(),r.translate(t,n),r.rotate(a);let s=r.createLinearGradient(0,0,e*1.5,0);s.addColorStop(0,`rgb(${58+o*50|0},${84+o*48|0},${26+o*16|0})`),s.addColorStop(1,`rgb(${84+o*74|0},${112+o*58|0},${34+o*22|0})`),r.fillStyle=s,r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(e*.55,-e*.42,e*1.5,0),r.quadraticCurveTo(e*.55,e*.42,0,0),r.fill(),r.strokeStyle=`rgba(200,212,130,.4)`,r.lineWidth=2,r.beginPath(),r.moveTo(0,0),r.lineTo(e*1.35,0),r.stroke(),r.restore()}}let a=r.getImageData(0,0,512*t,512*t),o=a.data,s=0,c=0,l=0,u=0;for(let e=0;e<o.length;e+=4)o[e+3]>200&&(s+=o[e],c+=o[e+1],l+=o[e+2],u++);for(let e=0;e<o.length;e+=4)o[e+3]<8&&(o[e]=s/u,o[e+1]=c/u,o[e+2]=l/u,o[e+3]=1);r.putImageData(a,0,0);let d=ur(n,{rep:!1,aniso:4});return d.premultiplyAlpha=!1,d}var n1=(e,t,n,r=0)=>{let i=new _(e,t,r?5:1,r?2:1);if(r){let t=i.attributes.position;for(let n=0;n<t.count;n++){let i=t.getX(n)/e+.5;t.setZ(n,-r*i*i-Math.abs(t.getY(n))*.22)}}return i.applyMatrix4(n),i},r1=(e,t,n=.35,r=0)=>{let i=e.attributes.position,a=e.attributes.normal,o=new K,s=new Float32Array(i.count*3),c=new K;for(let e=0;e<i.count;e++){if(e%4==0){let t=Math.sin(e*12.9898)*43758.5453,n=Math.sin(e*78.233)*12543.31;c.set(t-Math.floor(t)-.5,n-Math.floor(n)-.5,t*7%1-.5).multiplyScalar(.9)}o.fromBufferAttribute(i,e).sub(t);let l=r?Math.min(1,(o.length()/r)**1.6*.72+.28+Math.max(0,o.y/r)*.22):1;s.fill(l,e*3,e*3+3),o.normalize().add(c),o.y+=n,o.normalize(),a.setXYZ(e,o.x,o.y,o.z)}e.setAttribute(`color`,new l(s,3))},i1=(e,t,n,r=7)=>{let i=new cr(new A(e),7,1,r),a=i.attributes.position,o=i.attributes.uv,s=new A(e),c=new K,l=new K;for(let e=0;e<a.count;e++){let r=o.getX(e);s.getPointAt(Math.min(1,r),l),c.fromBufferAttribute(a,e).sub(l).multiplyScalar(t+(n-t)*r).add(l),a.setXYZ(e,c.x,c.y,c.z),o.setXY(e,o.getY(e)*2,r*6)}return i};function a1(e,t,n=8.5,r=3.1,i=.42){let a=L(e),o=[],s=[i1([new K(0,-.3,0),new K(.1,n*.25,.05),new K(-.08,n*.5,.1),new K(.05,n*.82,0)],.19,.05,t?5:8)],c=new K(0,n*.68,0),l=new H,u=new C,d=new K(1,1,1),f=[];for(let e=0;e<15;e++){let o=e*2.4+a(),c=i+(1-i)*(e+.5)/15,l=r*Math.sin(Math.PI*Math.min(1,(c-i)/(1-i)*.82+.16))**.7*(.55+a()*.5),u=new K(Math.cos(o)*l,c*n,Math.sin(o)*l);f.push(u),t||s.push(i1([new K(0,u.y*.72,0),u.clone().multiplyScalar(.6).setY(u.y*.88),u],.07,.02,4))}let p=[20,8,3][t],m=[1.7,2.6,3.9][t];for(let e of f)for(let t=0;t<p;t++){let t=new K(a()-.5,a()-.5,a()-.5).normalize().multiplyScalar(1.15*Math.cbrt(a())),n=m*(.75+a()*.5);u.setFromEuler(new dt(a()*6.3,a()*6.3,a()*6.3)),o.push(n1(n,n,l.compose(e.clone().add(t),u,d)))}let h=g_(o);return r1(h,c,.35,r*1.25),[h,g_(s)]}function o1(e,t){let n=L(e),r=9.5+n()*2,i=1.3*(n()-.3),a=new K(i,r,.3),o=i1([new K(0,-.3,0),new K(i*.15,r*.35,.1),new K(i*.55,r*.7,.2),a],.2,.11,t?5:8),s=[],c=[22,14,9][t];for(let e=0;e<c;e++){let t=e*2.399,r=.95-e/c*1.55,i=3.9+n(),o=new H().makeRotationY(t).multiply(new H().makeRotationZ(r)).multiply(new H().makeTranslation(i/2,0,0)).multiply(new H().makeRotationX(-Math.PI/2));o.premultiply(new H().makeTranslation(a.x,a.y,a.z)),s.push(n1(i,1.7,o,1.7))}let l=g_(s);return r1(l,a.clone().add(new K(0,-2,0)),.5),[l,o]}function s1(e,t){let n=L(e),r=[],i=[];for(let e=0;e<3;e++){let a=new K((n()-.5)*1.8,0,(n()-.5)*1.8),o=1.6+n()*1.3;i.push(i1([a.clone().setY(-.2),a.clone().setY(o*.5),a.clone().setY(o*.8),a.clone().setY(o)],.15,.08,5));for(let i=0;i<[8,6,4][t];i++){let t=2+n()*.8,s=new H().makeRotationY(i*2.4+e).multiply(new H().makeRotationZ(1.15-i*.11)).multiply(new H().makeTranslation(t/2,0,0)).multiply(new H().makeRotationX(-Math.PI/2));s.premultiply(new H().makeTranslation(a.x,o,a.z)),r.push(n1(t,1,s,1))}}let a=g_(r);return r1(a,new K(0,.8,0),.5),[a,g_(i)]}function c1(e,t){let n=L(e),r=[],i=new C,a=new K(1,1,1),o=[26,12,5][t];for(let e=0;e<o;e++){let e=[1.1,1.5,2.2][t];i.setFromEuler(new dt(n()*6.3,n()*6.3,n()*6.3)),r.push(n1(e,e,new H().compose(new K((n()-.5)*2.4,.35+n()*.9,(n()-.5)*2.4),i,a)))}let s=g_(r);return r1(s,new K(0,-.4,0)),[s,null]}function l1(e,t,{H:n,R:r,base:i,r0:a,nc:o=18,sz:s=2.2,cl:c=1.5,up:l=.35,det:u=1}){let d=L(e),f=[],p=[i1([new K(0,-.4,0),new K(.12,n*.3,.06),new K(-.1,n*.58,.12),new K(.05,n*.88,0)],a,a*.22,t?6:10)],m=new K(0,n*(i+(1-i)*.42),0),h=new H,g=new C,_=new K(1,1,1),v=[];for(let e=0;e<o;e++){let s=e*2.4+d(),c=(e+.5)/o,l=i+(1-i)*c,u=r*Math.sin(Math.PI*Math.min(1,c*.84+.14))**.6*(.6+d()*.45),f=new K(Math.cos(s)*u,l*n,Math.sin(s)*u);v.push(f),t<2&&(!t||e%3==0)&&p.push(i1([new K(0,Math.max(n*i*.7,f.y-u*.75),0),f.clone().multiplyScalar(.55).setY(f.y-u*.28),f],a*.34,a*.07,5))}let y=[17,7,3][t],b=s*[1,1.5,2.25][t];for(let e of v)for(let t=0;t<y;t++){let t=new K(d()-.5,(d()-.5)*.8,d()-.5).normalize().multiplyScalar(c*Math.cbrt(d())),n=b*(.75+d()*.5);g.setFromEuler(new dt(d()*6.3,d()*6.3,d()*6.3)),f.push(n1(n,n,h.compose(e.clone().add(t),g,_)))}let x=g_(f);return r1(x,m,l,r*1.25),[x,g_(p)]}function u1(e,t){let n=L(e),r=11+n()*4,i=new K(.25,r,.1),a=i1([new K(0,-.3,0),new K(.05,r*.3,0),new K(.18,r*.7,.06),i],.34,.22,t?6:10),o=[],s=[30,20,12][t],c=[2.5,2.7,3.2][t];for(let e=0;e<s;e++){let t=1.35-e/s*2.35,r=new H().makeTranslation(i.x,i.y,i.z).multiply(new H().makeRotationY(e*2.399)).multiply(new H().makeRotationZ(t-Math.PI/2)).multiply(new H().makeTranslation(0,c*.52,0)).multiply(new H().makeRotationY((n()-.5)*1.6));o.push(n1(c,c,r,.25))}let l=g_(o);return r1(l,i.clone(),.4,2.6),[l,a]}var d1;function f1(){let e=m1();if(d1)return e;d1=1;let t=e.mk(`quat`),n=e.mk(`su`),r=e.mk(`tan`),i=(t,n)=>e.types.push({mat:t,lods:[0,1,2].map(e=>n(e))});return i(t,e=>u1(4,e)),i(r,e=>l1(31,e,{H:21,R:4.3,base:.42,r0:.4,nc:22,sz:2.3,cl:1.7})),i(r,e=>l1(47,e,{H:13,R:6.6,base:.32,r0:.72,nc:28,sz:2.4,cl:1.9})),i(n,e=>l1(53,e,{H:4.6,R:2.1,base:.42,r0:.15,nc:12,sz:1.35,cl:.55})),i(r,e=>l1(61,e,{H:15,R:3.1,base:.4,r0:.27,nc:17,sz:2,cl:1.4})),i(r,e=>a1(3,e)),i(r,e=>a1(9,e,11,4)),i(r,e=>a1(21,e,5.4,2.2,.3)),e}var p1;function m1(){if(p1)return p1;let e=sn(256,8,5,31,.6),[t]=pi(256,e,(e,t)=>{let n=84+e*78-(t%32<3?18:0);return[n,n*.86,n*.7]}),n=new h({map:ur(t),normalMap:ft(e,256,6),roughness:1}),r={value:0},i=e=>{let t=t1(e),n=new h({map:t,alphaTest:.36,side:2,roughness:.72,vertexColors:!0}),i=e=>{e.uniforms.uT=r,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT;`).replace(`#include <begin_vertex>`,`vec3 transformed=position;{float q=uT*1.3+instanceMatrix[3].x*.4+instanceMatrix[3].z*.3;float k=max(0.,position.y-1.)*.011;transformed.x+=(sin(q)+sin(q*2.3+position.y)*.5)*k;transformed.z+=cos(q*1.1+position.x)*k*.8;transformed+=normal*sin(uT*4.+position.x*3.+position.z*5.)*.018;}`)};n.onBeforeCompile=e=>{i(e),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS>0
      {vec3 L=directionalLights[0].direction;float b=pow(max(dot(normalize(-vViewPosition),L),0.),3.);reflectedLight.directDiffuse+=directionalLights[0].color*diffuseColor.rgb*vec3(1.1,1.15,.5)*(b*.24+.03);}
      #endif`)};let a=new N({depthPacking:nn,map:t,alphaTest:.42,side:2});return a.onBeforeCompile=i,[n,a]},a={leaf:i(`leaf`),palm:i(`palm`),banana:i(`banana`)},o=[],s=(e,t)=>o.push({mat:a[e],lods:[0,1,2].map(e=>t(e))});return s(`leaf`,e=>a1(1,e)),s(`leaf`,e=>a1(8,e,11,3.9,.38)),s(`leaf`,e=>a1(22,e,6.5,2.5,.34)),s(`palm`,e=>o1(3,e)),s(`palm`,e=>o1(12,e)),s(`banana`,e=>s1(5,e)),s(`leaf`,e=>c1(7,e)),p1={types:o,bark:n,time:r,mk:i}}function h1(e,t=1){let{types:n,bark:r,time:i}=m1(),a=[],o=L(404),s=(e,t)=>{for(let n of eg.buildings)if(Math.abs(n[0]-e)<22&&Math.abs(n[1]-t)<22){let r=Math.cos(n[4]),i=Math.sin(n[4]),a=(e-n[0])*r+(t-n[1])*i,o=-(e-n[0])*i+(t-n[1])*r;if(Math.abs(a)<n[2]/2+1&&Math.abs(o)<n[3]/2+1)return!0}return!1};for(let e of[-1,1])for(let t=eg.x0+5;t<eg.x1;t+=9+o()*2){if(!cg(e,t)||e<0&&Math.abs(t-2)<66||o()<.1)continue;let n=(e<0?rg(t):ig(t))+e*5.4;a.push([t,gh,n,o()<.72?0:2,.74+o()*.42,o()*6.3])}let c=eg.cover;for(let e=0;e<c.H;e++)for(let n=0;n<c.W;n++){let r=c.d[e*c.W+n];if(r!==`1`&&r!==`5`&&r!==`3`)continue;let i=c.x0+(n+o())*c.dx,l=c.z0+(e+o())*c.dz,u=l<0?rg(i)-l:l-ig(i);if(u<(l>0||sg(i)?17:10)||u>520||l<0&&Math.abs(i-2)<62&&u<60)continue;let d=(r===`1`?.95:r===`5`?.13:.07)*t*(u>220?.5:1);if(o()>d||s(i,l))continue;let f=o(),p=f<.3?1:f<.46?0:f<.72?3+ +(o()<.5):f<.88?5:6;a.push([i,_h-.05,l,p,.72+o()*.6,o()*6.3])}for(let e=1400;e<eg.x1;e+=2.4)a.push([e+o()*2,.7+o(),rg(e)-3-o()*5,o()<.7?6:5,.8+o()*.7,o()*6.3]);let l=new tn,u=[];e.add(l);let d=new K(0,1,0),f=new H,p=new C;return n.forEach((e,t)=>{let n=a.filter(e=>e[3]===t),i=new Float32Array(n.length*16),o=new Float32Array(n.length*3);n.length&&(n.forEach((e,t)=>{f.compose(new K(e[0],e[1],e[2]),p.setFromAxisAngle(d,e[5]),new K(e[4],e[4],e[4])).toArray(i,t*16);let n=Math.sin(e[0]*12.9+e[2]*78.2)*.5+.5;o.set([.8+n*.36,.84+n*.26,.74+n*.2],t*3)}),u.push(new e1(l,n.length,i,{instanceColor:{size:3,array:o}},e.lods.map((n,i)=>n.map((n,a)=>n&&!(a&&i===2&&t!==3&&t!==4)?{geo:n,mat:a?r:e.mat[0],depth:a?null:e.mat[1],cast:i<2,tint:!a}:null).filter(Boolean)),{keep:75,r:6})))}),{group:l,count:a.length,pools:u,setTime(e){i.value=e}}}var g1=[{ten:`Lướt sóng`,con:`Naga`,mau:`#5fe6d2`,ngan:`Ghe trượt dài, gần như không mất trớn`,giay:`5 giây`,met:[7,9],hop:`Tung ngay sau một cú vàng`,noi:`Trong 5 giây ghe trượt dài, gần như không mất trớn. Tung ngay sau một cú thả vàng là lợi nhất.`,net:[`M22 95C46 97 68 90 68 74C68 58 34 60 34 40C34 25 46 17 58 17C72 17 84 25 91 37C83 39 77 39 71 37C75 42 80 45 86 47C76 53 62 52 55 44`,`M46 20C38 15 38 7 31 2C44 3 51 8 54 17M58 17C56 9 61 5 62 0C70 6 71 13 69 19M34 42C25 40 23 33 16 31C22 24 31 25 36 30M37 55C28 57 24 52 17 53C22 45 28 43 34 46`,`M66 27.5a2.6 2.6 0 1 0 .1 0M91 37C95 40 98 39 99 35M48 74C53 78 58 78 63 75M40 85C46 88 52 88 57 86`]},{ten:`Chồm tới`,con:`Cọp`,mau:`#ffa040`,ngan:`4 cú thả kế tiếp mạnh gấp đôi`,giay:`4 cú thả trúng`,met:[9,10],hop:`Người thả đều tay`,noi:`Bốn cú thả trúng kế tiếp mạnh gấp đôi. Hợp khi bạn đang thả đều tay.`,net:[`M50 14C38 14 31 17 26 22C20 15 11 15 9 22C7 30 12 36 17 38C13 46 13 56 17 64C22 77 35 88 50 90C65 88 78 77 83 64C87 56 87 46 83 38C88 36 93 30 91 22C89 15 80 15 74 22C69 17 62 14 50 14Z`,`M50 14V28M41 16L44 27M59 16L56 27M16 48L28 51M18 60L29 60M84 48L72 51M82 60L71 60M43 58H57L50 65ZM50 65V72M50 72C46 78 39 78 35 73M50 72C54 78 61 78 65 73`,`M29 41C33 37 39 38 42 43C37 46 32 45 29 41ZM71 41C67 37 61 38 58 43C63 46 68 45 71 41ZM42 76L43.5 82M58 76L56.5 82`]},{ten:`Vững như voi`,con:`Voi`,mau:`#7db4ff`,ngan:`Vùng vàng rộng ra, giữ lố không chao`,giay:`8 giây`,met:[3,8],hop:`Người hay giữ lố, hoặc đoạn cuối căng tay`,noi:`Trong 8 giây vùng vàng rộng gần gấp đôi, lỡ giữ lố ghe cũng không chao.`,net:[`M35 22C27 12 10 13 6 28C2 45 12 62 26 62C29 62 32 60 33 57M65 22C73 12 90 13 94 28C98 45 88 62 74 62C71 62 68 60 67 57`,`M35 22C40 15 60 15 65 22C70 31 70 46 66 58C62 64 61 70 61 77C61 87 65 93 73 91C70 98 58 99 52 92C46 85 47 74 44 68C40 64 37 62 34 58C30 46 30 31 35 22Z`,`M39 40a2.4 2.4 0 1 0 .1 0M61 40a2.4 2.4 0 1 0 .1 0M34 60C29 68 24 72 18 73C24 79 34 76 41 66M66 60C70 67 75 71 81 72C77 77 69 76 63 69M46 60H55M46.5 68H57M48 77H60M44 23C48 26 52 26 56 23`]},{ten:`Phi nước đại`,con:`Ngựa`,mau:`#c9a2ff`,ngan:`Bơi nhanh hơn, cần câu cong nhanh hơn`,giay:`7 giây`,met:[10,13],hop:`Người thích thả nhanh, thả nhiều`,noi:`Trong 7 giây cả ghe bơi nhanh hơn, cần câu cũng cong nhanh hơn nên thả được nhiều cú hơn.`,net:[`M46 16C40 11 40 5 42 0C48 3 52 7 54 13C64 17 72 25 77 36L92 57C95 63 91 70 84 71C77 72 73 68 68 65C61 63 55 62 50 57C52 70 60 80 60 97H14C14 70 16 34 46 16Z`,`M46 16C34 14 24 19 17 28C24 27 28 28 31 30C21 34 13 42 9 54C16 50 21 50 25 51C16 59 11 68 9 80C14 76 17 75 20 75`,`M63 33a2.6 2.6 0 1 0 .1 0M84 59a1.6 1.6 0 1 0 .1 0M78 70C80 66 84 65 88 66M50 57C46 52 45 46 47 40`]},{ten:`Sải cánh`,con:`Krud, chim`,mau:`#ff7d66`,ngan:`Bay vút lên, càng thua xa bay càng lâu`,giay:`2 đến 6 giây`,met:[9,15],xa:30,hop:`Lúc đang bị bỏ xa`,noi:`Ghe lao vút tới ngay. Đang thua càng xa thì bay càng lâu, dùng để lật ngược thế.`,net:[`M50 30C44 30 40 26 40 20C40 13 45 9 51 9C57 9 61 12 63 17L73 21L62 25C60 28 56 30 50 30ZM44 10L40 2L49 7L52 0L55 8L62 4L60 12`,`M42 33C35 19 21 9 1 7C2 15 6 21 12 25C7 26 4 28 2 31C7 37 12 40 18 40C14 43 12 46 11 50C18 53 25 52 30 49C29 54 29 58 31 63C38 60 43 54 45 47M58 33C65 19 79 9 99 7C98 15 94 21 88 25C93 26 96 28 98 31C93 37 88 40 82 40C86 43 88 46 89 50C82 53 75 52 70 49C71 54 71 58 69 63C62 60 57 54 55 47`,`M42 29C39 42 40 58 50 68C60 58 61 42 58 29M50 68L37 92L45 88L50 98L55 88L63 92ZM45 40H55M44.5 48H55.5M46.5 56H53.5M52 17a1.8 1.8 0 1 0 .1 0`]}],_1=[{ten:`Sóng bạc đầu`,mau:`#86d9ea`,ngan:`Sóng lớn nâng ghe lao tới, cuối sóng còn được đẩy thêm`,giay:`7 giây`,met:[19,29],hop:`Người mới chơi, hoặc lúc cần chắc ăn`,noi:`Trong 7 giây con sóng lớn nâng ghe lao đi, lỡ tay ghe vẫn không chậm lại. Hết sóng còn được đẩy thêm một cú. Dễ dùng nhất.`,net:[`M3 88C22 88 32 76 35 58C39 32 57 12 86 17C70 21 63 32 67 43C71 52 84 52 91 43C97 66 84 88 60 88Z`,`M48 78C42 60 47 38 62 25M60 80C54 70 53 58 57 48M3 97C18 93 28 97 40 97C55 97 62 92 76 94C84 95 90 97 97 96`,`M91 14a2 2 0 1 0 .1 0M97 25a1.6 1.6 0 1 0 .1 0M84 6a1.6 1.6 0 1 0 .1 0`]},{ten:`Sấm mùa mưa`,mau:`#bcaeff`,ngan:`Mỗi cú thả trúng gọi một tia sét đẩy ghe`,giay:`10 giây`,met:[10,17],hop:`Người hay thả trúng vùng vàng`,noi:`Trong 10 giây mỗi cú thả trúng gọi một tia sét đẩy ghe vọt tới, trúng vàng thì mạnh gấp đôi. Hợp với người thả chắc tay.`,net:[`M25 54C11 54 4 44 8 33C12 24 22 22 27 24C31 9 50 3 63 11C71 16 74 24 73 27C85 22 96 30 96 41C96 49 88 54 78 54`,`M57 40L33 70H49L39 97L71 61H55L66 40Z`,`M17 64L12 75M27 66L21 79M83 64L78 75M92 62L88 71`]},{ten:`Trăng rằm`,mau:`#ffe7a8`,ngan:`Vùng xanh cũng tính là vàng, ba cú liền là ghe bay`,giay:`9 giây`,met:[7,15],hop:`Người thả nhanh và trúng đều`,noi:`Trong 9 giây trời hoá đêm rằm, vùng xanh cũng tính là vàng nên thả nhanh vẫn được ghe bay.`,net:[`M50 6A29 29 0 1 0 50.1 6Z`,`M38 24a5 5 0 1 0 .1 0M58 38a7 7 0 1 0 .1 0M56 17a3 3 0 1 0 .1 0`,`M8 76H34M44 76H92M20 86H58M68 86H82M34 96H70`]},{ten:`Vòi rồng`,mau:`#8fe6cb`,ngan:`Cột nước cuốn ghe đi, càng thua xa càng lâu`,giay:`3 đến 8 giây`,met:[16,24],xa:45,hop:`Lúc đang bị bỏ xa`,noi:`Cột nước kéo ghe lao đi từ 3 đến gần 8 giây: đang thua càng xa thì được kéo càng lâu. Dùng để lật ngược thế.`,net:[`M6 10C28 21 72 21 94 10C88 26 71 31 66 42C62 52 67 58 59 67C53 74 56 81 50 91C47 80 43 75 43 65C43 53 36 49 33 41C29 31 14 25 6 10Z`,`M20 27C38 36 62 36 80 26M35 46C45 52 56 51 65 46M43 64C48 68 55 67 60 64`,`M24 92C36 99 64 99 76 92M14 85C10 88 9 92 12 95M86 85C90 88 91 92 88 95`]},{ten:`Trăm ghe một nhịp`,mau:`#ffc765`,ngan:`Đoàn ghe nước bơi cùng, mỗi cú thả đẩy hai lần`,giay:`9 giây`,met:[10,19],hop:`Người thả nhanh, đều tay`,noi:`Trong 9 giây một đoàn ghe bằng nước bơi cùng bạn. Mỗi cú thả trúng được cả đoàn đẩy thêm lần nữa ngay sau đó.`,net:[`M22 66C36 78 64 78 78 66C90 62 95 55 98 47C99 66 84 88 50 88C16 88 1 66 2 47C5 55 10 62 22 66Z`,`M20 38C34 47 66 47 80 38C87 35 90 31 92 26C93 39 80 51 50 51C20 51 7 39 8 26C10 31 13 35 20 38ZM33 15C42 20 58 20 67 15C71 13 73 11 74 8C75 16 66 23 50 23C34 23 25 16 26 8C27 11 29 13 33 15Z`,`M30 60L22 97M50 63V99M70 60L78 97`]}],e0=e=>i0(_1[e].net),t0=e=>{let t=11;for(let n of e)t=Math.imul(t,33)+n.charCodeAt(0)|0;return t>>>0},n0=e=>e?t0(e)%5:0,r0=e=>i0(g1[e].net,!e);function i0(e,t){return`<svg viewBox="-3 -3 106 106" fill="none" stroke="currentColor" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e.map((e,n)=>`<path d="${e}"${n||t?``:` fill="currentColor" fill-opacity=".2"`}/>`).join(``)}</svg>`}var a0={champa:[1,`cọp`],"day-ta-suos":[1,`hổ vằn`],"pres-buone-pres-phek":[4,`chim`],"wath-pich":[4,`chim đại bàng`],"po-thi-thlang":[3,`ngựa trắng`],"om-pu-year":[0,`thần mình khỉ, đuôi cá`],"tum-pok-sok":[0,`thần mình khỉ, đuôi cá`],"pong-tuk-chas":[0,`chùm bông lúa`]},o0=e=>a0[e]?.[1]||``,s0=e=>a0[e]?.[0]??0,c0=new K,l0=new K,u0=new dt(0,0,0,`YXZ`),d0=[`naga`,`cop`,`voi`,`ngua`,`krud`],f0=30,p0,m0=()=>{if(p0)return p0;let e=[],t=[],n=[],r=[];for(let i=0;i<=110;i++)for(let a=0;a<=14;a++){let o=a/14*6.28319;if(e.push(Math.sin(o),Math.cos(o),i/110*f0),t.push(Math.sin(o),Math.cos(o),0),n.push(0,230),i&&a){let e=i*15+a;r.push(e,e-1,e-14-1,e-1,e-14-2,e-14-1)}}e.length/3;for(let i=0;i<48;i++)for(let a of[-1,1]){let o=.5+i*.58,s=e.length/3,c=1.95+.35*Math.sin(i*1.7);e.push(a*.13,.93,o,a*.13,.93,o+.72,a*.03,c,o+1.05);for(let e=0;e<3;e++)t.push(a,.3,0),n.push(2,225);a>0?r.push(s,s+2,s+1):r.push(s,s+1,s+2)}let i=new re;return i.setAttribute(`position`,new ri(e,3)),i.setAttribute(`normal`,new ri(t,3)),i.setAttribute(`aM`,new l(new Uint8Array(n),2,!0)),i.setIndex(r),p0=i},h0=(e,t,n,r)=>{let i=o(7.5,0,e),a=-.55+1.75*Math.sin(e*.56-n)*o(4.5,9,e);return r.set(Math.sin(e*.4-n*.7)*.75*o(0,5,e),G(a,t,i**1.1),-e*(.42+.5*o(0,9,e)))},g0=class{constructor(e,t){this.cha=e,this.g=new tn,e.add(this.g),this.man=p_(),this.g.add(this.man),this.r=L(91+t),this.a=0,this.h=0,this.kt=99,this.vt=99,this.l=-1,this.L=[],this.tan=1,this.ph=0,this.sang=0,this.dap=0,this.v=0,this.cu=new K(1e9,0,0),this.V=new K,this.nh=[],this.phia=1,this.du=0,this.nong=0}san(e){if(!o_.luoi||this.lv===e)return;this.boLinh(),this.lv=e;let t=g1[e],n=(e,n,i)=>{let{m:a,u:o}=m_(n,t.mau),s=new r(e,a);return s.scale.setScalar(i),s.frustumCulled=!1,s.renderOrder=5,s.visible=!1,s.u=o,s.rotation.order=`YXZ`,this.g.add(s),this.L.push(s),s},i=o_.luoi[d0[e]];if(this.man.u.uM.value.set(t.mau),e===0)for(let e of[-1,1]){let t=n(i,0,2.25),r=n(m0(),5,1);t.phia=e,t.than=r,r.phu=!0,r.scale.x=e,r.material.side=2}else if(e===3)for(let[e,t,r]of[[-4.9,9.5,0],[4.9,8,.45],[-5.2,-3.5,.3],[5.2,-5,.75]]){let a=n(i,3,2.35);a.x0=e,a.z0=t,a.p0=r}else n(i,e,[0,3.7,4.5,0,5.2][e]);this.nong=3}don(){this.a=this.h=this.sang=this.dap=this.du=0,this.kt=this.vt=99,this.l=-1,this.tan=1,this.nh=[],this.roi=1,this.nong=0,this.cu.set(1e9,0,0),this.V.set(0,0,0);for(let e of this.L)e.visible=!1;this.man.visible=!1}boLinh(){for(let e of this.L)e.removeFromParent(),e.material.dispose();this.L=[],this.lv=-1,this.nh=[]}phun(e,t,n,r,i={}){if(!o_.nuoc||this.xaQua)return;c0.set(e,t,n).applyMatrix4(this.cha.matrixWorld);let a=i.v||[0,4,0];l0.set(a[0],a[1],a[2]).transformDirection(this.cha.matrixWorld).multiplyScalar(Math.hypot(...a));let o=i.theo??.55;o_.nuoc.phun(c0.x,Math.max(c0.y,.02),c0.z,r,{...i,v:[l0.x+this.V.x*o,l0.y,l0.z+this.V.z*o]})}song(e,t,n,r,i=.8){c0.set(e,0,t).applyMatrix4(this.cha.matrixWorld),o_.wake?.giot(c0.x,c0.z,n,r,i)}no(e,t,n=1){this.phun(e,.1,t,34*n,{v:[0,14.5*Math.sqrt(n),0],toe:3*n,len:.85,co:.95*Math.sqrt(n),doi:1.8,vung:1.1*n,keo:1.5}),this.phun(e,.1,t,13*n,{v:[0,9*Math.sqrt(n),0],toe:7.5*n,len:.5,co:1.35,doi:1.3,loai:2,vung:1.6*n,keo:1.4}),this.phun(e,.6,t,9*n,{v:[0,3.6,0],toe:3.8*n,co:2.7*Math.sqrt(n),doi:2.4,loai:1,vung:1.8*n,tre:.12}),this.phun(e,.2,t,26*n,{v:[0,13,0],toe:7*n,len:.7,co:.55,doi:1.9,loai:3,vung:1}),this.song(e,t,2.4*n,.5*Math.min(1.3,n))}vanh(e){for(let t=0;t<11;t++){let n=15-t*3;for(let r of[-1,1])this.phun(r*1.2,.1,n,7*e,{v:[r*4.4,8.4*Math.sqrt(e),1.5],toe:1.9,len:.8,co:.82,doi:1.35,keo:1.4,vung:.5,vungZ:1.6,tre:t*.018}),t%2&&this.phun(r*1.8,.4,n,3*e,{v:[r*2.6,2.4,0],toe:1.6,co:2.2,doi:1.9,loai:1,vung:.9,tre:.1})}this.song(0,8,3,-.35*e),this.song(0,-6,3,-.35*e)}ky(e,t=!0){if(this.cha.updateWorldMatrix(!0,!1),this.san(e),this.l=e,this.kt=0,this.vt=0,this.me=t,this.tan=1,this.ph=this.r()*6,this.dap=0,this.nh=[],this.a=2.3,this.buocV=0,this.sang=1,this.vanh(1),e===0)this.no(-4.4,7,.9),this.no(4.4,7,.9);else if(e===1)this.nhay(0,3.7,-20,33,9.4,-7.2,1.45);else if(e===2)this.no(0,27,1.7),this.no(-3,22,1),this.no(3,22,1);else if(e===3)for(let e of this.L)this.no(e.x0,e.z0+2,.7);else this.no(0,5,1.5),this.no(-4,3,.8),this.no(4,3,.8)}nhay(e,t,n,r,i,a,o){this.nh=[{t:0,x:e,s:t,z0:n,z1:r,H:i,y0:a,d:o,vo:0}]}bay(){this.vt=0,this.a=Math.max(this.a,1.7),this.vanh(.75),this.l<0&&this.man.u.uM.value.set(`#8fd8d0`)}loe(e){if(this.a=Math.max(this.a,.25+e*1.7),this.l===1&&this.kt>1.25&&e>.2&&!this.nh.length&&this.L.length)this.phia=-this.phia,this.nhay(this.phia*5,2.9,-15,24,8.2,-5.7,1.15),this.tan=1;else if(e>.4)for(let e of[-1,1])this.phun(e*1.1,.1,11,14,{v:[e*3,5,1],toe:1.5,co:.9,doi:1,vungZ:3})}update(e,t,n=!1){(this.l>=0||this.a>.1)&&this.cha.updateWorldMatrix(!0,!1);let r=this.cha.position;if(this.cu.x<1e8&&e>1e-4&&(l0.subVectors(r,this.cu).divideScalar(e),l0.lengthSq()<400&&this.V.lerp(l0,1-Math.exp(-6*e))),this.cu.copy(r),this.xaQua=n,this.nong>0&&--this.nong>=0){for(let e of this.L)e.visible=!0;if(this.man.visible=!0,this.man.u.uC.value=0,o_.nuoc&&(o_.nuoc.nong=2),this.l<0)return}this.kt+=e,this.vt+=e;let i=this.kt,a=this.l,o=a>=0&&t,s=o?1.05+(i<1.2?.9:0):0;this.a=un(this.a,s,this.a>s?1.7:5,e),this.h=un(this.h,this.a,this.a>this.h?11:3,e);let c=this.h,l=this.man.u;if(l.uC.value=c,l.uX.value+=this.V.length()*e*.1,this.man.visible=c>.04,c>.22&&!n){this.du+=e*c*(o?74:46);let t=Math.floor(this.du);this.du-=t;for(let e=0;e<t;e++){let t=e&1?1:-1,n=this.r()**1.3,r=14.5-n*27;this.phun(t*(.9+n*2+c*.75),.25+c*(.95-.4*n)*this.r(),r,1,{v:[t*(1.2+c),1.6+c*1.7,0],toe:.9,co:.62+c*.2,doi:.85,loai:this.r()<.2?1:this.r()<.3?3:0,vung:.3,theo:.3})}}if(!(a<0)){this.sang=un(this.sang,0,1.6,e),this.tan=o?un(this.tan,0,5.5,e):Math.min(1,this.tan+e*1.5),!o&&!this.roi&&i>.3&&(this.roi=1,this.doXuong()),o&&(this.roi=0),[this.naga,this.cop,this.voi,this.ngua,this.krud][a].call(this,e,i,o);for(let e of this.L)e.u.uTan.value=e.tanR??this.tan,e.u.uMN.value=this.sang,(e.tanR??this.tan)>.985&&(e.visible=!1);if(!o&&this.tan>=1&&!this.nh.length){this.l=-1;for(let e of this.L)e.visible=!1}}}doXuong(){for(let e of this.L)if(e.visible&&!e.phu){let t=e.position,n=e.scale.y;for(let e=0;e<7;e++)this.phun(t.x+(this.r()-.5)*n*.5,Math.max(.4,t.y+n*(.5+this.r()*1.1)),t.z+(this.r()-.5)*n*3,7,{v:[0,-.6,0],toe:1.6,co:1.15,doi:1.1,loai:e%3?0:2,vung:n*.25,theo:.8});this.phun(t.x,1,t.z,7,{v:[0,1.6,0],toe:3,co:2.6,doi:2,loai:1,vung:n*.5,tre:.25}),this.song(t.x,t.z,2.4,.32)}}naga(e,t,n){let r=o(0,.85,t),i=2.6+this.V.length()*.12;this.ph+=e*i;for(let i of this.L){if(i.phu)continue;let a=i.phia,s=this.ph+(a>0?1.4:0),c=G(-4,3.7,r)+Math.sin(t*2.1+a)*.45-(n?0:this.tan*3),l=a*G(3,5.1,r),u=G(4,19.5,o(0,1.1,t))+Math.sin(t*1.3+a*2)*.8,d=i.than;h0(0,c,s,c0),h0(.7,c,s,l0),i.visible=d.visible=!0,d.position.set(l,0,u),d.u.uD.value.set(c,s,.78,0),i.position.set(l+a*c0.x,c0.y,u+c0.z+.55);let f=Math.sin(t*1.7+a)*.12;if(i.rotation.set(-.16+.2*Math.sin(t*2.3+a)-.35*(1-r),a*-.1+f,0),!this.xaQua&&n){for(d.du=(d.du||0)+e*46;d.du>1;){d.du--;let e=h0(2+this.r()*26,c,s,c0).y;e>-.6&&e<1.6&&this.phun(l+a*c0.x,.15,u+c0.z,1,{v:[a*1.4,2.6+this.r()*2,0],toe:1.3,co:.85,doi:.9,vung:.7,loai:+(this.r()<.25),theo:.5})}this.r()<e*26&&this.phun(i.position.x,i.position.y+.2,i.position.z+1.8,2,{v:[0,-.2,3.5],toe:1.1,co:.7,doi:.8,theo:.9})}}}cop(e,t,n){let r=this.L[0],i=this.nh[0];if(!r)return;if(!i){r.visible=!1,r.tanR=1;return}i.t+=e;let a=i.t/i.d,s=i.s,c=e=>i.y0+i.H*4*e*(1-e),l=e=>G(i.z0,i.z1,e);if(a>=1.06){this.nh=[],r.visible=!1;return}let u=(c(a+.01)-c(a-.01))/(l(a+.01)-l(a-.01)),d=-Math.atan(u)*.85;if(r.visible=!0,r.scale.setScalar(s),u0.set(d,0,0),r.rotation.x=d,l0.set(0,s,0).applyEuler(u0),r.position.set(i.x-l0.x,c(a)+s-l0.y,l(a)-l0.z),r.u.uD.value.set(Math.sin(a*6.283-.6),0,(a-.5)*-.5,0),r.tanR=Math.max(1-o(0,.16,a),o(.84,1.03,a)),i.vo||(i.vo=1,this.no(i.x,l(.1),s*.36),this.song(i.x,l(.12),3,.5)),i.vo===1&&a>.86&&(i.vo=2,this.dap=s>3.2?1:.55,this.no(i.x,l(.95),s*.46),this.song(i.x,l(.95),3.6,.6),this.phun(i.x,.3,l(.95),40,{v:[0,5,7],toe:5.5,co:1.3,doi:1.5,vung:2})),!this.xaQua&&a<.92)for(i.du=(i.du||0)+e*120;i.du>1;){i.du--;let e=(this.r()-.55)*2*s,t=r.position.y+s*(.5+this.r()*.7)-e*Math.sin(d);t>0&&this.phun(i.x+(this.r()-.5)*s*.4,t,r.position.z+e,1,{v:[0,.4,2],toe:1.5,co:.8,doi:.95,loai:this.r()<.22?2:+(this.r()<.2),vung:.3,theo:.7})}}voi(e,t,n){let r=this.L[0];if(!r)return;let i=o(0,.6,t),a=t*2.15,s=Math.floor(a);if(a%1,r.visible=!0,r.tanR=void 0,r.position.set(Math.sin(t*1.7)*.5,G(-11,-2.1,i)+Math.sin(Math.PI*U(t/.6))*.9+Math.abs(Math.sin(a*Math.PI))*.55*i-(n?0:this.tan*5),30),r.rotation.set(-.32*(1-o(.3,1.1,t))+Math.sin(a*Math.PI)*.035,0,Math.sin(a*Math.PI*.5)*.045),r.u.uD.value.set(.5+.5*Math.sin(t*5.2),.55*Math.sin(t*2.4)+.35,0,0),n&&t>.5&&s!==this.buocV){this.buocV=s;let e=s&1?1.5:-1.5,n=t<2.6?1:.55;this.no(e,32,n*.8),this.song(e,31,3.4,.6*n),this.dap=Math.max(this.dap,t<2.6?.55:.16)}if(n&&!this.xaQua){if(t>.75&&t<1.9||t%3.1>2.5)for(c0.set(0,2.42+r.u.uD.value.y*.3,1.62).multiplyScalar(4.5).add(r.position),r.du=(r.du||0)+e*110;r.du>1;)r.du--,this.phun(c0.x,c0.y,c0.z,1,{v:[0,7.5,-4.5],toe:1.9,len:.35,co:.8,doi:1.5,vung:.2,loai:+(this.r()<.2),theo:.9});for(r.dv=(r.dv||0)+e*60;r.dv>1;){r.dv--;let e=this.r()*6.283;this.phun(Math.cos(e)*3.2,.2,27+Math.sin(e)*9,1,{v:[Math.cos(e)*2.4,3.4,Math.sin(e)*2],toe:1,co:1,doi:1,loai:+(this.r()<.25),vung:.5,theo:.6})}}}ngua(e,t,n){this.ph+=e*1.85;for(let r of this.L){let i=this.ph+r.p0;i%1;let a=o(r.p0*.35,.7+r.p0*.35,t),s=Math.sin(i*6.283);r.visible=!0,r.position.set(r.x0*G(.75,1,a),G(-7.5,-1.15,a)+.62*Math.max(-.4,Math.sin(i*6.283+.9))+Math.sin(Math.PI*U((t-r.p0*.35)/.7))*1.5-(n?0:this.tan*3),r.z0+Math.sin(t*.9+r.p0*9)*1.1-(1-a)*6),r.rotation.set(-.13*Math.cos(i*6.283+.5)-(1-a)*.4,0,0),r.u.uD.value.set(s,Math.cos(i*6.283),0,0);let c=Math.floor(i*2);if(n&&c!==r.vo){r.vo=c;let e=c&1;this.phun(r.x0,.15,r.z0+(e?3.4:-3),13,{v:[Math.sign(r.x0)*1.8,5.2,e?2.5:-1],toe:2.4,co:1.05,doi:1.1,vung:.7,loai:0}),this.phun(r.x0,.3,r.z0+(e?3:-3),3,{v:[0,2.2,0],toe:2,co:1.9,doi:1.4,loai:1,vung:.8}),r.z0>0&&this.song(r.x0,r.z0+2.6,1.5,.28,.7)}n&&!this.xaQua&&this.r()<e*38&&this.phun(r.x0+(this.r()-.5),r.position.y+4.6,r.z0-.5-this.r()*3,1,{v:[0,.8,-1.5],toe:1,co:.7,doi:.8,theo:.6})}}krud(e,t,n){let r=this.L[0];if(!r)return;let i=o(.02,1.05,t),a=G(1.75,.72,o(.6,2,t));this.ph+=e*a;let s=this.ph*6.283,c=Math.sin(s);r.visible=!0,r.position.set(Math.sin(t*.8)*1.2*i,G(-6,10.6,i)-c*.5-(n?0:-this.tan*4),G(1,17,o(.2,2,t))),r.rotation.set(-.55*(1-o(.5,1.5,t))-.04+c*.03,0,Math.sin(t*.8+1.4)*-.09*i),r.u.uD.value.set((c*.62+.2)*G(1.15,.7,o(1,2.2,t)),.35*Math.cos(s),.1+.12*Math.max(0,-Math.cos(s)),0);let l=Math.floor(this.ph-.25);if(n&&l!==r.vo){r.vo=l;let e=U(1.25-t*.22,.35,1.1);for(let t of[-1,1])this.song(t*8.5,r.position.z,3.4,-.34*e,.5),this.phun(t*6.5,.2,r.position.z,18*e,{v:[t*6,2.8,0],toe:3.4,co:1.25,doi:1.1,vung:2.2,loai:0}),this.phun(t*6,.5,r.position.z-1,8*e,{v:[t*5,1.4,0],toe:3,co:2.6,doi:1.8,loai:1,vung:2.4})}if(n&&!this.xaQua)for(r.du=(r.du||0)+e*(t<1.6?130:46);r.du>1;){r.du--;let e=this.r()<.5?-1:1,t=this.r()**.7*13;this.phun(r.position.x+e*t,r.position.y+Math.sin(r.u.uD.value.x*.8)*t-.2,r.position.z-1-this.r()*2.6,1,{v:[0,-.5,-1],toe:.8,co:.72,doi:1.1,loai:+(this.r()<.18),vung:.3,theo:.75})}}dispose(){this.g.removeFromParent(),this.boLinh(),this.man.geometry.dispose(),this.man.material.dispose()}},_0=.88,ev=11.1,tv=e=>Math.max(.045,.635*Math.max(0,1-Math.abs(e)**2.5)**.72+(e>.8?.07*o(.8,.9,e)*(1-o(.95,1,e)):0)),nv=e=>.31+(e>0?.98*U((e-.5)/.5)**2.1:1.45*U((-e-.52)/.48)**2.2),rv=e=>G(-.27,nv(e)-.12,U((Math.abs(e)-.56)/.44)**1.55),iv=e=>{let t=.4;for(;t<.9&&rv(t)+.5*e*(1.6*t*t-.16)<-.035;)t+=.02;return t};function av(e,t,n,r,i,a,o,s){e.save(),e.translate(t,n),e.scale(r*(i&1?-1:1),r*(i&2?-1:1)),e.beginPath(),e.moveTo(-.5,.5),e.bezierCurveTo(-.62,.05,-.3,-.28,.02,-.22),e.bezierCurveTo(.2,-.18,.22,.04,.06,.06),e.bezierCurveTo(.1,-.08,-.1,-.1,-.14,.04),e.bezierCurveTo(-.18,.26,.16,.34,.34,.12),e.bezierCurveTo(.5,-.1,.38,-.4,.74,-.56),e.bezierCurveTo(.6,-.3,.72,-.12,.6,.12),e.bezierCurveTo(.74,.06,.8,0,.92,-.06),e.bezierCurveTo(.8,.3,.44,.52,-.5,.5);let c=e.createLinearGradient(-.5,.5,.8,-.5);c.addColorStop(0,o),c.addColorStop(1,a),e.fillStyle=c,e.fill(),e.lineWidth=.045,e.strokeStyle=s,e.stroke(),e.lineWidth=.035,e.strokeStyle=`rgba(255,248,214,.75)`,e.beginPath(),e.moveTo(-.36,.4),e.bezierCurveTo(.1,.44,.46,.3,.56,-.2),e.stroke(),e.restore()}function ov(e,t){let n=8192,[r,i]=rn(n,512),a=e=>(e+15)*273.06666666666666,o=L(t*7+3);for(let r of[0,1]){i.save(),i.translate(0,r*256),i.beginPath(),i.rect(0,0,n,256),i.clip();let o=i.createLinearGradient(0,0,0,256);if(o.addColorStop(0,e.hull),o.addColorStop(.55,e.hull),o.addColorStop(1,e.hull2),i.fillStyle=o,i.fillRect(0,0,n,256),e.style===`scale`)for(let t=20;t<256;t+=17)for(let r=(t/17|0)%2*15;r<n;r+=30)i.beginPath(),i.arc(r,t,17,0,Math.PI),i.fillStyle=(r/30|0)%7==3?e.c1:e.hull,i.globalAlpha=.9,i.fill(),i.globalAlpha=1,i.strokeStyle=e.c2,i.lineWidth=2.5,i.stroke(),i.fillStyle=`rgba(255,255,255,.13)`,i.beginPath(),i.arc(r,t+3,6,0,6.3),i.fill();else{let t=e.style===`wave`?92:104;for(let r=0,a=0;r<n;r+=t*.92,a++)av(i,r,98,t,a%2?2:0,e.c1,e.c2,e.ol),i.fillStyle=e.c3,i.beginPath(),i.ellipse(r+t*.46,a%2?50:150,7,12,0,0,6.3),i.fill(),i.strokeStyle=e.ol,i.lineWidth=2,i.stroke()}i.fillStyle=e.trim,i.fillRect(0,0,n,17),i.fillStyle=e.ol,i.fillRect(0,17,n,4),i.fillStyle=e.c3,i.fillRect(0,21,n,6);for(let t=0;t<n;t+=26)i.fillStyle=e.ol,i.beginPath(),i.moveTo(t,17),i.lineTo(t+13,4),i.lineTo(t+26,17),i.fill();let s=(e,t)=>[`#d8322a`,`#ffd23e`,`#1f8a4c`,`#f3f0e4`,`#2b61b8`,`#e8579a`].forEach((n,r)=>{let o=a(e)+r*20*t;i.fillStyle=n,i.beginPath(),i.moveTo(o,0),i.lineTo(o+20*t,0),i.lineTo(o+20*t-60*t,256),i.lineTo(o-60*t,256),i.fill()}),c=a(9.9),l=i.createLinearGradient(c,0,n,0);l.addColorStop(0,e.bow),l.addColorStop(1,e.bow2),i.fillStyle=l,i.fillRect(c,0,n-c,256),s(9.5,1);for(let t=0;t<7;t++)av(i,c+190+t*62,148-t*6,96-t*4,1,e.c1,e.c2,e.ol);let u=a(13.15);i.strokeStyle=e.ol,i.fillStyle=`#fff7e2`,i.lineWidth=7,i.beginPath(),i.moveTo(a(14.3),118),i.bezierCurveTo(a(13.9),150,a(13.2),158,a(12.5),128),i.stroke();for(let e=0;e<9;e++){let t=a(12.8+e*.16);i.beginPath(),i.moveTo(t,146-Math.abs(e-3)*2),i.lineTo(t+18,146-Math.abs(e-3)*2),i.lineTo(t+9,170),i.fill()}i.fillStyle=`#fffbea`,i.beginPath(),i.moveTo(u+66,78),i.quadraticCurveTo(u,24,u-130,30),i.quadraticCurveTo(u-50,60,u-44,88),i.quadraticCurveTo(u+10,108,u+66,78),i.fill(),i.lineWidth=6,i.stroke(),i.fillStyle=`#c22318`,i.beginPath(),i.arc(u+2,72,23,0,6.3),i.fill(),i.fillStyle=`#0b0b0b`,i.beginPath(),i.arc(u+4,72,13,0,6.3),i.fill(),i.fillStyle=`#fff`,i.beginPath(),i.arc(u+9,66,5,0,6.3),i.fill(),l=i.createLinearGradient(0,0,a(-10.6),0),l.addColorStop(0,e.bow2),l.addColorStop(1,e.bow),i.fillStyle=l,i.fillRect(0,0,a(-10.9),256);for(let t=0;t<12;t++)av(i,60+t*84,130,104,0,e.c1,e.c2,e.ol);s(-10.9,-1);let d=(e,t,n)=>{i.save(),i.translate(a(e),0),r&&i.scale(-1,1),n(t),i.restore()};d(9.05,0,()=>{i.fillStyle=`#fbfaf4`,i.strokeStyle=`#c62a1e`,i.lineWidth=6,i.beginPath(),i.roundRect(-72,28,144,112,10),i.fill(),i.stroke(),i.fillStyle=`#c8241a`,i.font=`800 100px "Be Vietnam Pro"`,i.textAlign=`center`,i.fillText(String(t).padStart(2,`0`),0,121)});for(let t of[5.9,-6.2])d(t,0,()=>{i.fillStyle=e.plate||`#123c86`,i.strokeStyle=e.trim,i.lineWidth=5,i.beginPath(),i.roundRect(-420,32,840,100,14),i.fill(),i.stroke(),i.fillStyle=`#fff6d6`,i.textAlign=`center`,i.font=`62px Moul,"Noto Sans Khmer"`;let t=e.km||``,n=t?i.measureText(t).width:0;t&&i.fillText(t,-392+Math.min(360,n)/2,106,360),i.font=`800 50px "Be Vietnam Pro"`,i.fillText(e.name.toUpperCase(),t?200:0,100,t?410:780)});i.restore()}for(let e=0;e<900;e++){i.strokeStyle=`rgba(${o()<.5?`255,245,220`:`20,14,8`},${o()*.16})`,i.lineWidth=1+o()*2;let e=o()*n,t=o()*256*2;i.beginPath(),i.moveTo(e,t),i.lineTo(e+30+o()*140,t+o()*6-3),i.stroke()}return ur(r,{rep:!1,aniso:16})}function sv(e,t,n,r,i,a){let o=[],s=[],c=[];for(let a=0;a<=r;a++){let c=G(t,n,a/r),l=Math.max(.02,tv(c)-e),u=nv(c)+0,d=rv(c)+e;for(let e=0;e<=i;e++){let t=Math.PI*e/i,n=Math.cos(t),r=l*Math.sign(n)*Math.abs(n)**.72,a=u-(u-d)*Math.sin(t)**.85;o.push(r,a,c*15);let f=e/i;s.push((c+1)/2,f<=.5?.5-f:1-(f-.5))}}for(let e=0;e<=r;e++)for(let t=0;t<=i;t++){let n=(e*(i+1)+t)*2+1,r=t/i;s[n]=r<=.5?.5-r:1-(1-r),r>.5&&(s[n]=.5+(r-.5))}for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=e*(i+1)+t,r=n+i+1;a?c.push(n,n+1,r,n+1,r+1,r):c.push(n,r,n+1,n+1,r,r+1)}let l=new re;return l.setAttribute(`position`,new ri(o,3)),l.setAttribute(`uv`,new ri(s,2)),l.setIndex(c),l.computeVertexNormals(),l}var cv;function lv(){if(cv)return cv;let e=sn(256,6,5,8),[t]=pi(256,e,(e,t,n)=>{let r=Math.sin(n*.5+e*9)*.5+.5,i=.6+e*.5+r*.14;return[150*i,104*i,62*i]});return cv={wood:new h({map:ur(t),roughness:.62,side:2}),nrm:ft(e,256,2),pole:new h({color:0xb5483a,roughness:.6}),tas:new h({color:1314830,roughness:1}),red:new h({color:0xc81f1a,roughness:.85,side:2}),yel:new h({color:0xf4b81c,roughness:.8}),grn:new h({color:3897901,roughness:.8}),gold:new h({color:0xd9a441,roughness:.35,metalness:.7})}}var uv={},dv=e=>uv[e]??=fv(e);function fv(e){let[t,n]=rn(256,170);if(e===`vn`){n.fillStyle=`#da251d`,n.fillRect(0,0,256,170),n.fillStyle=`#ffff00`,n.beginPath();for(let e=0;e<10;e++){let t=-Math.PI/2+e*Math.PI/5,r=e%2?20:51;n.lineTo(128+Math.cos(t)*r,85+Math.sin(t)*r)}n.fill()}else e===`phat`?[`#1c3f94`,`#f7d117`,`#d52b1e`,`#ffffff`,`#f08a24`].forEach((e,t)=>{n.fillStyle=e,n.fillRect(t*43,0,43,170),n.fillRect(215,t*34,41,34)}):(n.fillStyle=e,n.fillRect(0,0,256,170));return ur(t,{rep:!1})}var pv=(e,t,n={})=>{let r=new h({map:e,side:2,roughness:.8,...n});return r.onBeforeCompile=e=>{e.uniforms.uT=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT;`).replace(`#include <begin_vertex>`,`vec3 transformed=position;{float o=0.;
  #ifdef USE_INSTANCING
  o=instanceMatrix[3].x*1.7+instanceMatrix[3].z;
  #endif
  transformed.z+=sin(position.x*7.-uT*7.+o)*.09*uv.x;transformed.y-=uv.x*uv.x*.05;}`)},r.customProgramCacheKey=()=>`wave`,r};function mv(e,t){let n=Object.hasOwn(e,`onBeforeCompile`)?e.onBeforeCompile:null,r=n?e.customProgramCacheKey():``,i=n?e:e.clone();return i.onBeforeCompile=(e,r)=>{n?.call(i,e,r),e.uniforms.uBo=t.uBo,e.uniforms.uBe=t.uBe,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec4 uBo;uniform vec2 uBe;`).replace(`#include <project_vertex>`,`
#ifdef CREW
{float hB=max(0.,transformed.y-.04);transformed.z+=uBe.y*.34*hB;transformed.y-=uBe.y*.13*hB;}
#endif
#include <project_vertex>
{vec4 qB=vec4(transformed,1.);
#ifdef USE_INSTANCING
qB=instanceMatrix*qB;
#endif
qB=modelMatrix*qB;float aB=dot(qB.xz-uBo.xy,uBo.zw)/15.;mvPosition.xyz+=mat3(viewMatrix)*vec3(0.,uBe.x*(1.6*aB*aB-.16),0.);gl_Position=projectionMatrix*mvPosition;}`)},i.customProgramCacheKey=()=>`cong`+r,i}function hv(e,t,n){let i=e=>n&&e.isMeshStandardMaterial&&!e.map&&!e.transparent&&!e.vertexColors,a=new Map;for(let n of[...e.children])if(n.isMesh&&!t.has(n)&&!n.instanceColor){let e=i(n.material)?`mau`:n.material.uuid+ +!!n.castShadow;(a.get(e)??a.set(e,[]).get(e)).push(n)}let o=new H,s=(e,t)=>{let n=new re,r=e.attributes.position.count;for(let t of[`position`,`normal`])n.setAttribute(t,e.attributes[t].clone());return n.setAttribute(`uv`,e.attributes.uv?.clone()??new ri(r*2,2)),n.setIndex(e.index?Array.from(e.index.array):Array.from({length:r},(e,t)=>t)),n.applyMatrix4(t)};for(let[t,i]of a){if(i.length<2&&!i[0].isInstancedMesh)continue;let a=[];for(let e of i){let n=a.length;if(e.updateMatrix(),e.isInstancedMesh)for(let t=0;t<e.count;t++)e.getMatrixAt(t,o),a.push(s(e.geometry,o.premultiply(e.matrix)));else a.push(s(e.geometry,e.matrix));if(t===`mau`)for(let t of a.slice(n)){let n=e.material.color,r=new Float32Array(t.attributes.position.count*3);for(let e=0;e<r.length;e+=3)r[e]=n.r,r[e+1]=n.g,r[e+2]=n.b;t.setAttribute(`color`,new l(r,3))}e.removeFromParent(),e.geometry.dispose()}let c=new r(g_(a),t===`mau`?n:i[0].material);c.castShadow=t===`mau`||i[0].castShadow,c.receiveShadow=!0,e.add(c)}}var gv=class{constructor(e,t,n,i){let a=lv();this.T=e,this.num=t,this.group=new tn,this.hull=new tn,this.group.add(this.hull);let o=(e,t,n=!0)=>{let i=new r(e,t);return i.castShadow=n,i.receiveShadow=!0,this.hull.add(i),i};this.tex=ov(e,t),o(sv(0,-1,1,110,18,!1),new se({map:this.tex,roughness:.34,clearcoat:.55,clearcoatRoughness:.25})),o(sv(.035,-.985,.985,90,12,!0),a.wood);let s=new h({color:e.trim,roughness:.45});for(let e of[1,-1]){let t=[];for(let n=0;n<=60;n++){let r=G(-.995,.995,n/60);t.push(new K(e*(tv(r)-.012),nv(r)+.004,r*15))}o(new cr(new A(t),120,.026,6),s)}let c=(e,t,n)=>{let r=[],i=[];for(let n=0;n<=14;n++){let a=G(e,t,n/14),o=tv(a)-.01,s=nv(a)-.015;if(r.push(-o,s,a*15,0,s+.03,a*15,o,s,a*15),n){let e=n*3;i.push(e-3,e,e-2,e-2,e,e+1,e-2,e+1,e-1,e-1,e+1,e+2)}}let a=new re;a.setAttribute(`position`,new ri(r,3)),a.setIndex(i),a.computeVertexNormals(),o(a,n)},l=new h({color:e.bow2,roughness:.45,side:2});c(.865,.998,l),c(-.998,-.93,l);let u=new H,f=new ir(new d(1,.035,.15),a.wood,26);for(let e=0;e<26;e++){let t=ev-e*_0,n=(tv(t/15)-.03)*2;u.makeScale(n,1,1).setPosition(0,.205,t-.02),f.setMatrixAt(e,u)}f.castShadow=f.receiveShadow=!0,this.hull.add(f);let p=new A([[-12.4,.62],[-9,.36],[-5,.29],[-1,.2],[4,-.02],[9,-.08]].map(([e,t])=>new K(0,t,e)));this.pole=o(new cr(p,40,.085,8),a.pole);let m=new st;m.moveTo(-.1,-.08),m.bezierCurveTo(-.34,.2,-.1,.42,-.34,.98),m.bezierCurveTo(-.02,.74,.08,.5,.12,.3),m.bezierCurveTo(.17,.4,.24,.46,.33,.5),m.bezierCurveTo(.24,.26,.22,.1,.24,-.08);let g=new V(m,{depth:.05,bevelEnabled:!0,bevelSize:.014,bevelThickness:.014,bevelSegments:2});g.rotateY(-Math.PI/2),o(g,new h({color:e.c1,roughness:.4})).position.set(.025,nv(-1)-.02,-14.85);let y=new r(new _(1,.5,10,2).translate(.5,0,0),pv(dv(e.flag||`#d3231c`),i));y.position.set(0,nv(-.95)+1.45,-14.25),y.rotation.y=Math.PI/2,y.castShadow=!0,this.hull.add(y),o(new v(.013,.016,1.6,5),a.wood).position.set(0,nv(-.95)+.9,-14.25);let b=13.2,x=b/15,S=o(new v(1,1,.34,16,1,!0).rotateX(Math.PI/2),a.red);S.position.set(0,(nv(x)+rv(x))/2+.02,b),S.scale.set(tv(x)+.03,(nv(x)-rv(x))/2+.06,1);let C=new se({color:0xfff6dc,roughness:.2,clearcoat:1}),w=this.nho=[];for(let e of[1,-1]){let t=o(new _(.1,.62),a.red);t.position.set(e*(tv(x)+.05),nv(x)-.5,b),t.rotation.y=Math.PI/2;let n=o(new ni(.085,14,10),C,!1),r=13.15/15-.003;n.scale.set(.45,.8,1.25),n.position.set(e*(tv(r)-.012),nv(r)-.15,13.405000000000001);let i=o(new ni(.045,10,8),a.tas,!1);i.scale.set(.5,1,1),i.position.copy(n.position).add(new K(e*.03,0,.01))}this.tassels=[-.07,.07].map((e,t)=>{let n=new tn;n.position.set(e,nv(.985)-.06,14.775);let i=new r(new D(.055,.46,8).translate(0,-.32,0),a.tas),o=new r(new ni(.04,8,6).translate(0,-.08,0),a.red);return n.add(i,o),i.castShadow=!0,this.hull.add(n),w.push(n),n});let T=12.35,E=nv(T/15);o(new v(.17,.12,.07,14),a.gold).position.set(0,E+.09,T);let O=L(t),k=new ir(new z(.032,1),a.yel,46);for(let e=0;e<46;e++){let t=e/46,n=e*2.4,r=.15*(1-t);u.makeScale(1,.8,1).setPosition(Math.cos(n)*r,E+.15+t*.3,T+Math.sin(n)*r),k.setMatrixAt(e,u)}this.hull.add(k),w.push(k);for(let e=0;e<5;e++)o(new D(.035,.22,5),a.grn,!1).position.set(Math.cos(e*1.26)*.17,E+.18,T+Math.sin(e*1.26)*.17);[[`vn`,.16],[`phat`,-.16]].forEach(([e,t])=>{o(new v(.006,.006,.62,4),a.wood).position.set(t,E+.36,12.77);let n=new r(new _(.3,.2,6,1).translate(.15,0,0),pv(dv(e),i));n.position.set(t,E+.57,12.77),n.rotation.y=Math.PI/2,this.hull.add(n),w.push(n)});let j=ao.ct>1&&new h({vertexColors:!0,roughness:.5,side:2});if(hv(this.hull,new Set(j?[this.pole]:[this.pole,k]),j),j)for(let e of this.tassels)hv(e,new Set,j);for(let e of this.hull.children)(e.material===C||e.material===a.tas||e.material===a.grn||e.material===a.gold)&&w.push(e);this.buildCrew(e,n,i,O),this.uBo={value:new gt(0,0,-1,0)},this.uBe={value:new si(0,0)};let M=new Map;this.hull.traverse(e=>{e.isMesh&&(M.has(e.material)||M.set(e.material,mv(e.material,this)),e.material=M.get(e.material))}),this.buildSplash(),this.hu=new g0(this.group,t)}buildCrew(e,t,n,r){let i=new p(e.shirt),a=new p(e.cap),o=new p(e.pants||`#1b1f2a`),s=(t,r={})=>ta({crew:!0,seat:t,time:n,trim:e.shirt2,paddle:e.paddle,...r}),c=(e,t,n,r,i=0)=>new H().compose(new K(e,t,n),new C().setFromAxisAngle(new K(0,1,0),i),new K(r,r,r)),l=(e,t,n={})=>({m:e,anim:t,skin:ca[r()*ca.length|0],shirt:i,cap:a,pants:o,...n}),u=[];for(let e=0;e<26;e++){let t=ev-e*_0,n=tv(t/15);for(let i of[1,-1])u.push(l(c(i*Math.min(.27,n-.2),.305,t,.97+r()*.06),[(i>0?0:1)+(e>=22?14:0),r()-.5,.3+r()*.1,+(e<4)]))}this.mP=s(!0),this.mS=s(!1),this.mC=s(!1),this.mB=s(!0);let d=new p(`#f2efe6`),f=ao.ct>1,m=[[0,9],[9,18],[18,26]].map(([e,t])=>{let n=ea(aa(f),this.mP,u.slice(e*2,t*2));return n.khuc=[ev-(e+t-1)/2*_0,.7,(t-e)*_0/2+1.7],n});this.crew=[...m,ea(na(f),this.mS,[[-.22,-12.1,0],[.2,-12.15,.3],[0,-13.35,.15]].map(([e,t,n])=>l(c(e,nv(t/15)-.13,t,1),[6,n,.5,0]))),ea(_i(`cap`,f),this.mC,[l(c(0,.24,ev-8.5*_0,1,0),[7,0,.6,0],{shirt:new p(e.shirt2),cap:new p(`#f4f1e8`)})]),ea(aa(f),this.mB,[l(c(0,nv(.785)+.02,11.72,1.02),[8,0,.5,0],{shirt:d,cap:new p(`#c9281e`)})])];for(let e of[this.mS,this.mC,this.mB])e.U.uBlend.value=0;this.mP.U.uClip.value.set(0,2),this.mS.U.uClip.value.set(0,7),this.mC.U.uClip.value.set(0,6),this.mB.U.uClip.value.set(0,-4),[[-12.6,1.6,2.6],[ev-8.5*_0,1.3,2],[11.72,1.1,1.8]].forEach((e,t)=>{this.crew[3+t].khuc=e});for(let e of this.crew){let[n,r,i]=e.khuc;e.castShadow=e.receiveShadow=!0,e.boundingSphere=new B(new K(0,r,n),i+1.6),ra(e,e.geometry.tang,ia(e,e.boundingSphere.center,i,+!!t)),this.hull.add(e)}}buildSplash(){let e=new Float32Array(2496),t=new Float32Array(3328),n=L(5+this.num),r=0;for(let i=0;i<26;i++)for(let a of[1,-1])for(let o=0;o<16;o++,r++){let o=ev-i*_0;e.set([a*(tv(o/15)+.34+n()*.16),-.02,o],r*3),t.set([n(),n(),n(),n()],r*4)}let i=new re;i.setAttribute(`position`,new l(e,3)),i.setAttribute(`sd`,new l(t,4)),this.sU={ph:{value:0},amt:{value:0},h:{value:800},col:{value:new p(0xf6efe0)}};let a=new ut({uniforms:this.sU,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 sd;uniform float ph,amt,h;varying float a;void main(){float start=sd.x<.55?.02+sd.y*.14:.40+sd.y*.12;float t=fract(ph-start);float life=.34+sd.z*.3;float q=t/life;vec3 p=position;float sec=t*.78;float s=sign(p.x);bool en=sd.x<.55;
      vec3 v=en?vec3(s*(.5+sd.w*1.5),1.5+sd.z*2.5,.5-sd.w*1.9):vec3(s*(.2+sd.w*.8),1.3+sd.y*6.,-2.6-sd.z*2.4);p.z+=en?.95:.05;p+=v*sec*(.6+.6*amt);p.y-=4.9*sec*sec;a=(q<1.&&p.y>-.06)?(1.-q)*amt:0.;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=a>0.?h*(.03+sd.w*sd.w*.085)*(1.+q*1.3)/-mv.z:0.;}`,fragmentShader:`uniform vec3 col;varying float a;void main(){vec2 c=gl_PointCoord-.5;float d=dot(c,c)*4.;if(d>1.||a<.01)discard;gl_FragColor=vec4(col*.8,(1.-d)*a*.8);}`});this.splash=new mr(i,a),this.splash.frustumCulled=!1,this.splash.renderOrder=5,this.group.add(this.splash)}animate(e){let t=e.blend,n=this.group,r=n.rotation.y;this.uBo.value.set(n.position.x,n.position.z,Math.sin(r),Math.cos(r)),this.uBe.value.set((e.cong||0)*.5,U(e.cong||0,-.7,1.1)*(1-t)),this.sU.ph.value=e.phase,this.sU.amt.value=(1-t)*(e.power??1),this.sU.h.value=innerHeight;for(let t of[this.mP,this.mS,this.mC,this.mB])t.U.uPhase.value=e.phase,t.U.uDesync.value=e.desync;this.mP.U.uBlend.value=t,this.mP.U.uClip.value.y=e.win?4:2,this.mP.U.uRise.value=e.rise;for(let n of[this.mS,this.mC,this.mB])n.U.uBlend.value=e.win?t:0;let i=Math.sin(e.phase*6.2832);this.tassels.forEach((t,n)=>{t.rotation.x=.25*i+.2,t.rotation.z=Math.sin(e.t*3+n)*.12}),this.pole.position.y=e.rise*.05*Math.cos((e.phase-.18)*6.2832)}dispose(){this.hu.dispose(),this.group.traverse(e=>{(e.isPoints||e.isLine)&&e.geometry.dispose(),e.isMesh&&(e.geometry.dispose?.(),e.isInstancedMesh&&e.dispose())}),this.tex.dispose()}},_v={teams:[],pagodas:[],races:[]};async function ey(){let e=await(await fetch(`data/content.json`)).json();Object.assign(_v,e),_v.teams.forEach(e=>{e.livery=ay(e),e.rating=oy(e)}),_v.byId=Object.fromEntries(_v.teams.map(e=>[e.id,e])),_v.pagById=Object.fromEntries(_v.pagodas.map(e=>[e.id,e]))}var ty=[[`#15110e`,`#0b0908`,`#f0b52c`,`#c2281d`,`#2f9a5a`,`#140c06`,`#f3ecd6`,`#b3241a`,`#d8392a`,`flame`],[`#1d6f3e`,`#0f4526`,`#ffd84a`,`#e07a1f`,`#f3f0e4`,`#0a2214`,`#ffcf3a`,`#c5281c`,`#e0402c`,`flame`],[`#b9251b`,`#7d130d`,`#ffd23e`,`#f08a24`,`#1f8a4c`,`#3d0805`,`#ffe9a8`,`#1c6b3a`,`#d8a024`,`flame`],[`#1b5a9c`,`#0f3766`,`#ffd84a`,`#e8579a`,`#ffffff`,`#08182e`,`#fff4d8`,`#c5281c`,`#e0402c`,`scale`],[`#e2a21c`,`#b3740f`,`#c5281c`,`#8c1a10`,`#1c6b3a`,`#4a2404`,`#c5281c`,`#1c6b3a`,`#c5281c`,`flame`],[`#12100f`,`#080707`,`#3fae62`,`#1c6b3a`,`#ffd23e`,`#06120a`,`#ffcf3a`,`#1c6b3a`,`#2f9a5a`,`scale`],[`#7a2b7f`,`#4a1650`,`#ffd84a`,`#e8579a`,`#7fd0e8`,`#22082a`,`#fff4d8`,`#c5281c`,`#e0402c`,`flame`],[`#0f6b72`,`#073f45`,`#ffd23e`,`#f3f0e4`,`#e07a1f`,`#04262a`,`#fff4d8`,`#b3241a`,`#d8392a`,`scale`],[`#8d1d15`,`#520d08`,`#f3ecd6`,`#f0b52c`,`#1b5a9c`,`#220402`,`#ffcf3a`,`#14110f`,`#b3241a`,`wave`]],ny=[[`#c4231d`,`#ffd23e`,`#f2efe6`,`#a63d22`],[`#e9b51c`,`#c4231d`,`#c4231d`,`#3a7a3c`],[`#1f7a45`,`#ffd23e`,`#f2efe6`,`#8a5a2a`],[`#e06a1c`,`#1b2f5a`,`#c4231d`,`#a63d22`],[`#2b62b8`,`#ffd23e`,`#f2efe6`,`#2f6f9c`],[`#7b3a94`,`#ffd23e`,`#ffd23e`,`#8a5a2a`],[`#e7e3d8`,`#c4231d`,`#c4231d`,`#a63d22`],[`#d9487f`,`#ffffff`,`#f2efe6`,`#3a7a3c`],[`#1a8f94`,`#ffd23e`,`#ffd23e`,`#8a5a2a`]],ry={"tum-nup":[1,2],"prek-on-dok":[0,0],"prek-ta-cuol":[3,4],"sro-lon":[2,1],"rach-giong":[7,3],"kos-thum":[6,5],"ngan-dua":[4,0],khleang:[4,6],"day-ta-suos":[8,3],champa:[4,3]};function iy(e){let t=7;for(let n of e)t=Math.imul(t,31)+n.charCodeAt(0)|0;return t>>>0}function ay(e){let t=L(iy(e.id)),n=ry[e.id],r=ty[n?n[0]:t()*ty.length|0],i=ny[n?n[1]:t()*ny.length|0],[a,o,s,c,l,u,d,f,p,m]=r,[h,g,_,v]=i;return{hull:a,hull2:o,c1:s,c2:c,c3:l,ol:u,trim:d,bow:f,bow2:p,style:m,shirt:h,shirt2:g,cap:_,paddle:v,name:e.name,km:e.km||``}}function oy(e){let t=0;for(let n of e.best)t+=({1:10,2:7,3:5,4:4}[n.place]||0)*(1-Math.max(0,2026-n.year)*.16);return t+=e.years.length*.6,Math.min(1,t/26)}var sy=(e,t)=>_v.teams.filter(e=>e.gender.includes(t)).sort((e,t)=>t.rating-e.rating).slice(0,e),{cos:cy,sin:ly,hypot:uy,PI:dy,max:fy,min:py,abs:my,round:hy,ceil:gy}=Math,_y=class{constructor(e=1){this.net=e,this.n=0,this.cap=4096,this.P=new Float32Array(this.cap*3),this.Nn=new Int8Array(this.cap*4),this.U=new Float32Array(this.cap*2),this.A=new Uint8Array(this.cap*4),this.B=new Uint8Array(this.cap*4),this.L=new Uint8Array(this.cap*4),this.I=[],this.M=[1,0,0,0,1,0,0,0,1,0,0,0]}lon(){let e=this.cap*=2,t=(t,n,r)=>{let i=new t(e*r);return i.set(n),i};this.P=t(Float32Array,this.P,3),this.Nn=t(Int8Array,this.Nn,4),this.U=t(Float32Array,this.U,2),this.A=t(Uint8Array,this.A,4),this.B=t(Uint8Array,this.B,4),this.L=t(Uint8Array,this.L,4)}o(e,t,n,r,i,a=1){let o=this.M,s=cy(r)*a,c=ly(r)*a,l=[s,0,-c,0,a,0,c,0,s],u=Array(12);for(let e=0;e<3;e++)for(let t=0;t<3;t++)u[e*3+t]=o[t]*l[e*3]+o[3+t]*l[e*3+1]+o[6+t]*l[e*3+2];for(let r=0;r<3;r++)u[9+r]=o[r]*e+o[3+r]*t+o[6+r]*n+o[9+r];return this.M=u,i(this),this.M=o,this}mt(){let e=this.M;return new H().set(e[0],e[3],e[6],e[9],e[1],e[4],e[7],e[10],e[2],e[5],e[8],e[11],0,0,0,1)}d(e,t,n,r,i,a,o,s,c){this.n>=this.cap&&this.lon();let l=this.n++,u=this.M,d=uy(u[0],u[1],u[2])||1;this.P[l*3]=u[0]*e+u[3]*t+u[6]*n+u[9],this.P[l*3+1]=u[1]*e+u[4]*t+u[7]*n+u[10],this.P[l*3+2]=u[2]*e+u[5]*t+u[8]*n+u[11],this.Nn[l*4]=(u[0]*r+u[3]*i+u[6]*a)/d*127,this.Nn[l*4+1]=(u[1]*r+u[4]*i+u[7]*a)/d*127,this.Nn[l*4+2]=(u[2]*r+u[5]*i+u[8]*a)/d*127,this.U[l*2]=o,this.U[l*2+1]=s;let f=this.A,p=this.B,m=l*4;return f[m]=c.a[0],f[m+1]=c.a[1],f[m+2]=c.a[2],f[m+3]=c.r,p[m]=c.b[0],p[m+1]=c.b[1],p[m+2]=c.b[2],p[m+3]=c.m,this.L[m]=c.l,this.L[m+1]=c.p,l}q(e,t,n,r,i,a){let o=t[0]-e[0],s=t[1]-e[1],c=t[2]-e[2],l=r[0]-e[0],u=r[1]-e[1],d=r[2]-e[2],f=s*d-c*u,p=c*l-o*d,m=o*u-s*l,h=uy(f,p,m);if(h<1e-9){let t=n[0]-e[0],r=n[1]-e[1],i=n[2]-e[2];f=s*i-c*r,p=c*t-o*i,m=o*r-s*t,h=uy(f,p,m)||1}f/=h,p/=h,m/=h;let g=uy(o,s,c)*i.s,_=uy(l,u,d)*i.s,[v,y,b,x]=a??[0,0,g,_],S=this.d(...e,f,p,m,v,y,i);return this.d(...t,f,p,m,b,y,i),this.d(...n,f,p,m,b,x,i),this.d(...r,f,p,m,v,x,i),this.I.push(S,S+1,S+2,S,S+2,S+3),this}t3(e,t,n,r,i=[[0,0],[1,0],[.5,1]]){let a=t[0]-e[0],o=t[1]-e[1],s=t[2]-e[2],c=n[0]-e[0],l=n[1]-e[1],u=n[2]-e[2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=uy(d,f,p)||1,h=this.d(...e,d/m,f/m,p/m,...i[0],r);return this.d(...t,d/m,f/m,p/m,...i[1],r),this.d(...n,d/m,f/m,p/m,...i[2],r),this.I.push(h,h+1,h+2),this}hop(e,t,n,r,i,a,o,s={}){let c=r/2,l=a/2,u=s.bo??`d`,d=t+i,f=s.tren??o,p=s.uv,m=(r,i,a)=>[e+r*c,i?d:t,n+a*l];return u.includes(`f`)||this.q(m(-1,0,1),m(1,0,1),m(1,1,1),m(-1,1,1),o,p),u.includes(`b`)||this.q(m(1,0,-1),m(-1,0,-1),m(-1,1,-1),m(1,1,-1),o,p),u.includes(`r`)||this.q(m(1,0,1),m(1,0,-1),m(1,1,-1),m(1,1,1),o,p),u.includes(`l`)||this.q(m(-1,0,-1),m(-1,0,1),m(-1,1,1),m(-1,1,-1),o,p),u.includes(`t`)||this.q(m(-1,1,1),m(1,1,1),m(1,1,-1),m(-1,1,-1),f),u.includes(`d`)||this.q(m(-1,0,-1),m(1,0,-1),m(1,0,1),m(-1,0,1),f),this}xoay(e,t,n,r,i,a,o={}){let s=o.v??0;i=fy(5,hy(i*this.net));for(let o=0;o<r.length-1;o++){let[c,l,u]=r[o],[d,f]=r[o+1],p=u??a,m=uy(d-c,f-l)||1,h=(c-d)/m,g=(f-l)/m,_=fy(c,d),v=p.dai,y=v?fy(1,hy(_*2*dy/(m*(p.ti??1)))):fy(1,hy(_*2*dy*p.s)),b=v?0:l*p.s+s,x=v?1:b+m*p.s,S=this.n;for(let r=0;r<=i;r++){let a=r/i*dy*2,o=ly(a),s=cy(a);this.d(e+o*c,t+l,n+s*c,o*g,h,s*g,r/i*y,b,p),this.d(e+o*d,t+f,n+s*d,o*g,h,s*g,r/i*y,x,p)}for(let e=0;e<i;e++){let t=S+e*2;c>1e-4&&this.I.push(t,t+2,t+1),d>1e-4&&this.I.push(t+1,t+2,t+3)}}return this}vuong(e,t,n,r,i,a={}){let o=a.g??0,s=[],c=a.e??.13;if(!o)s.push([1,1],[-1,1],[-1,-1],[1,-1]);else{let e=[];for(let t=o;t>=0;t--){let n=1-c*t,r=1-c*(o-t);e.length&&e.push([e.at(-1)[0],r]),e.push([n,r])}for(let t=0;t<4;t++)for(let[n,r]of e){let e=[[r,n],[-n,r],[-r,-n],[n,-r]][t];s.push(e)}}let l=s.length,u=s.map((e,t)=>{let n=s[(t+1)%l];return uy(n[0]-e[0],n[1]-e[1])});for(let a=0;a<r.length-1;a++){let[o,c,d]=r[a],[f,p]=r[a+1],m=d??i,h=uy(f-o,p-c);if(!(h<1e-5))for(let r=0;r<l;r++){let i=s[r],a=s[(r+1)%l],d=u[r]*fy(o,f),g=m.dai,_=m.ca?1:g?fy(1,hy(d/(h*(m.ti??1)))):d*m.s,v=g||m.ca?1:h*m.s;d<.004||this.q([e+a[0]*o,t+c,n+a[1]*o],[e+i[0]*o,t+c,n+i[1]*o],[e+i[0]*f,t+p,n+i[1]*f],[e+a[0]*f,t+p,n+a[1]*f],m,[0,g||m.ca?0:c*m.s,_,g||m.ca?v:c*m.s+v])}}return this}chay(e,t,n,r,i,a,o,s={}){let c=s.bo??``;for(let s=0;s<a.length-1;s++){let[l,u,d]=a[s],[f,p]=a[s+1],m=d??o,h=uy(f-l,p-u);if(h<1e-5)continue;let g=t+u,_=t+p,v=(e,t,n,r,i)=>{let a=m.dai?fy(1,hy(i/(h*(m.ti??1)))):i*m.s;this.q(e,t,n,r,m,[0,m.dai?0:u*m.s,a,m.dai?1:u*m.s+h*m.s])},y=r+l,b=i+l,x=r+f,S=i+f;c.includes(`f`)||v([e-y,g,n+b],[e+y,g,n+b],[e+x,_,n+S],[e-x,_,n+S],y*2),c.includes(`b`)||v([e+y,g,n-b],[e-y,g,n-b],[e-x,_,n-S],[e+x,_,n-S],y*2),c.includes(`r`)||v([e+y,g,n+b],[e+y,g,n-b],[e+x,_,n-S],[e+x,_,n+S],b*2),c.includes(`l`)||v([e-y,g,n-b],[e-y,g,n+b],[e-x,_,n+S],[e-x,_,n-S],b*2)}return this}tam(e,t,n,r,i={}){let a=e.map(e=>new si(e[0],e[1]));le.isClockWise(a)&&(a.reverse(),e=[...e].reverse());let o=le.triangulateShape(a,[]),s=e.map(e=>e[0]),c=e.map(e=>e[1]),l=py(...s),u=fy(...s),d=py(...c),f=fy(...c),p=e=>i.met?[e[0]*r.s,e[1]*r.s]:[(e[0]-l)/(u-l),(e[1]-d)/(f-d)],m=i.canh??r;for(let a of i.mot?[1]:[1,-1]){let i=t+a*n/2,s=this.n;e.forEach(e=>this.d(e[0],e[1],i,0,0,a,...p(e),r));for(let e of o)a>0?this.I.push(s+e[0],s+e[1],s+e[2]):this.I.push(s+e[2],s+e[1],s+e[0])}return e.forEach((r,i)=>{let a=e[(i+1)%e.length];uy(r[0]-a[0],r[1]-a[1])>.01&&this.q([r[0],r[1],t+n/2],[r[0],r[1],t-n/2],[a[0],a[1],t-n/2],[a[0],a[1],t+n/2],m,m.dai?[0,0,1,1]:void 0)}),this}ong(e,t,n,r,i={}){n=fy(4,hy(n*this.net));let a=e.length,o=this.n,s=0,c=i.phai??[0,0,1];for(let o=0;o<a;o++){let l=e[fy(0,o-1)],u=e[py(a-1,o+1)],d=[u[0]-l[0],u[1]-l[1],u[2]-l[2]],f=uy(...d)||1;d=d.map(e=>e/f);let p=[c[1]*d[2]-c[2]*d[1],c[2]*d[0]-c[0]*d[2],c[0]*d[1]-c[1]*d[0]];f=uy(...p)||1,p=p.map(e=>e/f);let m=[d[1]*p[2]-d[2]*p[1],d[2]*p[0]-d[0]*p[2],d[0]*p[1]-d[1]*p[0]];c=m,o&&(s+=uy(e[o][0]-e[o-1][0],e[o][1]-e[o-1][1],e[o][2]-e[o-1][2]));let h=t[o]??t.at(-1),g=i.det??1;for(let t=0;t<=n;t++){let a=t/n*dy*2,c=cy(a),l=ly(a)*g,u=c*p[0]+l*m[0],d=c*p[1]+l*m[1],f=c*p[2]+l*m[2];this.d(e[o][0]+u*h,e[o][1]+d*h,e[o][2]+f*h,u,d,f,s*r.s,t/n*(i.v??1),r)}}for(let e=0;e<a-1;e++)for(let t=0;t<n;t++){let r=o+e*(n+1)+t,i=r+n+1;this.I.push(r,r+1,i,r+1,i+1,i)}return this}geo(){let e=new re,t=this.n,n=(e,n,r)=>new l(e.slice(0,t*n),n,r);return e.setAttribute(`position`,n(this.P,3)),e.setAttribute(`normal`,n(this.Nn,4,!0)),e.setAttribute(`uv`,n(this.U,2)),e.setAttribute(`aA`,n(this.A,4,!0)),e.setAttribute(`aB`,n(this.B,4,!0)),e.setAttribute(`aL`,n(this.L,4)),e.setIndex(new l(t>65535?new Uint32Array(this.I):new Uint16Array(this.I),1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}},e2,t2,n2=new Map,r2=[`#d9a13a`,.62,.34],X=(e,t={})=>Array.from({length:8},(n,r)=>t[r]??e),i2={vang:X(r2,{1:[`#cf9530`,.6,.38],3:[`#b98524`,.6,.45],5:[`#a8431c`,.2,.5]}),phat:X(r2,{0:[`#e3b04c`,.6,.3],1:[`#d59a30`,.55,.36],3:[`#17171f`,.05,.5],5:[`#b96f38`,.3,.42],6:[`#f6f0e2`,0,.35]}),phatSon:X(r2,{6:[`#fbf8f0`,0,.35],0:[`#f0d6b4`,0,.42],1:[`#e0921c`,.05,.5],3:[`#1d1a1c`,0,.6],5:[`#d59683`,0,.5]}),phatDa:X([`#a9a79f`,0,.85],{3:[`#8f8d86`,0,.9],2:[`#b5b3aa`,0,.85]}),phatNam:X([`#c9ccca`,0,.7],{6:[`#fbf8f0`,0,.4],0:[`#f3eee6`,0,.5],1:[`#a3b9c5`,0,.62],2:[`#cdb06a`,.35,.45],3:[`#26262b`,0,.7],5:[`#d9a99c`,0,.5]}),naga:X(r2,{4:[`#2f7a56`,.05,.45],5:[`#b3261c`,0,.5],6:[`#f4f0e4`,0,.5],3:[`#141210`,0,.4],0:[`#2f7a56`,.05,.45]}),nagaVang:X(r2,{4:[`#c98f2c`,.55,.4],5:[`#a3321c`,0,.5],6:[`#f4f0e4`,0,.5],3:[`#141210`,0,.4]}),nagaNgoc:X(r2,{0:[`#cfe4e0`,0,.4],4:[`#a9d2cf`,0,.4],2:[`#eef3ec`,0,.4],5:[`#d98aa0`,0,.5],6:[`#fbf8ee`,0,.5],3:[`#2f4a55`,0,.4]}),nagaTrang:X(r2,{0:[`#d9cfb8`,0,.65],4:[`#cfc4aa`,0,.68],2:[`#e6ddc8`,0,.62],5:[`#a5503a`,0,.6],6:[`#f4f0e4`,0,.5],3:[`#3a342c`,0,.5]}),nagaXam:X(r2,{0:[`#b5c6ce`,0,.6],4:[`#a5b8c2`,0,.62],2:[`#cad7dd`,0,.58],5:[`#a5503a`,0,.6],6:[`#f4f0e4`,0,.5],3:[`#3a4248`,0,.5]}),nagaDa:X([`#b9bab5`,0,.82],{2:[`#cfcfc8`,0,.8],5:[`#a89f94`,0,.8]}),nagaLam:X(r2,{4:[`#37a39a`,0,.4],5:[`#c23a26`,0,.5],6:[`#fbf8ee`,0,.5],3:[`#141210`,0,.4]}),krud:X(r2,{0:[`#c7772f`,.1,.5],1:[`#a62b1e`,0,.5],4:[`#2d6e4a`,.05,.5],5:[`#b3261c`,0,.5],6:[`#f4f0e4`,0,.5],3:[`#141210`,0,.4]}),krudVang:X(r2,{0:[`#d29a34`,.5,.42],1:[`#b03a22`,.05,.5],4:[`#c08426`,.5,.45],5:[`#a8301e`,0,.5],6:[`#f6eeda`,0,.5],3:[`#141210`,0,.4]}),krudTrang:X(r2,{0:[`#efe9dc`,0,.6],1:[`#c98a4a`,0,.55],4:[`#ddd5c2`,0,.62],5:[`#b3452c`,0,.5],6:[`#fbf8ee`,0,.5],3:[`#2a2420`,0,.5]}),krudDo:X(r2,{0:[`#b5503a`,.05,.5],1:[`#8c2418`,.05,.5],4:[`#c9862e`,.45,.45],5:[`#8c2418`,0,.5],6:[`#f6eeda`,0,.5],3:[`#141210`,0,.4]}),keynorVang:X(r2,{0:[`#d9a544`,.45,.42],1:[`#c98f2c`,.5,.42],4:[`#b9801f`,.5,.45],3:[`#7a5418`,.4,.5],5:[`#a8431c`,.1,.5]}),keynorXanh:X(r2,{0:[`#f4efe4`,0,.5],1:[`#2f9a7c`,0,.45],4:[`#38a894`,0,.5],3:[`#1a1412`,0,.5],5:[`#cf7a68`,0,.5]}),keynorTrang:X(r2,{0:[`#f3eee2`,0,.55],1:[`#e6dfce`,0,.55],4:[`#d9d2bf`,0,.6],3:[`#2a2420`,0,.5],5:[`#cf7a68`,0,.5]}),keynorNgoc:X(r2,{0:[`#d8ece8`,0,.4],1:[`#5fb3ae`,0,.4],4:[`#86c9c6`,0,.4],2:[`#e2c78a`,.3,.4],3:[`#2f6f86`,0,.5],5:[`#d98aa0`,0,.5]}),chanVang:X(r2,{0:[`#d9a13a`,.6,.36],1:[`#c98f2c`,.58,.4],5:[`#a8431c`,.1,.5],6:[`#fbf6e8`,0,.5],3:[`#141210`,0,.4]}),chanXanh:X(r2,{0:[`#4f9a78`,0,.45],1:[`#2f5fa0`,.05,.45],5:[`#b3261c`,0,.5],6:[`#fbf6e8`,0,.5],3:[`#141210`,0,.4]}),suTuCam:X(r2,{0:[`#d98a2c`,.1,.5],4:[`#c9761c`,.1,.55],5:[`#8c2a16`,0,.5],6:[`#f8efd4`,0,.5],3:[`#141210`,0,.4]}),keynor:X(r2,{0:[`#eec39c`,0,.5],1:[`#2e8460`,0,.45],4:[`#2a7f8c`,0,.5],3:[`#1a1412`,0,.5],5:[`#cf7a68`,0,.5]}),keynorDo:X(r2,{0:[`#f0cba8`,0,.5],1:[`#c0392b`,0,.45],4:[`#d6612f`,0,.5],3:[`#1a1412`,0,.5],5:[`#cf7a68`,0,.5]}),tien:X(r2,{0:[`#efc7a4`,0,.5],1:[`#e8e2d2`,0,.5],3:[`#1a1412`,0,.5],5:[`#cf7a68`,0,.5]}),tienXanh:X(r2,{0:[`#efc7a4`,0,.5],1:[`#2f8f6b`,0,.5],3:[`#1a1412`,0,.5],5:[`#cf7a68`,0,.5]}),suTu:X(r2,{0:[`#e9e6dc`,0,.55],4:[`#cfc6ae`,0,.6],5:[`#b3261c`,0,.5],6:[`#fbf8ee`,0,.5],3:[`#141210`,0,.4]}),suTuDong:X([`#8a6a3c`,.7,.42],{4:[`#7a5a30`,.7,.48],2:[`#a5803f`,.75,.38],6:[`#d8c79a`,.3,.4],3:[`#1c1510`,.2,.4],5:[`#6e3320`,.3,.5]}),suTuVang:X(r2,{4:[`#bf8526`,.55,.42],6:[`#f8efd4`,0,.5],3:[`#141210`,0,.4],5:[`#a3321c`,0,.5]}),chan:X(r2,{0:[`#3d8a5a`,0,.45],1:[`#a62b1e`,.05,.45],5:[`#b3261c`,0,.5],6:[`#fbf6e8`,0,.5],3:[`#141210`,0,.4]}),da:X([`#9b9a92`,0,.88],{2:[`#a9a89f`,0,.86]}),hong:X(r2,{0:[`#d98a7c`,0,.55],2:[`#e2b45e`,.4,.4]}),go:X([`#4a3222`,.02,.55],{2:[`#5a3d29`,.02,.5]})},a2=new p,o2={naga:22,naga5:22,krud:40,keynor:42,"keynor-chap":42,"su-tu":26,chan:40,"dau-rong":26,"tien-nu":44};function s2(e,t=1,n=`vang`){let r=e+t+n;if(n2.has(r))return n2.get(r);let i=e2.j[e],a=i.lod[Math.min(t,i.lod.length-1)],o=a.n,s=a.o+(o*6+3&-4),c=s+o*4,u=c+o*2,d=new Uint16Array(e2.b,a.o,o*3),f=new Uint8Array(e2.b,c,o*2),p=new Float32Array(o*3),m=new Float32Array(o*3),h=new Float32Array(o*3),g=new Float32Array(o*2),_=o2[e]??0,v=i2[n].map(([e,t,n])=>(a2.set(e),[a2.r,a2.g,a2.b,t,n]));for(let e=0;e<o;e++){for(let t=0;t<3;t++)p[e*3+t]=i.lo[t]+(i.hi[t]-i.lo[t])*d[e*3+t]/65535;let t=v[f[e*2]],n=f[e*2+1]/255;for(let n=0;n<3;n++)m[e*3+n]=t[n];h[e*3]=t[3],h[e*3+1]=t[4],h[e*3+2]=n,g[e*2]=_?f[e*2]:0,g[e*2+1]=_}let y=new re;return y.setAttribute(`position`,new l(p,3)),y.setAttribute(`normal`,new l(new Int8Array(e2.b,s,o*4),4,!0)),y.setAttribute(`color`,new l(m,3)),y.setAttribute(`aM`,new l(h,3)),y.setAttribute(`aK`,new l(g,2)),y.setIndex(new l(new Uint16Array(e2.b,u,a.m),1)),y.computeBoundingSphere(),n2.set(r,y),y}function c2(e=e=>e){let t=new h({vertexColors:!0,metalness:1,roughness:1});return t.customProgramCacheKey=()=>`tuong`,t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aM;attribute vec2 aK;varying vec3 vM,vO;flat varying vec2 vK;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vM=aM;vK=aK;vO=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vM,vO;flat varying vec2 vK;float hC;vec2 dC;
      float cham(vec3 p,int k){
        if(k==4){vec2 q=vec2((p.x+p.z*.7)*.9,p.y);float j=floor(q.y),x=fract(q.x+.5*mod(j,2.))-.5,y=fract(q.y);return smoothstep(.62,.3,length(vec2(x,y-.62)))*(.35+.65*(1.-y));}
        if(k==2){vec2 q=vec2(p.x+p.z*.8,p.y)*1.5;vec2 f=fract(q+vec2(.5*mod(floor(q.y),2.),0.))-.5;float r=length(f);return smoothstep(.46,.36,r)-.8*smoothstep(.2,.1,r)+.5*smoothstep(.08,.02,r);}
        if(k==1){vec2 q=vec2(p.x+p.z*.8,p.y)*1.1;vec2 f=abs(fract(vec2(q.x+q.y,q.x-q.y))-.5);return .6*smoothstep(.4,.48,max(f.x,f.y));}
        return 0.;}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=vM.y;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=vM.x;`).replace(`#include <color_fragment>`,`#include <color_fragment>
{vec3 pC=vO*vK.y;float fC=1.-smoothstep(.22,.6,max(length(dFdx(pC)),length(dFdy(pC))));hC=0.;dC=vec2(0.);if(fC>0.&&vK.x>.5){int kC=int(vK.x+.5);hC=cham(pC,kC)*fC;dC=vec2(cham(pC+dFdx(pC),kC),cham(pC+dFdy(pC),kC))*fC-hC;}diffuseColor.rgb*=vK.x>.5?mix(1.,.72+.42*hC,fC):1.;}diffuseColor.rgb*=mix(vec3(.62,.5,.42),vec3(1.),smoothstep(.1,.85,vM.z));`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
if(vK.x>.5){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float de=dot(sx,r1),am=.004*(vK.x>3.5?1.8:1.);vec3 gr=sign(de)*(dC.x*r1+dC.y*r2)*am*(faceDirection);normal=normalize(abs(de)*normal-gr);}`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
reflectedLight.indirectDiffuse*=vM.z;reflectedLight.indirectSpecular*=vM.z*vM.z;`)},e(t)}var l2=class{constructor(){this.m=new Map}dat(e,t,n,r,i,a,o,s=0,c=1,l=0){let u=[t,n,r].join(`|`);this.m.has(u)||this.m.set(u,[]),this.m.get(u).push(e.mt().multiply(new H().compose(new K(i,a,o),new C().setFromEuler(new dt(l,s,0,`YXZ`)),new K(c,c,c))))}ra(e,t,n=0){for(let[r,i]of this.m){let[a,o,s]=r.split(`|`),c=new ir(s2(a,+s+n,o),t,i.length);i.forEach((e,t)=>c.setMatrixAt(t,e)),c.castShadow=c.receiveShadow=!0,c.computeBoundingSphere(),c.name=r,e.add(c)}return e}},u2={vang:`#d3a23e`,tuong:`#e8c98a`,tuongTrong:`#eadfbf`,cot:`#d9a94a`,cotNen:null,cotHoa:`vua`,cotVien:null,de:`#d9b45e`,deVien:null,lan:`#e6d6a4`,lanTru:null,ngoi:`#9c4a2c`,kieuNgoi:`ngoiVay`,hoaNgoi:1,bung:`#c9a56a`,diem:`#a8321f`,hoi:`#8f2a1c`,hoiVien:null,cua:`#7d1f16`,khung:`#8f2a1c`,rang:null,bo:null,coMai:`#b5382a`,thap:null,thapVien:null,sanHien:`#c9a184`,sanHien2:`#8a3f30`,sanBac:`#b9a68c`,san:`#e4dccb`,san2:`#3c4a58`,cotTrong:`#1f1712`,cotTrongHoa:`rongCot`,tran:`#7c1f18`,bac:`#b8ab97`,da:0};function d2(e={}){let t={...u2,...e},n=t.vang,r=t.kl??.5,i=(e,t,i={})=>W(e,t,{b:n,m:r,r:.7,...i}),a=(e,t={})=>W(`vua`,e,{r:.8,...t});W(`vua`,n,{r:.42,b:n,m:.5});let o=t.cotVien??n,s=t.hoiVien??n,c=t.bo??n,l=t.rang??n,u=t.deVien??t.de,d=t.thap??n,f=t.thapVien??n;return{vang:i(`khung`,n,{b:n,dai:1,r:.45}),bo:W(`vay`,c,{b:t.bo2??n,m:r*.7,r:.5,s:1.6}),ron:W(`ron`,t.ron??t.diem,{b:l,m:r,r:.55,dai:1}),rang:a(l,{r:.45}),via:a(t.via??l,{r:.45}),go:i(`khung`,t.diem,{dai:1}),ngoi:W(t.kieuNgoi,t.ngoi,{r:t.nhamNgoi??.62,p:t.hoaNgoi}),ngoiPhu:W(t.kieuNgoi,t.ngoiPhu??(t.hoaNgoi>1?`#a5573e`:t.ngoi),{r:.68,p:1}),bungMai:a(t.bung),hoi:i(t.kieuHoi??`hocheang`,t.hoi,{b:s,m:t.hoiKl??r,r:.6}),diem:i(`sen`,t.diem,{dai:1,b:t.diemVien??n}),tranHien:W(`tran`,t.tranHien??t.bung,{b:t.tranHien2??n,m:r*.5,r:.7,s:.5}),thap:i(t.thapHoa??`vua`,d,{b:f,r:.62,m:t.thap?0:r}),thapVien:W(`vua`,f,{r:.45,b:f,m:.4}),sen:i(`sen`,n,{dai:1}),coMai:i(`khung`,t.coMai,{dai:1}),lanVien:a(t.lanTru??t.lan),lanTru:i(`thoi`,t.lanTru??t.lan,{b:t.lanTruHoa??t.lanTru??t.lan,m:t.lanTruHoa?r:0,s:2.5}),lan:a(t.lan,{r:.55}),bup:t.bup?a(t.bup,{r:.5}):null,bacMat:W(t.bacHoa??`betong`,t.bac,{r:.85,s:.7,p:t.bacSoc?6:0}),bacDung:W(`vua`,t.bacDung??t.bac,{r:.85}),deThang:i(t.thangHoa??`vua`,t.thang??t.de,{b:t.thangHoa2??n,s:.9}),de:i(t.deHoa??`vua`,t.de,{b:t.deHoa2??n,s:1.2,r:.8}),deVien:a(u),deChan:a(t.deChan??u),deSen:i(`sen`,t.deSen??u,{dai:1,b:t.deSen2??t.deSen??u,m:t.deSen2?r:0}),vay:W(`vay`,t.vay??`#2f7a56`,{b:t.vay2??n,m:r,r:.5,s:1.4}),cot:i(t.cotHoa,t.cotNen??t.cot,{b:t.cotHoa2??n,m:t.cotHoaKl??r,s:t.cotHoa===`thoi`?1.5:.9,r:.6}),cotVien:a(o,{r:.45,b:o,m:.4}),cotDe:a(t.cotDe??o,{r:.55}),tuong:i(t.tuongHoa??`vua`,t.tuong,{r:.85,s:t.tuongHoa?.8:.35,p:t.tuongP??0}),tuongTrong:W(`vua`,t.tuongTrong,{r:.85,s:.35}),chanTuong:a(t.chanTuong??t.de),diemTuong:i(`day`,t.diemTuong??t.diem,{dai:1}),truAp:i(t.truApHoa??`vua`,t.truAp??t.tuong,{s:.9}),canhCua:i(`cua`,t.cua,{r:.5}),canhSo:i(`cuaSo`,t.cuaSo??t.cua,{r:.5}),song:a(t.song??n,{r:.5}),khung:i(`khung`,t.khung),tranCua:i(t.tranCuaHoa??`lua`,t.khung,{s:1}),bauCua:null,sanBac:W(`gachSan`,t.sanBac,{r:.85,s:.7,b:t.sanBac}),sanHien:W(`gachBong`,t.sanHien,{r:.5,s:.8,b:t.sanHien2,m:0}),daHien:i(`khung`,t.daHien??t.diem,{dai:1}),sanTrong:W(`gachBong`,t.san,{r:.32,s:.8,b:t.san2,m:0,p:t.sanCaro?5:0}),cotTrong:W(t.cotTrongHoa,t.cotTrong,{b:t.cotTrong2??n,m:.6,r:.28,s:.75}),tran:W(`tran`,t.tran,{b:n,m:.45,r:.6,s:.42}),diemTrong:i(`day`,t.tran,{dai:1}),xa:i(`khung`,t.tran,{dai:1}),tho:i(`day`,`#8c1f17`,{dai:1,r:.4}),thoSen:i(`sen`,`#a5231a`,{dai:1,b:n,r:.4}),thoDo:W(`khung`,`#a81f1c`,{b:n,m:.5,r:.55,s:1.2}),nen:a(`#fbf3da`,{r:.4}),binh:i(`lua`,`#2a5f8e`,{b:`#e9eef2`,m:0,r:.2,s:3}),la:a(`#3f7d3a`),hoaSen:a(`#e88fae`,{r:.5}),phuonXanh:a(`#2f66b0`),phuonLa:a(`#2f8a4a`),baoLam:W(`lua`,`#4a1a10`,{b:n,m:.6,r:.45,s:.55}),tham:W(`khung`,`#9c1b1b`,{b:`#c78a35`,m:0,r:.95,s:.6}),denSang:{...a(`#efe0bd`,{r:.35})},truDen:a(t.truDen??`#dd8230`,{r:.6}),khungTho:W(`day`,`#7a1c14`,{b:n,m:.6,r:.42,s:.9}),van:W(`go`,`#4a3020`,{r:.85,s:.5,b:`#4a3020`,m:0}),keo:W(`go`,`#33211a`,{r:.75,s:.8,b:`#33211a`,m:0}),tuongPhu:W(`vua`,t.tuongPhu??`#e9dcb8`,{r:.88,s:.35}),khungPhu:a(t.khungPhu??`#b98a4a`),cuaPhu:i(`cua`,t.cuaPhu??`#6b3a22`,{b:t.cuaPhu2??`#a5703c`,m:0}),soPhu:i(`cuaSo`,t.soPhu??`#7a4a2a`,{b:t.cuaPhu2??`#a5703c`,m:0}),cotPhu:a(t.cotPhu??`#f0e6cb`),bungPhu:a(`#cdbb95`),maiTon:W(`ton`,t.maiTon??`#8f9a9c`,{r:.5,m:0,b:t.maiTon??`#8f9a9c`}),xiMang:W(`betong`,`#a8a294`,{r:.92,s:.5}),goMoc:i(`go`,`#5d3d24`,{b:`#7a5433`,m:0}),cotCo:a(t.cotCo??`#e2b13a`,{r:.45}),chieu:W(`gachBong`,`#c99a4a`,{b:`#9c3b2a`,m:0,r:.95,s:1.6}),tuongLang:[`#d9cdb0`,`#b9c9c4`,`#e2d9c8`,`#c9b79a`,`#a9b9c4`,`#dcc3a4`].map(e=>W(`vua`,e,{r:.9,s:.35})),tonLang:[`#8f9a9c`,`#a5a9a6`,`#7d8a90`,`#9a6a52`,`#5f7f94`].map(e=>W(`ton`,e,{r:.5,m:0,b:e})),ngoiLang:W(`ngoiVuong`,`#a5583a`,{r:.75,p:1}),cuaLang:i(`cua`,`#5f6f74`,{b:`#8a9a9c`,m:0}),chau:a(`#9a4a30`,{r:.6}),keAo:a(t.keAo??`#b9b2a2`),laSen:a(`#5d8f45`,{r:.5}),tranThap:i(`lua`,t.khung,{s:1}),dep:[`#2b2b30`,`#7a4a2a`,`#2f5f8a`,`#a83a34`,`#d8c49a`].map(e=>a(e)),thapCot:(t.thapCot??[[`#e6dcc2`,`#cfa85a`,`#8c4a34`],[`#d6b070`,`#b0603c`,`#5c2a1c`],[`#b4c6ca`,`#e4dcc6`,`#8c4a34`],[`#d8b4a6`,`#cfa85a`,`#5c2a1c`]]).map(([e,t,n])=>[W(`vua`,e,{r:.75,s:.6}),W(`vua`,t,{r:.5,b:t,m:.25}),i(`cua`,n)]),cong:(([e,n,r,o,s])=>({a:a(e),b:a(n,{r:.5}),sen:i(`sen`,n,{dai:1,b:r}),hoa:i(t.congHoa??`day`,e,{b:r,s:.8}),banh:i(t.congBanh??`banhXe`,e,{b:r}),vom:i(`lua`,e,{b:r,s:.8}),tran:i(`lua`,e,{b:r,s:1}),hoi:i(t.kieuHoiCong??(t.kieuHoi&&t.kieuHoi!==`hocheang`?t.kieuHoi:`hoiPhat`),n,{b:r,r:.55}),t1:i(`vua`,o??n,{b:s??r}),t2:W(`vua`,s??r,{r:.45,b:s??r,m:.4})}))(t.cong??[`#d9a441`,`#a5321f`,n,`#d9a441`,n]),rao:(([e,n,r,i])=>({a:a(e),b:a(n),song:a(r),bup:a(i,{r:.5}),banh:W(t.raoHoa??`banhXe`,e,{b:r,m:0,r:.8})}))(t.rao??[`#e6cf96`,`#c9862e`,`#e9e0c4`,`#d9777f`]),tNagaCo:t.tNagaCo,tRong:t.tRong??`nagaVang`,tNaga:t.tNaga??`naga`,tSuTu:t.tSuTu??`suTu`,tChan:t.tChan??`chan`,tKrud:t.tKrud??`krudVang`,tKeynor:t.tKeynor??`keynorVang`,tMat:t.tMat??`vang`}}var f2=`uniform sampler2D uV1,uV2;uniform vec3 uV1o,uV1c,uV2o,uV2c;uniform vec4 uV1n,uV2n;uniform mat4 uSite;uniform vec3 uHat;uniform float uVon;
  vec4 docO(sampler2D t,vec3 o,vec3 c,vec4 n,vec3 p){vec3 g=clamp((p-o)/c,vec3(.5),n.xyz-.5);float y=clamp(g.y-.5,0.,n.y-1.),j=min(floor(y),n.y-2.),f=y-j;vec2 S=vec2(n.w*n.x,ceil(n.y/n.w)*n.z);vec2 a=vec2(mod(j,n.w)*n.x,floor(j/n.w)*n.z),b=vec2(mod(j+1.,n.w)*n.x,floor((j+1.)/n.w)*n.z);return mix(texture2D(t,(a+g.xz)/S),texture2D(t,(b+g.xz)/S),f);}
  vec4 docTroi(vec3 p,vec3 n){vec4 b=docO(uV2,uV2o,uV2c,uV2n,p+n*uV2c*.9);vec3 q=(p-uV1o)/(uV1c*uV1n.xyz),e=min(q,1.-q);float k=smoothstep(0.,.05,min(e.x,min(e.y+.04,e.z)));if(k>0.){vec4 a=docO(uV1,uV1o,uV1c,uV1n,p+n*uV1c*.95);b=mix(b,a,k);}return b;}
  float thoang(vec4 v,vec3 n){return clamp((.62*v.a+dot(v.rgb,n))/(.62+.5*n.y),0.,1.);}`,p2=class{constructor(){let e=()=>({value:new K(1,1,1)}),t=()=>({value:new gt(1,2,1,1)});this.u={uV1:{value:null},uV2:{value:null},uV1o:e(),uV1c:e(),uV2o:e(),uV2c:e(),uV1n:t(),uV2n:t(),uSite:{value:new H},uHat:{value:new p(7031342)},uVon:{value:0}},this.rt=[],this.va=e=>this.vaVao(e)}vaVao(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.()??``;return e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),Object.assign(n.uniforms,this.u),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
`+f2).replace(`#include <opaque_fragment>`,`if(uVon>.5){vec3 wP=(uSite*vec4(cameraPosition+transpose(mat3(viewMatrix))*(-vViewPosition),1.)).xyz,wN=normalize(mat3(uSite)*inverseTransformDirection(normal,viewMatrix)),wG=normalize(mat3(uSite)*inverseTransformDirection(nonPerturbedNormal,viewMatrix));vec4 tv=docTroi(wP,wG);float o1=thoang(tv,wN);vec3 rf=normalize(mat3(uSite)*inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix));float o2=thoang(tv,rf);reflectedLight.indirectDiffuse=reflectedLight.indirectDiffuse*o1+uHat*diffuseColor.rgb*(1.-o1)*(.35+.65*tv.a);reflectedLight.indirectSpecular*=o2*o2;outgoingLight=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse+reflectedLight.directSpecular+reflectedLight.indirectSpecular+totalEmissiveRadiance;}
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>n+`+troi`,e}async nuong(e,t,n,i=40,a=[],o){let s=new S,c=t.parent,l=t.matrix.clone(),u=t.matrixAutoUpdate,d=new gn({side:2,colorWrite:!1}),f=new fe(1024,1024,{depthTexture:new x(1024,1024,rr),minFilter:k,magFilter:k}),m=new rt(-1,1,1,-1,0,1),h=new rt(-1,1,1,-1,0,1),g=(e,t)=>{let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r},v=new ut({depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:201,uniforms:{t:{value:f.depthTexture},L:{value:new H},o:{value:new K},c:{value:new K},n:{value:new gt},j:{value:new K},d:{value:new K},w:{value:0}},vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D t;uniform mat4 L;uniform vec3 o,c,j,d;uniform vec4 n;uniform float w;void main(){vec2 p=floor(gl_FragCoord.xy),k=floor(p/n.xz);float y=k.y*n.w+k.x;if(y>=n.y)discard;vec3 g=vec3(p.x-k.x*n.x,y,p.y-k.y*n.z)+.5+j;vec4 q=L*vec4(o+g*c,1.);vec3 u=q.xyz*.5+.5;float v=(u.x<0.||u.y<0.||u.x>1.||u.y>1.)?1.:step(u.z-.0006,texture2D(t,u.xy).r);gl_FragColor=vec4(d*v,v)*w;}`}),y=new r(new _(2,2),v);y.frustumCulled=!1;let b=new S;b.add(y);let C=[];t.traverse(e=>{e.userData.khongNuong&&e.visible&&(C.push(e),e.visible=!1)});let w={rt:e.getRenderTarget(),ac:e.autoClear,sh:e.shadowMap.enabled,tm:e.toneMapping,ca:e.getClearAlpha(),cc:e.getClearColor(new p)},T=[];for(let e=0;e<i;e++){let t=(e+.5)/i,n=Math.sqrt(1-t*t),r=e*2.39996;T.push(new K(Math.cos(r)*n,t,Math.sin(r)*n))}this.rt.forEach(e=>e.dispose()),this.rt=n.map(e=>{let[t,n,r]=e.n,i=Math.max(1,Math.floor(Math.sqrt(n*r/t))),a=new fe(i*t,Math.ceil(n/i)*r,{type:nr,minFilter:fi,magFilter:fi,depthBuffer:!1});return a.W=i,a});let E=(n,r)=>{c?.remove(t),t.matrixAutoUpdate=!1,t.matrix.identity(),s.add(t),t.updateMatrixWorld(!0),e.shadowMap.enabled=!1,e.toneMapping=0,s.overrideMaterial=d,r(),s.overrideMaterial=null,s.remove(t),t.matrix.copy(l),t.matrixAutoUpdate=u,c?.add(t),t.updateMatrixWorld(!0),e.setRenderTarget(w.rt),e.autoClear=w.ac,e.shadowMap.enabled=w.sh,e.toneMapping=w.tm,e.setClearColor(w.cc,w.ca)};E(0,()=>{e.setClearColor(0,0);for(let t of this.rt)e.setRenderTarget(t),e.clear()});for(let t=0;t<i;t+=8)E(t,()=>{for(let r=t;r<Math.min(i,t+8);r++)n.forEach((t,n)=>{let o=T[r],c=new K(...t.o).addScaledVector(new K(...t.s),.5),l=Math.hypot(...t.s)/2;m.position.copy(c).addScaledVector(o,l+40),m.up.set(0,o.y>.95?0:1,+(o.y>.95)),m.lookAt(c),m.left=m.bottom=-l,m.right=m.top=l,m.near=1,m.far=l*2+45,m.updateProjectionMatrix(),m.updateMatrixWorld(!0),a.forEach((e,t)=>{e.visible=(r+t)%a.length<a.length*.6}),e.autoClear=!0,e.setRenderTarget(f),e.setClearColor(0,1),e.clear(),e.render(s,m),e.autoClear=!1;let u=v.uniforms,p=this.rt[n];u.L.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),u.o.value.set(...t.o),u.c.value.set(t.s[0]/t.n[0],t.s[1]/t.n[1],t.s[2]/t.n[2]),u.n.value.set(t.n[0],t.n[1],t.n[2],p.W),u.j.value.set(g(r+1,2)-.5,g(r+1,3)-.5,g(r+1,5)-.5).multiplyScalar(.9),u.d.value.copy(o),u.w.value=1/i,s.overrideMaterial=null,e.setRenderTarget(p),e.render(b,h),s.overrideMaterial=d})}),o&&await o(t/i);a.forEach(e=>{e.visible=!1}),C.forEach(e=>{e.visible=!0});let D=this.u;n.forEach((e,t)=>{let n=t+1;D[`uV`+n].value=this.rt[t].texture,D[`uV${n}o`].value.set(...e.o),D[`uV${n}c`].value.set(e.s[0]/e.n[0],e.s[1]/e.n[1],e.s[2]/e.n[2]),D[`uV${n}n`].value.set(e.n[0],e.n[1],e.n[2],this.rt[t].W)}),D.uVon.value=1,f.depthTexture.dispose(),f.dispose(),v.dispose(),y.geometry.dispose(),d.dispose()}dat(e){e.updateWorldMatrix(!0,!1),this.u.uSite.value.copy(e.matrixWorld).invert()}bo(){this.rt.forEach(e=>e.dispose()),this.rt=[],this.u.uVon.value=0}},m2=[`Đản sanh: Thái tử ra đời dưới cây sala`,`Xuất gia: Thái tử rời hoàng cung trong đêm`,`Nàng Sujata dâng bát cơm sữa`,`Thành đạo dưới cội bồ đề`,`Bài giảng đầu tiên cho năm vị tỳ kheo`,`Nhập Niết bàn giữa hai cây sala`,`Cội bồ đề sau bàn thờ`,`Rắn thần Mucalinda che mưa cho đức Phật`],h2=Math.PI*2,g2;function _2(e,t,n,r,i,a,o=`#6f8f4a`){let s=e.createLinearGradient(0,0,0,n*.72);s.addColorStop(0,r),s.addColorStop(1,i),e.fillStyle=s,e.fillRect(0,0,t,n);for(let r=0;r<9;r++){let r=a()*t,i=n*(.08+a()*.28),o=24+a()*46;e.fillStyle=`rgba(255,250,238,.5)`;for(let t=0;t<5;t++)e.beginPath(),e.ellipse(r+(t-2)*o*.7,i+Math.sin(t*2)*o*.15,o*.6,o*.3,0,0,h2),e.fill()}for(let[r,i,a,s]of[[.5,`#7f9db0`,60,3.1],[.58,`#6d8f88`,40,5.3],[.66,o,16,7.7]]){e.fillStyle=i,e.beginPath(),e.moveTo(0,n);for(let i=0;i<=t;i+=16)e.lineTo(i,n*r-a*(Math.sin(i/t*s*2+s)*.6+Math.sin(i/t*s*5+1)*.4));e.lineTo(t,n),e.fill()}for(let r=0;r<260;r++){let r=n*(.72+a()*.28),i=a()*t;e.strokeStyle=`rgba(${40+a()*60|0},${80+a()*60|0},30,.6)`,e.lineWidth=2,e.beginPath(),e.moveTo(i,r),e.lineTo(i+4-a()*8,r-8-a()*10),e.stroke()}}function e4(e,t,n,r,i,a={}){e.strokeStyle=a.go??`#5b4028`,e.lineCap=`round`;for(let i=0;i<5;i++)e.lineWidth=r*(.075-i*.01),e.beginPath(),e.moveTo(t+(i-2)*r*.018,n),e.bezierCurveTo(t+(i-2)*r*.03,n-r*.3,t+(i-2)*r*.1,n-r*.45,t+(i-2)*r*.2,n-r*.62),e.stroke();let o=r*(a.tan??.42);for(let s=0;s<(a.n??420);s++){let s=i()*h2,c=Math.sqrt(i()),l=t+Math.cos(s)*c*o*1.25,u=n-r*.72+Math.sin(s)*c*o*.62,d=i();e.fillStyle=`rgb(${(a.la?.[0]??40)+d*60|0},${(a.la?.[1]??92)+d*66|0},${(a.la?.[2]??36)+d*26|0})`,e.save(),e.translate(l,u),e.rotate(i()*h2);let f=r*.03*(a.co??1);e.beginPath(),e.moveTo(0,-f*1.5),e.quadraticCurveTo(f*1.5,-f*.4,0,f*1.1),e.quadraticCurveTo(-f*1.5,-f*.4,0,-f*1.5),e.fill(),e.restore(),a.hoa&&i()<.16&&(e.fillStyle=a.hoa,e.beginPath(),e.arc(l,u,r*.012,0,h2),e.fill())}}var t4=e=>new Path2D(e),n4=(e,t,n,r)=>{for(let i=-3;i<=3;i++)e.fillStyle=i&1?`#e58aa8`:`#f8c3d3`,e.beginPath(),e.ellipse(t+i*r*.3,n-r*.34+Math.abs(i)*r*.08,r*.24,r*.55,i*.34,0,h2),e.fill();e.fillStyle=`#4c8a4e`,e.beginPath(),e.ellipse(t,n+r*.06,r*1.05,r*.2,0,0,h2),e.fill()};function r4(e,t,n,r,i,a){e.save(),e.translate(t,n),e.scale(r/100*(i?-1:1),r/100),e.lineJoin=e.lineCap=`round`,a(),e.restore()}var i4=(e,t,n,r,i)=>r4(e,t,n,r,i,()=>{let t=e.createLinearGradient(0,-60,0,0);t.addColorStop(0,`#f0cf9c`),t.addColorStop(.6,`#cf9a5c`),t.addColorStop(1,`#a87440`),e.fillStyle=t,e.strokeStyle=`#6e4622`,e.lineWidth=1;for(let t of[`M-38,-34 C-40,-20 -36,-10 -37,0 L-30,0 C-29,-12 -26,-20 -24,-28Z`,`M22,-30 C24,-18 22,-8 22,0 L29,0 C31,-12 34,-22 34,-32Z`,`M-46,-48 C-42,-57 -22,-57 -2,-55 C4,-56 8,-67 17,-67 C25,-67 27,-58 34,-57 C38,-58 42,-63 48,-63 C55,-62 63,-51 67,-44 C68,-39 62,-37 57,-39 C52,-41 48,-41 46,-37 C44,-28 38,-19 31,-20 C28,-24 24,-25 18,-24 C0,-19 -20,-20 -34,-25 C-44,-30 -48,-38 -46,-48Z`,`M-32,-32 C-33,-18 -29,-8 -30,0 L-23,0 C-22,-10 -18,-20 -16,-28Z`,`M14,-30 C15,-18 13,-8 13,0 L20,0 C22,-10 25,-20 26,-30Z`])e.fill(t4(t)),e.stroke(t4(t));e.lineWidth=2,e.strokeStyle=`#6b5a3e`;for(let t of[`M46,-60 C44,-68 48,-73 53,-74`,`M51,-60 C52,-67 56,-70 61,-69`])e.stroke(t4(t));e.lineWidth=2.4,e.strokeStyle=`#d6c9ac`,e.stroke(t4(`M-46,-46 C-54,-40 -52,-26 -50,-18`)),e.fillStyle=`#2a1c14`,e.beginPath(),e.arc(54,-54,1.5,0,h2),e.fill(),e.fillStyle=`#4a2e1c`,e.beginPath(),e.ellipse(64.5,-42,3,2.6,.5,0,h2),e.fill(),e.fillStyle=`#c08a52`,e.beginPath(),e.ellipse(43,-56,5,2.3,.5,0,h2),e.fill()}),a4=(e,t,n,r,i)=>r4(e,t,n,r,i,()=>{let t=e.createLinearGradient(0,-60,0,0);t.addColorStop(0,`#d9995a`),t.addColorStop(1,`#8f5527`),e.fillStyle=t,e.strokeStyle=`#5e3517`,e.lineWidth=1;for(let t of[`M-44,-8 C-50,-24 -30,-34 -8,-32 C4,-32 14,-36 20,-46 C24,-56 26,-66 32,-72 C38,-76 44,-72 52,-66 C54,-62 50,-60 46,-60 C42,-58 40,-54 39,-46 C38,-30 34,-14 24,-6 C10,0 -30,2 -44,-8Z`,`M8,-10 C22,-12 34,-8 44,-3 C46,1 40,2 34,1 L4,1Z`,`M-40,-10 C-26,-16 -14,-10 -8,0 L-38,1Z`,`M32,-71 C26,-78 22,-80 18,-79 C20,-73 26,-69 31,-68Z`])e.fill(t4(t)),e.stroke(t4(t));e.fillStyle=`#f6e3c0`;for(let[t,n]of[[-32,-22],[-22,-26],[-12,-25],[-26,-15],[-14,-17],[-2,-23],[4,-16]])e.beginPath(),e.arc(t,n,1.5,0,h2),e.fill();e.lineWidth=1.7;for(let t of[`M34,-73 C32,-84 36,-92 42,-98 M34,-84 L26,-90 M37,-91 L46,-92`,`M37,-74 C40,-84 46,-88 54,-91`])e.stroke(t4(t));e.fillStyle=`#1d120c`,e.beginPath(),e.arc(42,-67,1.5,0,h2),e.fill()}),o4=(e,t,n)=>{for(let[r,i]of[[16,`#7a1c14`],[9,`#d9a13a`],[2,`#7a4a10`]])e.strokeStyle=i,e.lineWidth=r*2,e.strokeRect(0,0,t,n)},s4=[`#3f8a5c`,`#b23c3c`,`#3b6f9c`,`#8a5a9c`],c4=[(e,t,n,r)=>{_2(e,t,n,`#7fb2cf`,`#f6e6c4`,r),e4(e,t*.47,n*.93,+n,r,{hoa:`#f6d8a0`,n:620}),R(e,t*.25,n*.95,n*.62,{ao:`#3b7f8c`,tren:`#f3ead6`,khan:`#e6c469`,nu:1,tay:`dang`}),R(e,t*.14,n*.96,n*.56,{ao:`#6a9a4c`,tren:`#f7dfd6`,nu:1,khan:`#d98a9c`}),R(e,t*.46,n*.94,n*.68,{ao:`#b8324a`,tren:`#fbf1dc`,khan:`#f0c04e`,mu:1,tay:`vin`}),R(e,t*.88,n*.95,n*.6,{ao:`#8a5a9c`,mu:1,lat:1,tay:`dang`});for(let r=0;r<7;r++)n4(e,t*(.575+r*.034),n*(.955-(r&1)*.012),15);R(e,t*.71,n*.945,n*.36,{ao:`#e9b84a`,vong:1,tay:`be`,phatDau:0})},(e,t,n,r)=>{_2(e,t,n,`#17254a`,`#5f6fa0`,r,`#3c5548`),e.fillStyle=`#fbf3cf`,e.beginPath(),e.arc(t*.84,n*.18,34,0,h2),e.fill();for(let i=0;i<80;i++)e.fillRect(r()*t,r()*n*.45,2,2);{let r=e.createLinearGradient(0,0,t*.25,0);r.addColorStop(0,`#8a5f2c`),r.addColorStop(1,`#d3a357`),e.fillStyle=r,e.fillRect(0,n*.42,t*.2,n*.5),e.fillStyle=`#3a2616`;for(let r of[.03,.115])e.beginPath(),e.moveTo(t*r,n*.92),e.lineTo(t*r,n*.6),e.quadraticCurveTo(t*(r+.025),n*.5,t*(r+.05),n*.6),e.lineTo(t*(r+.05),n*.92),e.fill()}for(let r=0;r<3;r++)e.fillStyle=[`#a8542c`,`#c06a35`,`#d8903f`][r],e.beginPath(),e.moveTo(-10,n*(.42-r*.1)),e.lineTo(t*.23-r*34,n*(.42-r*.1)),e.lineTo(t*.13-r*20,n*(.28-r*.1)),e.lineTo(0,n*(.28-r*.1)),e.fill();for(let i=0;i<26;i++)e.fillStyle=`rgba(${200+r()*40|0},${218+r()*30|0},240,.5)`,e.beginPath(),e.ellipse(t*(.3+r()*.56),n*(.88+r()*.07),34+r()*40,11+r()*9,0,0,h2),e.fill();R(e,t*.33,n*.94,n*.52,{ao:`#7a4a2c`,khan:`#b9a06a`}),_t(e,t*.58,n*.9,n*.5),e.save(),e.beginPath(),e.rect(0,0,t,n*.625),e.clip(),R(e,t*.565,n*.955,n*.74,{ao:`#d9a13a`,khan:`#b8324a`,mu:1,vong:1}),e.restore(),e.lineCap=`round`,e.strokeStyle=`#8a5a14`,e.lineWidth=25,e.beginPath(),e.moveTo(t*.567,n*.625),e.quadraticCurveTo(t*.6,n*.66,t*.59,n*.74),e.stroke(),e.strokeStyle=`#e3ab38`,e.lineWidth=21,e.stroke()},(e,t,n,r)=>{_2(e,t,n,`#8fc0d6`,`#fbeecb`,r),e4(e,t*.64,n*.9,n*.98,r,{n:560}),i4(e,t*.115,n*.9,190),i4(e,t*.9,n*.88,165,1),gr(e,t*.64,n*.88,n*.64,{phat:1,vong:1,sen:1}),R(e,t*.4,n*.95,n*.6,{ao:`#b23c5c`,tren:`#fbf1dc`,khan:`#f0c04e`,nu:1,tay:`dang`});{let r=t*.468,i=n*.575;e.fillStyle=`#e3ab38`,e.beginPath(),e.ellipse(r,i,26,17,0,0,Math.PI),e.fill(),e.strokeStyle=`#8a5412`,e.lineWidth=2,e.stroke(),e.fillStyle=`#fffdf4`,e.beginPath(),e.ellipse(r,i,25,7,0,0,h2),e.fill(),e.stroke()}R(e,t*.25,n*.96,n*.55,{ao:`#4c7f8c`,tren:`#e9c9d2`,khan:`#e6c469`,nu:1})},(e,t,n,r)=>{_2(e,t,n,`#3f6fa3`,`#f7d9a0`,r),e4(e,t*.5,n*.9,n*1.12,r,{n:900,tan:.5,co:1.2});for(let[r,i,a]of[[.12,0,0],[.24,1,0],[.76,2,1],[.88,3,1]])R(e,t*r,n*.95,n*.58,{ao:s4[i],khan:`#f0c04e`,mu:1,lat:a});gr(e,t*.5,n*.9,n*.74,{phat:1,vong:1,sen:1,tay:`cham`})},(e,t,n,r)=>{_2(e,t,n,`#86b7d3`,`#fdeccb`,r),e4(e,t*.1,n*.86,n*.8,r),e4(e,t*.92,n*.86,n*.74,r),e.fillStyle=`#8a7a66`,e.beginPath(),e.ellipse(t*.5,n*.8,150,34,0,0,h2),e.fill(),a4(e,t*.3,n*.765,105),a4(e,t*.7,n*.765,105,1),gr(e,t*.5,n*.76,n*.62,{phat:1,vong:1,sen:1,tay:`thuyet`});for(let[r,i,a]of[[.14,.96,0],[.285,.985,1],[.715,.985,2],[.86,.96,3]])gr(e,t*r,n*i,n*.42,{troc:1,tay:`chap`,y:a&1?[`#f3b45a`,`#d9781d`,`#9a4a0c`]:[`#efa64a`,`#c9641a`,`#8c3f0a`]});gr(e,t*.5,n*1.02,n*.36,{troc:1,lung:1,y:[`#f3b45a`,`#d9781d`,`#9a4a0c`]})},(e,t,n,r)=>{_2(e,t,n,`#4b5f92`,`#eec59b`,r,`#5f7f4c`),e4(e,t*.16,n*.8,n*.95,r,{hoa:`#fbf3e2`}),e4(e,t*.86,n*.8,n*.95,r,{hoa:`#fbf3e2`}),e.fillStyle=`#7c241b`,e.fillRect(t*.2,n*.655,t*.6,50),e.fillStyle=`#e3ab38`,e.fillRect(t*.19,n*.645,t*.62,11),e.fillRect(t*.2,n*.735,t*.6,6);for(let r=0;r<15;r++)e.beginPath(),e.moveTo(t*(.21+r*.04),n*.665),e.lineTo(t*(.23+r*.04),n*.72),e.lineTo(t*(.25+r*.04),n*.665),e.fill();sr(e,t*.5,n*.645,t*.55);for(let r=0;r<6;r++)gr(e,t*(.1+r*.16),+n,n*.36,{troc:1,tay:`chap`,lung:r===2||r===3,y:r%2?[`#efa64a`,`#c9641a`,`#8c3f0a`]:[`#f3b45a`,`#d9781d`,`#9a4a0c`]})},(e,t,n,r)=>{let i=e.createRadialGradient(t/2,n*.55,40,t/2,n*.55,t*.6);i.addColorStop(0,`#ffeeb4`),i.addColorStop(.45,`#7fb4c9`),i.addColorStop(1,`#1f4a78`),e.fillStyle=i,e.fillRect(0,0,t,n),e.fillStyle=`#5f8a4a`,e.beginPath(),e.ellipse(t/2,n*1.05,t*.7,n*.24,0,0,h2),e.fill();for(let r=0;r<28;r++)e.save(),e.translate(t/2,n*.55),e.rotate(r/28*h2),e.fillStyle=`rgba(255,236,170,.22)`,e.beginPath(),e.moveTo(0,0),e.lineTo(-16,-n),e.lineTo(16,-n),e.fill(),e.restore();e4(e,t*.5,+n,n*1.35,r,{n:1700,tan:.56,co:1.05}),ii(e,t*.5,n*.52,n*.3)},(e,t,n,r)=>{_2(e,t,n,`#4d6d86`,`#b9cdc9`,r,`#4f7a4a`),e.strokeStyle=`rgba(235,245,250,.4)`,e.lineWidth=2;for(let i=0;i<150;i++){let i=r()*t,a=r()*n*.8;e.beginPath(),e.moveTo(i,a),e.lineTo(i-5,a+26),e.stroke()}er(e,t*.5,n*.93,n*.57),gr(e,t*.5,n*.79,n*.56,{phat:1,vong:1});for(let r of[.13,.21,.8,.88])for(let i=0;i<2;i++)n4(e,t*(r+i*.03),n*(.93-i*.03),20)}];function l4(e){let t=new re,n=[],r=[],i=[],a=[],o=new K,s=new K,c=new H,l=new K(0,1,0);for(let t of e){let e=t.m.clone().multiply(c.compose(new K(t.x,t.y,t.z),new C().setFromAxisAngle(l,t.q??0),new K(1,1,1))),u=n.length/3,d=t.o%2,f=t.o>>1,p=t.w/t.h,m=0,h=1,g=0,_=1;if(p<2){let e=p/2;m=.5-e/2,h=.5+e/2}else{let e=2/p;g=0,_=e}s.set(0,0,1).transformDirection(e);for(let[a,c]of[[0,0],[1,0],[1,1],[0,1]])o.set((a-.5)*t.w,c*t.h,0).applyMatrix4(e),n.push(o.x,o.y,o.z),r.push(s.x,s.y,s.z),i.push((d+m+(h-m)*a)/2,1-(f+1-(g+(_-g)*c))/4);a.push(u,u+1,u+2,u,u+2,u+3)}return t.setAttribute(`position`,new ri(n,3)),t.setAttribute(`normal`,new ri(r,3)),t.setAttribute(`uv`,new ri(i,2)),t.setIndex(a),t}function u4(e=e=>e,t=!1){if(!g2){let e=t?.5:1,n=1024,r=document.createElement(`canvas`);r.width=r.height=2048*e;let i=r.getContext(`2d`);c4.forEach((t,r)=>{i.save(),i.scale(e,e),i.translate(r%2*n,(r>>1)*512),i.beginPath(),i.rect(0,0,n,512),i.clip(),t(i,n,512,L(r*97+11)),o4(i,n,512),i.restore()}),g2=ur(r,{rep:!1,aniso:8})}return e(new h({map:g2,roughness:.7}))}var{PI:Z,max:d4,min:f4,round:p4,hypot:m4,sin:h4,cos:g4,atan2:_4,floor:e3,abs:t3}=Math,n3=(e,t,n)=>e+(t-e)*n,r3=(e,t,n)=>d4(t,f4(n,e));function i3(e,t,n,r,i={}){let a=e.k,o=e.bm;a.chay(0,0,0,t,n,[[.08,0,o.deChan],[.08,r*.25,o.de],[0,r*.3],[0,r*.8,o.deVien],[.1,r*.9],[.1,r]],o.de),a.q([-t-.1,r,n+.1],[t+.1,r,n+.1],[t+.1,r,-n-.1],[-t-.1,r,-n-.1],i.mat??o.sanHien),no(e,0,r,0,t+.1,n+.1)}function a3(e,t,n,r,i,a=0){let o=e.k,s=e.bm,c=d4(2,p4(i/.17)),l=c*.3;o.o(t,0,n,a,t=>{for(let e=0;e<c;e++){let n=i*(c-e)/c,a=l*e/c,o=l*(e+1)/c;t.q([-r/2,n,a],[-r/2,n,o],[r/2,n,o],[r/2,n,a],s.bacMat),t.q([-r/2,n-i/c,o],[r/2,n-i/c,o],[r/2,n,o],[-r/2,n,o],s.bacDung);for(let e of[-1,1])t.q(...e>0?[[r/2,0,o],[r/2,0,a],[r/2,n,a],[r/2,n,o]]:[[-r/2,0,a],[-r/2,0,o],[-r/2,n,o],[-r/2,n,a]],s.de)}no(e,0,i,l/2,r/2,l/2,0),e.san.at(-1).doc=1})}function o3(e,t,n,r={}){let i=e.k,a=e.bm,o=r.nen??.8,s=r.hc??r3(n*.26,3.6,5.2),c=t/2,l=n/2,u=f4(2.4,n*.2),d=c-1.6,f=l-.6-u,p=-l+1.1,m=o+s,h={H:o,yE:m};i3(e,c-.5,l-.5,o);let g=d4(3,p4(t/4)|1),_=c-.95,v=l-.95;for(let t=0;t<=g;t++)to(e,n3(-_,_,t/g),o,v,s,.22,{kieu:r.cot??e.p.cot.kieu});for(let t of[-1,1])for(let n of[v-u])to(e,t*_,o,n,s,.22,{kieu:r.cot??e.p.cot.kieu});for(let n of[0])a3(e,n,l-.4,f4(5,t*.3),o);if(t>20)for(let n of[-1,1])a3(e,n*t*.32,l-.4,2.2,o);let y=f-p,b=(f+p)/2,x=s+.05,S=f4(3,s*.72),C=d4(2,p4(d*2/3.4)-3&-2),w=[-1,0,1].map(e=>({c:e*d*.5,w:e?1.6:2.4,h:e?S:S+.15,loai:`cua`,mo:2.6,tran:.8}));for(let e of[-1,1])if(d>7)for(let t of[.25,.75])w.push({c:e*d*t*1.04,w:1.1,h:s*.4,y:1,loai:`song`,mo:0,tran:.7});i.o(0,o,f,0,()=>la(e,d*2,x,.24,w)),i.o(0,o,p,Z,()=>la(e,d*2,x,.24,Array.from({length:C+2},(e,t)=>({c:n3(-d,d,(t+.5)/(C+2)),w:1.1,h:s*.4,y:1,loai:`canh`,mo:2,tran:.6}))));for(let t of[-1,1])i.o(t*d,o,b,t*Z/2,()=>la(e,y,x,.24,Array.from({length:d4(1,p4(y/3.6))},(e,t,n=d4(1,p4(y/3.6)))=>({c:n3(-y/2,y/2,(t+.5)/n),w:1.1,h:s*.4,y:1,loai:`canh`,mo:2,tran:.6}))));if(i.q([-d,o+.012,f],[d,o+.012,f],[d,o+.012,p],[-d,o+.012,p],a.sanTrong),i.q([-d,m-.05,p],[d,m-.05,p],[d,m-.05,f],[-d,m-.05,f],a.tran),e.trong){let t=d4(3,p4(d*2/5)|1),n=y>7?[b-y*.22,b+y*.22]:[];for(let r=1;r<t;r++)for(let i of n)to(e,n3(-d,d,r/t),o,i,s-.05,.2,{kieu:`tron`,b:a.cot});i.o(0,o,p+1.5,0,t=>{let n=f4(2.2,d*.4);t.chay(0,0,0,n,.95,[[.1,0,a.thoSen],[0,.28,a.tho],[0,.75,a.vang],[.08,.85]],a.tho),t.hop(0,.83,0,n*2+.16,.02,2.06,a.tho),t.vuong(0,.85,-.1,[[.75,0,a.thoSen],[.6,.2,a.vang],[.66,.3],[0,.31]],a.tho),e.t.dat(t,`phat-ngoi`,e.p.phat??`phat`,0,0,1.14,-.1,0,1.35);for(let e of[-1,1]){t.xoay(e*n*.72,.85,.3,[[.08,0],[.15,.1],[.12,.22],[.06,.3],[.09,.36]],8,a.binh);for(let r=0;r<4;r++){let i=r*1.7;t.xoay(e*n*.72+g4(i)*.1,1.3+r*.05,.3+h4(i)*.1,[[.02,0],[.07,.05],[.05,.1],[.005,.17]],6,a.hoaSen)}}ma(e,0,0,0,n+.1,1.05,2.4),h.tho=q(e,0,1.8,0)});for(let e of[-1,1])i.q([e>0?1.3:-d+1,o+.03,b+.9],[e>0?d-1:-1.3,o+.03,b+.9],[e>0?d-1:-1.3,o+.03,b-.9],[e>0?1.3:-d+1,o+.03,b-.9],a.chieu);for(let t of d>9?y>8?[-.5,.5]:[-.5,0,.5]:[0])e.den.push({p:q(e,t*d,m-1.3,b),m:0xffe6c0,i:46,r:d4(12,d)});y>8&&e.den.push({p:q(e,0,m-1.2,p+4.4),m:0xffe0b0,i:58,r:13})}i.chay(0,m-.3,0,_+.2,v+.2,[[0,0,a.daHien],[0,.3]],a.daHien),i.chay(0,m-.3,0,_-.2,v-.2,[[0,.3],[0,0]],a.daHien);let T=2.1,E=m+T*.62;ha(e,{hx0:c,hz0:l,y0:m,hx1:c-T,hz1:l-T,y1:E,tran:[d,f4(f,-p),m-.02]});let D=c-T,O=l-T,k=E;i.chay(0,k-.2,0,D,O,[[-.05,0,a.coMai],[-.05,.5]],a.coMai),k+=.3;let A=f4(O*(r.doc??1.22),9),j=O+.35,M=D+.4,N=f4(2.4,M*.2);eo(e,{x0:-M+N,x1:M-N,hz:j,y0:k,h:A,dau:[1,1],hoi:[0,0]});for(let t of[-1,1])eo(e,{x0:t>0?M-N-.6:-M,x1:t>0?M:-M+N+.6,hz:j-.07,y0:k-.02,h:A-.6,dau:t>0?[0,1]:[1,0],hoi:t>0?[0,1]:[1,0]});if(r.ngang!==0){let t=f4(M*.42,j*.75),n=A*.08,r=f4(t*1.3,A*.84-n),a=pa(j,n/A)+.6;i.o(0,0,0,Z/2,()=>eo(e,{x0:-a,x1:a,hz:t,y0:k+n,h:r}))}if(r.thap){let t=f4(1.6,j*.28),n=r.hThap??t*4.6;for(let i of r.thap===3?[0,-M*.52,M*.52]:[0])fa(e,{x:i,y:io(e,{x:i,y:k,h:A,r:t*(i?.8:1)}),r:t*(i?.8:1),h:n*(i?.8:1),tang:5,kieu:r.kieuThap??`angkor`})}return h.dinh=k+A,h.truoc=q(e,0,0,l+5),h.giua=q(e,0,o+1.6,f4(f-2.2,p+7.4)),h}function s3(e,t,n,r={}){let i=e.k,a=e.bm,o=r.tang??1,s=3.4,c=.35,l=t/2,u=n/2,d=r.kieu===`ton`,f=n>6.5&&!d?1.9:0,p=u-.5-f,m=l-.5,h=-u+.5,g=r.tuong??a.tuongPhu,_=d?r.mai??a.maiTon:a.ngoiPhu,v={...a,ngoi:_,...d?{bo:{..._,l:a.vang.l}}:0};i.chay(0,0,0,l-.3,u-.3,[[0,0],[0,c]],a.de),i.q([-l+.3,c,u-.3],[l-.3,c,u-.3],[l-.3,c,-u+.3],[-l+.3,c,-u+.3],a.sanHien),no(e,0,c,0,l-.3,u-.3);let y=c+s*o,b=(e,t,n,r,o,s,c)=>i.o(e,t,s,o,e=>{e.hop(0,-.06,.03,n+.22,r+.16,.08,a.khungPhu,{bo:`bd`}),e.q([-n/2,0,.08],[n/2,0,.08],[n/2,r,.08],[-n/2,r,.08],c,[0,0,1,1])});i.chay(0,c,(p+h)/2,m,(p-h)/2,[[0,0],[0,s*o]],g),ma(e,0,0,(p+h)/2,m,(p-h)/2,y);let x=d4(2,p4(t/3.4));for(let t=0;t<o;t++){let r=c+t*s;for(let t=0;t<x;t++){let n=n3(-m,m,(t+.5)/x),i=t%3==1||x<3&&t===0;b(n,r+(i?.02:1),i?1.2:1.1,i?2.3:1.35,0,p,i?a.cuaPhu:a.soPhu),e.net>.6&&b(n,r+1,1.1,1.35,Z,h,a.soPhu)}if(n>5)for(let e of[-1,1])b(e*m,r+1,1.1,1.35,e*Z/2,(p+h)/2,a.soPhu)}if(f){let n=d4(2,p4(t/3.8));for(let r=0;r<o;r++){let o=c+r*s;for(let t=0;t<=n;t++){let c=n3(-l+.55,l-.55,t/n);i.vuong(c,o,u-.55,[[.17,0],[.17,.3],[.13,.34],[.13,2.9],[.2,3.1],[.2,s]],a.cotPhu),r||ma(e,c,0,u-.55,.17,.17,3)}r&&(i.hop(0,o-.22,u-.5-f/2,t-.6,.22,f+.3,g,{bo:``}),i.o(0,0,0,0,()=>{let t=e.vat.length;_a(e,-l+.55,u-.5,l-.55,u-.5,o,{h:.9}),e.vat.length=t}))}}let S=e.bm;e.bm=v;let C=d?u*.42:f4(u*.78,4.2);if(d)eo(e,{x0:-l,x1:l,hz:u,y0:y,h:C,c:0,dau:[0,0],hoi:[1,1],thut:.5,via:0,rong:0});else if(r.don===0){let t=f4(1.6,u*.4);ha(e,{hx0:l,hz0:u,y0:y,hx1:l-t,hz1:u-t,y1:y+t*.62,rong:0}),eo(e,{x0:-l+t-.3,x1:l-t+.3,hz:u-t+.25,y0:y+t*.62+.1,h:(u-t)*1.05,via:1.1,rong:0})}else eo(e,{x0:-l,x1:l,hz:u,y0:y,h:C,dau:[1,1],via:1.3,rong:0,thut:.7});return i.q([-l,y-.02,-u],[l,y-.02,-u],[l,y-.02,u],[-l,y-.02,u],a.bungPhu),e.bm=S,{dinh:y+C,truoc:q(e,0,0,u+3)}}function c3(e,t,n,r={}){let i=e.k,a=e.bm,o=f4(t,n)/2,s=.55;r.tuong&&r.tuong!==`trong`&&e.den.push({p:q(e,0,3.05,o*.62),m:0xffdca8,i:9,r:8}),i3(e,o-.3,o-.3,s),a3(e,0,o-.2,1.7,s);for(let t of[-1,1])for(let n of[-1,1])to(e,t*(o-.55),s,n*(o-.55),3.1,.15,{kieu:`tron`});let c=3.6500000000000004;return i.q([-o,3.6300000000000003,-o],[o,3.6300000000000003,-o],[o,3.6300000000000003,o],[-o,3.6300000000000003,o],a.tran),ha(e,{hx0:o,hz0:o,y0:c,hx1:o*.56,hz1:o*.56,y1:c+o*.5}),i.chay(0,c+o*.5-.1,0,o*.54,o*.54,[[0,0],[0,.5]],a.coMai),ha(e,{hx0:o*.72,hz0:o*.72,y0:c+o*.5+.4,hx1:.22,hz1:.22,y1:c+o*1.3+.4}),fa(e,{y:c+o*1.3+.3,r:.32,h:2.2,kieu:`kim`}),r.tuong===`phat-naga`?l3(e,0,s,-.1,1.7):r.tuong===`trong`?(i.o(0,1.8,0,0,e=>e.o(0,0,0,0,e=>{for(let t of[-1,1])e.hop(t*.75,-1.25,0,.12,1.7,.7,a.goMoc);e.ong([[-.7,0,0],[-.35,0,0],[0,0,0],[.35,0,0],[.7,0,0]],[.4,.5,.53,.5,.4],14,a.thoDo);for(let t of[-1,1])e.ong([[t*.7,0,0],[t*.701,0,0]],[.4,.001],14,a.nen)})),ma(e,0,s,0,.9,.5,1.8)):r.tuong&&(i.vuong(0,s,0,[[.75,0,a.thoSen],[.6,.3,a.tho],[.66,.5,a.vang],[0,.51]],a.tho),e.t.dat(i,r.tuong,r.bang??e.p.phat??`phat`,0,0,1.05,0,0,r.co??1.5),ma(e,0,s,0,.8,.8,2)),{dinh:c+o*1.3+2.4,truoc:q(e,0,0,o+2.5)}}function l3(e,t,n,r,i,a){let o=e.k,s=e.bm;o.o(t,n,r,0,t=>{for(let e=0;e<3;e++)t.xoay(0,e*.17*i,0,[[.42-e*.035,0],[.47-e*.035,.085],[.42-e*.035,.17]].map(e=>[e[0]*i,e[1]*i]),12,s.vay);e.t.dat(t,`phat-ngoi`,a??`phatSon`,0,0,.5*i,.02*i,0,i*.9),e.t.dat(t,`naga`,s.tNaga,0,0,.3*i,-.32*i,0,i*1.05),ma(e,0,0,0,.5*i,.5*i,2)})}function u3(e,t,n={}){let r=e.k,i=e.bm,[a,o,s]=n.b??i.thapCot[(n.i??0)%i.thapCot.length],c=t*.165,l={...o,l:i.sen.l,dai:1,ti:2.2},u=e.net>.6,d=u?2:1,f=e=>e*t,p=c*1.95;if(r.chay(0,0,0,p,p,[[.06,0],[.06,.16],[-.02,.22]],a),r.q([-p,.22,p],[p,.22,p],[p,.22,-p],[-p,.22,-p],i.xiMang),u)for(let[e,t,n]of[[0,p-.08,0],[0,-p+.08,Z],[p-.08,0,Z/2],[-p+.08,0,-Z/2]])r.o(e,.22,t,n,e=>{let t=p-.08;e.hop(0,.42,0,t*2,.06,.08,o,{bo:`lr`});let n=d4(2,p4(t*2/.9));for(let r=0;r<n;r++){let i=n3(-t,t,r/n);e.vuong(i,0,0,[[.075,0],[.075,.46],[.1,.5],[.1,.54],[.01,.68]],a);for(let r of[.33,.67])e.vuong(i+t*2/n*r,0,0,[[.03,0],[.045,.16],[.028,.42]],o)}});r.vuong(0,.2,0,[[c*1.55,0,o],[c*1.55,f(.02),l],[c*1.44,f(.05),a],[c*1.38,f(.056),a],[c*1.38,f(.08),o],[c*1.48,f(.092),o],[c*1.48,f(.102),a],[c*1.26,f(.104),l],[c*1.18,f(.132),a],[c*1.16,f(.158),o],[c*1.27,f(.172),o],[c*1.27,f(.182),a],[c*1.06,f(.184),l],[c*.97,f(.208),a],[c*.94,f(.335),l],[c*1.08,f(.362),o],[c*1.16,f(.374),o],[c*1.16,f(.386),a],[c*.98,f(.388),a],[c*.92,f(.412),o],[+c,f(.424),o],[c*.8,f(.44)]],a,{g:d});for(let e=0;e<4;e++){let t=e*Z/2;if(r.o(h4(t)*c*.97,.2,g4(t)*c*.97,t,e=>{e.q([-c*.3,f(.206),.03],[c*.3,f(.206),.03],[c*.3,f(.31),.03],[-c*.3,f(.31),.03],s,[0,0,1,1]);for(let t of[-1,1])e.vuong(t*c*.4,f(.204),.05,[[c*.085,0],[c*.065,f(.012)],[c*.065,f(.098)],[c*.1,f(.112)]],o);e.tam([[-c*.58,f(.316)],[c*.58,f(.316)],[c*.6,f(.336)],[c*.44,f(.352)],[c*.4,f(.38)],[c*.22,f(.402)],[c*.13,f(.44)],[0,f(.485)],[-c*.13,f(.44)],[-c*.22,f(.402)],[-c*.4,f(.38)],[-c*.44,f(.352)],[-c*.6,f(.336)]],.07,.09,i.tranThap,{canh:o})}),u)for(let[e,n,i]of[[.182,1.2,.8],[.386,1.08,1]])da(r,h4(t+Z/4)*c*n*1.2,.2+f(e),g4(t+Z/4)*c*n*1.2,t+Z/4-Z/2,f(.045)*i,f(.03)*i,o,.4,.05)}if(n.kieu===`chuong`){let e=[[c*.9,f(.44),l],[c*.95,f(.462),o],[c*.92,f(.474),a],[c*.87,f(.52),a],[c*.74,f(.59),a],[c*.56,f(.632),o],[c*.6,f(.64),o],[c*.52,f(.65),l]];r.xoay(0,.2,0,e,14,a),r.vuong(0,.2+f(.65),0,[[c*.36,0,a],[c*.36,f(.03),o],[c*.44,f(.036)],[c*.44,f(.044)],[c*.3,f(.046)]],a);let n=[],i=u?7:4;for(let e=0;e<i;e++){let t=e/i,r=c*n3(.34,.1,t),a=.696+t*.19;n.push([r,f(a)],[r*1.02,f(a+.012)],[r*.74,f(a+.017)])}n.push([c*.07,f(.9)],[c*.11,f(.93)],[c*.03,f(.955)],[.006,t]),r.xoay(0,.2,0,n,10,o)}else n.kieu===`mat`?(r.vuong(0,.2,0,[[c*.8,f(.44),a],[c*.7,f(.55),l],[c*.8,f(.58),o],[c*.6,f(.59)]],a,{g:1}),e.t.dat(r,`bon-mat`,n.bang??`da`,1,0,f(.655)+.2,0,0,t*.42)):(e.bm={...i,thap:a,thapVien:o},fa(e,{y:f(.43)+.2,r:c*.84,h:f(.57),tang:5,kieu:n.kieu??`nhon`,b1:a,b2:o}),e.bm=i);ma(e,0,0,0,p,p,t*.4)}function d3(e,t={}){if(t.dang===`tran`)return f3(e,t);let n=e.k,r=e.bm,i=r.cong,a=t.w??4.6,o=t.h??4.6,s=.62,c=t.thap??3,l=a/2+s;for(let a of[-1,1]){n.vuong(a*l,0,0,[[s*1.25,0,i.a],[s*1.25,.5,i.sen],[s*1.05,.75,i.hoa],[s,o-.7,i.sen],[s*1.28,o-.35,i.b],[s*1.3,o]],i.a,{g:+(e.net>.6)}),ma(e,a*l,0,0,s*1.2,s*1.2,o);let c=a*(l+s+1.15);if(n.hop(c,0,0,1.9,o*.62,.5,i.a),n.q([c-.8,.5,.26],[c+.8,.5,.26],[c+.8,o*.56,.26],[c-.8,o*.56,.26],i.banh,[0,0,1,1]),n.q([c+.8,.5,-.26],[c-.8,.5,-.26],[c-.8,o*.56,-.26],[c+.8,o*.56,-.26],i.banh,[0,0,1,1]),ma(e,c,0,0,1,.3,3),n.vuong(a*(l+s+2.3),0,0,[[.42,0],[.42,o*.66,i.sen],[.5,o*.7,i.b],[.5,o*.74]],i.a),ma(e,a*(l+s+2.3),0,0,.45,.45,3),fa(e,{x:a*(l+s+2.3),y:o*.74,r:.42,h:2.1,tang:3,kieu:t.kieu??`angkor`,b1:i.t1,b2:i.t2}),t.canh){let o=t.canh,s=1.77,c=a*(l+.3);if(n.hop(c,0,s,1,.85,1.2,i.a),ma(e,c,0,s,.55,.65,2.4),o===`naga`){let i=[],o=t.dai??9;for(let e=0;e<=10;e++){let t=e/10;i.push([c+a*1.2*t*0,.75+h4(t*Z*4)*.16,2.07+(1-t)*0+o*(1-t)*0+(t-1)*-0])}e.t.dat(n,`naga`,r.tNaga,0,c,.75,2.12,0,1.5)}else e.t.dat(n,o,o===`chan`?r.tChan:r.tSuTu,0,c,.85,s,0,o===`chan`?2.2:1.7)}}n.hop(0,o,0,a+s*4.6,.3,s*2.7,i.b,{bo:``}),n.hop(0,o+.3,0,a+s*4,1.25,s*2.1,i.a,{bo:`d`}),n.chay(0,o+1.55,0,a/2+s*2,s*1.05,[[0,0,i.sen],[.25,.3,i.b],[.28,.42],[0,.43]],i.b),n.q([-a/2-s*2,o+1.98,s*1.05],[a/2+s*2,o+1.98,s*1.05],[a/2+s*2,o+1.98,-.651],[-a/2-s*2,o+1.98,-.651],i.a);for(let t of[1,-1])e.bien.push({m:n.mt(),x:0,y:o+.93,z:t*.671,w:a+1.4,h:1.02,q:t>0?0:Z});for(let e of[-1,1])n.o(0,o,e*s*.7,e>0?0:Z,e=>e.tam([[-a/2,0],[-a/2,-1.2],[-a*.36,-.62],[-a*.14,-.46],[0,-.16],[a*.14,-.46],[a*.36,-.62],[a/2,-1.2],[a/2,0]],0,.1,i.vom,{met:1}));let u=o+1.96,d=t.kieu??`angkor`,f=t.hThap??4.4,p=(t,r)=>{let a=.95*r;n.vuong(t,u,0,[[a*1.12,0,i.sen],[+a,.35,i.a],[a*.95,1.05*r,i.b],[a*1.1,1.2*r],[a,1.21*r]],i.a);for(let e=0;e<4;e++)n.o(t+h4(e*Z/2)*a*.99,u+.35,g4(e*Z/2)*a*.99,e*Z/2,e=>e.tam([[-a*.7,0],[a*.7,0],[a*.62,.55*r],[a*.3,.95*r],[0,1.5*r],[-a*.3,.95*r],[-a*.62,.55*r]],.04,.06,i.tran,{canh:i.b}));fa(e,{x:t,y:u+1.2*r,r:a,h:f*r,tang:5,kieu:d,b1:i.t1,b2:i.t2})};if(p(0,1.12),c>=3)for(let e of[-1,1])p(e*(a/2+s*.9),.82);if(c>=5)for(let e of[-1,1])p(e*(a/4+s*.5),.62);return e.sanCong=[a,s],{dinh:u+f*1.4,rong:a+s*2+6.4,truoc:q(e,0,0,7)}}function f3(e,t){let n=e.k,r=e.bm,i=r.cong,a=t.w??4.6,o=t.h??4.7,s=.36,c=e.net>.6,l=a/2+s,u=1.75,d=l+s*2+u,f=o*.78,p=(t,r)=>{n.vuong(t,0,0,[[s*1.5,0,i.a],[s*1.5,.34,i.sen],[s*1.28,.56,i.a],[s*1.05,.62,i.hoa],[s,r-.62,i.sen],[s*1.2,r-.34,i.b],[s*1.36,r-.14],[s*1.36,r]],i.a,{g:+!!c}),ma(e,t,0,0,s*1.3,s*1.3,r)},m=(t,n,r,a)=>oa(e,i,t,n,0,0,r,a);for(let a of[-1,1]){p(a*l,o),p(a*d,f);let c=a*(l+d)/2;n.hop(c,f,0,3.334,.22,s*2.7,i.b,{bo:``}),n.chay(c,f+.22,0,1.559,s*1.05,[[0,0,i.sen],[.1,.3,i.b],[.13,.4],[0,.41]],i.a),n.hop(c,f+.6,0,3.0460000000000003,.04,s*2.2,i.a),m(c,f+.62,1.271,1.75),ua(n,a*(d+s*1.2),f+.5,0,a>0?0:Z,.95,i.b);for(let e of[1,-1])n.o(c,f,e*s*.6,e>0?0:Z,e=>e.tam([[-.875,0],[-.875,-.62],[-.525,-.3],[0,-.08],[u*.3,-.3],[u/2,-.62],[u/2,0]],0,.08,i.vom,{met:1}));if(t.canh){let o=t.canh,s=1.6099999999999999,c=a*(l+.2);n.hop(c,0,s,.95,.8,1.15,i.a),n.chay(c,.8,s,.475,.575,[[.06,-.12,i.b],[.06,.02],[0,.03]],i.b),ma(e,c,0,s,.55,.65,2.4),o===`naga`?e.t.dat(n,`naga`,r.tNaga,0,c,.8,1.91,0,1.4):e.t.dat(n,o,o===`chan`?r.tChan:r.tSuTu,0,c,.82,s,0,o===`chan`?2.1:1.55)}}n.hop(0,o,0,a+s*5,.24,s*3,i.b,{bo:``}),n.hop(0,o+.24,0,a+s*4.2,1.16,s*2.3,i.a,{bo:`d`}),n.chay(0,o+1.4,0,a/2+s*2.1,s*1.15,[[0,0,i.sen],[.16,.28,i.b],[.2,.4],[0,.41]],i.b),n.hop(0,o+1.78,0,a+s*4.2,.04,s*2.3,i.a);for(let t of[1,-1])e.bien.push({m:n.mt(),x:0,y:o+.82,z:t*.434,w:a+.7,h:.96,q:t>0?0:Z});for(let e of[-1,1])n.o(0,o,e*s*.7,e>0?0:Z,e=>e.tam([[-a/2,0],[-a/2,-1.1],[-a*.36,-.56],[-a*.14,-.4],[0,-.12],[a*.14,-.4],[a*.36,-.56],[a/2,-1.1],[a/2,0]],0,.1,i.vom,{met:1})),ua(n,e*(a/2+s*2.1),o+1.7,0,e>0?0:Z,1.5,i.b);return m(0,o+1.8,a/2+s*1.3,3.1),n.xoay(0,o+1.8+3.45,0,[[.1,0],[.14,.1],[.05,.2],[.09,.3],[.02,.5],[.008,1.3]],7,i.b),e.sanCong=[a,s],{dinh:o+6.4,rong:(d+s)*2+.3,truoc:q(e,0,0,7)}}function p3(e,t,n=[],r={}){let i=e.k,a=e.bm.rao,o=e.net<=.6,s=1.55;for(let c=0;c<t.length-1;c++){let[l,u]=t[c],[d,f]=t[c+1],p=m4(d-l,f-u),m=d4(1,p4(p/3.2)),h=-_4(f-u,d-l);for(let t=0;t<m;t++){let c=t/m,g=(t+1)/m;n3(l,d,c),n3(u,f,c);let _=n3(l,d,(c+g)/2),v=n3(u,f,(c+g)/2),y=p/m;n.some(e=>m4(e[0]-_,e[1]-v)<e[2]+y*.3)||i.o(_,0,v,h,t=>{if(t.hop(0,0,0,y,.5,.2,a.a,{bo:`dlr`}),t.hop(0,1.3900000000000001,0,y,.1,.16,a.b,{bo:`lr`}),r.kieu)t.q([-y/2,.5,.05],[y/2,.5,.05],[y/2,1.3900000000000001,.05],[-y/2,1.3900000000000001,.05],a.banh,[0,0,p4(y/1.1),1]),t.q([y/2,.5,-.05],[-y/2,.5,-.05],[-y/2,1.3900000000000001,-.05],[y/2,1.3900000000000001,-.05],a.banh,[0,0,p4(y/1.1),1]);else{let e=o?5:9;for(let n=0;n<e;n++)t.vuong(n3(-y/2,y/2,(n+1)/(e+1)),.5,0,o?[[.035,0],[.035,.93]]:[[.03,0],[.045,.3],[.03,.55],[.03,.89]],a.song)}t.vuong(-y/2,0,0,[[.2,0],[.2,.55],[.17,.56],[.17,s],[.24,1.61],[.24,1.71],[.1,1.73]],a.a),o?t.vuong(-y/2,1.72,0,[[.06,0],[.15,.12],[.01,.46]],a.bup):t.xoay(-y/2,1.72,0,[[.06,0],[.17,.1],[.14,.26],[.01,.5]],7,a.bup),ma(e,0,0,0,y/2,.15,s)})}}}function m3(e,t=13){let n=e.k,r=e.bm;n.vuong(0,0,0,[[1.5,0,r.deChan],[1.5,.3,r.deSen],[1.3,.55,r.de],[1.3,.85,r.deVien],[1.4,.95,r.vang],[0,.96]],r.de,{g:1});for(let t=0;t<4;t++){let i=t*Z/2;e.t.dat(n,`naga5`,r.tNagaCo??r.tNaga,1,h4(i)*.75,.9,g4(i)*.75,i,.95)}n.xoay(0,.9,0,[[.3,0,r.vay],[.26,2.2,r.vang],[.32,2.35,r.vang],[.1,2.5,r.cotCo],[.06,t-1],[.12,t-.95,r.vang],[.02,t-.4]],8,r.cotCo),ma(e,0,0,0,1.45,1.45,2),e.co.push({p:q(e,.06,t-2.1,0),kieu:`phat`})}function h3(e,t){let n=e.k,r=e.bm,i=16.4,a=2.5;n.q([-16.4,.05,a],[i,.05,a],[i,.05,-2.5],[-16.4,.05,-2.5],r.xiMang),no(e,0,.05,0,i,a);for(let t=0;t<=6;t++)for(let i of[-1,1]){let a=n3(-16.4+.4,15.999999999999998,t/6);n.vuong(a,0,i*2.2,[[.16,0],[.16,.4],[.1,.45],[.1,2.7],[.18,2.9],[.18,3]],r.cotPhu),ma(e,a,0,i*2.2,.16,.16,3)}for(let e=0;e<6;e++){let t=n3(-11,11,e/5);for(let e of[-1,1])n.hop(t,.05,e*.62,.1,.85,.1,r.goMoc);n.hop(t,.62,0,.12,.1,1.5,r.goMoc,{bo:``})}return ma(e,0,0,0,15.2,.75,2),eo(e,{x0:-16.4,x1:i,hz:2.85,y0:3,h:1.9,dau:[1,1],hoi:[1,1],thut:.4,via:1.2,rong:0}),n.hop(0,2.8,2.2,i*2-.6,.2,.14,r.goMoc,{bo:``}),n.hop(0,2.8,-2.2,i*2-.6,.2,.14,r.goMoc,{bo:``}),e.ghe={m:n.mt(),y:.98},{truoc:q(e,6,0,5.7),giua:q(e,3,1,0)}}function g3(e,t,n,r={}){let i=e.k,a=e.bm,o=t/2,s=n/2;i.chay(0,0,0,o,s,[[.35,0],[.35,.42],[0,.43]],a.keAo),i.chay(0,0,0,o,s,[[0,.43],[0,0]],a.keAo),ma(e,0,0,0,o+.3,s+.3,1),e.nuoc.push({m:i.mt(),a:o,b:s});let c=7,l=()=>(c=c*16807%0x7fffffff)/0x7fffffff,u=f4(e.net>.6?90:36,t*n*.22|0);for(let e=0;e<u;e++){l()*6.3;let t=(l()*2-1)*(o-.6),n=(l()*2-1)*(s-.6);if(r.giua&&m4(t,n)<2.4)continue;let c=.28+l()*.3,u=.14+(e%4==0?.3+l()*.25:0);if(i.xoay(t,u,n,[[c,.05],[c*.5,.02],[0,0]],8,a.laSen),u>.2&&i.xoay(t,.05,n,[[.012,0],[.012,u-.05]],5,a.laSen),e%5==0){let e=.5+l()*.35;i.xoay(t+.3,.05,n+.2,[[.012,0],[.012,e]],5,a.laSen),i.xoay(t+.3,e,n+.2,[[.03,0],[.13,.08],[.11,.18],[.01,.3]],7,a.hoaSen)}}r.giua&&(i.vuong(0,0,0,[[1.5,0,a.de],[1.5,.5,a.deSen],[1.2,.85,a.deVien],[1.3,.95,a.vang],[0,.96]],a.de,{g:1}),l3(e,0,.95,0,1.9))}function _3(e,t,n=`phatSon`){let r=e.k,i=e.bm,a=t*.19;r.vuong(0,0,0,[[a*1.7,0],[a*1.7,.5,i.deSen],[a*1.5,1,i.deVien],[a*1.55,1.2],[a*1.2,1.21]],i.de,{g:1}),no(e,0,1.2,0,a*1.5,a*1.5);for(let e=0;e<3;e++)r.xoay(0,1.2+e*.35,0,[[a*(1-e*.08),0,{...i.hoaSen,l:i.sen.l,dai:1,ti:1.1}],[a*(1.2-e*.1),.5],[a*(.95-e*.08),.52]],18,i.hoaSen);e.t.dat(r,`phat-dung`,n,0,0,2.3,0,0,t),ma(e,0,0,0,a*1.7,a*1.7,4)}function e6(e,t,n={}){let r=e.k,i=e.bm,a=t/3.01,o=n.h??5.5,s=t/2+2,c=8.5,l=p4(s*2/4.6);i3(e,s+1.5,10,.45,{mat:i.sanBac}),a3(e,0,10.1,9,.45),r.chay(0,.45,0,s-1.6,6.7,[[0,0],[0,o-.45]],i.tuong),ma(e,0,0,0,s-1.6,6.7,o);for(let t of[-1,1])r.o(0,.45,t*8.1,t>0?0:Z,t=>{for(let n=0;n<=l;n++){let r=n3(-s+.5,s-.5,n/l);if(t.vuong(r,0,0,[[.42,0],[.42,.5],[.32,.55],[.32,o-2.1],[.46,o-1.8],[.46,o-1.5]],i.cot),ma(e,r,0,0,.42,.42,3),n<l){let n=(s*2-1)/l,a=[[0,o-1.5]];for(let e=0;e<=10;e++){let t=e/10;a.push([n*t,o-2.6+h4(t*Z)*1])}a.push([n,o-1.5]),t.o(r,0,0,0,e=>e.tam(a,0,.5,i.tuong,{met:1})),e.net>.6&&da(t,r+n/2,o-.45,.1,0,1.2,1,i.vang)}}t.hop(0,o-1.5,0,s*2-.4,.6,.9,i.diemTuong,{bo:``})});r.hop(0,o-.5,0,s*2+.6,.5,17.6,i.lanVien,{bo:``});let u=e.vat.length,d=e.san.length;for(let t of[-1,1])_a(e,-s,t*c,s,t*c,o,{h:1.1});for(let t of[-1,1])_a(e,t*s,-8.5,t*s,c,o,{h:1.1});e.vat.length=u,e.san.length=d,r.chay(0,o,0,s-2.2,5.6,[[.2,0,i.deSen],[0,.7,i.vang],[.1,.9]],i.de),r.hop(0,o+.88,0,s*2-4.2,.03,11.4,i.vang),e.t.dat(r,`phat-nam`,`phatNam`,0,0,o+.9,0,0,a),e.dac.push({ten:`phat-nam`,p:q(e,0,o+8,0),t:q(e,2,0,50.5),mep:[q(e,-26,0,0),q(e,26,0,0)]})}function t6(e,t=25){let n=e.k,r=e.bm,i=6.2,a=3.4;for(let t=0;t<3;t++){let o=i+(2-t)*1.5,s=t*a/3,c=a/3;n.vuong(0,s,0,[[o+.15,0,r.deChan],[o+.15,c*.25,r.deSen],[o,c*.45,r.de],[o,c*.75,r.deVien],[o+.15,c*.9],[o+.15,c],[t<2?o-1.4:0,c]],r.de),no(e,0,s+c,0,o,o)}for(let t=0;t<4;t++)ro(e,h4(t*Z/2)*i,g4(t*Z/2)*i,t*Z/2,2.4,a,{run:5.2,canh:`naga`,co:1.25});for(let t of[-1,1])for(let n of[-1,1])for(let[r,o,s,c]of[[t*i*.96,n*i*.96,t*1.9,n*i*.96],[t*i*.96,n*i*.96,t*i*.96,n*1.9]])_a(e,r,o,s,c,a);let o=3.3,s=4.6;n.vuong(0,a,0,[[o*1.14,0,r.deSen],[o*1.02,.6,r.tuong],[o,s,r.deSen],[o*1.14,5.1,r.vang],[o*1.16,5.3],[o*.8,5.319999999999999]],r.tuong,{g:2}),ma(e,0,a,0,o*1.12,o*1.12,s);for(let t=0;t<4;t++)n.o(h4(t*Z/2)*o,a,g4(t*Z/2)*o,t*Z/2,t=>{for(let t of[-1,1])to(e,t*1.25,0,1.2,3.1,.16,{kieu:`tron`});sa(e,0,0,1.4,2.7,{loai:`cua`,tran:1.2}),t.q([-.7,0,.04],[.7,0,.04],[.7,2.7,.04],[-.7,2.7,.04],r.canhCua,[0,0,1,1]),t.o(0,0,0,-Z/2,()=>eo(e,{x0:-.4,x1:1.8,hz:1.75,y0:3.1,h:2.5,dau:[0,1],hoi:[0,1],via:1.1,rong:1}))});let c=8.7;for(let t of[-1,1])for(let n of[-1,1])fa(e,{x:t*o*.82,y:c,z:n*o*.82,r:.62,h:3.6,tang:4,kieu:`angkor`});n.vuong(0,c,0,[[o*.8,0,r.tuong],[o*.76,1.7,r.deSen],[o*.9,2.1,r.vang],[o*.9,2.25],[o*.6,2.3]],r.tuong,{g:2});for(let t=0;t<4;t++)n.o(0,c,0,t*Z/2,()=>eo(e,{x0:o*.3,x1:o*.98,hz:1.25,y0:.1,h:2.3,dau:[0,1],hoi:[0,1],via:1.1,rong:0,thut:.2,trong:0,nong:0}));fa(e,{y:10.899999999999999,r:o*.7,h:t-c-2.2,tang:9,kieu:`angkor`}),e.dac.push({ten:`bao-thap`,p:q(e,0,9,0),t:q(e,3,0,21.2)})}function n6(e,t,n,r,i=7){let a=e.k,o=e.bm;a.o(t,0,n,r,e=>{for(let t=0;t<i;t++)for(let n of[-1,1])e.o((t-i/2)*.42+n*.07,.02,h4(t*5.3)*.12,h4(t*9.7+n)*.16,e=>e.hop(0,0,0,.095,.03,.25,o.dep[t%o.dep.length],{bo:`d`}))})}var r6=(e,t)=>[`doi`,e,t],Q=(e,t)=>[`giua`,e,t],i6=`#d3a23e`,a6={khleang:{nguon:`anh`,co:[.55,.3],loai:[9,8,7,0,10],san:`#b9ab96`,hd:{bac:3,hb:1,hCot:5.4,cot:{kieu:`tron`,r:.23},do:{canh:`krud`,goc:`krud`,co:1.3},kieuSo:`song`,lanBac:1,thang:{"+x":r6(`chan`),"-x":r6(`trơn`),"+z":Q(`trơn`),"-z":Q(`trơn`)},mai:{tang:3,doan:3,doc:1.85,ha:.7,ngang:0,hoiTi:.44},xaGo:1},mau:{tuong:`#e6b598`,cot:`#dc9f80`,ngoi:`#b56c42`,coMai:`#a8623c`,diem:`#a8482c`,hoi:`#8c2a1c`,de:`#e2b08a`,deSen:`#a8321f`,deSen2:i6,lan:`#d9a63f`,bup:null,khung:`#9c5a22`,cua:`#6b1c14`,tuongTrong:`#d98f4e`,tran:`#1f2b1e`,san:`#d8c4a0`,san2:`#8a4a34`,cong:[`#d9a441`,`#8f5a1f`,`#f0c860`,`#c98a34`,`#f0c860`],rao:[`#e0bd78`,`#a5642c`,`#e8d6a0`,`#d9a441`],thapCot:[[`#d9a23c`,`#a5321f`,`#5c1a12`],[`#cf8a4a`,i6,`#8c2a20`]],tChan:`chanVang`,hoaNgoi:1,kieuHoi:`hoiTron`,lanTru:`#e3ad8c`,cuaSo:`#c08a2e`,tKrud:`krudDo`},cong:{thap:3,kieu:`angkor`,canh:null},sala:{thap:0}},"sro-lon":{nguon:`anh`,co:[.12,.22],loai:[0,10,7,3],caro:1,san:`#d8d4c8`,hd:{bac:2,hb:1,hCot:5.2,cot:{kieu:`tron`,r:.3},do:{canh:`keynor`,goc:`krud`,co:1.3},kieuSo:`song`,truAp:1,lanBac:1,thang:{"+x":Q(`naga`,4.6),"-x":Q(`trơn`),"+z":Q(`trơn`),"-z":Q(`trơn`)},mai:{tang:3,doan:3,doc:1.8,ngang:0,thap:{kieu:`kim`,h:6,r:.42},hoiTi:.33}},mau:{tuong:`#dfe9e2`,tuongHoa:`gom`,tuongP:4,tuongTrong:`#efe9d8`,cot:`#d8e6e6`,cotHoa:`gom`,cotHoa2:`#3f7fa8`,cotHoaKl:0,cotVien:`#e8d9a8`,ngoi:`#a8482c`,hoaNgoi:3,diem:`#8fc0c4`,hoi:`#d3e3dd`,de:`#e6e2d2`,deHoa:`gom`,deHoa2:`#d9772c`,deSen:`#4a9ab0`,lan:`#f2f0e6`,khung:`#d9772c`,cua:`#8a3a1c`,sanCaro:0,thang:`#eae4d2`,thangHoa:`gom`,thangHoa2:`#3f7fa8`,cong:[`#d9b45a`,`#b5382a`,`#e8d9a8`,`#d98aa0`,i6],rao:[`#c2477f`,`#7a3a8a`,`#e88fae`,`#f2d24a`],raoHoa:`song`,tuongPhu:`#ecd98a`,cuaPhu:`#a5321f`,tNagaCo:`nagaLam`,cotCo:`#37a39a`,tSuTu:`da`,vay:`#37a39a`,diemVien:`#eef2ea`,ron:`#a5cccb`,rang:`#dfece6`,bo:`#d5e6e1`,bo2:`#7fb0b8`,via:`#dfece6`,coMai:`#c2dad6`,hoiVien:`#d98aa0`,hoiKl:0,kieuHoi:`hoiLa`,thap:`#e6efe9`,thapVien:`#f1f5ef`,tRong:`nagaNgoc`,tKeynor:`keynorNgoc`,tKrud:`krudTrang`,daHien:`#cfe0da`,bung:`#e6e6da`},mn:[`#e9e4d2`,`#3f7fa8`,`#7fb7c9`,`#c2477f`,`#5f9a6a`,`#d98a4a`],cong:{thap:3,kieu:`angkor`,canh:`su-tu`},rao:2,aoCo:1,hangTuong:`tien-nu`,nha2:1,sala:{thap:0,mau:{ngoi:`#a5483f`,hoaNgoi:1,rang:i6,via:i6,bo:i6,ron:`#c98f3a`,diem:`#b5452c`,diemVien:i6,coMai:`#c98f3a`,hoi:`#a5321f`,hoiVien:i6,tRong:`nagaVang`,tuong:`#e6b8a8`,cot:`#d3a23e`,cotHoa:`day`,cotHoaKl:.4,daHien:`#c98f3a`}}},mahatup:{nguon:`anh`,co:[.85,.85],loai:[8,8,11,7,10],san:`#c4bba6`,hd:{bac:2,hb:.85,lui:2.3,lanBac:1,hCot:5,cot:{kieu:`tron`,r:.25},do:{canh:`keynor-chap`,goc:`keynor-chap`,co:1.45},xaGo:1,kieuSo:`song`,thang:{"+x":Q(`trơn`,5.4),"-x":r6(`trơn`),"+z":Q(`naga`),"-z":Q(`naga`)},mai:{tang:3,doan:3,doc:1.65,ngang:0,thap:{kieu:`kim`,h:4,r:.5},hoiTi:.36}},mau:{tuong:`#efe2bd`,cot:`#f3ecd9`,cotVien:i6,ngoi:`#a8502e`,hoaNgoi:2,diem:`#a5321f`,hoi:`#7a2a18`,de:`#4f88a8`,deHoa:`day`,deHoa2:`#e2b44a`,deSen:`#3a6f92`,deSen2:i6,deVien:`#d9e2e0`,lan:`#e0bd62`,lanTru:`#4f88a8`,khung:`#b5862e`,cua:`#7d2a18`,cotTrong:`#c9962e`,cotTrongHoa:`thoi`,cotTrong2:`#f0cc6a`,tran:`#4a2018`,san:`#efeee8`,san2:`#20242a`,sanCaro:1,tuongTrong:`#dfc78f`,cong:[`#e8cf8a`,`#b5382a`,i6],rao:[`#ead9a8`,`#b5382a`,`#f0ead6`,`#d9777f`],tKeynor:`keynorXanh`,thapCot:[[`#b4c2cc`,`#d3dce0`,`#8c2f22`],[`#d9ab4e`,`#a8543c`,`#5c2a1c`],[`#e4dcc4`,`#cfa85a`,`#8c4a34`]],kieuHoi:`hoiLa`,cotHoa:`vua`},mn:[`#2f7a4a`,`#d8a032`,`#b5382a`,`#e9e4d2`,`#2a5f8e`,`#d98aa0`],cong:{thap:3,kieu:`nhon`,canh:`su-tu`},doi:1,sala:{thap:0}},"som-rong":{nguon:`anh`,co:[.45,.35],loai:[0,1,7,10,11],san:`#cfc8ba`,hd:{bac:2,hb:.95,hCot:5.6,cot:{kieu:`vuong`,r:.27},do:{canh:`krud`,goc:`krud`,co:1.35},kieuSo:`canh`,thang:{"+x":Q(`su-tu`,3),"-x":Q(`trơn`),"+z":Q(`trơn`),"-z":Q(`trơn`)},mai:{tang:3,doan:3,doc:1.6,thap:{kieu:`nhon`,h:9.5,r:1.35},hoiTi:.42,lech:.3}},mau:{tuong:`#df8f45`,cot:`#e2a04e`,cotHoa:`thoi`,cotHoa2:`#a8482e`,cotHoaKl:0,ngoi:`#b8604c`,diem:`#a8321f`,hoi:`#a5321f`,de:`#e2b886`,deSen:`#d9777f`,lan:`#eab0a6`,bup:`#e88fae`,khung:`#b5452c`,thap:`#c9b8a4`,thapVien:`#ddd0bc`,cong:[`#e6d8b4`,`#b0a898`,i6,`#d8d2c2`,i6],tSuTu:`suTuVang`,rao:[`#e8d9b4`,`#c9862e`,`#f0ead6`,`#d9777f`],kieuHoi:`hoiPhat`,tKrud:`krudVang`},cong:{thap:3,kieu:`angkor`,canh:`su-tu`},sala:{thap:1,mau:{tuong:`#c9cbc6`,cot:`#d5d7d2`,cotVien:`#e4e4de`,ngoi:`#a34f49`,de:`#bfc0ba`,deSen:`#d5d7d2`,diem:`#9a9c97`,hoi:`#8b8d88`,vang:`#dcdcd4`,kl:0,thap:`#c9cbc6`,thapVien:`#e4e4de`,khung:`#a9aba6`,cua:`#5d3d24`,tRong:`nagaTrang`,kieuHoi:`hoiLa`,hoiKl:0}},dacMau:{tuong:`#c3c6c2`,cot:`#cdd0cc`,cotVien:`#dfe1dc`,de:`#b4b7b2`,deSen:`#cdd0cc`,deVien:`#d9dbd6`,diem:`#a4a7a2`,hoi:`#9b9e99`,ngoi:`#8f928d`,vang:`#d9dad2`,kl:0,thap:`#a9aca8`,thapVien:`#c3c6c1`,khung:`#a4a7a2`,cua:`#6a4a30`,lan:`#cdd0cc`,lanTru:`#c3c6c2`,tNaga:`nagaDa`,tRong:`da`,vay:`#b9bab5`,vay2:`#cfcfc8`,bac:`#a9aba4`,coMai:`#a4a7a2`,bup:null}},"chroi-tum-chas":{nguon:`anh`,co:[.8,.55],loai:[8,8,11,0],san:`#d0c8b8`,hd:{bac:3,hb:1.15,hCot:6.4,cot:{kieu:`dai`,r:.3},do:{canh:`keynor`,goc:`krud`,co:1.45},kieuSo:`song`,lanBac:1,coNaga:1.1,thang:{"+x":r6(`naga`),"-x":r6(`naga`),"+z":Q(`naga`),"-z":Q(`naga`)},mai:{tang:3,doan:3,doc:1.7,ngang:2,rongNgang:.7,thap:{kieu:`nhon`,h:12,r:1.55},hoiTi:.42}},mau:{tuong:`#f3ece0`,cot:`#d9a23a`,cotHoa:`rongCot`,cotHoa2:`#f0cc6a`,ngoi:`#cf6a34`,diem:`#c2452a`,hoi:`#35694a`,de:`#dd7434`,deSen:`#d9477a`,deSen2:i6,deVien:`#efc070`,lan:`#3f9a66`,lanTru:`#e88a4a`,bup:`#e88fae`,khung:`#d9693a`,cua:`#7d2016`,tKeynor:`keynorXanh`,cong:[`#e88a5a`,`#d9477a`,i6],rao:[`#efc38a`,`#d9693a`,`#f0ead6`,`#e88fae`],kieuHoi:`hoiLa`,tKrud:`krudVang`},cong:{thap:3,kieu:`nhon`,canh:`naga`}},"pres-buone-pres-phek":{nguon:`anh`,co:[.75,.8],loai:[8,0,1,7,10],san:`#c9bda6`,hd:{bac:3,hb:.9,hCot:5.4,cot:{kieu:`dai`,r:.26},do:{canh:`keynor`,goc:`krud`,co:1.35},kieuSo:`song`,lanBac:1,thang:{"+x":r6(`naga`),"-x":r6(`naga`),"+z":Q(`naga`),"-z":Q(`naga`)},tuongChinh:[`bon-mat`,`phatDa`,2.7,.46],mai:{tang:3,doan:4,doc:1.6,ngang:1,thap:{kieu:`nhon`,h:9,r:1.05},hoiTi:.4,ha:.45}},mau:{tuong:`#ecd68e`,cot:`#d9a53c`,cotHoa:`vua`,cotHoa2:`#f3d27a`,ngoi:`#8c3d2a`,diem:`#cdb27a`,hoi:`#d9c78e`,de:`#ecd57e`,deSen:`#d6b95a`,lan:`#eedc98`,khung:`#c98a2c`,cua:`#8a4a1c`,thang:`#e6bb55`,cotTrong:`#c9962e`,cotTrongHoa:`thoi`,cotTrong2:`#f3d27a`,tran:`#efe6d0`,tuongTrong:`#d9b46a`,cong:[`#e0b04a`,`#b5452c`,`#f3d27a`,`#e0b04a`,`#b5452c`],congHoa:`banhXe`,rao:[`#e6bd62`,`#b5672a`,`#f0ddaa`,`#e0b04a`],thapCot:[[`#d9ab4e`,`#a8543c`,`#5c2a1c`],[`#e4dcc4`,`#cfa85a`,`#8c4a34`],[`#c2553a`,`#dcb560`,`#5c2a1c`],[`#a9bfc6`,`#d9b066`,`#5c2a1c`]],hoaNgoi:1,diemVien:`#e6dcc2`,ron:`#c9bd9f`,rang:`#ddd2ba`,via:`#ddd2ba`,bo:`#cfc4aa`,bo2:`#b5a98c`,thap:`#cfc6b0`,thapVien:`#e0d8c4`,hoiVien:`#f0e6bf`,hoiKl:0,kieuHoi:`hoiLa`,coMai:`#c9a865`,tRong:`nagaTrang`,tKrud:`krudVang`,tKeynor:`keynorVang`},cong:{thap:3,kieu:`nhon`,canh:`naga`},aoTuong:1},"hluong-basac":{nguon:`anh`,co:[.3,.4],loai:[9,8,11,7],san:`#d6cfc0`,hd:{bac:2,hb:1,hCot:5.6,cot:{kieu:`tron`,r:.28},do:{canh:`krud`,goc:`krud`,co:1.35},kieuSo:`canh`,truAp:1,thang:{"+x":r6(`trơn`),"-x":r6(`trơn`),"+z":Q(`trơn`),"-z":Q(`trơn`)},mai:{tang:3,doan:3,doc:1.55,thap:{kieu:`nhon`,h:9,r:1.4,mat:1},hoiTi:.42}},mau:{tuong:`#dda79c`,cot:`#d98f86`,cotVien:`#c9a24a`,ngoi:`#7d8890`,diem:`#2f62a0`,hoi:`#8c2a20`,de:`#d2b4a4`,deSen:`#a8506a`,lan:`#dfe8f0`,lanTru:`#7fa6c4`,ron:`#a5321f`,khung:`#a8464a`,cua:`#6b2018`,thap:`#d9c089`,cong:[i6,`#7d1f16`,`#f0cc6a`],rao:[`#e0b04a`,`#7d1f16`,`#f0ddaa`,i6],tMat:`da`,hoaNgoi:3,tKrud:`krudDo`,kieuHoi:`hoiReahu`},cong:{thap:3,kieu:`angkor`,canh:`su-tu`},sala:{thap:3,mau:{tuong:`#d9a441`,cot:`#8c2018`,cotHoa:`day`,de:`#a5321f`,ngoi:`#a5452c`,bac:`#a8382a`}},thapKieu:`mat`,mn:[`#8794a0`,`#c6ced0`,`#6d7c8a`,`#b5573a`,`#8794a0`,`#c6ced0`]},"sang-ke":{nguon:`anh`,co:[.4,.3],loai:[0,10,11,7],san:`#cdb7a4`,hd:{bac:2,hb:1.1,hCot:5.3,cot:{kieu:`tron`,r:.27},do:{canh:`keynor`,goc:`krud`,co:1.35},kieuSo:`canh`,thang:{"+x":r6(`trơn`),"-x":r6(`trơn`),"+z":Q(`naga`),"-z":0},mai:{tang:3,doan:3,doc:1.6,thap:{kieu:`nhon`,h:8,r:1.25},hoiTi:.4}},mau:{tuong:`#f4f0e6`,cot:`#d9772c`,cotHoa:`thoi`,cotHoa2:`#f0cc6a`,ngoi:`#b5533a`,hoaNgoi:2,diem:`#b5281f`,hoi:`#a5281f`,de:`#efeade`,deSen:`#c9862e`,deVien:`#f8f5ec`,lan:`#f5f1e6`,khung:`#c9862e`,cua:`#7d2016`,cong:[`#a8281f`,`#7d1a14`,`#f0c050`,`#a8281f`,`#f0c050`],rao:[`#a8281f`,i6,`#f3efe2`,i6],tKeynor:`keynorDo`,tKrud:`krudDo`,kieuHoi:`hoiReahu`},mn:[`#2f8a5a`,`#e2b13a`,`#c23a2a`,`#f3efe2`,`#2f8a5a`,`#e2b13a`],cong:{thap:3,kieu:`nhon`,canh:null},rao:1,aoTuong:1},"pitu-khosa-rangsay":{nguon:`anh`,co:[.12,0],loai:[10,3],san:`#c9c2b4`,hd:{bac:1,hb:.9,hCot:4.6,lau:2,cot:{kieu:`tron`,r:.28},do:{canh:`keynor`,goc:`krud`,co:1.1},kieuSo:`canh`,lui:.6,cuaSo:5,thang:{"+x":Q(`trơn`,4),"-x":0,"+z":0,"-z":0},mai:{tang:3,doan:3,doc:1.6,thap:{kieu:`nhon`,h:10,r:1.4,tang:7}}},mau:{tuong:`#ecdcae`,cot:`#e4c987`,cotHoa:`sen`,ngoi:`#d9772c`,bo:`#2f8a4a`,diem:`#b5672a`,hoi:`#8a3a1c`,de:`#d9cfb8`,lan:`#f5f1e6`,khung:`#b5742a`,cua:`#7a3a1c`,cong:[`#e4c987`,`#b5672a`,i6],san:`#e8ddc4`,san2:`#a5563a`,kieuHoi:`hoiPhat`},cong:{thap:1,kieu:`nhon`,canh:`su-tu`,w:3.4}},"rach-giong":{nguon:`anh`,co:[.3,.55],loai:[7,3,4,0],ruong:.3,san:`#c9bfae`,hd:{bac:3,hb:1.05,hCot:6,cot:{kieu:`dai`,r:.28},do:{canh:`krud`,goc:`krud`,co:1.4},kieuSo:`song`,lanBac:1,coNaga:1.15,sanh:1,denSan:3,dz:.64,thang:{"+x":r6(`naga`),"-x":r6(`naga`),"+z":Q(`naga`),"-z":Q(`naga`)},mai:{tang:3,doan:3,doc:1.65,ngang:1,thap:{kieu:`nhon`,h:8,r:1.15},hoiTi:.32}},mau:{tuong:`#c8532e`,cot:`#b8502c`,cotHoa:`lua`,cotHoa2:`#e6b04a`,ngoi:`#a8442a`,diem:`#a5281f`,hoi:`#a5681c`,de:`#d9843c`,deSen:`#a8281f`,deSen2:i6,lan:`#efc070`,khung:i6,cua:`#7d2016`,thap:i6,cong:[`#b04a4c`,`#8c2f34`,`#e8c0a4`],rao:[`#d98a3c`,`#a5281f`,`#f0ddaa`,`#e2b13a`],tuongPhu:`#ecd488`,hoiVien:`#f3d27a`,kieuHoi:`hoiLa`,tKrud:`krudTrang`,tKeynor:`keynorTrang`,congHoa:`lua`},cong:{thap:3,kieu:`nhon`,canh:`naga`,dang:`tran`}},"peam-buol-thmay":{nguon:`anh`,co:[.15,.3],loai:[10,3,0],san:`#d6cbb6`,hd:{bac:2,hb:.9,hCot:5.4,cot:{kieu:`tron`,r:.27},do:{canh:`keynor`,goc:`krud`,co:1.3},kieuSo:`canh`,thang:{"+x":r6(`naga`),"-x":r6(`naga`),"+z":0,"-z":0},mai:{tang:3,doan:3,doc:1.6,thap:{kieu:`nhon`,h:12,r:1.3},hoiTi:.44}},mau:{tuong:`#f6f3ec`,cot:`#f3efe4`,cotHoa:`thoi`,cotHoa2:`#e2bd62`,ngoi:`#b5402e`,diem:`#c9952e`,hoi:`#efe9da`,de:`#f2eee2`,deSen:`#e2bd62`,lan:`#f8f6ef`,khung:`#d9ac48`,cua:`#8a4a1c`,cong:[`#f3efe4`,`#e2bd62`,i6],rao:[`#f3efe4`,`#d9ac48`,`#f8f6ef`,`#e2bd62`],tuongPhu:`#f6f3ec`,khungPhu:`#d9ac48`,cuaPhu:`#a5703c`,tKeynor:`keynorTrang`,tKrud:`krudTrang`,kieuHoi:`hoiPhat`,hoiVien:`#d9ac48`},cong:{thap:3,kieu:`nhon`,canh:`naga`},sala:{mau:{ngoi:`#b5402e`}},nha2:3},"prek-chek":{nguon:`anh`,co:[.12,.3],loai:[3,0,10],ruong:.5,san:`#d2cabc`,hd:{bac:2,hb:1,hCot:5.4,cot:{kieu:`tron`,r:.26},do:{canh:`krud`,goc:`krud`,co:1.3},thang:{"+x":r6(`su-tu`),"-x":r6(`trơn`),"+z":Q(`naga`),"-z":Q(`naga`)},mai:{tang:3,doan:3,doc:1.6,thap:{kieu:`nhon`,h:8,r:1.2}}},mau:{tuong:`#ecd9a0`,cot:`#d9a23a`,ngoi:`#c06a2c`,diem:`#a5281f`,hoi:`#a5281f`,de:`#e6cf96`,deSen:`#a5281f`,cong:[`#a8281f`,`#7d1a14`,`#f0c050`,i6,`#a8281f`],rao:[`#a8281f`,`#2f7a56`,`#e2b13a`,`#e2b13a`],tSuTu:`suTuVang`,kieuHoi:`hoiReahu`,tKrud:`krudVang`},cong:{thap:5,kieu:`angkor`,canh:`su-tu`},rao:1},"kos-tung":{nguon:`anh`,co:[.2,.4],loai:[3,0,10,4],san:`#cbb7a0`,hd:{bac:2,hb:1,hCot:5.6,cot:{kieu:`tron`,r:.28},do:{canh:`keynor`,goc:`krud`,co:1.35},thang:{"+x":r6(`naga`),"-x":r6(`naga`),"+z":Q(`trơn`),"-z":Q(`trơn`)},mai:{tang:3,doan:3,doc:1.6,thap:{kieu:`nhon`,h:9,r:1.4}}},mau:{tuong:`#f0dfae`,cot:`#dba638`,ngoi:`#cf8a3a`,diem:`#b5672a`,hoi:`#a5571c`,de:`#e8d9b0`,deSen:`#c98a2c`,tuongPhu:`#8fd0c4`,cong:[`#dba638`,`#b5452c`,`#f3d27a`],kieuHoi:`hoiPhat`},cong:{thap:3,kieu:`angkor`,canh:`naga`},nha2:2},champa:{nguon:`anh`,co:[.55,.5],loai:[8,8,0,9,11],san:`#cfc6b6`,hd:{bac:1,hb:1.05,hCot:5.4,cot:{kieu:`tron`,r:.27},do:{canh:`keynor`,goc:`krud`,co:1.3},thang:{"+x":r6(`su-tu`),"-x":r6(`trơn`),"+z":Q(`trơn`),"-z":Q(`trơn`)},tranhTruoc:3,mai:{tang:3,doan:3,doc:1.6,thap:{kieu:`nhon`,h:9.5,r:1.35},hoiTi:.36}},mau:{tuong:`#f0e6cc`,cot:`#f3eee0`,cotVien:i6,cotHoa:`thoi`,cotHoa2:`#e2bd62`,ngoi:`#c9572c`,diem:`#a8321f`,hoi:`#a5321f`,de:`#f0ebdc`,deSen:`#d9ac48`,lan:`#f5f1e6`,khung:`#c98a2c`,cong:[`#e9e6dd`,`#cfccc2`,`#f8f6f0`,`#e2b13a`,`#c23a2a`],rao:[`#b2afa4`,`#8b887f`,`#c9c6ba`,`#a9a69c`],thapCot:[[`#4a4844`,`#6a665e`,`#2a2824`],[`#e9ddbc`,i6,`#8c2a20`]],kieuHoi:`hoiLa`,tKeynor:`keynorTrang`,tKrud:`krudVang`,congHoa:`day`},cong:{thap:3,kieu:`angkor`,canh:`su-tu`,dang:`tran`}},"tum-nup":{nguon:`vetinh`,co:[.5,.55],loai:[0,1,8,7],san:`#b9a890`,hd:{bac:3,hb:1,hCot:6,do:{canh:`keynor`,goc:`krud`,co:1.4},cot:{kieu:`dai`,r:.28},lanBac:1,thang:{"+x":r6(`naga`),"-x":r6(`naga`),"+z":Q(`naga`),"-z":Q(`naga`)},mai:{tang:3,doan:3,doc:1.7,thap:{kieu:`nhon`,h:11,r:1.45}}},mau:{ngoi:`#d07a3c`,tuong:`#efdcae`,cot:`#dba638`,de:`#d9c49a`,diem:`#b5382a`,hoi:`#8f2a1c`},cong:{thap:3,kieu:`nhon`,canh:`naga`}},"prek-on-dok":{nguon:`anh`,co:[.45,.6],loai:[8,0,1,7],ruong:.5,san:`#a9a294`,hd:{bac:2,hb:.75,hCot:5.2,lanBac:1,cot:{kieu:`tron`,r:.26},do:{canh:`krud`,goc:`krud`,co:1.3},thang:{"+x":r6(`su-tu`),"-x":r6(`trơn`),"+z":Q(`trơn`),"-z":Q(`trơn`)},mai:{tang:3,doan:3,doc:1.65,ngang:1,thap:{kieu:`kim`,h:4.5,r:.5},hoiTi:.3}},mau:{ngoi:`#b5653a`,tuong:`#ecd07e`,cot:`#ecdcae`,de:`#ecd9a0`,deSen:`#a5321f`,deVien:`#ecc766`,lan:`#ecc766`,cong:[`#a9d3da`,`#dc9fae`,`#e2b84a`,`#dc9fae`,`#e2b84a`],rao:[`#8fbcc8`,`#d98aa0`,`#ecdcae`,`#e88fae`],tKrud:`krudTrang`,kieuHoi:`hoiLa`,congHoa:`day`},cong:{thap:3,kieu:`angkor`,canh:`su-tu`,dang:`tran`},rao:1,sala:{thap:3,mau:{tuong:`#c2ccd0`,cot:`#b1c3cc`,cotHoa:`day`,cotHoa2:`#c9d6dc`,cotHoaKl:0,cotVien:`#c9d6dc`,vang:`#b9c9d1`,kl:0,hoi:`#d98a2c`,hoiVien:`#ecc650`,hoiKl:.4,kieuHoi:`hoiLa`,ngoi:`#d5683a`,de:`#bfcdd4`,thap:`#b9c9d1`,thapVien:`#cbd8de`,diem:`#a9bac4`,ron:`#a9bac4`,rang:`#b9c9d1`,coMai:`#b1c3cc`,tRong:`nagaXam`,lan:`#cbd8de`}}},"serey-kandal":{nguon:`anh`,co:[.25,.45],loai:[0,3,10,11],san:`#c9bba4`,hd:{bac:2,hb:.9,hCot:5,cot:{kieu:`tron`,r:.25},do:{canh:`krud`,goc:`krud`,co:1.25},mai:{tang:3,doan:3,doc:1.55,ngang:0}},mau:{ngoi:`#a8402e`,tuong:`#efdcae`,cot:`#d9a23a`,diem:`#a5281f`,hoi:`#7a2418`,de:`#dcc48e`},cong:{thap:3,kieu:`angkor`,canh:`su-tu`},sala:{thap:3,mau:{ngoi:`#c9743c`}}},"peng-som-rach":{nguon:`vetinh`,co:[.7,.85],loai:[8,1,0,11],san:`#8f8674`,mau:{ngoi:`#cf6f3c`,tuong:`#efe0b8`,cot:`#dba638`},hd:{bac:2,lanBac:1,hCot:5.2,mai:{tang:3,doan:3,ngang:1}},sala:{mau:{ngoi:`#b9b8b0`}}},"prek-ta-cuol":{nguon:`vetinh`,co:[.35,.6],loai:[0,3,10,7],san:`#c9b28e`,mau:{ngoi:`#c06a3e`,tuong:`#e9d3a0`,cot:`#cf9a3a`,diem:`#a5321f`},hd:{bac:1,hb:1.05,hCot:5.4,mai:{tang:3,doan:3,ngang:2}},cong:{thap:3,kieu:`nhon`,canh:`su-tu`}},"phono-kom-both":{nguon:`vetinh`,co:[.45,.4],loai:[1,0,11,7],san:`#c9b89c`,mau:{ngoi:`#8a5a48`,tuong:`#ecd9ae`,cot:`#cf9a3a`,de:`#cf8a56`,sanBac:`#c98a62`},hd:{bac:3,hb:.8,lanBac:1,hCot:5,mai:{tang:3,doan:3,ngang:0}}},"po-thi-thlang":{nguon:`vetinh`,co:[.35,.6],loai:[0,5,3,10],san:`#c2b49e`,mau:{ngoi:`#d9773c`,tuong:`#f2e6c8`,cot:`#dba638`},hd:{bac:1,hb:.95,hCot:5.2,mai:{tang:3,doan:2,ngang:1,thap:{kieu:`nhon`,h:7,r:1.1}}}},"tac-gong":{nguon:`vetinh`,co:[.75,.75],loai:[8,1,0,11],san:`#b8a890`,mau:{ngoi:`#b5583e`,tuong:`#efe0b8`,cot:`#dba638`,thap:`#efe6d0`,thapVien:i6},hd:{bac:2,hb:.9,hCot:5.4,mai:{tang:3,doan:3,ngang:1,thap:{kieu:`angkor`,h:7.5,r:1.25,phu:[[-4.2,0],[4.2,0]]}}}},"kos-thum":{nguon:`vetinh`,co:[.3,.7],loai:[3,4,5,0],san:`#cdbfb0`,mau:{ngoi:`#7d3a44`,tuong:`#efdcae`,cot:`#dba638`,diem:`#8c2a30`,hoi:`#6b1c22`},hd:{bac:1,hb:1,hCot:5.6,mai:{tang:3,doan:3,ngang:0}},hangChau:1,cong:{thap:3,kieu:`nhon`,canh:`naga`}},"wath-pich":{nguon:`vetinh`,co:[.12,.4],loai:[3,0,10],san:`#d2c4aa`,mau:{ngoi:`#b5a03c`,hoaNgoi:3,tuong:`#f0e6c8`,cot:`#dba638`,bo:`#b5281f`},mn:[`#4f8a4a`,`#e2c24a`,`#c2452a`,`#f0e6c8`,`#4f8a4a`,`#e2c24a`],hd:{bac:1,hb:1,hCot:5,mai:{tang:3,doan:3,ngang:1}}},"om-pu-year":{nguon:`vetinh`,co:[.15,.75],loai:[0,3,10],san:`#d6c6a6`,mau:{ngoi:`#d98a5a`,tuong:`#f3e9d2`,cot:`#e4c987`,de:`#e2b0a0`,sanBac:`#d9a898`},hd:{bac:2,hb:.85,hCot:5,mai:{tang:3,doan:3,ngang:1,thap:{kieu:`nhon`,h:7,r:1.1}}}},"phno-kanh-cho-thmay":{nguon:`vetinh`,co:[.2,.12],loai:[0,3,10],ruong:1,san:`#d6cbb4`,mau:{ngoi:`#8f8a86`,tuong:`#efe6d2`,cot:`#d9b45a`,de:`#e2ddd0`,diem:`#a5452c`},hd:{bac:2,hb:.85,hCot:5,mai:{tang:3,doan:3,ngang:0}}},"ca-nhung":{nguon:`vetinh`,co:[.45,.75],loai:[1,0,5,3],san:`#a89880`,mau:{ngoi:`#8c3a34`,tuong:`#e9d3a0`,cot:`#cf9a3a`},hd:{bac:1,hb:1,hCot:5,mai:{tang:3,doan:3,ngang:0}}},"pothi-satharam":{nguon:`vetinh`,co:[.4,.7],loai:[0,8,1,10],san:`#b5a48c`,mau:{ngoi:`#d06a3c`,tuong:`#efdcae`,cot:`#dba638`},hd:{bac:1,hb:1,hCot:5.4,mai:{tang:3,doan:3,ngang:2,rongNgang:.7}}},"dom-ompil":{nguon:`vetinh`,co:[.25,.2],loai:[10,0,3],san:`#d9b8a4`,mau:{ngoi:`#a88a4a`,tuong:`#f3ecd9`,cot:`#dba638`,de:`#f3efe4`,deSen:i6,lan:`#f8f5ec`,sanBac:`#e9e5da`},hd:{bac:2,hb:1.05,lanBac:1,hCot:5.8,mai:{tang:3,doan:3,ngang:2,thap:{kieu:`angkor`,h:7,r:1.4,phu:[[-4.6,0],[4.6,0]]}}},cong:{thap:3,kieu:`angkor`,canh:`naga`}},settodor:{nguon:`vetinh`,co:[.25,.08],loai:[0,10,3],san:`#b5a08a`,mau:{ngoi:`#7a3a34`,tuong:`#e9cf98`,cot:`#cf9a3a`},hd:{bac:1,hb:.9,hCot:4.6,mai:{tang:2,doan:3,ngang:0}},cong:{thap:1,kieu:`nhon`,canh:`su-tu`,w:3.6}},"kompong-trop":{nguon:`vetinh`,co:[.45,.6],loai:[1,0,10,8],san:`#cbb9a0`,mau:{ngoi:`#c9a56a`,tuong:`#f3ecd9`,cot:`#dba638`},hd:{bac:1,hb:1.05,hCot:5.4,mai:{tang:3,doan:3,ngang:1,thap:{kieu:`nhon`,h:8,r:1.2}}}},"day-ta-suos":{nguon:`vetinh`,co:[.25,.55],loai:[5,3,0,4],san:`#c7ab88`,mau:{ngoi:`#c9472e`,tuong:`#efdcae`,cot:`#dba638`,de:`#a8a49a`},hd:{bac:2,hb:.85,hCot:5,mai:{tang:3,doan:2,ngang:0}}},phnoroka:{nguon:`vetinh`,co:[.4,.35],loai:[9,1,0,8],san:`#d2b48e`,mau:{ngoi:`#b5533a`,tuong:`#ecd9ae`,cot:`#d9a23a`},hd:{bac:2,hb:.85,hCot:5.2,mai:{tang:3,doan:3,ngang:0}}},"pothi-khsach":{nguon:`vetinh`,co:[.3,.2],loai:[0,10,7],san:`#c9b89c`,mau:{ngoi:`#c08a42`,tuong:`#ecca7c`,cot:`#d9a23a`,de:`#dcb878`},hd:{bac:2,hb:.9,hCot:5.2,mai:{tang:3,doan:3,ngang:2,thap:{kieu:`nhon`,h:8,r:1.2}}}},"day-om-pu":{nguon:`anh`,co:[.35,.5],loai:[7,7,0,3],ruong:.7,hd:{bac:2,hb:1,hCot:5.6,cot:{kieu:`dai`,r:.28},do:{canh:`keynor`,goc:`keynor`,co:1.4},thang:{"+x":r6(`su-tu`),"-x":r6(`trơn`),"+z":Q(`naga`),"-z":Q(`naga`)},mai:{tang:3,doan:3,ngang:1,thap:{kieu:`angkor`,h:8,r:1.35,phu:[[-4.4,0],[4.4,0]]},hoiTi:.42}},mau:{tuong:`#dd8f34`,tuongHoa:`day`,cot:`#df9a3c`,cotHoa:`day`,cotHoa2:`#f6d88a`,ngoi:`#c9782c`,diem:`#c9782c`,hoi:`#b5641c`,de:`#db8d35`,deHoa:`lua`,lan:`#ecc05a`,khung:`#c9862e`,cua:`#7a3a14`,tKeynor:`keynorXanh`,tSuTu:`suTuCam`,cong:[`#e2a63e`,`#b5641c`,`#f6d88a`],rao:[`#e2a63e`,`#b5641c`,`#f0ddaa`,`#e2b13a`],kieuHoi:`hoiLa`},cong:{thap:3,kieu:`angkor`,canh:`su-tu`,dang:`tran`}},"cao-dan":{nguon:`anh`,co:[.35,.5],loai:[3,0,10],hd:{bac:1,hb:1,hCot:5,mai:{tang:3,doan:3,ngang:0}},mau:{tuong:`#e8dcc0`,ngoi:`#9a5a44`,cot:`#cfae6a`,rao:[`#b5382a`,`#2f7a56`,`#e2b13a`,`#e2b13a`],kieuHoi:`hoiTron`},rao:1},buppharam:{nguon:`anh`,co:[.45,.5],loai:[0,1,7,10],hd:{bac:1,hb:1,hCot:5,mai:{tang:3,doan:3,ngang:0}},mau:{ngoi:`#8a5238`},sala:{ngang:0,cot:`vuong`,mau:{tuong:`#5a3a26`,tuongHoa:`go`,cot:`#4a2f20`,cotHoa:`go`,cotVien:`#6a4630`,vang:`#7a5433`,kl:0,ngoi:`#7a4a34`,khung:`#4a2f20`,cua:`#3a2418`,diem:`#5a3a26`,hoi:`#4a2f20`,de:`#d99a92`,bac:`#d98a86`,tran:`#4a3020`,tRong:`go`,tKrud:`go`,coMai:`#4a2f20`,kieuHoi:`hoiLa`}}},"prek-om-pu":{nguon:`anh`,co:[.4,.45],loai:[7,8,0,11],hd:{bac:2,hb:1.05,hCot:5.2,cuaSo:5,mai:{tang:3,doan:3,ngang:1,thap:{kieu:`angkor`,h:7,r:1.3,phu:[[-4.4,0],[4.4,0]]}}},mau:{tuong:`#f0ebe0`,cot:`#efe6d2`,ngoi:`#8f5a48`,thap:`#8a857a`,thapVien:`#b0aa9c`,cong:[`#c9735a`,`#8f4a38`,`#efc38a`],tKeynor:`hong`,tKrud:`krudTrang`,kieuHoi:`hoiLa`},cong:{thap:3,kieu:`nhon`,canh:null}}},o6=[{tuong:`#efdcae`,cot:`#dba638`,ngoi:`#b5562f`},{tuong:`#f3ece0`,cot:`#e4c987`,ngoi:`#c9572c`,de:`#e6decb`},{tuong:`#ecca7c`,cot:`#d9a23a`,ngoi:`#96432a`,de:`#dba84a`},{tuong:`#e6b59a`,cot:`#d98f76`,ngoi:`#a5502e`,de:`#d9b896`},{tuong:`#f0e6cc`,cot:`#dba638`,ngoi:`#a8502e`,hoaNgoi:2},{tuong:`#e9d3a0`,cot:`#cf9a3a`,ngoi:`#b5653a`,hoaNgoi:3}],s6=[[`#2f7a4a`,i6,`#b5382a`,`#e9e4d2`,`#2a5f8e`,`#d98aa0`],[`#a5452c`,i6,`#2f7a4a`,`#e9e4d2`,`#2a5f8e`,`#d98aa0`]],c6=[[`#d9a441`,`#a5321f`,`#f0cc6a`],[`#b5382a`,`#7d1a14`,`#f0c050`],[`#e8d9b4`,`#c9862e`,i6],[`#d98a6a`,`#a5452c`,`#f0cc6a`]],l6=e=>{let t=7;for(let n of e)t=Math.imul(t,31)+n.charCodeAt(0)|0;return t>>>0};function u6(e){let t=a6[e]??{},n=L(l6(e)),r=n()*o6.length|0,i=n(),a=[`naga`,`su-tu`,`chan`,`naga`][n()*4|0],o={bac:1+(n()*2.4|0),hb:.9+n()*.15,hCot:5+n()*.7,cot:{kieu:[`tron`,`tron`,`dai`,`vuong`][n()*4|0],r:.26},do:{canh:n()<.5?`krud`:`keynor`,goc:`krud`,co:1.32},kieuSo:n()<.5?`song`:`canh`,thang:{"+x":r6(a),"-x":r6(`trơn`),"+z":Q(n()<.5?`naga`:`trơn`),"-z":Q(`trơn`)},mai:{tang:3,doan:3,doc:1.55+n()*.15,ngang:n()*2.4|0,thap:i<.55?{kieu:`nhon`,h:7+n()*3,r:1.2}:i<.75?{kieu:`kim`,h:4.5,r:.5}:{kieu:`khong`}}},s=t.hd??{},c=t.mau?.ngoi&&!t.mau.hoaNgoi?{hoaNgoi:1}:0,l={kieuHoi:[`hocheang`,`hoiTron`,`hoiReahu`,`hoiPhat`,`hoiLa`][n()*5|0],tKrud:[`krudVang`,`krudVang`,`krudDo`,`krudTrang`][n()*4|0],tKeynor:[`keynorVang`,`keynorXanh`,`keynorTrang`,`keynor`][n()*4|0],tChan:n()<.4?`chanVang`:n()<.5?`chanXanh`:`chan`},u=n()<.4?`tran`:`thap`;return t.nguon!==`anh`&&(o.tranhTruoc=[7,3,4,0][n()*4|0]),{nguon:`mau`,co:[.42,.5],loai:[0,1,3,7,10],san:`#c9bba4`,ruong:t.nguon?0:.5,...t,hd:{...o,...s,mai:{...o.mai,...t.nguon&&t.nguon!==`vetinh`?{thap:{kieu:`khong`}}:{},...s.mai}},mau:{...o6[r],cong:c6[n()*c6.length|0],...l,...c,...t.mau},mn:t.mn??s6[r%2],cong:{dang:t.nguon===`anh`?`thap`:u,thap:n()<.75?3:1,kieu:n()<.5?`angkor`:`nhon`,canh:[`naga`,`su-tu`,null][n()*3|0],...t.cong},sala:{thap:0,...t.sala}}}function d6(e){let t=L(l6(e)^77),n=(e,n)=>+(e+(n-e)*t()).toFixed(1),r=t()<.5?-1:1,i=+(t()*.24-.12).toFixed(3),a=n(25,30),o=+(a*.6).toFixed(1),s=46*r,c=[];for(let e=0;e<26;e++){let i=-150+e*12+n(-2,2);t()<.3||(c.push([i,+(s+26*r+n(-2,2)).toFixed(1),n(6,9),n(11,17),n(1.5,1.65)]),t()<.4&&c.push([i+n(-3,3),+(s+50*r+n(-6,6)).toFixed(1),n(6,9),n(8,14),n(1.4,1.7)]))}return{cd:[20,n(-6,2),a,o,i],nha:[[`s`,-20,n(-9,-2),n(22,28),n(14,17),i+Math.PI/2],[`k`,-46,n(-26,-18),n(18,26),n(8,10),Math.PI/2+i],[`k`,-46,n(8,16),n(18,24),n(8,10),Math.PI/2+i],[`k`,n(-8,4),-30*r,n(18,26),n(7,9),i],[`p`,2,24*r,8,8,0]],tc:[[38,22*r],[46,22*r],[30,24*r],[48,14*r]],cong:[0,s,r>0?Math.PI/2:-Math.PI/2],san:[[0,6*r,12,74,0],[-2,0,30,34,0],[18,16*r,40,8,0]],kv:[-58,-44,58,46].map((e,t)=>t===1&&r<0?-46:e),co:[0,12*r],ho:t()<.5?[[-12,32*r,14,11,0]]:void 0,lg:c,duong:[[6,[-240,s+12*r,240,s+12*r]]],nuoc:t()<.6?[[9,[-240,-70*r,-60,-66*r,80,-72*r,240,-64*r]]]:[]}}var{PI:f6,cos:p6,sin:$,hypot:m6,atan2:h6,max:g6,min:_6,abs:eb,round:tb}=Math,nb,rb,ib=()=>rb??=fetch(`data/chua.json`).then(e=>e.json()).then(e=>nb=e).catch(e=>{throw rb=null,e}),ab=e=>!!nb?.[e],ob=e=>nb?.[e],sb={};function cb(){if(sb.co)return sb;let e=sn(256,5,5,91,.55),t=sn(256,24,3,17,.55),n=sn(256,90,1,5,.5),r=new Uint8Array(262144);for(let i=0;i<65536;i++)r[i*4]=e[i]*255,r[i*4+1]=t[i]*255,r[i*4+2]=n[i]*255,r[i*4+3]=255;let i=sb.n=new g(r,256,256);i.wrapS=i.wrapT=hi,i.minFilter=pe,i.magFilter=fi,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0;let[a,o]=rn(512,512),s=L(8);o.fillStyle=`#56652f`,o.fillRect(0,0,512,512);for(let e=0;e<9e3;e++){let e=s()*512,t=s()*512,n=7+s()*13,r=s()*6.3,i=s();o.strokeStyle=`rgb(${66+i*74|0},${84+i*62|0},${34+i*30|0})`,o.lineWidth=1+s()*1.5;for(let i of e<22?[0,512]:e>490?[0,-512]:[0])for(let a of t<22?[0,512]:t>490?[0,-512]:[0])o.beginPath(),o.moveTo(e+i,t+a),o.lineTo(e+i+p6(r)*n,t+a+$(r)*n),o.stroke()}for(let e=0;e<260;e++)o.fillStyle=`rgba(${150+s()*40|0},${120+s()*30|0},${64+s()*20|0},.8)`,o.beginPath(),o.ellipse(s()*512,s()*512,4,2,s()*6,0,7),o.fill();return sb.co=ur(a,{aniso:8}),sb}var lb,ub=()=>{if(lb)return lb;let e=2048,[t,n]=rn(e,256),r=L(77),i=(t,i,a,o,s)=>{for(let c=0;c<o;c++){let o=r()*6.3,c=Math.sqrt(r())*a,l=.75+r()*.5-$(o)*.22;n.fillStyle=`rgb(${s[0]*l|0},${s[1]*l|0},${s[2]*l|0})`,n.beginPath(),n.ellipse(((t+p6(o)*c)%e+e)%e,i+$(o)*c*.8,2+r()*4,1.5+r()*2.5,r()*3,0,7),n.fill()}};for(let t=0;t<150;t++){let a=r()*e,o=26+r()*46,s=r(),c=232-o*(.6+r()*.9);if(t%6==0){n.strokeStyle=`#5d5138`,n.lineWidth=4;let e=40+r()*70;n.beginPath(),n.moveTo(a,256),n.quadraticCurveTo(a+8,153.6,a+5,e),n.stroke();for(let t=0;t<15;t++){let i=-f6*(t/14)+(r()-.5)*.2,o=34+r()*14;n.strokeStyle=`rgb(${70+r()*30|0},${92+r()*28|0},44)`,n.lineWidth=5,n.beginPath(),n.moveTo(a+5,e),n.quadraticCurveTo(a+5+p6(i)*o*.6,e+$(i)*o*.95-5,a+5+p6(i)*o*.86,e+$(i)*o*.7+15),n.stroke()}}else{let e=[62+s*34,82+s*30,38+s*14];for(let t=248;t>c+o*.5;t-=o*.55)i(a+(r()-.5)*o*.5,t,o*(.95+r()*.3),o*22,e.map(e=>e*.78));i(a,c,o,o*26,e);for(let t=0;t<3;t++)i(a+(r()-.5)*o*1.7,c+r()*o*.5,o*.5,o*9,e)}}for(let t=0;t<e;t+=12)i(t,230,40,300,[54+r()*14,71+r()*14,35]);return lb=ur(t,{aniso:4}),lb.wrapT=ae,lb},db=480;function fb(e,t,n,i,a,o){let s=a||o?1024:2048,c=s/db,l=(e.kv[0]+e.kv[2])/2-db/2,u=(e.kv[1]+e.kv[3])/2-db/2,d=e=>(e-l)*c,f=e=>(e-u)*c,[m,g]=rn(s,s),v=g,y=c;g.fillStyle=`#000`,g.fillRect(0,0,s,s),g.lineCap=`round`,g.lineJoin=`round`,g.globalCompositeOperation=`lighter`;let b=512/db,[x,S]=rn(512,512);S.fillStyle=`#000`,S.fillRect(0,0,512,512),S.lineCap=`round`,S.lineJoin=`round`,S.globalCompositeOperation=`lighter`;let C=(e,t,n,r=v,i=y)=>{r.strokeStyle=n,r.lineWidth=t*i,r.beginPath();for(let t=0;t<e.length;t+=2)r[t?`lineTo`:`moveTo`]((e[t]-l)*i,(e[t+1]-u)*i);r.stroke()},w=([e,t,n,r,i],a,o=0,s=v,c=y)=>{s.save(),s.translate((e-l)*c,(t-u)*c),s.rotate(i),s.fillStyle=a,s.fillRect((-n/2-o)*c,(-r/2-o)*c,(n+2*o)*c,(r+2*o)*c),s.restore()},T=(e,t,n)=>C(e,t,n,S,b),E=(e,t,n)=>w(e,t,n,S,b);for(let[t,n]of e.duong)t<3?T(n,t+.9,`rgb(0,170,0)`):T(n,t+2.6,`rgb(0,120,0)`);for(let[t,n]of e.nuoc)t===`p`?T([...n,n[0],n[1]],7,`rgb(0,200,0)`):T(n,t+6,`rgb(0,200,0)`);for(let t of e.lg)E(t,`rgb(0,150,0)`,2.2);for(let[t,...n]of e.nha)E(n,`rgb(0,120,0)`,2.4);for(let[t,n]of e.tc)S.fillStyle=`rgb(0,130,0)`,S.beginPath(),S.arc((t-l)*b,(n-u)*b,4*b,0,7),S.fill();g.imageSmoothingQuality=`high`,g.drawImage(x,0,0,s,s);for(let[t,n]of e.duong)t>=3&&C(n,t,`rgb(0,0,255)`);for(let t of e.san)w(t,`rgb(255,0,0)`);w(e.cd,`rgb(255,0,0)`,t.hd.bac*1.2+6.5);let D=e.cong,O=p6(D[2]),k=$(D[2]),A=e.san[0]??e.cd,j=1e9;for(let t of e.san){let e=m6(t[0]-D[0],t[1]-D[1])-_6(t[2],t[3])/2;e<j&&(j=e,A=t)}j>2&&C([D[0],D[1],A[0],A[1]],4.6,`rgb(255,0,0)`);let M=null,N=60;for(let[t,n]of e.duong)if(t>=3)for(let e=2;e<n.length;e+=2)for(let t=0;t<=1;t+=.05){let r=G(n[e-2],n[e],t),i=G(n[e-1],n[e+1],t),a=m6(r-D[0]-O*6,i-D[1]-k*6);a<N&&(N=a,M=[r,i])}C([D[0],D[1],D[0]+O*9,D[1]+k*9,...M??[D[0]+O*40,D[1]+k*40]],5,`rgb(255,0,0)`),g.globalCompositeOperation=`source-over`;let P=g.getImageData(0,0,s,s).data,ee=(e,t)=>{let n=(_6(s-1,g6(0,f(t)|0))*s+_6(s-1,g6(0,d(e)|0)))*4;return[P[n],P[n+1],P[n+2]]},te=ur(m,{srgb:!1,rep:!1,aniso:4}),ne=cb(),re=new h({roughness:1,transparent:!!a}),ie={uMo:{value:+!!a},uS:{value:te},uG:{value:ne.co},uN:{value:ne.n},uO:{value:new si(l,u)},uSan:{value:new p(t.san)},uKv:{value:new gt(...e.kv)},uRu:{value:t.ruong??0},uCaro:{value:+!!t.caro}};re.customProgramCacheKey=()=>`dat`,re.onBeforeCompile=e=>{Object.assign(e.uniforms,ie,{uA:{value:i.hoaVan}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=position.xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
    uniform mediump sampler2DArray uA;uniform sampler2D uS,uG,uN;uniform vec2 uO;uniform vec3 uSan;uniform vec4 uKv;uniform float uRu,uCaro,uMo;varying vec2 vW;float nhamD=1.;`).replace(`#include <map_fragment>`,`{vec2 nM=texture2D(uN,vW*.047).gb-.5,nM2=texture2D(uN,vW*.17+.4).gb-.5;vec2 s=(vW+nM*2.6+nM2*1.1-uO)/${db}.;vec2 tr=step(0.,s)*step(s,vec2(1.));vec3 sp=texture2D(uS,vec2(s.x,1.-s.y)).rgb*tr.x*tr.y;float n1=texture2D(uN,vW*.0083).r,n2=texture2D(uN,vW*.043+.3).g,n3=texture2D(uN,vW*.31).b,n4=texture2D(uN,vW*.19).g;
    vec3 co=texture2D(uG,vW*.41).rgb*mix(vec3(.72,.86,.7),vec3(1.45,1.3,1.05),smoothstep(.3,.7,n1*.6+n2*.4));vec3 dat=vec3(.33,.235,.15)*(.62+.5*n3+.35*n4);
    float ng=min(min(vW.x-uKv.x,uKv.z-vW.x),min(vW.y-uKv.y,uKv.w-vW.y));float ru=uRu*smoothstep(8.,14.,-ng)*(1.-sp.g);if(ru>.01){vec2 f=vec2(vW.x*.94+vW.y*.34,vW.y*.94-vW.x*.34)/vec2(58.,24.);vec2 id=floor(f),e=abs(fract(f)-.5)*2.;float h=fract(sin(dot(id,vec2(12.98,78.2)))*43758.5);vec3 lua=mix(vec3(.16,.26,.05),vec3(.42,.36,.12),h*h)*(.7+.6*n3)*(.85+.3*n2);float bo=max(smoothstep(.955,.985,e.x),smoothstep(.9,.955,e.y));co=mix(co,mix(lua,co*.8,bo),step(1.-ru,h*.35+.65*n1+.18));}
    float d=smoothstep(.5,.72,n2*.55+n4*.45+sp.g*.62-.04);vec3 k=mix(co,dat,d);
    float y=smoothstep(.38,.62,sp.r+(n4-.5)*.12);vec4 g=texture(uA,vec3(vW*.62,${ei.gachSan}.));vec3 v=uSan*(g.r*1.05)*(.74+.32*n2+.16*n3);if(uCaro>.5){vec2 q=floor(vW*.5);float a=mod(q.x+q.y,2.);v=mix(v,vec3(.05,.055,.06)*(.7+.7*n3),a*.92);}{vec2 mj=abs(fract(vW/3.2)-.5)*3.2,fj=fwidth(vW);float jo=1.-smoothstep(.0,1.,(1.6-max(mj.x,mj.y))/(.028+max(fj.x,fj.y)));v*=1.-.34*jo*(1.-smoothstep(.12,.6,max(fj.x,fj.y)));}v*=1.-.3*smoothstep(.5,.78,n1*.5+n2*.35+n4*.25);v=mix(v,dat*.9,smoothstep(.6,.8,n2)*.3);float mepS=smoothstep(.95,.5,sp.r+(n4-.5)*.3);v=mix(v,mix(dat*.85,vec3(.17,.2,.09),n3*.6),mepS*.6);k=mix(k,v,y);
    float r=smoothstep(.4,.6,sp.b)*(1.-y);k=mix(k,vec3(.155,.15,.145)*(.75+.4*n3+.22*n2),r);diffuseColor.rgb=k;if(uMo>.5)diffuseColor.a=1.-smoothstep(.26,.35,length(s-.5));nhamD=mix(1.,.82,y);}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=nhamD;`)};let F=new r(new _(a?db*.72:3200,a?db*.72:3200,1,1).rotateX(-f6/2).translate(l+db/2,0,u+db/2),n.va(re));return F.receiveShadow=!0,F.userData.ts=te,F.name=`dat`,{mesh:F,doc:ee,ts:te}}function pb(e,t,n,r,i){let a=cb().n,o=new h({color:5854266,roughness:.09,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return o.customProgramCacheKey=()=>`nuocchua`,o.onBeforeCompile=e=>{Object.assign(e.uniforms,{uT:t,uMo:{value:+!!i},uN:{value:a},uS:{value:n},uO:{value:r}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=position.xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uN,uS;uniform float uT,uMo;uniform vec2 uO;varying vec2 vW;`).replace(`#include <map_fragment>`,`{vec2 s=(vW-uO)/${db}.;if(uMo>.5&&uO.x<9e3&&length(s-.5)>.31)discard;vec3 sp=texture2D(uS,vec2(s.x,1.-s.y)).rgb*step(0.,s.x)*step(s.x,1.)*step(0.,s.y)*step(s.y,1.);if(uO.x<9e3&&(sp.r>.45||sp.b>.6))discard;}`).replace(`#include <normal_fragment_maps>`,`{vec2 a=texture2D(uN,vW*.11+uT*vec2(.012,.007)).gb-.5,b=texture2D(uN,vW*.23-uT*vec2(.009,.015)).gb-.5;normal=normalize(normal+(viewMatrix*vec4((a.x+b.x)*.16,0.,(a.y+b.y)*.16,0.)).xyz);}`)},e.va(o)}function mb(e,t){let n=[],r=[],i=(e,t)=>(n.push(e[0],t,e[1]),n.length/3-1);for(let[t,a]of e.nuoc){let e=[];for(let t=0;t<a.length;t+=2)e.push([a[t],a[t+1]]);if(t===`p`){let t=e.map(e=>new si(e[0],e[1]));t[0].equals(t.at(-1))&&t.pop();let a=n.length/3;t.forEach(e=>i([e.x,e.y],.07));for(let e of le.triangulateShape(t,[])){let[n,i,o]=e.map(e=>t[e]);(i.x-n.x)*(o.y-n.y)-(i.y-n.y)*(o.x-n.x)<0?r.push(a+e[0],a+e[1],a+e[2]):r.push(a+e[0],a+e[2],a+e[1])}}else{let n;e.forEach((a,o)=>{let s=e[g6(0,o-1)],c=e[_6(e.length-1,o+1)],l=m6(c[0]-s[0],c[1]-s[1])||1,u=-(c[1]-s[1])/l*t*.4,d=(c[0]-s[0])/l*t*.4,f=i([a[0]+u,a[1]+d],.07),p=i([a[0]-u,a[1]-d],.07);n&&r.push(n[0],f,n[1],n[1],f,p),n=[f,p]})}}let a=(e,t)=>{let n=new re;return n.setAttribute(`position`,new ri(e,3)),n.setAttribute(`normal`,new ri(new Float32Array(e.length).map((e,t)=>+(t%3==1)),3)),n.setIndex(t),n},o=r.length?a(n,r):null;n.length=0;let s=[];for(let e of t){let t=new K,r=n.length/3;for(let[r,i]of[[-1,1],[1,1],[1,-1],[-1,-1]])t.set(r*e.a,.15,i*e.b).applyMatrix4(e.m),n.push(t.x,t.y,t.z);s.push(r,r+1,r+2,r,r+2,r+3)}return[o,s.length?a(n,s):null]}function hb(e,t,n){let r=e.k,i=e.bm;for(let[e,a,o,s,c]of t){let t=o,l=s,u=-c;l>t&&([t,l]=[l,t],u+=f6/2);let d=n(),f=3.1*(n()<.16?2:1)+n()*.6,p=i.tuongLang[n()*i.tuongLang.length|0],m=d<.74?i.tonLang[n()*i.tonLang.length|0]:i.ngoiLang,h=l*.5*(d<.74?.34:.62),g=t/2,_=l/2;r.o(e,0,a,u,e=>{e.chay(0,0,0,g-.3,_-.4,[[0,0],[0,f]],p);let n=f-.15;e.q([-g,n,_],[g,n,_],[g,n+h,0],[-g,n+h,0],m),e.q([g,n,-_],[-g,n,-_],[-g,n+h,0],[g,n+h,0],m);for(let t of[-1,1])e.t3(...t>0?[[g-.3,n,_],[g-.3,n,-_],[g-.3,n+h,0]]:[[-g+.3,n,-_],[-g+.3,n,_],[-g+.3,n+h,0]],p);for(let n of[-1,1])if(e.o(n*(g-.28),0,0,n*f6/2,e=>{e.q([-1,.1,0],[1,.1,0],[1,2.3,0],[-1,2.3,0],i.cuaLang,[0,0,2,1])}),t>9)for(let r of[-.3,.3])e.o(r*t,1,n*(_-.38),n>0?0:f6,e=>e.q([-.6,0,0],[.6,0,0],[.6,1.2,0],[-.6,1.2,0],i.soPhu,[0,0,1,1]))})}}var gb=(e,t,n)=>{let r=-e;return $(r)*t+p6(r)*n<0&&(r+=f6),r},_b=(e,t,[n,r,i,a,o],s=0)=>{let c=p6(o),l=$(o),u=(e-n)*c+(t-r)*l,d=-(e-n)*l+(t-r)*c;return eb(u)<i/2+s&&eb(d)<a/2+s};function e8(e,t,n,r,i){let a=new h({color:2759959,roughness:.8,side:2}),o=new ln([[0,0],[.03,-.02],[.075,-.1],[.085,-.2],[.06,-.3],[.035,-.34],[.04,-.38],[.02,-.42],[0,-.43]].map(e=>new si(...e)),7),s=new ir(o,a,_6(420,n.length*14)),c=new H,l=new C,u=new dt,d=new K,f=new K,p=0;for(let e of n)for(let t=0;t<14&&p<s.instanceMatrix.count;t++){let t=r()*6.3,n=(1.4+r()*2.6)*e[4];d.set(e[0]+p6(t)*n,(10+r()*9)*e[4],e[2]+$(t)*n),u.set((r()-.5)*.3,r()*6,(r()-.5)*.3);let i=.9+r()*.5;s.setMatrixAt(p++,c.compose(d,l.setFromEuler(u),f.set(i,i,i)))}s.count=p,s.userData.khongNuong=1,s.frustumCulled=!1,t.add(s),(e.rieng??=[]).push(o);let m=new re;m.setAttribute(`position`,new ri([0,0,.22,0,0,-.2,.34,.16,.12,.34,.16,-.16,.72,.05,-.1,0,0,.22,0,0,-.2,-.34,.16,.12,-.34,.16,-.16,-.72,.05,-.1],3)),m.setIndex([0,1,2,1,3,2,2,3,4,5,7,6,6,7,8,7,9,8]),m.computeVertexNormals();let g=new ir(m,a,16),_=Array.from({length:16},()=>({R:14+r()*34,y:21+r()*9,w:(.1+r()*.1)*(r()<.5?-1:1),p:r()*6.3,f:9+r()*4,x:(r()-.5)*40,z:(r()-.5)*40}));g.frustumCulled=!1,g.userData.khongNuong=1,t.add(g),e.rieng.push(m),e.hoat=e=>{_.forEach((t,n)=>{let r=t.p+e*t.w;d.set(i[0]+t.x+p6(r)*t.R,t.y+$(e*.7+t.p)*1.4,i[1]+t.z+$(r)*t.R),u.set(0,-r+(t.w>0?0:f6),t.w*2),g.setMatrixAt(n,c.compose(d,l.setFromEuler(u),f.set(1,.2+$(e*t.f+t.p)*1.9,1)))}),g.instanceMatrix.needsUpdate=!0},e.hoat(0)}async function t8(e,t={}){let n=[performance.now()],i=e=>{let t=performance.now();n.push([e,Math.round(t-n[0])])},{R:a,net:o=1,map:s=!1,time:c={value:0},dens:l=1,ha:u=0,doi:d=null,nhip:f=async()=>{},S:p=512,aniso:m=8,bao:g=()=>{}}=t,y=hr(p,m,e=>g(.1+e*.5));await Promise.all([t2??=Promise.all([fetch(`data/tuong.json`).then(e=>e.json()),fetch(`data/tuong.bin`).then(e=>e.arrayBuffer())]).then(([e,t])=>{e2={j:e,b:t}}).catch(e=>{throw t2=null,e}),ib(),y]);let b=await y;g(.62),i(`hoa văn`);let x=!!nb[e.id],S=structuredClone(nb[e.id]??d6(e.id)),w=u6(e.id),T=L([...e.id].reduce((e,t)=>e*31+t.charCodeAt(0)|0,7)>>>0),E=new tn,D=new p2;E.name=`chua-`+e.id;let O={k:new _y(o),t:new l2,net:o,p:w.hd,san:[],vat:[],tranh:[],den:[],lua:[],bien:[],co:[],nuoc:[],dac:[],trong:!s},k={id:e.id,that:x,nguon:w.nguon,g:E,as:D,X:O,diem:[],trongNha:[]};t.trong&&(S.nha=S.nha.filter(([,e,n,r,i,a])=>{for(let o of[-.5,0,.5])for(let s of[-.5,0,.5])if(t.trong(e+o*r*p6(a)-s*i*$(a),n+o*r*$(a)+s*i*p6(a)))return!1;return!0})),O.bm=d2({...w.mau,sanCaro:w.mau.sanCaro});let A=(e,t)=>{let n=O.bm;e&&(O.bm=d2({...w.mau,...e}));let r=t();return O.bm=n,r},j=S.san[0]??[(S.kv[0]+S.kv[2])/2,(S.kv[1]+S.kv[3])/2],M=O.k;{let[e,t,n]=S.cong;S.lg=S.lg.filter(r=>{for(let i=0;i<=17;i+=2.5)for(let a of[-6,0,6])if(_b(e+p6(n)*i-$(n)*a,t+$(n)*i+p6(n)*a,r,1))return!1;return!S.nha.some(e=>m6(e[1]-r[0],e[2]-r[1])<4)&&!_b(S.cd[0],S.cd[1],r)})}let N=-S.cd[4];p6(N)<0&&(N+=f6);let P=[S.cd[2],S.cd[3]],ee=(e,t=0)=>[S.cd[0]+p6(N)*(P[0]/2+e)+$(N)*t,S.cd[1]-$(N)*(P[0]/2+e)+p6(N)*t],te=(e,t,n)=>[...S.duong.filter(e=>e[0]>=3),...S.nuoc.filter(e=>e[0]!==`p`)].some(([r,i])=>{for(let a=2;a<i.length;a+=2){let o=i[a-2],s=i[a-1],c=i[a]-o,l=i[a+1]-s,u=U(((e-o)*c+(t-s)*l)/(c*c+l*l||1));if(m6(e-o-c*u,t-s-l*u)<r/2+n)return!0}return!1});{let e=[...S.kv];for(let e=5;e<=19;e++){let t=[-1,0,1].map(t=>ee(e,t*P[1]*.4));if(e>9&&t.some(([e,t])=>te(e,t,1.2)||S.lg.some(n=>_b(e,t,n,1))))break;for(let[e,n]of t)S.kv[0]=_6(S.kv[0],e),S.kv[1]=_6(S.kv[1],n),S.kv[2]=g6(S.kv[2],e),S.kv[3]=g6(S.kv[3],n)}for(let t=0;t<4;t++)S.kv[t]!==e[t]&&eb(S.cong[t&1]-e[t])<5&&(S.cong[t&1]+=S.kv[t]-e[t]);let[t,n,r,i]=S.kv;S.lg=S.lg.filter(e=>!(e[0]>t-1&&e[0]<r+1&&e[1]>n-1&&e[1]<i+1&&ee(5).concat(ee(16)).length&&[5,8,11,14,17].some(t=>[-.4,0,.4].some(n=>_b(...ee(t,n*P[1]),e,1)))))}w.hd.L=P[0],w.hd.W=P[1],M.o(S.cd[0],0,S.cd[1],N,()=>{k.H=ga(O,w.hd),k.H.bacR=(w.hd.bac-1)*1.2,k.H.ngoai=q(O,P[0]/2+k.H.run+11,0,5.5),k.H.goc=q(O,P[0]/2+13,0,P[1]/2+13),k.H.chan=q(O,P[0]/2+k.H.run+1.6,0,w.hd.thang[`+x`]?.[0]===`doi`?k.H.dz:0),k.H.hien=q(O,P[0]/2+k.H.bacR+4.2,0,P[1]*.5+1.5),k.H.cot=q(O,k.H.cx,k.H.H0+w.hd.hCot-.9,k.H.cz),k.H.vao=q(O,k.H.cx-1,k.H.H0,k.H.dz),k.H.trong=q(O,k.H.wx*.15,k.H.H0,0),k.H.xemTranh=q(O,k.H.xg,k.H.H0,k.H.wz*.2),k.H.tuongTranh=q(O,k.H.xg,k.H.H0+4.2,-k.H.wz),k.H.mai=q(O,0,k.H.noc-3,0),k.H.tam=[S.cd[0],S.cd[1]];let e=w.hd.thang[`+x`];s||n6(O,P[0]/2+k.H.run+1.2,(e?.[0]===`doi`?k.H.dz:0)+(e?.[2]??2.2)/2+1.7,f6/2,8)}),k.trongNha.push({x:S.cd[0],z:S.cd[1],q:N,hx:k.H.wx,hz:k.H.wz,k:1,kin:1},{x:S.cd[0],z:S.cd[1],q:N,hx:k.H.cx,hz:k.H.cz,k:.4}),await f();let ne=null,ie=0,F=(e,t,n)=>{let r=j[0],i=j[1],a=1e9;for(let n of S.san){let o=m6(n[0]-e,n[1]-t);o<a&&(a=o,r=n[0],i=n[1])}return gb(n,r-e,i-t)};for(let[e,t,n,r,i,a]of S.nha){let o=r,s=i,c=a;s>o&&([o,s]=[s,o],c+=f6/2),M.o(t,0,n,F(t,n,c),()=>{if(e===`s`){let e=A(w.sala.mau,()=>o3(O,o,s,w.sala));ne||(ne=e,k.trongNha.push({x:t,z:n,q:F(t,n,c),hx:o/2-1.6,hz:s/2-2,k:.6}))}else e===`p`?(c3(O,o,s,{tuong:ie++===0?`phat-naga`:ie===2?`trong`:`phat-ngoi`}),ie===1&&(k.choi=q(O,0,1.6,0),k.choiT=_6(o,s)/2>5.4?q(O,0,.55,4.7):q(O,0,0,_6(o,s)/2+2.2))):e===`t`?s3(O,o,s,{kieu:`ton`}):s3(O,o,s,{tang:e===`h`?w.nha2??2:w.nha2===3&&o>24?3:1,don:o*s>260?0:1})})}await f();let ae=S.tc.map(([e,t],n)=>{let r=9;return S.tc.forEach(([i,a],o)=>{n!==o&&(r=_6(r,m6(i-e,a-t)))}),r});S.tc.forEach(([t,n],r)=>M.o(t,0,n,-(S.cd[4]||0),()=>u3(O,U(ae[r]*1.5,5,9.5)*(.85+T()*.3),{i:r+(e.id.length&1),kieu:w.thapKieu&&r%2==0?w.thapKieu:[`nhon`,`chuong`,`nhon`,`angkor`][r%4]})));for(let[e,t,n,r,i,a]of S.dac??[])A(w.dacMau,()=>{let i=e===`phat-nam`?-a+($(-a)*(j[0]-t)+p6(-a)*(j[1]-n)<0?f6:0):e===`phat-dung`?h6(j[0]-t,j[1]-n):-a;M.o(t,0,n,i,()=>{e===`phat-nam`?e6(O,r):e===`bao-thap`?t6(O,25):(_3(O,17,`phatSon`),O.dac.push({ten:`phat-dung`,p:q(O,0,9,0),t:q(O,2,0,24)}))})});(S.ho??[]).forEach(([e,t,n,r,i],a)=>M.o(e,0,t,-i,()=>{let e=!a&&(w.aoTuong||n*r>130&&!w.aoCo);n>24||(g3(O,n,r,{giua:e}),e&&(k.ao=q(O,0,2.2,0),k.aoT=q(O,0,0,r/2+4)))}));let oe=(e,t,n)=>![S.cd,...S.nha.map(e=>e.slice(1)),...(S.dac??[]).map(e=>e.slice(1)),...S.ho??[]].some((r,i)=>_b(e,t,r,n+(i?0:k.H.run)))&&!S.tc.some(r=>m6(r[0]-e,r[1]-t)<n+2.4)&&m6(S.cong[0]-e,S.cong[1]-t)>n+5,I=S.co;if(w.aoCo&&S.ho&&(I=[S.ho[0][0],S.ho[0][1]]),!I)for(let e=0;e<90&&!I;e++){let t=S.san[e%g6(1,S.san.length)]??j,n=t[0]+(T()-.5)*t[2]*.7,r=t[1]+(T()-.5)*t[3]*.7;n>S.kv[0]+5&&n<S.kv[2]-5&&r>S.kv[1]+5&&r<S.kv[3]-5&&oe(n,r,4)&&(I=[n,r])}I&&M.o(I[0],0,I[1],0,()=>{m3(O,12.5),k.co=q(O,0,5.5,0),k.coT=q(O,5.5,0,6.5)});let se=(e,t)=>{let n=e-S.cd[0],r=t-S.cd[1],i=n*p6(N)-r*$(N),a=n*$(N)+r*p6(N);return i>0&&i<P[0]/2+21&&eb(a)<P[1]*.7};if(d&&!s){let e=null,t=1e9;for(let n=0;n<1600;n++){let n=G(S.kv[0]+6,S.kv[2]-6,T()),r=G(S.kv[1]+6,S.kv[3]-6,T()),i=S.cd[4]+(T()<.5?0:f6/2),a=p6(i),o=$(i),s=1;for(let e=-17;e<=17&&s;e+=3.4)for(let t of[-3.4,0,3.4]){let i=n+e*a-t*o,c=r+e*o+t*a;if(i<S.kv[0]+1.5||i>S.kv[2]-1.5||c<S.kv[1]+1.5||c>S.kv[3]-1.5||!oe(i,c,.8)||se(i,c)||I&&m6(I[0]-i,I[1]-c)<3){s=0;break}}if(!s)continue;let c=_6(...[0,1,2,3].map(e=>eb((e&1?r:n)-S.kv[e])))+(S.san.some(e=>_b(n,r,e,1))?14:0);c<t&&(t=c,e=[n,r,i])}if(e){let[t,n,r]=e;k.ngGhe=[t,n,34,6.6,r],M.o(t,0,n,F(t,n,r),()=>{k.nhaGhe=h3(O)})}}let ce=S.cong,le=h6(p6(ce[2]),$(ce[2]));M.o(ce[0],0,ce[1],le,()=>{k.cong=d3(O,w.cong),k.cong.ngoai=q(O,0,0,13),k.cong.cao=q(O,0,5.5,0),k.cong.trongT=q(O,0,0,-5)});let[ue,de,fe,pe]=S.kv,me=[[ue,de],[fe,de],[fe,pe],[ue,pe],[ue,de]],he=0,ge=1e9;for(let e=0;e<4;e++){let t=e&1?eb(ce[0]-me[e][0]):eb(ce[1]-me[e][1]);t<ge&&(ge=t,he=e)}let _e=k.cong.rong/2,et=p6(le),tt=-$(le),nt=[ce[0]-et*_e,ce[1]-tt*_e],rt=[ce[0]+et*_e,ce[1]+tt*_e],it=(e,t)=>m6(e[0]-t[0],e[1]-t[1]),[at,ot]=it(nt,me[he])<it(rt,me[he])?[nt,rt]:[rt,nt],st=[ot,me[he+1]];for(let e=1;e<4;e++)st.push(me[(he+1+e)%4]);st.push(at);let ct=[];if(t.boRao)for(let e=0;e+1<st.length;e++){let n=st[e],r=st[e+1],i=Math.ceil(m6(r[0]-n[0],r[1]-n[1])/1.5);for(let e=0;e<=i;e++){let a=G(n[0],r[0],e/i),o=G(n[1],r[1],e/i);t.boRao(a,o)&&ct.push([a,o,1.4])}}e.id===`pitu-khosa-rangsay`&&s||p3(O,st,e.id===`pitu-khosa-rangsay`?ct:[...[5,9,13].map(e=>[...ee(e),P[1]*.36]),...ct],{kieu:w.rao??0}),await f();let lt=[];{let e=(e,t,n=2.6)=>e&&t&&lt.push([e[0],e[2],t[0],t[2],n]);e(k.cong.ngoai,k.cong.trongT,3.6),e(k.H.ngoai,k.H.chan,4.5);for(let t of O.dac){e(t.t,t.p,5);for(let n of t.mep??[])e(t.t,n,4)}ne&&e(ne.truoc,ne.giua,3.4),e(k.aoT,k.ao),e(k.coT,k.co),k.nhaGhe&&e(k.nhaGhe.truoc,k.nhaGhe.giua,3),e(k.choiT,k.choi),e(k.H.goc,k.H.mai,2.4),e(k.H.hien,k.H.cot,2),S.tc[0]&&e([S.tc[0][0]+6,0,S.tc[0][1]+7],[S.tc[0][0],0,S.tc[0][1]])}k.nhin=lt;let ut=(e,t,n)=>lt.some(([r,i,a,o,s])=>{let c=a-r,l=o-i,u=U(((e-r)*c+(t-i)*l)/(c*c+l*l||1));return m6(e-r-c*u,t-i-l*u)<s+n*.8});if(w.hangTuong&&S.san[0]){let e=S.san[0];for(let t=0;t<6;t++)for(let n of[-1,1]){let r=(t-2.5)*5.2,i=n*(e[3]/2-1),a=e[0]+r*p6(e[4])-i*$(e[4]),o=e[1]+r*$(e[4])+i*p6(e[4]);oe(a,o,1.2)&&M.o(a,0,o,-e[4]+(n>0?f6:0),e=>{e.vuong(0,0,0,[[.42,0],[.42,.7,O.bm.deSen],[.36,.95],[0,.96]],O.bm.de),O.t.dat(e,w.hangTuong,t%2?`tien`:`tienXanh`,0,0,.95,0,0,1.6),ma(O,0,0,0,.42,.42,2)})}}let dt=[];for(let e of S.san){let t=g6(3,_6(w.hangChau?26:7,e[2]/(w.hangChau?3:7)|0));for(let n=0;n<t;n++)for(let r of[-1,1]){let i=((n+.5)/t-.5)*e[2],a=r*(e[3]/2-.7),o=e[0]+i*p6(e[4])-a*$(e[4]),s=e[1]+i*$(e[4])+a*p6(e[4]);dt.length<90&&oe(o,s,1.4)&&!ut(o,s,.6)&&(!k.ngGhe||!_b(o,s,k.ngGhe,1))&&!dt.some(e=>m6(e[0]-o,e[1]-s)<2)&&dt.push([o,s])}}for(let[e,t]of dt)M.o(e,0,t,0,e=>{e.xoay(0,0,0,[[.2,0],[.3,.12],[.36,.34],[.3,.46],[.34,.5],[.28,.5],[.26,.44],[0,.43]],8,O.bm.chau),ma(O,0,0,0,.3,.3,1)});i(`khối`),g(.7);let ft=M.geo(),pt=fn(D.va,w.mn),mt=new r(ft,pt);if(mt.castShadow=mt.receiveShadow=!0,E.add(mt),k.lua=O.lua,O.t.ra(E,c2(D.va),u),O.tranh.length&&!s){let e=new r(l4(O.tranh),u4(D.va,p<512));e.receiveShadow=!0,E.add(e)}i(`lưới`);let R=new _y(.5);if(hb({k:R,bm:O.bm,net:.5},t.pho?[]:s?S.lg.filter(e=>m6(e[0],e[1])<130):S.lg,T),R.n){let e=new r(R.geo(),pt);e.castShadow=e.receiveShadow=!0,E.add(e),k.lang=e}await f(),i(`làng`);let ht=fb(S,w,D,{hoaVan:b},s,t.nhe);if(t.pho){let[e,t,n,r]=S.kv;ht.mesh.geometry.dispose(),ht.mesh.geometry=new _(n-e,r-t).rotateX(-f6/2).translate((e+n)/2,-.012,(t+r)/2)}E.add(ht.mesh),k.dat=ht.mesh,k.time=c;let[gt,_t]=mb(S,O.nuoc);if(gt&&!t.pho){let e=new r(gt,pb(D,c,ht.ts,new si((S.kv[0]+S.kv[2])/2-db/2,(S.kv[1]+S.kv[3])/2-db/2),s));e.receiveShadow=!0,e.userData.khongNuong=1,E.add(e)}if(_t){let e=new r(_t,pb(D,c,ht.ts,new si(1e4,1e4)));e.receiveShadow=!0,e.userData.khongNuong=1,E.add(e)}if(i(`đất`),!s){let t=ub();for(let[n,i,a,o]of[[330,14,74,0],[470,18,82,.37],[720,24,94,.71]]){let s=new v(n,n,i,96,1,!0),c=s.attributes.normal,l=s.attributes.uv,u=s.attributes.position;for(let t=0;t<u.count;t++){let n=h6(u.getX(t),u.getZ(t)),r=1+.1*$(n*3+o*9)+.07*$(n*7+o*20+e.id.length)+.03*$(n*17+o);u.setXYZ(t,u.getX(t)*r+(ue+fe)/2,u.getY(t)+i/2-.6,u.getZ(t)*r+(de+pe)/2)}for(let e=0;e<c.count;e++)c.setXYZ(e,c.getX(e)*.35,-.94,c.getZ(e)*.35),l.setX(e,l.getX(e)*a/4+o);let d=new r(s,new h({map:t,alphaTest:.4,side:1,roughness:1,envMapIntensity:.6}));d.userData.khongNuong=1,E.add(d),(k.rang??=[]).push(d)}}if(O.bien.length){let[t,n]=rn(1024,160),i=n.createLinearGradient(0,0,0,160),a=w.mau.cong??[`#d9a441`,`#7d1a14`,`#f0cc6a`];i.addColorStop(0,`#6e1712`),i.addColorStop(1,`#4d0f0b`),n.fillStyle=i,n.fillRect(0,0,1024,160),n.strokeStyle=a[2],n.lineWidth=7,n.strokeRect(9,9,1006,142),n.fillStyle=`#f6d57a`,n.textAlign=`center`,n.textBaseline=`middle`;let o=/[\u1780-\u17ff]/.test(e.name_khmer??``)?e.name_khmer.replace(/\s*\([^)]*\)/g,``):`វត្ត`;n.font=`46px Moul,"Noto Sans Khmer"`,n.fillText(o,512,50,940),n.font=`800 46px "Be Vietnam Pro"`,n.fillText((e.name_vi??e.name_short).toUpperCase(),512,118,960);let s=k.bien=ur(t,{rep:!1}),c=[],l=[],u=[],d=[],f=new K;for(let e of O.bien){let t=e.m.clone().multiply(new H().makeRotationY(e.q).setPosition(e.x,e.y,e.z)),n=c.length/3;for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])f.set(n*e.w/2,r*e.h/2,0).applyMatrix4(t),c.push(f.x,f.y,f.z),l.push(n*.5+.5,r*.5+.5),f.set(0,0,1).transformDirection(t),d.push(f.x,f.y,f.z);u.push(n,n+1,n+2,n,n+2,n+3)}let p=new re;p.setAttribute(`position`,new ri(c,3)),p.setAttribute(`normal`,new ri(d,3)),p.setAttribute(`uv`,new ri(l,2)),p.setIndex(u);let m=new r(p,D.va(new h({map:s,roughness:.6})));m.receiveShadow=!0,E.add(m)}for(let e of O.co){let t=new r(new _(2.6,1.7,12,2).translate(1.3,0,0),pv(dv(e.kieu),c));t.position.set(...e.p),t.castShadow=!0,t.userData.khongNuong=1,t.frustumCulled=!1,E.add(t)}if(O.ghe&&d){let t=k.boat=new gv(d.livery,1+e.id.length*7%60,1,c);for(let e of t.crew)e.visible=!1;t.splash.visible=!1,O.ghe.m.decompose(t.group.position,t.group.quaternion,new K),t.group.position.y+=O.ghe.y,t.group.rotateY(f6/2),t.group.traverse(e=>{e.userData.khongNuong=1}),E.add(t.group)}i(`cờ, ghe`),g(.8),await f();let en=[];if(!t.khongCay){let n=[(ue+fe)/2,(de+pe)/2],r=f1(),i=g6(fe-ue,pe-de)/2,a=t.pho?i:s?i+26:i+120,o=s?330:1500,c=w.loai,u={0:2.8,1:3.6,2:2.4,3:2,4:2,5:1.4,6:1.2,7:1.6,8:3.6,9:5.6,10:1.9,11:2.8},d=new Map,f=(e,t)=>`${e/8|0},${t/8|0}`,p=(e,t,n)=>{let r=e/8|0,i=t/8|0;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)for(let s of d.get(`${r+a},${i+o}`)??[])if(m6(s[0]-e,s[2]-t)<(n+s[6])*.72)return!0;return!1},m=S.lg,h=p6(N),g=-$(N),_=(e,t,n)=>{let r=(e-S.cd[0])*h+(t-S.cd[1])*g,i=-(e-S.cd[0])*g+(t-S.cd[1])*h;return r>0&&r<P[0]/2+k.H.run+17&&eb(i)<P[1]*.36+n*.8};for(let r=0;r<o*3&&en.length<o;r++){let r=T()*f6*2,o=Math.sqrt(T())*a*1.25,s=n[0]+p6(r)*o,l=n[1]+$(r)*o,h=s>ue+1.5&&s<fe-1.5&&l>de+1.5&&l<pe-1.5;if(!h&&t.pho||t.boRao?.(s,l)||!h&&s>ue-2&&s<fe+2&&l>de-2&&l<pe+2)continue;let[g,v,y]=ht.doc(s,l);if(g>60||y>60)continue;if(v>150&&S.nuoc.length){let e=0;for(let[t,n]of S.nuoc)if(t!==`p`)for(let r=2;r<n.length&&!e;r+=2){let i=n[r-2],a=n[r-1],o=n[r]-i,c=n[r+1]-a,u=U(((s-i)*o+(l-a)*c)/(o*o+c*c||1));m6(s-i-o*u,l-a-c*u)<t*.4+1.5&&(e=1)}else{let t=0;for(let e=0,r=n.length-2;e<n.length;r=e,e+=2)n[e+1]>l!=n[r+1]>l&&s<(n[r]-n[e])*(l-n[e+1])/(n[r+1]-n[e+1])+n[e]&&(t^=1);t&&(e=1)}if(e)continue}let b=h?w.co[0]:w.co[1]*(m6(s-n[0],l-n[1])>i+80?.7:1),x=$(s*.061+1.3)*p6(l*.053+e.id.length)*.5+.5;if(T()>b*(.45+x*.9))continue;let C=h?c[T()*T()*c.length*1.25|0]??c[0]:[0,1,3,4,5,6,2,0,c[0]][T()*9|0],E=(C===8?.8:.72)+T()*.5,D=u[C]*E;if(!oe(s,l,_6(D*.75,3.4)+(C===9?2:0))||k.ngGhe&&_b(s,l,k.ngGhe,1.6)||I&&m6(I[0]-s,I[1]-l)<5||m.some(e=>eb(e[0]-s)<24&&eb(e[1]-l)<24&&_b(s,l,e,.8))||p(s,l,D)||h&&_(s,l,D)||ut(s,l,D))continue;let A=[s,0,l,C<3?C+12:C,E,T()*6.3,D];en.push(A);let j=f(s,l);d.has(j)?d.get(j).push(A):d.set(j,[A]),h&&C!==6&&C!==5&&O.vat.push({x:s,z:l,q:0,hx:C===9?.8:.3,hz:C===9?.8:.3,y0:0,y1:4})}for(let[e,t]of dt)en.push([e,.36,t,T()<.3?10:6,T()<.3?.32:.34+T()*.16,T()*6,0]);k.cay=en,k.pools=[];let v=new K(0,1,0),y=new H,b=new C,x=l<1?en.filter((e,t)=>e[6]===0||m6(e[0]-n[0],e[2]-n[1])<i*.9||t%10<l*10):en,D=[],A=new tn;E.add(A),k.nhomCay=A,r.types.forEach((e,t)=>{let n=x.filter(e=>e[3]===t);if(!n.length)return;let i=new Float32Array(n.length*16),a=new Float32Array(n.length*3);n.forEach((e,t)=>{let n=_6(e[4],1.4);y.compose(new K(e[0],e[1]-.03,e[2]),b.setFromAxisAngle(v,e[5]),new K(n,n,n)).toArray(i,t*16);let r=$(e[0]*12.9+e[2]*78.2)*.5+.5;a.set([.8+r*.36,.84+r*.26,.74+r*.2],t*3)});let o=e.lods.map((t,n)=>t.map((t,i)=>t?{geo:t,mat:i?r.bark:e.mat[0],depth:i?null:e.mat[1],cast:n<2,tint:!i}:null).filter(Boolean));k.pools.push(new e1(A,n.length,i,{instanceColor:{size:3,array:a}},o,{keep:60,r:7}))});let j=new z(1,1);(k.rieng??=[]).push(j);let M=x.filter(e=>![5,6,10].includes(e[3])&&e[6]&&m6(e[0]-n[0],e[2]-n[1])<i*1.5);for(let e=0;e<3;e++){let t=M.filter((t,n)=>n%3===e);if(!t.length)continue;let n=new ir(j,new gn,t.length),r={12:[6,2.4],13:[7.6,3],14:[4.6,1.8],3:[9.5,1.4],4:[9.5,1.4],7:[12.5,1.4],8:[15,4.6],9:[8.6,3.6],11:[10.4,3.6]};t.forEach((e,t)=>{let[i,a]=r[e[3]];n.setMatrixAt(t,y.compose(new K(e[0],i*e[4],e[2]),b.identity(),new K(e[6]*.72,a*e[4]*.8,e[6]*.72)))}),n.visible=!1,n.frustumCulled=!1,E.add(n),D.push(n)}k.tan=D}if(w.doi&&!s&&!t.khongCay&&e8(k,E,en.filter(e=>e[3]===8&&e[0]>ue&&e[0]<fe&&e[2]>de&&e[2]<pe),T,[S.cd[0],S.cd[1]]),i(`cây`),a){g(.88);let e=S.cd[0],t=S.cd[1],n=m6(P[0],P[1])/2+7,r=_6(k.H.dinh+4,34),i=(ue+fe)/2,c=(de+pe)/2,l=fe-ue+40,u=pe-de+40,d=o<=.6;await D.nuong(a,E,[{o:[e-n,0,t-n],s:[n*2,r,n*2],n:s?[56,30,56]:d?[72,34,72]:[88,42,88]},{o:[i-l/2,0,c-u/2],s:[l,30,u],n:s?[64,10,64]:d?[110,12,110]:[150,16,150]}],s?24:40,k.tan??[],f),D.dat(E),k.tan?.forEach(e=>{E.remove(e),e.dispose()})}return i(`ánh sáng`),k.do=n.slice(1),k.d=S,k.hd=w,k.sala=ne,k.tich=m2,k.update=(e,t=1)=>{let n=new K;e.getWorldDirection(n),n.y=0,n.normalize();let r=p6(_6(1.5,Math.atan(Math.tan(e.fov*f6/360)*e.aspect)+.16));for(let i of k.pools??[])i.update(e.position.x,e.position.z,n.x,n.z,[26*t,85*t,900],r)},k.bo=()=>{E.parent?.remove(E),k.pools?.forEach(e=>e.bo()),k.boat?.dispose(),k.boat&&E.remove(k.boat.group),E.traverse(e=>{e.isInstancedMesh?e.dispose():e.isMesh&&e.geometry.dispose()}),k.rieng?.forEach(e=>e.dispose()),ft.dispose(),k.lang?.geometry.dispose(),k.dat.geometry.dispose(),k.dat.material.dispose(),ht.ts.dispose(),k.bien?.dispose(),k.rang?.forEach(e=>{e.geometry.dispose(),e.material.dispose()}),D.bo()},g(1),k}var n8=`https://vjol.info.vn/tcvanhoanghethuat/article/view/139269`,r8=`https://www.tapchinghiencuuphathoc.vn/2pdf/tim-hieu-y-nghia-bieu-tuong-kien-truc-chua-nam-tong-khmer`,i8=e=>`https://mia.vn/cam-nang-du-lich/`+e,a8={kl:`https://kienthuc.net.vn/kho-tri-thuc/ngoi-chua-co-dep-ngat-ngay-cua-nguoi-khmer-o-soc-trang-1194148.html`,ck1:`https://thesaigontimes.vn/chua-chen-kieu-o-soc-trang/`,ck2:i8(`kham-pha-chua-sa-lon-voi-net-kien-truc-dac-sac-nhat-mien-song-nuoc-10615`),ck3:`https://baohatinh.vn/ngoi-chua-doc-nhat-vo-nhi-dung-9000-chiec-chen-dia-op-tuong-post147030.html`,cd1:`https://daidoanket.vn/chua-doi-10041843.html`,cd2:`https://vnexpress.net/chua-doi-o-soc-trang-4059264.html`,sr1:`https://vietnamnet.vn/chua-som-rong-noi-tieng-soc-trang-chiem-nguong-tuong-phat-nam-lon-nhat-viet-nam-2198734.html`,sr2:`https://e.vnexpress.net/photo/places/the-beauty-of-som-rong-pagoda-a-khmer-masterpiece-4189224.html`,tt:`https://baovanhoa.vn/doi-song-van-hoa/soc-trang-khanh-thanh-chanh-dien-chua-khmer-chroi-tum-chas-72863.html`,bm1:i8(`chua-bon-mat-soc-trang-ngoi-co-tu-500-tuoi-voi-kien-truc-doc-dao-10453`),bm2:`https://vietbao.vn/ngoi-chua-mien-tay-co-bao-vat-gan-500-nam-tuoi-gan-voi-truyen-thuyet-lap-lang-574320.html`,lb:i8(`ngam-chua-luong-bassac-bai-xau-voi-phong-cach-thiet-ke-hien-dai-10667`),sk:i8(`chua-sang-ke-soc-trang-21748`),tv1:i8(`chua-tam-vu-net-tin-nguong-day-tu-hao-cua-nguoi-khmer-tai-soc-trang-10551`),tv2:`https://vov.vn/van-hoa/le-kiet-gioi-sima-chanh-dien-moi-tai-chua-prek-om-pu-hon-360-nam-tuoi-o-can-tho-post1279183.vov`,pk1:`https://baolaocai.vn/ngoi-chua-luu-giu-bau-vat-cua-dong-bao-khmer-nam-bo-post379920.html`,pk2:`https://mytour.vn/vi/blog/bai-viet/chua-pitu-khosa-rangsay-can-tho-su-doc-dao-trong-kien-truc-cua-nguoi-khmer.html`,rg:i8(`chua-rach-giong-co-tu-lau-doi-bac-nhat-cua-nguoi-khmer-10197`),oc:`https://vietnam.vnanet.vn/english/print/o-chum-pagoda-during-festival-days-359788.html`,pb1:`https://baovanhoa.vn/diem-den/chiem-nguong-nhung-ngoi-chua-khmer-dep-xep-top-o-soc-trang-51872.html`,pb2:i8(`chua-peam-buol-thmay-va-ve-dep-nhu-cung-dien-giua-long-soc-trang-10692`),caodan:i8(`chua-cao-dan-di-tich-gan-lien-voi-phong-trao-cach-mang-tai-ca-mau-10191`),kt:i8(`kham-pha-ve-dep-chua-kos-tung-dam-chat-van-hoa-khmer-10689`),dop:`https://vnexpress.net/4-ngoi-chua-khmer-hut-khach-4209674.html`,cp:i8(`doc-dao-ngoi-chua-champa-mang-danh-loai-hoa-tuyet-sac-10618`),cdu:`https://chuaantho.com/tin-tuc/chiem-bai-chua-can-duoc-soc-trang.html`,tn:`https://giacngo.vn/soc-trang-khanh-thanh-chua-bo-tum-reng-say-tum-nup-post12084.html`,bp1:`https://www.vietnamplus.vn/doc-dao-ngoi-sala-bang-go-cua-cong-dong-khmer-nam-bo-tai-ca-mau-post1132897.vnp`,bp2:`https://nguoiquansat.vn/giang-duong-110-tuoi-dung-tu-tram-cot-go-quy-mang-van-hoa-dac-sac-cua-mot-dan-toc-thieu-so-bi-giac-dot-pha-van-ven-nguyen-216772.html`},o8={cong:[`Cổng chùa`,`Cổng chùa Khmer thường đội một, ba hoặc năm ngọn tháp; có nơi thay tháp bằng tấm trán hình lửa. Tên chùa ghi bằng chữ Khmer và chữ Việt. Qua cổng là vào đất chùa: đi chậm, nói khẽ, mặc kín vai và gối.`,[n8]],co:[`Cột cờ`,`Cột cờ giữa sân thường có rắn thần Naga quấn quanh. Trên cột treo cờ Phật giáo năm màu.`,[]],hall:[`Chánh điện`,`Chánh điện quay mặt về hướng đông, chiều dài gấp đôi chiều rộng và chiều cao xấp xỉ chiều dài. Hai cửa phía đông, hai cửa phía tây, không có cửa ở chính giữa.`,[n8]],thang:[`Bậc thềm`,`Nền chánh điện cao từ một mét trở lên, chia thành nhiều bậc, có thềm ở cả bốn phía. Để giày dép ở dưới, bỏ mũ rồi mới bước lên.`,[n8]],hien:[`Đầu cột`,`Chim thần Krud thường đỡ mái ở bốn góc, tiên nữ mình chim Keynor đỡ ở các cột còn lại. Dãy cột tạo thành hành lang đi vòng quanh điện.`,[n8,r8]],trong:[`Bên trong chánh điện`,`Chùa Nam tông Khmer chỉ thờ đức Phật Thích Ca. Bàn thờ đặt gần tường phía tây, tượng Phật nhìn ra hướng đông. Khách ngồi xếp chân sang một bên, không chĩa bàn chân về phía tượng.`,[n8]],tranh:[`Tranh tường`,`Tranh trên tường kể cuộc đời đức Phật: đản sanh, xuất gia, thành đạo, giảng bài pháp đầu tiên, nhập Niết bàn. Các bức ở đây do game vẽ lại theo những tích thường gặp, không phải tranh thật của chùa.`,[n8]],mai:[`Bộ mái`,`Mái chồng ba cấp, mỗi cấp chia ba nếp, dốc rất gắt. Góc mái là đầu rắn Naga; chóp nóc vươn lên những đuôi cong gọi là chi-via.`,[n8]],sala:[`Sala`,`Sala là nhà hội của cả phum sóc: nơi dâng cơm cho sư, nghe pháp, học chữ, họp mặt trong lễ Chôl Chnăm Thmây, Sene Đôlta và Ok Om Bok.`,[r8]],salat:[`Trong sala`,`Sala có bàn thờ Phật nhỏ hơn chánh điện, còn lại là khoảng nền rộng trải chiếu để bà con ngồi. Nhiều chùa mở lớp dạy chữ Khmer cho trẻ em trong vùng, nhất là dịp hè.`,[]],tc:[`Tháp cốt`,`Tháp cốt, tiếng Khmer là chedi, giữ tro cốt các vị sư và người trong phum sóc. Người Khmer hoả táng rồi gửi cốt vào chùa để được gần đức Phật.`,[r8]],ao:[`Ao trong chùa`,`Ao trữ nước và giữ mát cho sân chùa. Tượng Phật ngồi dưới tán rắn thần Mucalinda nhắc tích rắn che mưa cho Ngài bảy ngày đêm.`,[r8]],choi:[`Phật ngồi dưới tán Naga`,`Rắn thần Mucalinda xoè nhiều đầu che mưa gió khi đức Phật thiền định. Đây là hình tượng thường gặp nhất ở sân chùa Khmer.`,[r8]],ghe:[`Nhà để ghe ngo`,`Ghe ngo là vật thiêng, cất ở chùa quanh năm và chỉ hạ thuỷ khi vào mùa lễ, sau khi làm lễ cúng. Vị trí nhà ghe trong mô hình là minh hoạ.`,[]],"phat-nam":[`Phật nhập Niết bàn`,`Đức Phật nằm nghiêng bên phải, tay đỡ đầu, lúc nhập Niết bàn.`,[]],"bao-thap":[`Bảo tháp`,`Bảo tháp thờ xá lợi, bốn mặt có bốn lối lên.`,[]],"phat-dung":[`Tượng Phật đứng`,`Tượng đức Phật Thích Ca đứng trên toà sen ngoài trời.`,[]]},s8={khleang:{cong:[`Cổng chùa Kh'leang đội ba ngọn tháp trang trí hoa văn Khmer.`,`kl`],hall:[`Điện dựng trên ba bậc nền, mỗi bậc cao khoảng một mét, có 60 cột chia sáu hàng.`,`kl`],thang:[`Hai bên bậc thềm là tượng Chằn (Yeak) đứng canh. Bốn cửa gỗ của điện chạm cảnh cái thiện đánh cái ác.`,`kl`],trong:[`Điện thờ khoảng 45 pho tượng Thích Ca, phần lớn sơn son thiếp vàng. Cột đen vẽ rồng vàng là nét pha trộn Khmer, Hoa và Kinh.`,`kl`],mai:[`Mái xây ba nếp, nếp giữa lớn hơn hai nếp bên và không có tháp trên nóc.`,`kl`],tc:[`Phía trước chánh điện có hai tháp cốt.`,`kl`]},"sro-lon":{cong:[`Hai sư tử đá trên bệ cao nhìn ra lộ. Trên cổng có ba ngọn tháp, tháp giữa cao hơn và đặt tượng Phật ngồi thiền. Dọc lối vào có hai hàng tượng Keynor.`,`ck1 ck2`],hall:[`Tường và cột ốp chén, đĩa, gạch men đủ màu, nên chùa có tên Chén Kiểu.`,`ck1`],hien:[`Mái điện đặt trên 16 hàng cột lớn ốp gạch men.`,`ck1`],mai:[`Nóc chùa gồm ba mái so le, mái trên cùng nhỏ nhất.`,`ck3`],co:[`Cột cờ đứng giữa hồ sen, quấn quanh là rắn Naga năm đầu.`,`ck1`],sala:[`Dãy nhà ngang hai tầng bên phải cổng giữ bộ đồ gỗ của gia đình Công tử Bạc Liêu.`,`ck1`]},mahatup:{cong:[`Quanh chùa là rừng sao, dầu cổ thụ. Ban ngày dơi quạ treo mình kín trên cành.`,`cd2`],hall:[`Chánh điện dài 20,8 m, rộng 11,3 m, có bốn lối vào. Năm 1960 chùa đổi từ gỗ sang bê tông, lợp ngói.`,`cd1`],hien:[`Mỗi cột quanh điện có một tượng tiên nữ Kemnar chắp tay trước ngực.`,`cd1`],trong:[`Tượng Phật thiếp vàng cao khoảng 2 m, ngồi trên bệ đắp hoa sen cao 1,5 m.`,`cd1`],mai:[`Bốn lớp mái chồng nhau, lợp ngói nhiều màu, bốn đầu mái hình Naga.`,`cd1`]},"som-rong":{hall:[`Mái ba tầng chồng nhau, góc mái trang trí rồng cách điệu. Khuôn viên rộng khoảng 5 ha.`,`sr1`],"phat-nam":[`Pho tượng ngoài trời dài 63 m, cao 22,5 m; có nguồn khác ghi dài 73 m.`,`sr1`],"bao-thap":[`Bảo tháp xám cao 25 m có bốn mặt, bốn lối đi, hai bên lối lên là rắn Naga; trên tháp đặt tượng Phật ngồi thiền.`,`sr2`],sala:[`Ngôi sala mới khởi công năm 2017, rộng hơn 1.100 m².`,`sr1`]},"chroi-tum-chas":{hall:[`Chánh điện xây lại từ tháng 8-2018: ngang 18 m, dài 30 m, cao 43 m, nổi bật màu cam và hồng.`,`tt`],hien:[`Tường trong và ngoài đắp phù điêu, có chim thần Garuda và Keynor tô màu rực rỡ.`,`tt`],cong:[`Khuôn viên có hàng trăm cây sao lớn.`,`tt`]},"pres-buone-pres-phek":{cong:[`Cổng có ba ngọn tháp tròn, mỗi ngọn năm tầng, đắp Reahu, Naga và chim Krud.`,`bm1`],trong:[`Giữa điện là tượng Phật đá bốn mặt, gốc của tên chùa Bốn Mặt.`,`bm2`],ao:[`Ao Mách Cha Ling có ngọn tháp cao 20 m ở giữa.`,`bm2`],tc:[`Quanh chùa có rất nhiều bảo tháp đủ màu.`,`bm2`]},"hluong-basac":{hall:[`Chánh điện tông hồng đã hơn 100 năm tuổi.`,`lb`],mai:[`Trên đỉnh tháp là thần bốn mặt Maha Prum.`,`lb`],tc:[`Tháp cốt đế vuông có cửa nhỏ, thân nhỏ dần, trên đỉnh đặt đầu thần bốn mặt.`,`lb`],sala:[`Sala và nhà khách nằm đối diện chánh điện. Trong sân có cây bồ đề hơn 200 năm.`,`lb`]},"sang-ke":{cong:[`Cổng nền đỏ, hoa văn nhũ vàng; trên cổng có hai tượng Phật đản sinh quay về hai phía.`,`sk`],hall:[`Trên nền cao của chánh điện còn có một thư viện nhỏ làm cùng kiểu.`,`sk`],mai:[`Mái ba cấp, tháp vuông trên nóc, ngói men xanh, vàng, đỏ, trắng xen nhau.`,`sk`],tranh:[`Chánh điện thật có tranh đời Phật và rắn Naga quấn đuôi rồng kiểu Việt - Hoa trên diềm.`,`sk`]},"prek-om-pu":{cong:[`Cổng chùa thật quay về hướng nam, sơn màu gạch tôm, giữa cổng đắp hai vị sư đỡ bánh xe pháp.`,`tv1`],hall:[`Năm 2026 chùa khánh thành chánh điện mới, thay ngôi điện hai tầng ba tháp trước đó.`,`tv2`],tc:[`Qua cổng là hai tháp cốt.`,`tv1`]},"pitu-khosa-rangsay":{hall:[`Chánh điện một trệt ba lầu và một chóp tháp, dựng trên khu đất chỉ 645 m² giữa thành phố.`,`pk1`],trong:[`Tầng trệt thờ tượng Phật bằng đồng cao 1,7 m trên bục cao 2 m.`,`pk2`],mai:[`Mái ba cấp, mỗi cấp ba nếp, đúng lối chùa Khmer truyền thống.`,`pk1`],hien:[`Đầu và chân cột đắp hoa văn lửa Phanhi; tiên nữ Keynor và chim Krud đỡ đà và mái.`,`pk1`]},"rach-giong":{cong:[`Cổng không đội tháp mà dựng ba tấm trán hình lửa đắp nổi, tấm giữa cao nhất.`,`rg`],hall:[`Chánh điện khánh thành năm 2012, rộng hơn 1.000 m², cao 36 m.`,`rg`],tranh:[`Trong điện thật, tranh đời Phật vẽ kín các mặt tường.`,`rg`],"phat-dung":[`Tượng đức Phật Thích Ca đứng cao 17 m trên toà sen.`,`rg`]},"prek-chek":{hall:[`Chánh điện mới khánh thành đầu năm 2023.`,`oc`],ghe:[`Đội ghe tập ngay trên khúc sông trước chùa.`,`oc`]},"peam-buol-thmay":{hall:[`Chùa khởi công năm 1964, tường trắng, đường nét mềm và rồng trang trí dài, cong.`,`pb2`],sala:[`Sala và tăng xá xây theo phong cách Thái Lan, màu trắng điểm vàng, vì vậy còn gọi là chùa Trắng.`,`pb1`],trong:[`Tượng Thích Ca trong điện theo phong cách Thái Lan.`,`pb2`]},"cao-dan":{hall:[`Chùa dựng năm 1922 ở nơi khác, dời về đây năm 1958 và xây mới năm 1998.`,`caodan`]},"kos-tung":{hall:[`Chánh điện nằm giữa khuôn viên, quanh là các điện thờ phụ và nhiều cây xanh gần sông.`,`kt`]},"day-om-pu":{hall:[`Chùa lập năm 1951, khánh thành năm 1957, nổi bật màu vàng và những hàng thốt nốt.`,`dop`]},champa:{hall:[`Nền cao khoảng một mét, giữa mái xếp tầng là ngọn tháp cao.`,`cp`],mai:[`Bốn góc mái là rồng Khmer thân dài, đuôi hướng lên.`,`cp`],cong:[`Chùa lập năm 1686, về vị trí hiện nay năm 1974. Khuôn viên khoảng 6 ha, nhiều sao, dầu và hai cây me cổ thụ.`,`cp`]},"prek-on-dok":{hall:[`Chánh điện ở giữa khuôn viên 3 ha, trên nền cao 1,5 m. Chùa dựng bằng gỗ năm 1783, xây lại bằng bê tông từ năm 1960.`,`cdu`],sala:[`Quanh chánh điện có sala, thư viện, trường Pali và tăng xá.`,`cdu`]},"tum-nup":{hall:[`Chánh điện khánh thành ngày 12-2-2011, mặt bằng 15 x 25 m, cao 39 m.`,`tn`],hien:[`Đầu cột có tượng Kemnar nâng mái.`,`tn`],mai:[`Góc mái uốn hình Naga.`,`tn`]},buppharam:{sala:[`Sala dựng năm 1915, làm hoàn toàn bằng gỗ, dài 21 m, đứng trên hàng trăm cột gỗ quý.`,`bp2`],salat:[`Ngôi sala gỗ này là công trình riêng nhất của chùa.`,`bp1`]}},c8={anh:[`Dựng theo ảnh`,`Hình dáng và màu sắc dựng theo ảnh chụp và bài viết; vị trí, kích thước nhà lấy từ bản đồ. Hoa văn nhỏ, cây và nội thất là minh hoạ.`],anh0:[`Dựng theo ảnh`,`Hình dáng và màu sắc dựng theo ảnh chụp và bài viết. Chưa có mặt bằng khuôn viên nên các nhà xếp theo kiểu thường gặp.`],vetinh:[`Theo ảnh vệ tinh`,`Vị trí, kích thước nhà và màu mái đúng theo bản đồ và ảnh vệ tinh. Chưa có ảnh rõ của chùa nên kiểu dáng chi tiết theo lối thường gặp.`],mau:[`Kiểu thường gặp`,`Chưa tìm được ảnh hay mặt bằng của chùa này. Đây là khuôn viên kiểu thường gặp ở vùng Sóc Trăng, không phải hình dáng thật của chùa.`]},l8=(e,t)=>e===`anh`&&!t?`anh0`:e;function u8(e,t){let n=o8[t],r=s8[e]?.[t];return n?{ten:n[0],chu:r?r[0]:n[1],them:r?n[1]:``,nguon:r?[...r[1].split(` `).map(e=>a8[e]),...n[2]]:n[2]}:null}var{PI:d8,cos:f8,sin:p8,hypot:m8,atan2:h8,min:g8,max:_8,abs:ex,floor:tx,round:nx}=Math,rx=1.62,ix=.4,ax=.46,ox={thap:{net:.5,S:256,bong:1024,tam:45,den:2,k:.55,dens:.55,ha:1},vua:{net:.75,S:512,bong:2048,tam:55,den:3,k:.8,dens:.8,ha:0},cao:{net:1,S:512,bong:4096,tam:65,den:4,k:1.1,dens:1,ha:0}},sx=e=>{for(;e>d8;)e-=2*d8;for(;e<-d8;)e+=2*d8;return e},cx=e=>e<.5?2*e*e:1-(2-2*e)**2/2,lx=class{constructor(e){let[t,n,r,i]=e.d.kv,a=e.cong.ngoai;this.x0=g8(t,a[0])-8,this.z0=g8(n,a[2])-8,this.w=Math.ceil((_8(r,a[0])+8-this.x0)/ix),this.h=Math.ceil((_8(i,a[2])+8-this.z0)/ix);let o=this.w*this.h;this.y=new Float32Array(o),this.c=new Uint8Array(o),this.V=e,this.kho=new Map,this.khoS=new Map;let s=(e,t,n)=>{let r=m8(t.hx,t.hz)+n;for(let n=tx((t.x-r)/4);n<=tx((t.x+r)/4);n++)for(let i=tx((t.z-r)/4);i<=tx((t.z+r)/4);i++){let r=n*4096+i;e.has(r)?e.get(r).push(t):e.set(r,[t])}};for(let t of e.X.san)s(this.khoS,t,.3),this.quet(t,0,(e,n,r)=>{let i=G(t.y0,t.y1,U((r/t.hz+1)/2));i>this.y[e]&&(this.y[e]=i)});for(let t of e.X.vat)s(this.kho,t,.5),this.quet(t,.24,e=>{let n=this.y[e];t.y1>n+ax&&t.y0<n+1.7&&(this.c[e]=1)});for(let e=0;e<this.h;e++)for(let o=0;o<this.w;o++){let s=this.x0+(o+.5)*ix,c=this.z0+(e+.5)*ix;!(s>t+.6&&s<r-.6&&c>n+.6&&c<i-.6)&&m8(s-a[0],c-a[2])>18&&(this.c[e*this.w+o]=1)}this.toa(a)}quet(e,t,n){let r=m8(e.hx,e.hz)+t,i=f8(e.q),a=p8(e.q),o=_8(0,tx((e.x-r-this.x0)/ix)),s=g8(this.w-1,tx((e.x+r-this.x0)/ix)),c=_8(0,tx((e.z-r-this.z0)/ix)),l=g8(this.h-1,tx((e.z+r-this.z0)/ix));for(let r=c;r<=l;r++)for(let c=o;c<=s;c++){let o=this.x0+(c+.5)*ix-e.x,s=this.z0+(r+.5)*ix-e.z,l=o*i-s*a,u=o*a+s*i;ex(l)<=e.hx+t&&ex(u)<=e.hz+t&&n(r*this.w+c,l,u)}}o(e,t){return U(tx((t-this.z0)/ix),0,this.h-1)*this.w+U(tx((e-this.x0)/ix),0,this.w-1)}tam(e){return[this.x0+(e%this.w+.5)*ix,this.z0+(tx(e/this.w)+.5)*ix]}ke(e,t){let n=this.w,r=e%n,i=this.y[e];for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){if(!o&&!a||r+o<0||r+o>=n)continue;let s=e+a*n+o;s<0||s>=this.c.length||this.c[s]||ex(this.y[s]-i)>ax||o&&a&&(this.c[e+o]||this.c[e+a*n])||t(s,o&&a?1.414:1)}}toa(e){let t=this.r=new Uint8Array(this.c.length),n=this.o(e[0],e[2]);if(this.c[n])for(let t=1;t<40;t++){let r=this.o(e[0]+f8(t*2.4)*t*.2,e[2]+p8(t*2.4)*t*.2);if(!this.c[r]){n=r;break}}let r=[n];for(t[n]=1;r.length;){let e=r.pop();this.ke(e,e=>{t[e]||(t[e]=1,r.push(e))})}}gan(e,t,n=null,r=14){let i=-1,a=1e9,o=tx((e-this.x0)/ix),s=tx((t-this.z0)/ix),c=Math.ceil(r/ix);for(let e=0;e<=c&&e*ix-.6<a;e++)for(let t=-e;t<=e;t++)for(let r=-e;r<=e;r+=ex(t)===e?1:2*e||1){let e=o+r,c=s+t;if(e<0||c<0||e>=this.w||c>=this.h)continue;let l=c*this.w+e;if(!this.r[l])continue;let u=m8(r,t)*ix+(n===null?0:ex(this.y[l]-n)*3);u<a&&(a=u,i=l)}return i}thang(e,t){let[n,r]=this.tam(e),[i,a]=this.tam(t),o=m8(i-n,a-r),s=Math.ceil(o/(ix*.5)),c=this.y[e];for(let e=1;e<=s;e++){let t=this.o(G(n,i,e/s),G(r,a,e/s));if(this.c[t]||!this.r[t]||ex(this.y[t]-c)>ax)return!1;c=this.y[t]}return!0}duong(e,t){let n=this.c.length,r=this.g??=new Float32Array(n),i=this.p??=new Int32Array(n),a=[],o=[],[s,c]=[t%this.w,tx(t/this.w)],l=e=>m8(e%this.w-s,tx(e/this.w)-c);r.fill(1e9);let u=(e,t)=>{let n=a.length;for(a.push(e),o.push(t);n;){let e=n-1>>1;if(o[e]<=t)break;a[n]=a[e],o[n]=o[e],n=e}a[n]=e,o[n]=t},d=()=>{let e=a[0],t=a.pop(),n=o.pop();if(a.length){let e=0;for(;;){let t=2*e+1;if(t>=a.length||(t+1<a.length&&o[t+1]<o[t]&&t++,o[t]>=n))break;a[e]=a[t],o[e]=o[t],e=t}a[e]=t,o[e]=n}return e};r[e]=0,i[e]=-1,u(e,l(e));let f=!1;for(;a.length;){let e=d();if(e===t){f=!0;break}this.ke(e,(t,n)=>{let a=r[e]+n;a<r[t]-1e-4&&(r[t]=a,i[t]=e,u(t,a+l(t)))})}if(!f)return null;let p=[];for(let e=t;e>=0;e=i[e])p.push(e);p.reverse();let m=[p[0]],h=0;for(;h<p.length-1;){let e=g8(p.length-1,h+90);for(;e>h+1&&!this.thang(p[h],p[e]);)e=e-1-(e-h>24?3:0);e=_8(h+1,e),m.push(p[e]),h=e}return m.map(e=>this.tam(e))}cao(e,t,n){let r=0;for(let i of this.khoS.get(tx(e/4)*4096+tx(t/4))??[]){let a=e-i.x,o=t-i.z,s=f8(i.q),c=p8(i.q),l=a*s-o*c,u=a*c+o*s;if(ex(l)>i.hx+.06||ex(u)>i.hz+.06)continue;let d=G(i.y0,i.y1,U((u/i.hz+1)/2));d<=n+ax+.06&&d>r&&(r=d)}return r}day(e,t,n=.3){let r=e[0],i=e[1];for(let e=0;e<3;e++)for(let e of this.kho.get(tx(r/4)*4096+tx(i/4))??[]){if(e.y1<=t+ax||e.y0>=t+1.7)continue;let a=r-e.x,o=i-e.z,s=f8(e.q),c=p8(e.q),l=a*s-o*c,u=a*c+o*s,d=U(l,-e.hx,e.hx),f=U(u,-e.hz,e.hz),p=l-d,m=u-f,h=m8(p,m),g,_;h>=n||(h<1e-4?e.hx-ex(l)<e.hz-ex(u)?(g=(l<0?-1:1)*(e.hx+n),_=u):(g=l,_=(u<0?-1:1)*(e.hz+n)):(g=d+p/h*n,_=f+m/h*n),r=e.x+g*s+_*c,i=e.z-g*c+_*s)}return[r,i]}},ux=class{constructor(e,t,n){this.E=e,this.snd=t,this.layer=n,this.cam=new et(60,1,.08,9e3),this.ph={},this.on=!1,this.em=matchMedia(`(prefers-reduced-motion:reduce)`).matches;let r=e.renderer.domElement,i=this.tay=new Map;this.can=document.createElement(`div`),this.can.className=`tq-can`,this.can.innerHTML=`<i></i>`,this.can.hidden=!0,n.append(this.can),r.addEventListener(`pointerdown`,e=>{if(!this.on)return;let t=e.pointerType===`touch`&&e.clientX<innerWidth*.4&&this.keo()&&![...i.values()].some(e=>e.di);i.set(e.pointerId,{x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,t:performance.now(),di:t,xa:0});try{r.setPointerCapture(e.pointerId)}catch{}this.che===`mo`&&this.xongMo()}),r.addEventListener(`pointermove`,e=>{let t=i.get(e.pointerId);if(!this.on||!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,t.xa+=ex(n)+ex(r),t.di){if(t.xa>8){this.can.hidden=!1,this.can.style.transform=`translate(${t.x0}px,${t.y0}px)`;let e=g8(1,46/(m8(t.x-t.x0,t.y-t.y0)||1));this.can.firstChild.style.transform=`translate(${(t.x-t.x0)*e}px,${(t.y-t.y0)*e}px)`}return}let a=[...i.values()].filter(e=>!e.di);if(a.length>1){let[e,t]=a,n=m8(e.x-t.x,e.y-t.y);this.chum&&this.thu(this.chum/n),this.chum=n}else t.xa>6&&this.nhinXoay(n,r)});let a=e=>{let t=i.get(e.pointerId);t&&(i.delete(e.pointerId),this.chum=0,t.di&&(this.can.hidden=!0),this.on&&e.type===`pointerup`&&t.xa<9&&performance.now()-t.t<420&&this.cham(e.clientX,e.clientY))};for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])r.addEventListener(e,a);r.addEventListener(`wheel`,e=>{this.on&&(e.preventDefault(),this.thu(Math.exp(e.deltaY*.0011)))},{passive:!1}),r.addEventListener(`contextmenu`,e=>{this.on&&e.preventDefault()});let o={KeyW:`t`,ArrowUp:`t`,KeyS:`s`,ArrowDown:`s`,KeyA:`l`,KeyD:`r`,ArrowLeft:`xl`,ArrowRight:`xr`,ShiftLeft:`nhanh`,ShiftRight:`nhanh`};addEventListener(`keydown`,e=>{if(!this.on||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;let t=o[e.code];t&&(this.ph[t]=1,e.preventDefault(),this.che===`mo`&&this.xongMo())}),addEventListener(`keyup`,e=>{let t=o[e.code];t&&(this.ph[t]=0)}),addEventListener(`blur`,()=>{this.ph={}})}keo(){return this.che===`di`}thu(e){this.che===`cao`?this.xa=U(this.xa*e,25,190):this.fov=U(this.fov*e,24,72)}nhinXoay(e,t){if(this.che===`cao`){this.yaw-=e*.005,this.pit=U(this.pit+t*.004,.12,1.35),this.tu=0;return}let n=this.fov*345e-7*(900/_8(500,innerHeight))*1.9;this.yaw+=e*n,this.pit=U(this.pit+t*n,-1.35,1.35),this.luiNhin=1.6,this.huong=null}async vao(e,t,n=()=>{}){this.E.doLai?.();let r=this.E,i=this.M=ox[r.quality],a=_v.pagById[e];this.bo(),this.id=e,this.S??=new S,this.sky||(this.sky=_g(this.S,r.renderer),this.sky.sun.shadow.mapSize.set(i.bong,i.bong),this.bongDen=Array.from({length:i.den},()=>{let e=new E(0xffd9a0,0,14,2);return this.S.add(e),e}),this.time={value:0},f1(),this.kit=f1()),this.datGio(t);let o=()=>new Promise(e=>setTimeout(e,0)),s=this.V=await t8(a,{R:r.renderer,net:i.net,S:i.S,dens:i.dens,ha:i.ha,time:this.time,doi:_v.byId[a.team]??_v.teams.find(t=>t.pag===e),aniso:r.quality===`thap`?2:8,bao:n,nhip:o,nhe:r.quality===`thap`});this.S.add(s.g),await o(),this.L=new lx(s),this.tramDung(),r.renderer.shadowMap.autoUpdate=!1,this.bongO=null,this.fov=this.fov0(),this.sang=1,this.t=0,this.chimT=2,this.i=-1,this.moc();let c=s.d.cd,l=s.d.kv;this.tamCao=[(l[0]+l[2])/2*.4+c[0]*.6,5,(l[1]+l[3])/2*.4+c[1]*.6];let u=this.tram[0];return this.datO(u.o),this.nhinToi(u.p,!0),this.cam.position.set(this.x,this.y+rx,this.z),this.cam.updateMatrixWorld(),s.update(this.cam,1),await Promise.race([r.renderer.compileAsync(this.S,this.cam).catch(()=>{}),new Promise(e=>setTimeout(e,9e3))]),s}chonCho(e,t,n=2.6){let r=this.L,i=this.V.d.kv,a=e[0],o=1e9;return e.forEach((e,s)=>{let c=r.gan(e[0],e[2],e[1],3);if(c<0)return;let[l,u]=r.tam(c),d=[l,r.y[c]+rx,u],f=m8(t[0]-l,t[2]-u),p=g8(5,f*.6)/f,m=s*.6+m8(l-e[0],u-e[2])*2;(l<i[0]+1.5||l>i[2]-1.5||u<i[1]+1.5||u>i[3]-1.5)&&(m+=9);for(let e of[[t[0],t[1],t[2]],[t[0],n,t[2]]])this.che2(...e,d,.75)&&(m+=12);this.che2(l+(t[0]-l)*p,.9+r.y[c],u+(t[2]-u)*p,[l,r.y[c]+.9,u],1,.5)&&(m+=14),m<o&&(o=m,a=[l,r.y[c],u])}),a}tramDung(){let e=this.V,t=e.H,n=[],r=this.L,i=(e,t,i,a={})=>{if(!t||!i)return;let o=r.gan(t[0],t[2],t[1],a.R??9);if(o<0)return;let s=u8(this.id,e);s&&n.push({k:e,...s,o,p:i,...a})};i(`cong`,e.cong.ngoai,e.cong.cao),e.co&&i(`co`,e.coT,[e.co[0],4.2,e.co[2]]);let[a,o,s,c]=e.d.cd,l=e.trongNha[0].q,u=(e,t)=>[a+e*f8(l)+t*p8(l),0,o-e*p8(l)+t*f8(l)],d=s/2,f=[a+f8(l)*d*.8,t.H0+6,o-p8(l)*d*.8];t.ngoai=this.chonCho([t.ngoai,...[[13,5.5],[13,-5.5],[11,0],[11,4],[11,-4],[9,3],[9,-3],[16,5],[16,-5],[8,0]].map(([e,t])=>u(d+e,t))],f,t.H0+1.5),t.goc=this.chonCho([t.goc,...[13,10,16,8].flatMap(e=>[[1,1],[1,-1],[-1,1],[-1,-1]].map(([t,n])=>u(t*(d+e),n*(c/2+e))))],[a,t.H0+5,o],t.H0+2.5),i(`hall`,t.ngoai,[a,t.H0+6,o]),i(`thang`,t.chan,[t.vao[0],t.H0+2,t.vao[2]]),i(`hien`,t.hien,t.cot,{R:4}),i(`trong`,t.trong,e.X.phat,{R:4}),i(`tranh`,t.xemTranh,t.tuongTranh,{R:4}),i(`mai`,t.goc,t.mai);let p=n.splice(0),m=[],h=(...e)=>{i(...e),n.length&&m.push(n.pop())};if(e.sala){h(`sala`,e.sala.truoc,[e.sala.giua[0],e.sala.giua[1]+1.6,e.sala.giua[2]]);let t=m.at(-1);t?.k===`sala`&&(i(`salat`,e.sala.giua,e.sala.tho,{R:4}),t.sau=n.pop(),t.sau&&ex(r.y[t.sau.o]-e.sala.H)>.4&&(t.sau=null))}if(e.d.tc[0]){let t=null,n=-1;for(let r of e.d.tc){let i=g8(...[...e.d.tc.filter(e=>e!==r),e.d.cd,...e.d.nha.map(e=>e.slice(1))].map(e=>m8(e[0]-r[0],e[1]-r[1])));i>n&&(n=i,t=r)}let[r,i]=t;h(`tc`,this.chonCho([[6,7],[-6,7],[6,-7],[-6,-7],[9,0],[0,9],[-9,0],[0,-9]].map(([e,t])=>[r+e,0,i+t]),[r,3.2,i],2),[r,3.2,i])}h(`ao`,e.aoT,e.ao),h(`choi`,e.choiT,e.choi);for(let t of e.X.dac)h(t.ten,t.t,t.p,{R:16});e.nhaGhe&&h(`ghe`,e.nhaGhe.truoc,[e.nhaGhe.giua[0],1.2,e.nhaGhe.giua[2]]);let g=p.at(-1)??m[0];for(;m.length;){let[e,t]=r.tam(g.o),n=0,i=1e9;m.forEach((a,o)=>{let[s,c]=r.tam(a.o),l=m8(s-e,c-t);l<i&&(i=l,n=o)}),g=m.splice(n,1)[0],p.push(g),g.sau&&p.push(g.sau)}this.tram=p}fov0(){return innerWidth<innerHeight?70:60}datGio(e){this.gio=e,this.sky.setTime(e),this.exp=this.E.renderer.toneMappingExposure,this.bongO=null}datO(e){let[t,n]=this.L.tam(e);this.x=t,this.z=n,this.y=this.ym=this.L.y[e],this.di=null}nhinToi(e,t){let n=e[0]-this.x,r=e[1]-(this.y+rx),i=e[2]-this.z,a={yaw:h8(-n,-i),pit:Math.atan2(r,m8(n,i))};t?(this.yaw=a.yaw,this.pit=U(a.pit,-1.2,1.2),this.huong=null):this.huong={...a,y0:this.yaw,p0:this.pit,t:0}}mo(e){this.on=!0,this.xongM=e,this.che=`mo`,this.moT=0;let t=this.tram[0],[n,r]=this.L.tam(t.o);this.yCuoi=this.yaw,this.pCuoi=this.pit,this.moDen=[n,this.y+rx,r],this.em&&this.xongMo()}xongMo(){this.che===`mo`&&(this.che=`di`,this.yaw=this.yCuoi,this.pit=this.pCuoi,this.bongO=null,this.xongM?.())}tuTren(e){if(e){this.che=`cao`,this.di=null,this.luu=[this.yaw,this.pit];let e=this.V.d.kv;this.xa=U(_8(e[2]-e[0],e[3]-e[1])*.78,55,130)*(innerWidth<innerHeight?1.25:1),this.yaw=2.5,this.pit=.62,this.tu=1}else this.che=`di`,[this.yaw,this.pit]=this.luu??[0,0];this.bongO=null,this.onChe?.(this.che)}den(e,t){let n=this.tram[e];n&&(this.che===`cao`&&this.tuTren(!1),this.i=e,this.onTram?.(e,n),this.fov=this.fov0(),t?(this.datO(n.o),this.nhinToi(n.p,!0),this.bongO=null,this.onDen?.(e)):this.toi(n.o,()=>{this.nhinToi(n.p),this.snd.gong(.16,392),this.onDen?.(e)}))}toi(e,t){let n=this.L.gan(this.x,this.z,this.y,3),r=n>=0&&this.L.duong(n,e);if(!r){this.datO(e),t?.();return}r[0]=[this.x,this.z];let i=[0];for(let e=1;e<r.length;e++)i.push(i[e-1]+m8(r[e][0]-r[e-1][0],r[e][1]-r[e-1][1]));this.di={P:r,d:i,s:0,v:0,V:U(i.at(-1)/8,2.1,9),xong:t,i:0},this.huong=null,i.at(-1)<.3&&(this.di=null,t?.())}cham(e,t){if(this.che!==`di`)return;let n=new K(e/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(this.cam).sub(this.cam.position).normalize(),r=this.cam.position,i=this.L;for(let e=.8;e<70;e+=.14){let t=r.x+n.x*e,a=r.y+n.y*e,o=r.z+n.z*e;if(t<i.x0||o<i.z0||t>i.x0+i.w*ix||o>i.z0+i.h*ix)return;let s=i.o(t,o);if(a<=i.y[s]+.02||i.c[s]&&a<i.y[s]+1.4){let e=i.gan(t,o,i.c[s]?null:i.y[s],5);if(e>=0){let[t,n]=i.tam(e);this.dau(t,i.y[e],n),this.toi(e)}return}}}dau(e,t,n){if(!this.vet){let e=new nt(.26,.36,32).rotateX(-d8/2);this.vet=new r(e,new gn({color:0xffd27a,transparent:!0,depthWrite:!1,fog:!1})),this.vet.renderOrder=6,this.S.add(this.vet)}this.vet.position.set(e,t+.04,n),this.vet.visible=!0,this.vetT=1.4}moc(){for(let e of this.nhan??[])e.remove();this.nhan=this.tram.map((e,t)=>{let n=document.createElement(`button`);return n.className=`ml tq-moc`,n.textContent=e.ten,n.onclick=()=>{this.snd.init(),this.den(t)},n.tabIndex=-1,this.layer.append(n),n})}che2(e,t,n,r,i=.96,a=1.6){let o=r?{x:r[0],y:r[1],z:r[2]}:this.cam.position,s=e-o.x,c=t-o.y,l=n-o.z;for(let e of this.V.X.vat){if(e.y1-e.y0<a||g8(e.hx,e.hz)>40)continue;let t=f8(e.q),n=p8(e.q),r=o.x-e.x,u=o.z-e.z,d=r*t-u*n,f=r*n+u*t,p=s*t-l*n,m=s*n+l*t,h=.02,g=i;for(let[t,n,r,i]of[[d,p,-e.hx,e.hx],[f,m,-e.hz,e.hz],[o.y,c,e.y0,e.y1]]){if(ex(n)<1e-6){if(t<r||t>i){h=2;break}continue}let e=(r-t)/n,a=(i-t)/n;if(e>a&&([e,a]=[a,e]),h=_8(h,e),g=g8(g,a),h>g)break}if(h<=g)return!0}return!1}veMoc(){let e=new K,t=innerWidth,n=innerHeight,r=this.che===`cao`,i=[],a=this.che===`mo`||this.di;this.tram.forEach((o,s)=>{let c=this.nhan[s],[l,u]=this.L.tam(o.o);o.nd=m8(l-this.x,u-this.z);let d=!a&&(r?![`trong`,`tranh`,`hien`,`salat`,`thang`,`mai`].includes(o.k):o.nd>5&&o.nd<75&&s!==this.i);if(d){e.set(r?o.p[0]:l,r?o.p[1]+2:this.L.y[o.o]+1.75,r?o.p[2]:u).project(this.cam),(d=e.z<1&&ex(e.x)<.95&&ex(e.y)<.9)&&!r&&(o.kt&&(this.fr+s)%12!=0||(o.kt=1,o.khuat=this.che2(l,this.L.y[o.o]+1.5,u)),d=!o.khuat);let i=this.oThe,a=(e.x*.5+.5)*t,c=(-e.y*.5+.5)*n;d&&i&&a>i.left-50&&a<i.right+50&&c>i.top&&c<i.bottom+34&&(d=!1)}d?i.push([r?s:o.nd,c,(e.x*.5+.5)*t,(-e.y*.5+.5)*n]):(c.style.opacity=0,c.style.pointerEvents=`none`)}),i.sort((e,t)=>e[0]-t[0]);let o=[],s=0;for(let[,e,t,n]of i){let i=e.w??=e.offsetWidth+8,a=(r||s<4)&&!o.some(e=>ex(e[0]-t)<(e[2]+i)/2&&ex(e[1]-n)<34);e.style.opacity=+!!a,e.style.pointerEvents=a?`auto`:`none`,a&&(s++,o.push([t,n,i]),e.style.transform=`translate(${t.toFixed(1)}px,${n.toFixed(1)}px) translate(-50%,-100%)`)}}update(e){if(!this.on||!this.V)return;let t=this.cam,n=this.V,r=this.E,i=this.ph;if(this.t+=e,this.time.value+=e,this.kit.time.value=this.time.value,this.che===`mo`){this.moT+=e/5.2;let r=cx(g8(1,this.moT)),i=this.tamCao,a=G(U(_8(n.d.kv[2]-n.d.kv[0],n.d.kv[3]-n.d.kv[1])*.62,50,95),0,r),o=h8(this.moDen[0]-i[0],this.moDen[2]-i[2])+(1-r)*1.15,s=this.moDen;t.position.set(G(i[0]+p8(o)*a,s[0],r*r),G(46,s[1],r**.8),G(i[2]+f8(o)*a,s[2],r*r));let c=new K(i[0],G(4,7,r),i[2]),l=this.tram[0].p;c.lerp(new K(...l),r*r*r),t.lookAt(c),this.moT>=1&&this.xongMo()}else if(this.che===`cao`){this.tu&&(this.yaw+=e*.05);let n=this.tamCao,r=this.xa;t.position.set(n[0]+p8(this.yaw)*f8(this.pit)*r,n[1]+p8(this.pit)*r,n[2]+f8(this.yaw)*f8(this.pit)*r),t.lookAt(n[0],n[1],n[2])}else{let r=+!!i.r-!!i.l,a=+!!i.t-!!i.s;for(let e of this.tay.values())e.di&&e.xa>8&&(r+=U((e.x-e.x0)/46,-1,1),a-=U((e.y-e.y0)/46,-1,1));(i.xl||i.xr)&&(this.yaw+=(+!!i.xl-!!i.xr)*e*1.7,this.huong=null);let o=ex(r)+ex(a)>.08;o&&(this.di||this.huong)&&(this.di=null,this.huong=null),this.luiNhin=_8(0,(this.luiNhin??0)-e);let s=0;if(this.di){let t=this.di,n=t.d.at(-1);for(t.v=g8(t.V,t.v+e*5,.6+dx(n-t.s)*2.2),t.s=g8(n,t.s+t.v*e);t.i<t.P.length-2&&t.s>t.d[t.i+1];)t.i++;let r=U((t.s-t.d[t.i])/(t.d[t.i+1]-t.d[t.i]||1)),i=t.P[t.i],a=t.P[t.i+1];if(this.x=G(i[0],a[0],r),this.z=G(i[1],a[1],r),this.y=this.L.cao(this.x,this.z,this.y),s=t.v,!this.luiNhin&&n-t.s>1){let r=g8(n,t.s+3.2),i=t.i;for(;i<t.P.length-2&&r>t.d[i+1];)i++;let a=U((r-t.d[i])/(t.d[i+1]-t.d[i]||1)),o=G(t.P[i][0],t.P[i+1][0],a),s=G(t.P[i][1],t.P[i+1][1],a),c=sx(h8(this.x-o,this.z-s)-this.yaw);this.yaw+=c*(1-Math.exp(-e*3.2));let l=this.L.o(o,s);this.pit+=(U((this.L.y[l]-this.y)*.18,-.3,.3)-this.pit)*(1-Math.exp(-e*2.4))}t.s>=n-.01&&(this.di=null,t.xong?.())}else if(o){let t=_8(1,m8(r,a)),o=(i.nhanh?4.6:2.7)*e/t,c=p8(this.yaw),l=f8(this.yaw),u=this.x+(r*l-a*c)*o,d=this.z+(-r*c-a*l)*o,f=this.L.day([u,d],this.y);this.L.o(f[0],f[1]);let p=this.L.cao(f[0],f[1],this.y),m=this.V.d.kv,h=n.cong.ngoai;(f[0]>m[0]+.5&&f[0]<m[2]-.5&&f[1]>m[1]+.5&&f[1]<m[3]-.5||m8(f[0]-h[0],f[1]-h[2])<18.6)&&this.y-p<.62&&(s=m8(f[0]-this.x,f[1]-this.z)/e,[this.x,this.z]=f,this.y=p)}if(this.huong){let t=this.huong;t.t=g8(1,t.t+e/1.1);let n=cx(t.t);this.yaw=t.y0+sx(t.yaw-t.y0)*n,this.pit=G(t.p0,U(t.pit,-1.2,1.2),n),t.t>=1&&(this.huong=null)}this.ym+=(this.y-this.ym)*(1-Math.exp(-e*11)),this.buocS=(this.buocS??0)+s*e,this.buocS>1.35&&(this.buocS=0,this.snd.buoc(this.y>.2));let c=this.em?0:g8(1,s/2.5)*.022;t.position.set(this.x,this.ym+rx+p8(this.buocS/1.35*d8*2)*c,this.z),t.rotation.set(this.pit,this.yaw,0,`YXZ`)}let a=this.che===`di`?this.fov:innerWidth<innerHeight?62:50;if((ex(t.fov-a)>.05||t.aspect!==innerWidth/innerHeight)&&(t.fov+=(a-t.fov)*g8(1,e*9),t.aspect=innerWidth/innerHeight),this.lech!==void 0){let e=innerHeight,n=innerWidth;this.lech.y||this.lech.x?t.setViewOffset(n,e,this.lech.x,this.lech.y,n,e):t.clearViewOffset()}t.updateProjectionMatrix(),t.updateMatrixWorld();let o=0;if(this.che===`di`)for(let e of n.trongNha){let t=this.x-e.x,n=this.z-e.z,r=t*f8(e.q)-n*p8(e.q),i=t*p8(e.q)+n*f8(e.q);o=_8(o,U((e.hx+.4-ex(r))/1.6)*U((e.hz+.4-ex(i))/1.6)*(e.k??1))}this.sang+=(1+o*1.05-this.sang)*(1-Math.exp(-e*2)),r.renderer.toneMappingExposure=this.exp*this.sang*1.12;let s=this.che!==`di`,c=s?120:this.M.tam,l=this.bongO,u=t.position,d=s?this.tamCao[0]:this.x,f=s?this.tamCao[2]:this.z;(!l||m8(l[0]-d,l[1]-f)>7||l[2]!==c)&&(this.bongO=[d,f,c],this.sky.follow({x:d,z:f},c),r.renderer.shadowMap.needsUpdate=!0),(this.fr=(this.fr??0)+1&3)&&l===this.bongO||n.update(t,this.M.k*(s?.8:1)),n.hoat?.(this.t);let p=this.denG??=[];n.X.den.length&&(p.length=0,n.X.den.forEach(e=>p.push([m8(e.p[0]-u.x,e.p[2]-u.z),e])),p.sort((e,t)=>e[0]-t[0]),this.den2(p)),this.vet?.visible&&(this.vetT-=e,this.vet.material.opacity=U(this.vetT),this.vet.scale.setScalar(1+(1.4-this.vetT)*.25),this.vetT<=0&&(this.vet.visible=!1)),(this.chimT-=e)<0&&(this.chimT=1.6+Math.random()*5,Math.random()<.82?this.snd.chim():this.snd.gio()),this.sky.update(this.time.value,t),this.veMoc(),this.onVe?.(),r.present(this.S,t,e)}den2(e){this.bongDen.forEach((t,n)=>{let r=e[n]?.[1];!r||e[n][0]>34?t.intensity=0:(t.position.set(...r.p),t.color.setHex(r.m),t.distance=r.r,t.intensity=r.i*U((34-e[n][0])/8))})}thoi(){this.on=!1,this.ph={},this.tay.clear(),this.can.hidden=!0,this.E.renderer.shadowMap.autoUpdate=!0,this.E.renderer.shadowMap.needsUpdate=!0;for(let e of this.nhan??[])e.remove();this.nhan=[],this.bo()}bo(){this.V?.bo(),this.V=null,this.L=null,this.di=null,this.huong=null,this.vet&&(this.vet.visible=!1)}},dx=e=>Math.sqrt(_8(0,e));function fx(e,t,n){let r=e.d,[i,a,o,s]=r.kv,c=o-i+16,l=s-a+16,u=n/_8(c,l),d=c*u,f=l*u,p=g8(2,devicePixelRatio||1);t.width=d*p,t.height=f*p,t.style.width=d+`px`,t.style.height=f+`px`;let m=t.getContext(`2d`);m.scale(p,p);let h=e=>(e-i+8)*u,g=e=>(e-a+8)*u,_=([e,t,n,r,i],a,o)=>{m.save(),m.translate(h(e),g(t)),m.rotate(i),m.fillStyle=a,m.fillRect(-n/2*u,-r/2*u,n*u,r*u),o&&(m.strokeStyle=o,m.lineWidth=1,m.strokeRect(-n/2*u,-r/2*u,n*u,r*u)),m.restore()};m.fillStyle=`#33401f`,m.fillRect(0,0,d,f);for(let[e,t]of r.nuoc){m.fillStyle=m.strokeStyle=`#4f6f74`,m.lineWidth=_8(1.5,e*u),m.beginPath();for(let e=0;e<t.length;e+=2)m[e?`lineTo`:`moveTo`](h(t[e]),g(t[e+1]));e===`p`?m.fill():m.stroke()}for(let[e,t]of r.duong)if(e>=3){m.strokeStyle=`#6d6a62`,m.lineWidth=_8(1.5,e*u),m.beginPath();for(let e=0;e<t.length;e+=2)m[e?`lineTo`:`moveTo`](h(t[e]),g(t[e+1]));m.stroke()}m.strokeStyle=`#e2c27a`,m.lineWidth=1,m.strokeRect(h(i),g(a),(o-i)*u,(s-a)*u);for(let e of r.san)_(e,`#a89c86`);for(let e of r.ho??[])_(e,`#4f8790`);for(let[e,...t]of r.nha)_(t,e===`s`?`#b5522f`:`#8a5a45`);for(let[e,...t]of r.dac??[])_(t,`#c9ccc6`);e.ngGhe&&_(e.ngGhe,`#7a3a24`),_(r.cd,`#e2902c`,`#fff3d6`),m.fillStyle=`#f2c95a`;for(let[e,t]of r.tc)m.beginPath(),m.arc(h(e),g(t),_8(1.4,1.9*u),0,7),m.fill();return m.fillStyle=`#c8201a`,m.beginPath(),m.arc(h(r.cong[0]),g(r.cong[1]),3.4,0,7),m.fill(),{X:h,Z:g,w:d,h:f,ra:(e,t)=>[e/u+i-8,t/u+a-8]}}var px=`modulepreload`,mx=function(e,t){return new URL(e,t).href},hx={},gx={},_x=function(e){return e.pathname.endsWith(`.css`)},e5=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},t5=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=mx(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=_x(i);return e5(hx,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?gx[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:px,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete gx[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(gx[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};export{h1 as A,hg as B,_1 as C,r0 as D,e0 as E,u_ as F,ig as G,_h as H,d_ as I,cg as J,ag as K,o_ as L,e1 as M,g_ as N,s0 as O,f_ as P,hh as Q,h_ as R,pv as S,n0 as T,gh as U,_g as V,rg as W,tg as X,sg as Y,og as Z,dv as _,l8 as a,iv as b,t8 as c,d2 as d,_y as f,gv as g,sy as h,c8 as i,f1 as j,o0 as k,ib as l,ey as m,ux as n,ab as o,_v as p,eg as q,fx as r,ob as s,t5 as t,u6 as u,tv as v,g1 as w,nv as x,rv as y,c_ as z};