# Builds the student's clothes, hands, shoes and backpack for the 3D map, and writes data/student.bin and data/campus-life.bin.
# Run: blender -b --python-exit-code 1 --python student-body.py -- data/student.bin data/campus-life.bin
# Axes as on the map: x right, y up, -z is forward. Metres, standing with the arms a little out.
import sys, json, struct, math, numpy as np, bpy, bmesh, openvdb as vdb
from mathutils import Vector
out=sys.argv[sys.argv.index('--')+1:]; F=np.float32
TH,SH,UA,FA,HIP=.425,.41,.29,.27,.93
def V(*a): return np.array(a,F)
A25=math.radians(34); AD=V(math.sin(A25),-math.cos(A25),0)
SHO=V(.182,HIP+.435,0); ELB=SHO+AD*UA; WRI=ELB+AD*FA
HP=V(.088,HIP-.03,0); KN=HP+V(0,-TH,0); AN=KN+V(0,-SH,0)
def sm(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def smx(a,b,k): return -sm(-a,-b,k)
def st(x,a,b): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def g(x,s): return np.exp(-(x/s)**2)
def cone(x,y,z,a,b,r0,r1,sq=1.):   # rounded cone from a to b; returns distance and the place along it
    d=b-a; L=float(np.linalg.norm(d)); u=d/L; px,py,pz=x-a[0],y-a[1],z-a[2]; s=px*u[0]+py*u[1]+pz*u[2]; t=np.clip(s,0,L)
    return np.sqrt((px-u[0]*t)**2+(py-u[1]*t)**2+((pz-u[2]*t)/sq)**2)-(r0+(r1-r0)*t/L), s
def column(x,y,z,T):
    T=np.array(T,F)[::-1]; w=np.interp(y,T[:,0],T[:,1]); d=np.interp(y,T[:,0],T[:,2]); c=np.interp(y,T[:,0],T[:,3]); q=2.35
    return ((np.abs(x/w)**q+np.abs((z-c)/d)**q)**(1/q)-1)*np.minimum(w,d)
def smoothT(T,n=60):
    T=np.array(T,F); i=np.linspace(0,len(T)-1,n); k=np.arange(len(T)); o=np.stack([np.interp(i,k,T[:,j]) for j in range(4)],1)
    for _ in range(5): o[1:-1]=(o[:-2]+2*o[1:-1]+o[2:])/4
    return o
TORSO=smoothT([[1.53,.05,.052,.004],[1.47,.056,.057,.002],[1.435,.088,.071,.004],[1.40,.136,.088,.007],[1.35,.168,.103,.008],[1.27,.177,.114,.004],[1.17,.172,.114,.0],[1.06,.160,.107,.0],[.95,.163,.110,.003],[.86,.171,.115,.006],[.78,.172,.116,.006]])
def torso(x,y,z):
    d=column(x,y,z,TORSO); d-=.006*g(np.abs(x)-.075,.05)*g(y-1.27,.06)*(z<0)           # chest
    d-=.008*g(np.abs(x)-.085,.045)*g(y-1.30,.075)*(z>0); d+=.005*g(x,.022)*(z>0)*g(y-1.2,.2); return d   # shoulder blades and spine
def wr(u,v,s): return np.sin(u*s+1.7*np.sin(v*s*.37+1.3)+.9*np.sin(u*s*.43-v*s*.61))
def sleeve(x,y,z):
    X=np.abs(x); d,s=cone(X,y,z,SHO+V(-.018,-.004,0),ELB+AD*.03,.0615,.0545)
    f=.0042*g(s-UA*.93,.05)*wr(s,z*.5,125)+.0030*st(s,.02,.1)*wr(s*.55+z*.8,x,62)+.0032*g(s-.05,.05)*wr(y*.9-X*.5,z,78); d=d-f
    return smx(d,s-(UA+.022),.006),s
def cuff(x,y,z):
    X=np.abs(x); d,s=cone(X,y,z,SHO,ELB+AD*.05,.0605,.0570); return np.maximum(np.maximum(d-.0018*wr(s,z,150),UA-.024-s),s-(UA+.021))-.0025
def outer(x,y,z):   # the shirt as if it were closed
    d=torso(x,y,z)-.011; a=np.arctan2(x,-z)
    fo=.0055*st(-y,-1.17,-.90)*np.sin(a*6+2.2*np.sin(y*7)+.8)*(.6+.4*np.sin(a*2.3+1)) + .0036*g(y-1.03,.07)*wr(y+.25*np.abs(x),z*.6,84) + .0042*g(np.abs(x)-.15,.055)*g(y-1.23,.08)*wr(y*.8+np.abs(x)*.9,z*.3,72)
    d=d-fo; sl,_=sleeve(x,y,z); sl=np.minimum(sl,cuff(x,y,z)); return sm(d,sl,.032)
def gap(y): return .026+.030*st(y,1.36,1.47)+.020*st(-y,-1.16,-.84)
HEM=lambda x,z:.825+.028*g(np.abs(x)-.165,.06)-.006*(z>0)
def collar(x,y,z):
    r=np.sqrt(x*x+((z-.003)*1.0)**2); a=np.abs(np.arctan2(x,-z)); t=(1.483-y); rr=.0605+.62*np.clip(t,0,.07); lowy=1.437-.030*g(a-.50,.34)
    leaf=np.maximum(np.maximum(np.abs(r-rr)-.0042,lowy-y),y-1.488); stand=np.maximum(np.maximum(np.abs(r-.0605)-.0036,y-1.486),1.42-y); d=np.minimum(leaf,stand)-.0012
    return np.maximum(d,(.030+.35*np.clip(1.49-y,0,.1)-np.abs(x))*(z<0)+(z>=0)*-1)
def shirt(x,y,z):
    o=outer(x,y,z); o=o-.0016*((np.abs(np.abs(x)-gap(y)-.012)<.012)&(z<0)&(y<1.46)); pk=np.maximum(np.abs(x+.088)-.043,np.abs(y-1.235)-.05); o=o-.0018*((pk<0)&(z<0))+.0016*((np.abs(pk)<.0022)&(z<0))
    cut=np.maximum(np.maximum(np.abs(x)-gap(y),z+.02),-(torso(x,y,z)+.004)); d=np.maximum(o,-cut); d=np.maximum(d,HEM(x,z)-y); nk=np.sqrt(x*x+(z-.003)**2)-.058; d=np.maximum(d,-np.maximum(nk,1.40-y)); d=np.maximum(d,y-1.462); return np.minimum(d,collar(x,y,z))
def tee(x,y,z): d=torso(x,y,z)-.0015-.0022*g(x,.09)*wr(y+.3*x,z,60)*st(-y,-1.3,-1.); nk=np.sqrt(x*x+((z+.006)*.9)**2)-.064+.35*(y-1.44); return np.maximum(np.maximum(d,.86-y),-np.maximum(nk,1.425-y+.10*(z<0)*0))
def jeans(x,y,z):
    X=np.abs(x); d1,s1=cone(X,y,z,HP+V(.002,-.005,.003),KN,.0865,.0635); d2,s2=cone(X,y,z,KN,AN+V(0,-.02,.004),.0635,.0585)
    f1=.0035*g(s1-TH,.055)*wr(s1,z*.7,118)*(1+.6*(z>0))+.0036*g(s1-.03,.05)*wr(y-.9*X*(z<0),z*.3,88)+.0016*wr(s1*.4+X,z,46); f2=.0046*st(s2,SH-.15,SH-.03)*wr(s2+.25*z,x,112)+.0026*g(s2-.03,.05)*wr(s2,z*.6,120)+.0014*wr(s2*.5,z+X,50)
    leg=sm(d1-f1,d2-f2,.012); pel=column(x,y,z,smoothT([[1.02,.150,.100,.004],[.95,.158,.106,.006],[.88,.168,.115,.010],[.82,.172,.118,.010],[.77,.160,.108,.006]])); pel=np.maximum(pel,.805-y); pel=pel-.010*g(X-.07,.05)*g(y-.875,.055)*(z>0)
    d=sm(pel,leg,.03)+.016*st(y,.835,.865); pk=np.maximum(np.abs(X-.082)-.043,np.abs(y-.885)-.05); d=d-.0010*((pk<0)&(z>0)&(y<.84)); return np.maximum(np.maximum(d,y-.985),.040-y)
def arm(grip):
    u=AD; f=V(0,0,-1); n=V(-u[1],u[0],0)*-1; n=n/np.linalg.norm(n)   # n points to the body
    P=lambda a,b,c: WRI+u*a+f*b+n*c
    def q(x,y,z):
        d,s=cone(x,y,z,ELB-AD*.02,WRI+AD*.01,.0425,.0262); d2,_=cone(x,y,z,ELB+AD*.05,ELB+AD*.10,.040,.036); d=sm(d,d2,.03)
        px,py,pz=x-P(.046,0,0)[0],y-P(.046,0,0)[1],z-P(.046,0,0)[2]; a=px*u[0]+py*u[1]; b=-pz; c=px*n[0]+py*n[1]
        palm=(np.sqrt((a/.054)**2+(b/(.041-.10*np.clip(-a,0,.05)))**2+(c/.0165)**2)-1)*.0165; d=sm(d,palm,.022)
        for k,(o,l,r,a0) in enumerate([(.0295,.071,.0086,.088),(.0098,.079,.0089,.094),(-.0098,.073,.0085,.091),(-.028,.056,.0076,.082)]):
            an=0.; p=P(a0-.012,o,.000); cu=(.95,1.25,.9) if grip else (.16+.05*k,.30+.05*k,.22)
            for j,(ll,rr) in enumerate([(.012+l*.44,r),(l*.31,r*.94),(l*.25,r*.86)]):
                an+=cu[j]; q2=p+(u*math.cos(an)+n*math.sin(an))*ll+f*(o*.06); e,_=cone(x,y,z,p,q2,rr,rr*.93); d=sm(d,e,.006 if j else .010); p=q2
        t0=P(.022,.030,.006); t1=P(.055,.052 if not grip else .046,.020 if not grip else .026); t2=P(.084,.050 if not grip else .034,.028 if not grip else .046)
        e,_=cone(x,y,z,t0,t1,.0135,.0100); d=sm(d,e,.014); e,_=cone(x,y,z,t1,t2,.0098,.0078); return sm(d,e,.005)
    return q
def shoeparts(x,y,z):   # the right shoe; ankle at x=0,z=0, ground at y=0
    t=np.clip((z+.205)/.275,0,1); cx=-.006*np.sin(np.pi*t)+.004*(1-t); k=np.array([[0,.012],[.05,.030],[.13,.0405],[.28,.0468],[.45,.0425],[.65,.0365],[.85,.0355],[.95,.029],[1,.012]],F); W=np.interp(t,k[:,0],k[:,1]); X=np.abs(x-cx)
    end=np.maximum(-.203-z,z-.069); spring=.014*np.clip((.16-t)/.16,0,1)**2
    sole=np.maximum(np.maximum((X-W-.0035)*.9,end-.001),np.maximum(y-.029-.006*st(t,.55,1)-spring,spring+.0-y))-.0008
    H=np.interp(t,[0,.06,.16,.32,.5,.66,.8,.93,1],[.020,.036,.047,.057,.077,.097,.103,.100,.075]); u=((X/np.maximum(W-.0005,.004))**2.5+(np.clip(y-.018,0,1)/H)**2.5)**(1/2.5); up=(u-1)*np.minimum(W,.045)*.9; up=np.maximum(up,end+.003); up=np.maximum(up,.016-y)
    hole=np.sqrt(((x-cx)/.029)**2+((z-.018)/.045)**2)-1; up=np.maximum(up,-np.maximum(hole*.029,.088-y)); lace=np.full_like(x,1.)
    for i in range(5):
        zt=-.118+i*.0205; tt=(zt+.205)/.275; hh=np.interp(tt,[0,.06,.16,.32,.5,.66,.8],[.020,.036,.047,.057,.077,.097,.103])+.0185; w=.0205
        arch=hh-.9*(x-cx)**2/.05; lace=np.minimum(lace,np.maximum(np.sqrt((y-arch)**2+(z-zt-.12*(x-cx)*(1 if i%2 else -1))**2)-.0034,np.abs(x-cx)-w))
    return sole,up,lace,t
def shoe(x,y,z): a,b,c,_=shoeparts(x,y,z); return np.minimum(np.minimum(a,b),c)
def rbox(x,y,z,c,h,r): qx,qy,qz=np.abs(x-c[0])-h[0]+r,np.abs(y-c[1])-h[1]+r,np.abs(z-c[2])-h[2]+r; return np.sqrt(np.maximum(qx,0)**2+np.maximum(qy,0)**2+np.maximum(qz,0)**2)+np.minimum(np.maximum(np.maximum(qx,qy),qz),0)-r
def bag(x,y,z):
    tp=1-.16*st(y,1.22,1.46); body=rbox(x/tp,y,z-.02*g(y-1.15,.2),V(0,1.205,.197),V(.147,.232,.078),.062)-.0025*wr(y,x,30); pocket=rbox(x,y,z,V(0,1.105,.278),V(.112,.108,.036),.032); d=sm(body,pocket,.012)
    zip1=np.maximum(np.abs(np.abs(z-.215)-.0)-.0028,0*x); d=d+.0035*((np.abs(z-.222)<.0035)&(y>1.05)); d=d+.003*((np.abs(y-1.178)<.003)&(z>.27)); bk=-(outer(x,y,z)-.001); d=np.maximum(d,bk)
    hl=np.sqrt((np.sqrt((x/1.5)**2+(y-1.432)**2)-.024)**2+(z-.150)**2)-.0055; d=np.minimum(d,np.maximum(hl,1.425-y))
    o=outer(x,y,z); X=np.abs(x); xp=np.interp(y,[.98,1.08,1.2,1.32,1.40,1.46],[.139,.136,.124,.108,.094,.088]); strap=np.maximum(np.maximum(o-.0135,-(o-.0005)),np.abs(X-xp)-.0235); strap=np.maximum(strap,1.022-y); strap=np.maximum(strap,z-.135); strap=smx(strap,o-.0125,.004)
    ym=np.interp(z,[-.12,0,.13],[1.05,1.015,1.0]); web=np.maximum(np.maximum(o-.0055,-(o-.0003)),np.abs(y-ym)-.011); web=np.maximum(np.maximum(web,.120-X),np.where(X>.215,X-.215,-1.)); web=np.maximum(web,np.maximum(z-.135,-.12-z)); return np.minimum(np.minimum(d,strap),web)
def mesh(name,fn,lo,hi,h,faces):
    n=[int((b-a)/h)+1 for a,b in zip(lo,hi)]; ax=[np.arange(k,dtype=F)*h+a for k,a in zip(n,lo)]; x,y,z=np.meshgrid(*ax,indexing='ij'); d=np.asarray(fn(x,y,z),F); gr=vdb.FloatGrid(background=float(h*4)); d=np.clip(d,-h*4,h*4); gr.copyFromArray(d); gr.transform=vdb.createLinearTransform(voxelSize=h)
    p,t,q=gr.convertToPolygons(isovalue=0.,adaptivity=0.); p=p+np.array(lo); me=bpy.data.meshes.new(name); me.from_pydata(p.tolist(),[],[tuple(int(i) for i in f)[::-1] for f in list(q)+list(t)]); ob=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(ob); bpy.context.view_layer.objects.active=ob
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm,faces=bm.faces); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    m=ob.modifiers.new('s','SMOOTH'); m.factor=.5; m.iterations=2; m=ob.modifiers.new('d','DECIMATE'); m.ratio=min(1,faces/len(me.polygons)); dg=bpy.context.evaluated_depsgraph_get(); e=ob.evaluated_get(dg); m2=bpy.data.meshes.new_from_object(e); ob.modifiers.clear(); ob.data=m2
    print('PART',name,n,len(m2.vertices),len(m2.polygons)); return ob
