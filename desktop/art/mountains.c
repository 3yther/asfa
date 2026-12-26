// Builds a landscape, erodes it with rain, then photographs it as a panorama.
// out: RGBA float panorama  R=light G=snow B=distance A=coverage
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define W 2600
#define H 1800
static float h[H][W],h0[H][W],sh[H][W],ao[H][W];
static const float S=.0166f,X0=-21.6f,Z0=4.0f; // units per cell; x across, z away
static unsigned rs=7;static float rnd(){rs^=rs<<13;rs^=rs>>17;rs^=rs<<5;return (rs&0xffffff)/16777216.f;}
static float hs(int x,int y){unsigned n=x*374761393u+y*668265263u;n=(n^(n>>13))*1274126177u;return ((n^(n>>16))&0xffff)/65535.f;}
static float vn(float x,float y){int a=floorf(x),b=floorf(y);float f=x-a,g=y-b;f=f*f*f*(f*(f*6-15)+10);g=g*g*g*(g*(g*6-15)+10);float p=hs(a,b),q=hs(a+1,b),r=hs(a,b+1),s=hs(a+1,b+1);return p+(q-p)*f+(r-p)*g+(p-q-r+s)*f*g;}
static float fbm(float x,float y,int o){float a=.5,s=0;for(int i=0;i<o;i++){s+=a*vn(x,y);float t=x*1.6f-y*1.2f;y=x*1.2f+y*1.6f+11;x=t+5;a*=.5f;}return s;}
static float rid(float x,float y,int o){float a=.5,s=0,w=1;for(int i=0;i<o;i++){float n=1-fabsf(vn(x,y)*2-1);n*=n;s+=a*n*w;w=fminf(1,n*1.6f);float t=x*1.6f-y*1.2f;y=x*1.2f+y*1.6f+7;x=t+3;a*=.5f;}return s;}
static float ss(float a,float b,float v){v=(v-a)/(b-a);v=v<0?0:v>1?1:v;return v*v*(3-2*v);}
static float at(float a[H][W],float x,float y){if(x<0)x=0;if(y<0)y=0;if(x>W-2)x=W-2;if(y>H-2)y=H-2;int i=x,j=y;float f=x-i,g=y-j;return (a[j][i]*(1-f)+a[j][i+1]*f)*(1-g)+(a[j+1][i]*(1-f)+a[j+1][i+1]*f)*g;}
static void erode(long N,float str){
  for(long k=0;k<N;k++){float x=2+rnd()*(W-5),y=2+rnd()*(H-5),dx=0,dy=0,v=1,w=1,sd=0;
    for(int l=0;l<70;l++){int i=x,j=y;float f=x-i,g=y-j;float a=h[j][i],b=h[j][i+1],c=h[j+1][i],d=h[j+1][i+1];
      float gx=(b-a)*(1-g)+(d-c)*g,gy=(c-a)*(1-f)+(d-b)*f,ho=a*(1-f)*(1-g)+b*f*(1-g)+c*(1-f)*g+d*f*g;
      dx=dx*.08f-gx*.92f;dy=dy*.08f-gy*.92f;float L=sqrtf(dx*dx+dy*dy);if(L<1e-9f)break;dx/=L;dy/=L;float nx=x+dx,ny=y+dy;if(nx<2||ny<2||nx>W-4||ny>H-4)break;
      float dh=at(h,nx,ny)-ho;float cap=fmaxf(-dh,.0002f)*v*w*7.f;
      if(sd>cap||dh>0){float q=dh>0?fminf(dh,sd):(sd-cap)*.25f;sd-=q;h[j][i]+=q*(1-f)*(1-g);h[j][i+1]+=q*f*(1-g);h[j+1][i]+=q*(1-f)*g;h[j+1][i+1]+=q*f*g;}
      else{float q=fminf((cap-sd)*.28f*str,-dh);sd+=q;static const float K[3][3]={{.06,.12,.06},{.12,.28,.12},{.06,.12,.06}};for(int b2=-1;b2<2;b2++)for(int a2=-1;a2<2;a2++)h[j+b2][i+a2]-=q*K[b2+1][a2+1];}
      v=sqrtf(fmaxf(0,v*v-dh*9.f));if(v>4)v=4;w*=.985f;x=nx;y=ny;}}}