def data(ob):
    me=ob.data; p=np.empty(len(me.vertices)*3,F); me.vertices.foreach_get('co',p); N=np.empty(len(me.vertices)*3,F); me.vertices.foreach_get('normal',N); t=np.array([list(f.vertices) for f in me.polygons],np.int64); return p.reshape(-1,3),N.reshape(-1,3),t
def hexc(s): return np.array([int(s[i:i+2],16)/255 for i in (1,3,5)],F)
ALL=lambda x,y,z: np.minimum(np.minimum(np.minimum(shirt(x,y,z),jeans(x,y,z)),bag(x,y,z)),tee(x,y,z))
def shade(p,N,fn):   # soft shadow where surfaces are close together
    o=np.ones(len(p),F)
    for r,w in ((.008,.35),(.022,.35),(.05,.30)): q=(p+N*r).astype(F); o-=w*np.clip(1-np.asarray(fn(q[:,0],q[:,1],q[:,2]))/r,0,1)
    return np.clip(o,.0,1)
parts=[]
def part(name,ob,col,w=None,fn=ALL,lo=.42):
    p,N,t=data(ob); x,y,z=p[:,0],p[:,1],p[:,2]; c=col(x,y,z); c=np.broadcast_to(c,(len(p),3)).copy(); c*=(lo+(1-lo)*shade(p,N,fn))[:,None]; parts.append((name,p,t,np.clip(c,0,1),None if w is None else w(x,y,z))); me=ob.data; a=me.color_attributes.new('c','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.concatenate([c**2.2,np.ones((len(p),1))],1).astype(F).ravel())
def smooth01(v,a,b): return st(v,a,b)
# bones: 0 body, 1/2 upper arms, 3/4 forearms, 5/6 thighs, 7/8 shins (left is -x)
def w_shirt(x,y,z):
    X=np.abs(x); dA,s=cone(X,y,z,SHO,ELB+AD*.2,.0615,.0545); a=st(torso(x,y,z)-.011-dA,-.012,.030)*st(s,-.055,.065)*st(X,.12,.19); f=st(s,UA-.045,UA+.045)*a; R=x>0; W=np.zeros((len(x),9),F); W[:,0]=1-a; W[:,2]=np.where(R,a-f,0); W[:,1]=np.where(R,0,a-f); W[:,4]=np.where(R,f,0); W[:,3]=np.where(R,0,f); return W
def w_jeans(x,y,z):
    b=st(y,.80,.955)+0; t=1-b; r=st(x,-.028,.028); k=st(-y,-(KN[1]+.06),-(KN[1]-.06)); W=np.zeros((len(x),9),F); W[:,0]=b; W[:,6]=t*r*(1-k); W[:,5]=t*(1-r)*(1-k); W[:,8]=t*r*k; W[:,7]=t*(1-r)*k; return W
def c_shirt(x,y,z):
    c=np.tile(hexc('#7ea6cc'),(len(x),1)); s=.94+.06*np.sin(x*900)*0; lin=(np.abs(np.abs(x)-gap(y)-.024)<.0022)&(z<0)&(y<1.45); c[lin]*=.84; c*= (1+.03*np.sin(y*37+x*21)*np.sin(z*43))[:,None]; by=((y-.88)/.085); bt=(np.sqrt((x-gap(y)-.012)**2+((by-np.round(by))*.085)**2)<.0048)&(z<0)&(y<1.42)&(x>0); c[bt]=hexc('#e9edf0'); return c
def c_jeans(x,y,z):
    X=np.abs(x); c=np.tile(hexc('#3a5072'),(len(x),1)); fade=.30*g(y-.66,.13)*g(X-.095,.05)*(z<0)+.16*g(y-KN[1],.05)*(z<0)+.14*g(y-.87,.05)*g(X-.08,.04)*(z>0); c=c+(hexc('#8ba3c0')-c)*fade[:,None]; seam=(np.abs(z-.003)<.0022)&(X>.09); c[seam]*=.72; hem=(np.abs(y-.062)<.0022); c[hem]*=.75; return c
def c_bag(x,y,z):
    c=np.tile(hexc('#2b3038'),(len(x),1)); c[(y<1.178)&(z>.262)]=hexc('#363d48'); c[((np.abs(z-.222)<.0045)&(y>1.05)&(np.abs(x)<.2))|((np.abs(y-1.178)<.004)&(z>.27))]=hexc('#121417'); c[(np.abs(x)<.019)&(np.abs(y-1.125)<.010)&(z>.305)]=hexc('#c9ced4'); return c
def c_skin(x,y,z):
    c=np.tile(hexc('#b07d60'),(len(x),1)); s=(x-ELB[0])*AD[0]+(y-ELB[1])*AD[1]; k=st(s,FA+.06,FA+.17)[:,None]; return c*(1-k)+hexc('#b88068')*k
def c_shoe(x,y,z):
    a,b,l,t=shoeparts(x,y,z); c=np.tile(hexc('#3d434c'),(len(x),1)); c[(t<.17)&(y>.03)]=hexc('#565d67'); c[(t>.86)&(y>.03)]=hexc('#262a30'); m=(np.abs((z+.055)+.55*(y-.055))<.0075)&(y>.036)&(y<.078); c[m]=hexc('#4d545e'); s=(a<b)&(a<l); c[s]=hexc('#eceae4'); c[s&(y<.010)]=hexc('#8d8a84'); c[(l<a)&(l<b)]=hexc('#f0efea'); return c
part('shirt',mesh('shirt',shirt,(-.45,.80,-.19),(.45,1.51,.19),.0042,9500),c_shirt,w_shirt)
part('tee',mesh('tee',tee,(-.10,.84,-.16),(.10,1.50,.10),.005,1300),lambda x,y,z:hexc('#ece9e2'))
part('jeans',mesh('jeans',jeans,(-.20,.02,-.15),(.20,1.0,.16),.0045,8000),c_jeans,w_jeans)
part('bag',mesh('bag',bag,(-.24,.95,-.17),(.24,1.50,.34),.0045,6500),c_bag)
for nm,gr in (('hand',False),('grip',True)): fn=arm(gr); part(nm,mesh(nm,fn,(.30,.70,-.11),(.66,1.18,.09),.003,2600),c_skin,None,fn,.55)
part('shoe',mesh('shoe',shoe,(-.06,-.006,-.215),(.06,.135,.08),.0026,3200),c_shoe,None,shoe,.5)
# ---- file: a JSON line, then the numbers
def write(path,parts):
    H=[]; B=bytearray()
    def put(a):
        while len(B)%4: B.append(0)
        o=len(B); B.extend(a.tobytes()); return o
    for nm,p,t,c,w in parts:
        al=c[:,3] if c.shape[1]>3 else np.ones(len(c)); h=dict(n=nm,v=len(p),t=len(t)*3); h['p']=put(np.round(p*16000).astype('<i2')); h['c']=put(np.round(np.c_[c[:,:3],al]*255).astype('u1')); h['i']=put(t.astype('<u2').ravel())
        if w is not None: k=np.argsort(-w,1)[:,:4]; q=np.take_along_axis(w,k,1); q=q/q.sum(1,keepdims=True); h['j']=put(k.astype('u1')); h['w']=put(np.round(q*255).astype('u1'))
        H.append(h)
    js=json.dumps(H,separators=(',',':')).encode(); js+=b' '*(-(len(js)+4)%4); open(path,'wb').write(struct.pack('<I',len(js))+js+bytes(B)); print('BYTES',path,len(B))
write(out[0],parts)
# ================= the other students and the peacocks: light models, many at once, moved on the graphics card =================
# colour alpha says what a vertex takes its colour from: 1 as painted, .8 top, .6 trousers, .4 skin, .2 bag
if len(out)>1:
    life=[]
    def piece(fn,lo,hi,h,faces,col,slot,w,shadefn=None):
        ob=mesh('x',fn,lo,hi,h,faces); p,N,t=data(ob); x,y,z=p.T; c=np.broadcast_to(col(x,y,z),(len(p),3)).copy(); c*=(.5+.5*shade(p,N,shadefn or fn))[:,None]; return p,t,np.c_[np.clip(c,0,1),np.full(len(p),slot)],w(x,y,z)
    def join(nm,P):
        n=0; T=[]
        for p,t,c,w in P: T.append(t+n); n+=len(p)
        life.append((nm,np.concatenate([q[0] for q in P]),np.concatenate(T),np.concatenate([q[2] for q in P]),None)); W=np.concatenate([q[3] for q in P]); life.append((nm+'_w',W/8.,np.zeros((0,3),np.int64),np.ones((len(W),3)),None))   # weights travel as three more numbers
    one=lambda *v: (lambda x,y,z: np.tile(np.array(v,F),(len(x),1))); wht=lambda x,y,z: np.ones((len(x),3),F)
    # weights: x = leg or arm (negative for an arm), y = below the knee or elbow, z = neck (peacock)
    wl=lambda x,y,z: (lambda W: np.c_[W[:,5:9].sum(1),W[:,7]+W[:,8],0*x])(w_jeans(x,y,z)); wa=lambda x,y,z: (lambda W: np.c_[-W[:,1:5].sum(1),W[:,3]+W[:,4],0*x])(w_shirt(x,y,z))
    def head(x,y,z):
        d=np.sqrt((x/.074)**2+((y-1.63)/.110)**2+((z+.012)/.092)**2); d=(d-1)*.08; e,_=cone(x,y,z,V(0,1.40,.008),V(0,1.56,.008),.055,.050); d=sm(d,e,.03); n,_=cone(x,y,z,V(0,1.645,-.098),V(0,1.605,-.112),.008,.013); d=sm(d,n,.012)
        return np.minimum(d,np.sqrt((np.abs(x)-.075)**2+((y-1.625)/1.5)**2+((z-.008))**2)-.018)
    chead=wht
    def onface(x,y):   # where the face is at this height and side
        z=np.linspace(-.16,.0,321,dtype=F); d=head(np.full_like(z,x),np.full_like(z,y),z); return float(z[np.argmax(d<0)])-.0016
    def features(girl):
        P=[];T=[];C=[]
        def patch(cx,cy,rx,ry,col,lift=0.,bow=0.,tilt=0.,n=10):   # a small soft shape laid on the face
            k=len(P); pts=[(cx,cy)]+[(cx+rx*math.cos(a),cy+ry*math.sin(a)) for a in [6.2832*q/n for q in range(n)]]
            for X,Y in pts: Y=Y+bow*((X-cx)/rx)**2+tilt*(X-cx); P.append([X,Y,onface(X,Y)-lift]); C.append(list(col)+[1.])
            T.extend([[k,k+1+q,k+1+(q+1)%n] for q in range(n)])
        for sd in (-1,1):
            patch(sd*.030,1.640,.0135,.0062 if girl else .0055,(.93,.91,.88)); patch(sd*.030,1.640,.0060,.0060 if girl else .0054,(.10,.06,.04),.0008)
            patch(sd*.030,1.6462,.0148,.0016 if girl else .0012,(.07,.05,.05),.0010,-.0030); patch(sd*.031,1.6610,.0165,.0018 if girl else .0026,(.10,.08,.07),.0006,-.0035,-sd*.10)
        patch(0,1.5790,.0200 if girl else .0210,.0040 if girl else .0026,(.66,.30,.30) if girl else (.50,.28,.24),.0004,.0045); n=len(P); return np.array(P,F),np.array(T),np.array(C),np.zeros((n,3),F)
    def hairm(x,y,z):
        d=(np.sqrt((x/.084)**2+((y-1.648)/.112)**2+((z+.004)/.102)**2)-1)*.088; d=d-.004*wr(x+z,y,150); return np.maximum(d,np.maximum(np.where(z>.012,1.572,np.where((np.abs(x)>.058)&(z>-.045),1.628,1.676))-y,-z-.090))
    def hairw(x,y,z):
        d=(np.sqrt((x/.088)**2+((y-1.645)/.118)**2+((z-.002)/.106)**2)-1)*.09; b,_=cone(x,y,z,V(0,1.60,.055),V(0,1.33,.085),.070,.040); d=sm(d,b,.04)-.003*wr(x,y*.3,210); return np.maximum(d,np.minimum(1.716-9*x*x-y,-z-.030))
    hemk=lambda x,z:.60+0*x
    def kurta(x,y,z):
        d=torso(x*1.06,y,z*1.04)-.010; fl=column(x,y,z,smoothT([[1.05,.150,.105,.0],[.95,.168,.122,.003],[.80,.186,.138,.005],[.58,.205,.150,.006]])); d=np.where(y<1.0,np.minimum(d,fl),d); a=np.arctan2(x,-z); d=d-.006*st(-y,-1.0,-.7)*np.sin(a*9); sl,_=sleeve(x,y,z); d=sm(d,sl,.03)
        nk=np.sqrt(x*x+((z+.006)*.9)**2)-.064; return np.maximum(np.maximum(d,.60-y),np.maximum(y-1.462,-np.maximum(nk,1.43-y)))
    def topm(x,y,z): d=sm(torso(x,y,z)-.010-.003*wr(y+.3*x,z,60)*st(-y,-1.25,-.95),sleeve(x,y,z)[0],.032); nk=np.sqrt(x*x+((z+.006)*.9)**2)-.062; return np.maximum(np.maximum(d,.845-y),np.maximum(y-1.462,-np.maximum(nk,1.43-y)))
    # ---- summer clothes: a dress, a pleated skirt with a tucked-in tee, shorts with a loose tee
    def slim(x,y,z): return torso(x*(1.06+.17*g(y-1.09,.085)),y,z*(1.06+.07*g(y-1.09,.085)))
    def neck(x,y,z,d,hem,v=1.345):   # a soft, slight V at the front
        nk=np.sqrt(x*x+((z+.010)*.85)**2)-.074; d=np.maximum(np.maximum(d,hem-y),np.maximum(y-1.455,-np.maximum(nk,1.425-y))); return np.maximum(d,-np.maximum(np.abs(x)-.60*(y-v),z+.01))
    def skin(x,y,z): return np.maximum(np.maximum(slim(x,y,z)+.001,np.abs(x)-.10),np.maximum(1.30-y,y-1.45))
    def short(x,y,z,L=.125): d,s_=cone(np.abs(x),y,z,SHO+V(-.020,-.004,0),ELB,.0565,.060); return np.maximum(d-.0016*wr(s_,z,90),s_-L)
    def flare(x,y,z,T,n,a): an=np.arctan2(x,-z); return column(x,y,z,smoothT(T))-a*st(-y,-.98,-.60)*np.sin(an*n+1.1*np.sin(an*2+y*3))
    def dress(x,y,z): d=slim(x,y,z)-.007-.0025*wr(y*.8+np.abs(x)*.6,z,70)*g(y-1.13,.05); fl=flare(x,y,z,[[1.12,.116,.088,.0],[1.02,.138,.104,.002],[.85,.176,.142,.004],[.62,.206,.176,.004],[.44,.226,.198,.004]],9,.011); d=np.where(y<1.07,np.minimum(d,fl),d); d=sm(d,short(x,y,z,.105),.025); d=d-.0045*(np.abs(y-1.085)<.012); return neck(x,y,z,d,.44)
    def mini(x,y,z): d=slim(x,y,z)-.007-.0025*wr(y*.8+np.abs(x)*.6,z,70)*g(y-1.13,.05); fl=flare(x,y,z,[[1.12,.116,.088,.0],[1.02,.142,.108,.002],[.88,.186,.152,.004],[.74,.216,.186,.004],[.62,.238,.210,.004]],11,.015); d=np.where(y<1.07,np.minimum(d,fl),d); d=sm(d,short(x,y,z,.070)-.006,.025); d=d-.0045*(np.abs(y-1.085)<.014); return neck(x,y,z,d,.635)   # short fit-and-flare dress
    def pleat(x,y,z): an=np.arctan2(x,-z); d=column(x,y,z,smoothT([[1.06,.138,.106,.0],[.99,.156,.121,.002],[.86,.188,.154,.004],[.74,.212,.180,.004],[.63,.230,.200,.004]]))-.009*st(-y,-1.0,-.80)*np.sin(an*16)-.004*(y>1.022); return np.maximum(np.maximum(d,.645-y),y-1.05)   # short pleated skirt
    def skirt(x,y,z): d=flare(x,y,z,[[1.06,.138,.106,.0],[.99,.154,.119,.002],[.84,.180,.146,.004],[.62,.196,.164,.004],[.42,.212,.182,.004]],8,.010)-.004*(y>1.022); return np.maximum(np.maximum(d,.42-y),y-1.05)
    def tuck(x,y,z): return neck(x,y,z,sm(slim(x,y,z)-.005-.002*wr(y,x,70)*g(y-1.08,.05),short(x,y,z,.085),.022),1.0)
    def loose(x,y,z): d=sm(slim(x*.93,y,z*.95)-.010-.003*wr(y+.3*x,z,55)*st(-y,-1.25,-1.0),short(x,y,z,.150)-.005,.03); return neck(x,y,z,d,.985)
    def wide(x,y,z):   # high-waist, wide-leg jeans
        X=np.abs(x); d1,_=cone(X,y,z,HP+V(.003,-.005,.003),KN+V(.006,0,0),.084,.074); d2,s2=cone(X,y,z,KN+V(.006,0,0),AN+V(.010,-.02,.004),.074,.090); d=sm(d1,d2-.003*wr(s2,x,60)*st(s2,.15,.35),.02); pel=column(x,y,z,smoothT([[1.07,.142,.108,.0],[1.0,.154,.117,.003],[.90,.168,.120,.008],[.82,.168,.116,.010],[.77,.150,.098,.006]])); d=sm(smx(pel,.815-y,.03),d,.05)-.004*(y>1.022); return np.maximum(np.maximum(d,.035-y),y-1.052)
    def waves(x,y,z):   # loose, wavy, shoulder length
        d=(np.sqrt((x/.091)**2+((y-1.645)/.122)**2+((z-.004)/.109)**2)-1)*.092; X=np.abs(x); b,_=cone(X,y,z,V(.045,1.62,.040),V(.066,1.395,.050),.056,.040); b2,_=cone(x,y,z,V(0,1.60,.060),V(0,1.38,.085),.066,.048); d=sm(d,sm(b,b2,.03),.03)-.0045*np.sin(y*62+X*30)*st(-y,-1.64,-1.50)-.002*wr(x,y*.3,190); pt=x-.018; return np.maximum(d,np.minimum(1.722-7*pt*pt-y,-z-.030-.25*np.clip(1.62-y,0,.1)))
    def sling(x,y,z):   # a small bag worn across
        b=rbox(x,y,z,V(.190,.925,.010),V(.026,.060,.082),.018)-.002*((y<.935)&(x>.2)); o=slim(x,y,z)-.011; ln=(x*.80+(y-1.20)*.60); t=np.maximum(np.maximum(o-.004,-(o+.006)),np.abs(ln)-.0075); return np.minimum(b,np.maximum(np.maximum(t,y-1.452),.96-y))
    def shorts(x,y,z):
        X=np.abs(x); d,_=cone(X,y,z,HP+V(.004,-.005,.003),KN+V(.008,0,0),.088,.088); pel=column(x,y,z,smoothT([[1.06,.130,.098,.0],[.97,.152,.110,.004],[.88,.170,.117,.010],[.80,.172,.116,.010]])); d=sm(np.maximum(pel,.80-y),d,.03)-.002*wr(y,x,80); return np.maximum(np.maximum(d,.655-y),y-1.05)
    def legs(x,y,z):
        X=np.abs(x); a_,_=cone(X,y,z,HP,KN,.078,.049); b_,s2=cone(X,y,z,KN,AN+V(0,-.02,.004),.047,.033); return np.maximum(sm(a_,b_-.008*g(s2-.11,.08)*(z>-.01),.02),.055-y)
    def tail(x,y,z):   # hair tied up
        d=(np.sqrt((x/.082)**2+((y-1.645)/.114)**2+((z-.002)/.103)**2)-1)*.088; d=np.maximum(d,np.where(z>.020,1.59,np.where(np.abs(x)>.055,1.635,1.716-9*x*x))-y); e,_=cone(x,y,z,V(0,1.70,.100),V(0,1.66,.150),.026,.034); e2,_=cone(x,y,z,V(0,1.66,.150),V(0,1.46,.150),.034,.012); return sm(d,sm(e,e2,.02),.012)-.002*wr(x,y*.3,210)
    def both(fn):   # left and right
        return lambda x,y,z: fn(np.abs(x),y,z)
    ab=both(arm(False)); shoes=lambda x,y,z: shoe(np.abs(x)-.088,y,z); wsh=lambda x,y,z: np.c_[1+0*x,1+0*x,0*x]
    def warm(x,y,z): s=(np.abs(x)-SHO[0])*AD[0]+(y-SHO[1])*AD[1]; return np.c_[-1+0*x,st(s,UA-.03,UA+.03),0*x]
    def wk(x,y,z): W=wa(x,y,z); k=.75*st(-y,-.92,-.62); W[:,0]=np.where(y<.95,k*st(np.abs(x),.0,.09),W[:,0]); W[:,1]=np.where(y<.95,0,W[:,1]); return W
    z0=one(0,0,0); LH=((-.11,1.38,-.15),(.11,1.79,.14)); LA=((-.66,.70,-.11),(.66,1.18,.09))
    def wsk(x,y,z): k=.92*st(-y,-.95,-.66)*st(np.abs(x),.0,.07); return np.c_[k,0*x,0*x]
    def wdr(x,y,z): W=wa(x,y,z); W[:,1]=0; W[:,0]=np.where(y<.99,wsk(x,y,z)[:,0],W[:,0]); return W
    def wte(x,y,z): W=wa(x,y,z); W[:,1]=0; W[:,0]=np.where(y<.97,0,W[:,0]); return W
    KIT=(('man',topm,hairm,wa,jeans,wl,bag),('woman',kurta,hairw,wk,jeans,wl,bag),('dress',dress,waves,wdr,None,None,sling),('skirt',tuck,waves,wte,skirt,wsk,sling),('shorts',loose,tail,wte,shorts,wl,bag),('wide',tuck,waves,wte,wide,wl,bag),('mini',mini,waves,wdr,None,None,sling),('pleat',tuck,tail,wte,pleat,wsk,sling))
    def upper(x,y,z): d,s_=cone(np.abs(x),y,z,SHO+AD*.07,ELB+AD*.03,.0440,.0415); return d
    def down(q,by=.022): q[0][:,1]-=by; return q
    for nm,top,hair,wt,low,wlow,carry in KIT:
        fullf=lambda x,y,z,top=top,low=low or legs,carry=carry: np.minimum(np.minimum(top(x,y,z),low(x,y,z)),carry(x,y,z))
        join(nm,[piece(top,(-.45,.53,-.24),(.45,1.50,.24),*((.009,1000) if nm in ('man','woman') else (.0062,1700)),wht,.8,wt,fullf),*([piece(low,(-.27,.02,-.24),(.27,1.07,.24),*((.008,760) if low is jeans else (.0068,1000)),wht,.6,wlow,fullf)] if low else []),*([piece(legs,(-.20,.02,-.15),(.20,1.0,.16),.007,420,wht,.4,wl,fullf)] if low not in (jeans,wide) else []),*([piece(skin,(-.11,1.28,-.14),(.11,1.47,.02),.007,150,wht,.4,z0)] if low is not jeans else []),piece(carry,(-.24,.84,-.17),(.24,1.50,.34),*((.008,620) if carry is bag else (.0048,800)),wht,.2,z0),piece(ab,*LA,.0055,620,wht,.4,warm),*([piece(upper,(-.42,1.05,-.07),(.42,1.38,.07),.007,260,wht,.4,warm)] if low is not jeans else []),
            piece(shoes,(-.16,-.006,-.215),(.16,.135,.08),.005,360,lambda x,y,z: np.where((y<.03)[:,None],.9,.24 if nm=='man' else .80)*np.ones(3),1.,wsh),down(piece(head,*LH,.0055,900,chead,.4,z0)),down(piece(hair,(-.12,1.25,-.15),(.12,1.79,.20),.006,420 if nm=='man' else 760,lambda x,y,z: np.tile(np.array([.13,.10,.09] if nm in ('man','woman') else [.24,.155,.115],F),(len(x),1))*(1+.16*np.sin(x*260+y*22))[:,None],1.,z0)),down(features(nm!='man'))])
    # ---- peafowl: -z is forward; the long train is made in the browser because it opens
    NK=[(0,.545,-.13,.082),(0,.64,-.205,.060),(0,.76,-.222,.044),(0,.88,-.225,.036),(0,.965,-.238,.033)]
    def bird(x,y,z):
        c,s=math.cos(.30),math.sin(.30); yy=(y-.50)*c+(z-.02)*s; zz=-(y-.50)*s+(z-.02)*c; d=(np.sqrt((x/.118)**2+(yy/.128)**2+(zz/.245)**2)-1)*.118
        for a,b in zip(NK,NK[1:]): e,_=cone(x,y,z,V(*a[:3]),V(*b[:3]),a[3],b[3]); d=sm(d,e,.035)
        d=sm(d,np.sqrt(x*x+((y-.985)/1.0)**2+((z+.258)/1.25)**2)-.037,.015); e,_=cone(x,y,z,V(0,.984,-.290),V(0,.968,-.352),.013,.0045); d=sm(d,e,.006)
        t,_=cone(x,y,z,V(0,.47,.18),V(0,.36,.46),.060,.030); t=np.maximum(t,np.abs((y-.47)+(z-.18)*.39)-.028); d=sm(d,t,.04); X=np.abs(x); w,_=cone(X,y,z,V(.085,.545,-.08),V(.070,.42,.26),.055,.022); d=sm(d,w,.012)
        for a,b,r0,r1 in ((V(.055,.42,.0),V(.055,.28,.03),.046,.017),(V(.055,.28,.03),V(.055,.02,.005),.0115,.0095),(V(.055,.016,.03),V(.055,.012,-.085),.007,.006),(V(.055,.014,-.01),V(.092,.012,-.070),.007,.005),(V(.055,.014,-.01),V(.018,.012,-.070),.007,.005)): e,_=cone(X,y,z,a,b,r0,r1); d=sm(d,e,.008)
        return d
    def wb(x,y,z): n=st(y,.56,.80)*(z<-.06); leg=st(-y,-.40,-.34); return np.c_[leg,leg*st(-y,-.30,-.26),n]
    def face(c,x,y,z,base):
        h=(y>.945)&(z<-.20); X=np.abs(x); w=h&(z<-.262)&(X>.018)&((np.abs(y-1.000)<.0065)|(np.abs(y-.968)<.008)); c[w]=(.93,.93,.90); c[h&(np.sqrt((z+.279)**2+(y-.985)**2)<.0085)&(X>.02)]=(.05,.04,.03); c[h&(z<-.302)]=(.48,.45,.42); return c
    def ccock(x,y,z):
        k=st(y,.50,.60)[:,None]; c=np.array([.02,.22,.20],F)*(1-k)+np.array([.02,.16,.72],F)*k; g1=(np.exp(-((y-.57)/.06)**2)*(z<-.02))[:,None]; c=c*(1-.6*g1)+np.array([.0,.42,.50],F)*.6*g1
        w=(np.abs(x)>.062)&(y>.38)&(z>-.13)&(z<.30)|((y>.52)&(z>-.06)&(z<.2)); b=.5+.5*np.sin(z*330+np.sin(y*210+x*90)*2.0); c[w]=(np.array([.16,.15,.14],F)+np.array([.62,.58,.50],F)*b[:,None])[w]; br=(z>.22)&(y<.50); c[br]=(.30,.20,.12); lg=(y<.40)&(np.abs(x)>.01)&(z<.12)&(y<.37); c[lg]=(.62,.53,.44); c[y<.27]=(.45,.40,.36); return face(c,x,y,z,0)
    def chen(x,y,z):
        c=np.tile(np.array([.40,.31,.22],F),(len(x),1)); c*= (.9+.14*np.sin(z*160+x*120)*np.sin(y*150))[:,None]; n=(st(y,.60,.68)*(1-st(y,.86,.95)))[:,None]; c=c*(1-n)+np.array([.10,.36,.24],F)*n; u=(y<.46)&(z<.15); c[u]=(.84,.80,.72); c[y<.27]=(.50,.44,.38); return face(c,x,y,z,0)
    ob=mesh('bird',bird,(-.16,-.01,-.37),(.16,1.04,.50),.006,3000); p,N,t=data(ob); x,y,z=p.T; sh=(.5+.5*shade(p,N,bird))[:,None]; W=wb(x,y,z)
    for nm,cf in (('cock',ccock),('hen',chen)):
        q=[(p,t,np.c_[np.clip(cf(x,y,z)*sh,0,1),np.ones(len(p))],W)]   # and the crest: five little fans on stalks
        cp=[];ct=[];cc=[]
        for i in range(-2,3):
            an=.30*i+.12; d=V(0,math.cos(an),math.sin(an)); s=V(0,-d[2],d[1]); o=V(0,1.016,-.252); k=len(cp); cp+= [o-s*.0016,o+s*.0016,o+d*.046-s*.0016,o+d*.046+s*.0016,o+d*.040,o+d*.054-s*.0095,o+d*.054+s*.0095,o+d*.066]; ct+=[[k,k+1,k+2],[k+1,k+3,k+2],[k+4,k+6,k+5],[k+5,k+6,k+7]]; cc+=[[.10,.14,.16]]*4+[[.03,.30,.62] if nm=='cock' else [.25,.30,.18]]*4
        q.append((np.array(cp,F),np.array(ct),np.c_[np.array(cc,F),np.ones(len(cc))],np.tile(np.array([0,0,1.],F),(len(cp),1)))); join(nm,q)
    write(out[1],life)