// rockfall: anything steeper than loose rock can stand slides downhill
static void slide(int n,float tal){static float d[H][W];for(int t=0;t<n;t++){memset(d,0,sizeof d);
  #pragma omp parallel for
  for(int j=2;j<H-2;j++)for(int i=2;i<W-2;i++){float m=tal*(.80f+.5f*vn(i*.035f,j*.035f))*S,q=0;const int a[8]={1,-1,0,0,1,1,-1,-1},b[8]={0,0,1,-1,1,-1,1,-1};for(int k=0;k<8;k++){float l=k>3?1.414f:1,e=h[j][i]-h[j+b[k]][i+a[k]];if(e>m*l)q-=(e-m*l)*.11f;else if(e<-m*l)q+=(-e-m*l)*.11f;}d[j][i]=q;}
  #pragma omp parallel for
  for(int j=0;j<H;j++)for(int i=0;i<W;i++)h[j][i]+=d[j][i];}}
int main(int c,char**v){
  const float vx=-7.4f,vz=19.5f;
  for(int j=0;j<H;j++)for(int i=0;i<W;i++){float x=X0+i*S,z=Z0+j*S;float wx=x+1.3f*(fbm(x*.35f,z*.35f,4)-.5f),wz=z+1.3f*(fbm(x*.35f+9,z*.35f+4,4)-.5f);
    // a tall old volcano: concave flanks, broken crater rim
    float dx=x-vx,dz=z-vz,r=sqrtf(dx*dx+dz*dz),an=atan2f(dz,dx);float rr=r*(1+.10f*(fbm(cosf(an)*2+3,sinf(an)*2+3,3)-.5f));
    float co=3.95f*expf(-rr/2.75f);float rim=3.28f+.16f*(fbm(cosf(an)*2.2f+7,sinf(an)*2.2f,3)-.45f);if(co>rim)co=rim-.55f*(co-rim);
    float gul=rid(an*4.2f+.25f*r,r*.22f,4);co*=1-.10f*(1-gul)*ss(.5f,1.6f,r)*ss(8,3,r);
    // ranges: higher and sharper with distance
    float far=ss(13,24,z),mid=ss(7.2f,10.5f,z)*(1-ss(13,17,z)),nr=ss(4.2f,5.6f,z)*(1-ss(7,9,z));
    float m=.55f*fbm(wx*.22f+4,wz*.26f+1,3)+.62f*rid(wx*.26f+2,wz*.30f,7),m2=.5f*fbm(wx*.33f+3,wz*.4f+9,3)+.62f*rid(wx*.42f+8,wz*.46f+3,7),m3=.6f*fbm(wx*.5f+1,wz*.6f+6,3)+.5f*rid(wx*.8f+1,wz*.9f+6,6);m=powf(m,1.35f);m2=powf(m2,1.3f);
    float side=.55f+.45f*ss(-2,9,x)+.35f*ss(-10,-18,x);
    float hh=far*(4.3f*m*side+.1f)+mid*1.95f*m2*(.72f+.38f*ss(-3,8,x))+nr*(.72f*m3-.12f);
    h[j][i]=fmaxf(hh*(1-.75f*ss(5.5f,1.5f,r)),0)+co+.02f*fbm(x*3,z*3,5);}
  slide(220,.95f);erode(2600000,1.f);slide(160,.92f);erode(900000,.6f);slide(25,.98f);
  // soften single-cell pits, then add fine rock and tree canopy
  for(int p=0;p<1;p++){memcpy(h0,h,sizeof h);for(int j=1;j<H-1;j++)for(int i=1;i<W-1;i++)h[j][i]=.5f*h0[j][i]+.125f*(h0[j][i-1]+h0[j][i+1]+h0[j-1][i]+h0[j+1][i]);}
  // moonlight, from the right and a little in front so the slopes read
  float lx=.80f,ly=.44f,lz=-.40f,ll=sqrtf(lx*lx+ly*ly+lz*lz);lx/=ll;ly/=ll;lz/=ll;
  #pragma omp parallel for
  for(int j=0;j<H;j++)for(int i=0;i<W;i++){float y=h[j][i]+.004f,o=1;float hl=sqrtf(lx*lx+lz*lz),sx=lx/hl,sz=lz/hl,ty=ly/hl*S;for(int k=1;k<520;k+=1+k/40){float q=at(h,i+sx*k,j+sz*k);float d=(y+ty*k-q)/(S*k);o=fminf(o,d*9+.5f);if(o<=0)break;if(i+sx*k>W-2||j+sz*k<1)break;}sh[j][i]=o<0?0:o>1?1:o;
    float a=0;for(int q=0;q<8;q++){float cs=cosf(q*.785f),sn=sinf(q*.785f),mx=0;for(int k=2;k<60;k=k*3/2+1){float e=(at(h,i+cs*k,j+sn*k)-h[j][i])/(S*k);if(e>mx)mx=e;}a+=1/sqrtf(1+mx*mx);}ao[j][i]=a/8;}
  const int PW=8192,PH=1320;const float A0=-.80f,A1=.80f,E0=-.015f,E1=.2425f;float*o=calloc((size_t)PW*PH*4,4);
  #pragma omp parallel for schedule(dynamic,16)
  for(int u=0;u<PW;u++){float az=A0+(u+.5f)/PW*(A1-A0),sx=sinf(az),cz=cosf(az);int top=0;
    for(float d=4.3f;d<36;d+=.0055f*(1+d*.10f)){float X=(sx*d-X0)/S,Y=(cz*d-Z0)/S;if(X<2||Y<2||X>W-3||Y>H-3)continue;float hh=at(h,X,Y);
      float wx=sx*d,wz=cz*d;float trees=ss(1.35f,.85f,hh+.25f*(fbm(wx*2,wz*2,3)-.5f));float tn=vn(wx*95,wz*70)*.6f+vn(wx*210,wz*150)*.4f;tn*=tn*1.5f;hh+=trees*tn*.022f;
      float e=(hh-.02f)/d;int y=(e-E0)/(E1-E0)*PH;if(y<=top)continue;if(y>PH)y=PH;
      float gx=(at(h,X+1.2f,Y)-at(h,X-1.2f,Y))/(2.4f*S),gz=(at(h,X,Y+1.2f)-at(h,X,Y-1.2f))/(2.4f*S);
      float rk=(fbm(wx*26,wz*26+hh*30,4)-.47f);gx+=rk*1.1f*(1-trees);gz+=(fbm(wx*26+50,wz*26+hh*30,4)-.47f)*1.1f*(1-trees);
      float nl=1/sqrtf(1+gx*gx+gz*gz);float di=(-gx*lx+ly-gz*lz)*nl;di=di<0?0:di;float L=.74f*di*at(sh,X,Y)+.30f*powf(at(ao,X,Y),2.2f)*(.55f+.45f*nl);L*=1-trees*(.50f-.62f*tn);
      float sl=sqrtf(gx*gx+gz*gz);float line=1.98f+.7f*(fbm(wx*1.1f,wz*1.1f,4)-.5f)+.55f*(1-at(ao,X,Y))*-1.2f;float sn=ss(line-.15f,line+.75f,hh)*ss(1.75f,.95f,sl-.35f*ss(2.2f,3.2f,hh));sn=fmaxf(sn,ss(line-.5f,line+.3f,hh)*ss(.93f,.80f,at(ao,X,Y))*.7f);
      for(int q=top;q<y;q++){float*p=o+((size_t)(PH-1-q)*PW+u)*4;p[0]=L;p[1]=sn*(1-trees);p[2]=(d-4)/32;p[3]=1;}top=y;if(top>=PH)break;}}
  FILE*f=fopen(v[1],"wb");fwrite(o,4,(size_t)PW*PH*4,f);fclose(f);return 0;}
