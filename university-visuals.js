(() => {
  'use strict';
  window.UniversityVisuals=({B,palette,number,panel,surface,plot,line,dot})=>{
    const amber='#a45e22';
    const warm='#f2dfc9';
    const math=s=>'⟦'+s+'⟧';
    const fmt=(x,d=3)=>number(x,d);
    const frame=(xmin,xmax,ymin,ymax,xticks,yticks)=>({xmin,xmax,ymin,ymax,xticks,yticks});
    const plotter=(p,axes,draw)=>surface(p.canvas,(ctx,w,h)=>plot(ctx,w,h,axes,scales=>draw(ctx,scales)));
    const hollow=(ctx,x,y,color=palette.teal)=>{
      dot(ctx,x,y,color,5.2);dot(ctx,x,y,'white',3.2);
    };

    function approach(root){
      const p=panel(root,B('Shrink the step. Compare the two coloured heights, then look at the value at zero.',
        'Kecilkan langkah. Bandingkan tinggi kedua titik berwarna, lalu lihat nilai tepat di nol.'),
        B('Left and right approaches to zero on three different graphs.','Pendekatan dari kiri dan kanan ke nol pada tiga grafik.'));
      let mode=0,d=.4;
      const values=[.8,.4,.2,.1,.04,.01];
      const defs=[
        {left:x=>2+x,right:x=>2+x,left0:2,at:3.5},
        {left:x=>2+x/2,right:x=>1+x*x/3,left0:2,at:1},
        {left:x=>1/x,right:x=>1/x}
      ];
      const axes=frame(-1.3,1.3,-5.3,5.4,[-1,0,1],[-4,-2,0,1,2,4]);
      const render=plotter(p,axes,(ctx,{X,Y,curve})=>{
        const m=defs[mode],edge=mode===2?.04:0;
        curve(m.left,-1.3,-edge,palette.teal);
        curve(m.right,edge,1.3,amber);
        if(mode!==2){
          hollow(ctx,X(0),Y(m.left0));
          dot(ctx,X(0),Y(m.at),palette.dark,5);
        }
        for(const [x,f,color] of [[-d,m.left,palette.teal],[d,m.right,amber]]){
          const y=f(x);
          if(y>=axes.ymin&&y<=axes.ymax)dot(ctx,X(x),Y(y),color,5);
        }
      });
      function update(){
        const m=defs[mode];
        render();
        let read=B('Left','Kiri')+' '+math('f('+fmt(-d)+')='+fmt(m.left(-d),5))+' · '+B('Right','Kanan')+' '+math('f('+fmt(d)+')='+fmt(m.right(d),5))+'. ';
        read+=mode===2?B('The heights keep moving outside the graph window.','Tingginya terus bergerak keluar dari jendela grafik.'):
          B('The value at zero is','Nilai tepat di nol adalah')+' '+math('f(0)='+fmt(m.at))+'.';
        p.say(read);
      }
      p.legend([[B('From the left','Dari kiri'),palette.teal],[B('From the right','Dari kanan'),amber]]);
      p.choices([[0,B('Hole','Lubang')],[1,B('Jump','Lompatan')],[2,B('Asymptote','Asimtot')]],0,x=>{mode=x;update();});
      p.range(B('Distance to zero','Jarak ke nol'),0,5,1,1,i=>{d=values[i];update();},i=>fmt(values[i]));
      update();
    }

    function taylor(root){
      const p=panel(root,B('Move away from the centre. Compare the tangent estimate and the quadratic estimate.',
        'Geser menjauh dari pusat. Bandingkan hampiran garis singgung dan hampiran kuadrat.'),
        B('Square-root curve overlaid with its Taylor polynomial at x equals 9.','Grafik akar dan polinom Taylor di x sama dengan 9.'));
      const f=Math.sqrt;
      let degree=1,x=10;
      const approx=u=>3+(u-9)/6-(degree===2?(u-9)**2/216:0);
      const render=plotter(p,frame(6,13,2.4,3.72,[6,7,8,9,10,11,12,13],[2.5,3,3.5]),(ctx,{X,Y,curve})=>{
        curve(f);curve(approx,6,13,amber,2,[5,4]);
        dot(ctx,X(9),Y(3),palette.dark);
        line(ctx,[[X(x),Y(f(x))],[X(x),Y(approx(x))]],palette.axis,2);
        dot(ctx,X(x),Y(f(x)));dot(ctx,X(x),Y(approx(x)),amber,3);
      });
      function update(){
        p.say(B('At','Pada')+' '+math('x='+fmt(x,2))+', '+B('the signed error','galat bertanda')+' '+math('f(x)-P_'+degree+'(x)\\approx '+fmt(f(x)-approx(x),6))+'.');
        render();
      }
      p.legend([[math('\\sqrt{x}'),palette.teal],[B('Taylor estimate','Hampiran Taylor'),amber,true]]);
      p.choices([[1,B('Linear','Linear')],[2,B('Quadratic','Kuadrat')]],1,i=>{degree=i;update();});
      p.range('x',6,13,.1,x,v=>{x=v;update();});
      update();
    }

    function radical(root){
      const p=panel(root,B('Move the angle and follow its horizontal coordinate. Notice how a change of variable changes the bounds.',
        'Geser sudut dan perhatikan koordinat mendatarnya. Amati cara perubahan variabel mengubah batas integral.'),
        B('An arc with radius 2, a marked angle, and a shaded area under the arc.','Busur berjari-jari 2, sudut yang ditandai, dan arsiran di bawah busur.'));
      const f=x=>Math.sqrt(Math.max(0,4-x*x));
      let angle=30;
      const render=plotter(p,frame(-.25,2.3,-.24,2.28,[0,1,2],[0,1,2]),(ctx,{X,Y,curve,shade})=>{
        const x=2*Math.sin(angle*Math.PI/180);
        shade(0,x,f,()=>0);curve(f,0,2);
        line(ctx,[[X(0),Y(0)],[X(x),Y(f(x))]],amber,2);
        line(ctx,[[X(x),Y(0)],[X(x),Y(f(x))]],amber,1,[5,4]);
        dot(ctx,X(x),Y(f(x)),amber);
      });
      function update(){
        const r=angle*Math.PI/180;
        p.say(math('\\theta\\approx '+fmt(r))+' · '+math('x=2\\sin\\theta\\approx '+fmt(2*Math.sin(r)))+' · '+math('\\sqrt{4-x^2}=2\\cos\\theta\\approx '+fmt(2*Math.cos(r))));
        render();
      }
      p.range(B('Angle from the vertical','Sudut dari arah vertikal'),0,90,1,angle,v=>{angle=v;update();},v=>v+'°');
      update();
    }

    function sums(root){
      const p=panel(root,B('Add rectangles. The right endpoint of each strip fixes its height.',
        'Tambah jumlah persegi panjang. Titik kanan tiap irisan menentukan tingginya.'),
        B('Right-endpoint rectangles over the curve y equals x squared.','Persegi panjang bertitik kanan di atas kurva y sama dengan x kuadrat.'));
      let n=5;
      const render=plotter(p,frame(-.08,1.09,-.08,1.13,[0,.25,.5,.75,1],[0,.25,.5,.75,1]),(ctx,{X,Y,curve})=>{
        for(let k=1;k<=n;k++){
          const a=(k-1)/n,b=k/n,v=b*b;
          ctx.fillStyle=palette.blue;ctx.fillRect(X(a),Y(v),X(b)-X(a),Y(0)-Y(v));
          line(ctx,[[X(a),Y(0)],[X(a),Y(v)],[X(b),Y(v)],[X(b),Y(0)]],palette.axis,1);
        }
        curve(x=>x*x,0,1);
      });
      function update(){
        const sum=(n+1)*(2*n+1)/(6*n*n);
        p.say(math('\\Delta x=1/'+n)+' · '+B('Rectangle total','Jumlah luas persegi panjang')+' '+math('S_n\\approx '+fmt(sum,5))+'.');
        render();
      }
      p.range(B('Number of strips','Jumlah irisan'),2,60,1,n,v=>{n=v;update();});
      update();
    }

    function singular(root){
      const p=panel(root,B('Shrink the symmetric gap. Compare each side before adding the values.',
        'Kecilkan celah simetris. Bandingkan tiap sisi sebelum menjumlahkan nilainya.'),
        B('Positive and negative regions under the two branches of one over x.','Daerah positif dan negatif pada kedua cabang fungsi satu per x.'));
      const f=x=>1/x;
      let e=.45;
      const render=plotter(p,frame(-2.22,2.22,-5.5,5.5,[-2,-1,0,1,2],[-4,-2,0,2,4]),(ctx,{curve,shade})=>{
        shade(-2,-e,()=>0,f,warm);shade(e,2,f,()=>0);
        curve(f,-2,-.045,amber);curve(f,.045,2);
      });
      function update(){
        p.say(B('Left integral','Integral kiri')+' '+math('\\approx '+fmt(Math.log(e/2)))+' · '+B('Right integral','Integral kanan')+' '+math('\\approx '+fmt(Math.log(2/e)))+' · '+B('Symmetric sum','Jumlah simetris')+' '+math('=0')+'.');
        render();
      }
      p.range('ε',.05,1,.01,e,v=>{e=v;update();});
      update();
    }

    function parametric(root){
      const p=panel(root,B('Follow the point. The shading grows horizontally, while the dashed line shows the direction of motion.',
        'Ikuti titiknya. Arsiran bertambah ke arah mendatar, sedangkan garis putus-putus menunjukkan arah gerak.'),
        B('Parametric path for x equals t squared and y equals t cubed.','Kurva parametrik x sama dengan t kuadrat dan y sama dengan t kubik.'));
      let t=.75;
      const f=x=>x**1.5;
      const render=plotter(p,frame(-.09,1.2,-.12,1.24,[0,.25,.5,.75,1],[0,.25,.5,.75,1]),(ctx,{X,Y,curve,shade})=>{
        const x=t*t,y=t**3;
        shade(0,x,f,()=>0);curve(f,0,1);
        line(ctx,[[X(x),Y(y)],[X(x+.19*t),Y(y+.285*t*t)]],amber,2,[4,3]);
        dot(ctx,X(x),Y(y),amber);
      });
      function update(){
        p.say(math('t='+fmt(t,2))+' · '+math('x='+fmt(t*t))+' · '+B('Speed','Kelajuan')+' '+math('\\approx '+fmt(t*Math.sqrt(4+9*t*t)))+'.');
        render();
      }
      p.range('t',0,1,.01,t,v=>{t=v;update();});
      update();
    }

    function geometry(root){
      const p=panel(root,B('Try both pictures. Look at where the radius starts in each one.',
        'Coba kedua gambar. Perhatikan dari mana jari-jari diukur pada masing-masing gambar.'),
        B('A polar region and a vertical slice measured from a shifted axis.','Daerah polar dan irisan vertikal yang diukur dari sumbu bergeser.'));
      let mode='polar',theta=62,x=.6;
      const drawPolar=(ctx,w,h)=>{
        const scale=Math.min((h-40)/2.2,(w-40)/2.6),cx=w/2,cy=h-23;
        const point=a=>{const r=2*Math.sin(a);return[cx+scale*r*Math.cos(a),cy-scale*r*Math.sin(a)];};
        line(ctx,[[20,cy],[w-21,cy]],palette.axis,1);
        line(ctx,[[cx,17],[cx,cy]],palette.axis,1);
        const trace=Array.from({length:81},(_,i)=>point(Math.PI*i/80));
        const part=Array.from({length:81},(_,i)=>point(theta*Math.PI*i/14400));
        ctx.beginPath();ctx.moveTo(cx,cy);part.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();ctx.fillStyle=palette.blue;ctx.fill();
        line(ctx,trace,palette.teal,2.4);line(ctx,[[cx,cy],part.at(-1)],amber,2);
        dot(ctx,cx,cy,palette.dark);dot(ctx,...part.at(-1),amber);
      };
      const drawWasher=(ctx,w,h)=>plot(ctx,w,h,frame(-.15,1.14,-.18,2.2,[0,.5,1],[0,1,2]),({X,Y,curve,shade})=>{
        shade(0,1,t=>t,()=>0);curve(t=>t,0,1);curve(()=>2,-.15,1.14,palette.axis,1.6,[5,4]);
        line(ctx,[[X(x-.016),Y(0)],[X(x-.016),Y(2)]],palette.teal,2.5);
        line(ctx,[[X(x+.016),Y(x)],[X(x+.016),Y(2)]],amber,2.5);
        dot(ctx,X(x),Y(x),amber);
      });
      const render=surface(p.canvas,(ctx,w,h)=>mode==='polar'?drawPolar(ctx,w,h):drawWasher(ctx,w,h));
      function update(){
        thetaControl.closest('label').hidden=mode!=='polar';
        xControl.closest('label').hidden=mode!=='washer';
        if(mode==='polar'){
          p.legend([[B('Polar radius','Jari-jari polar'),amber]]);
          p.say(math('\\theta\\approx '+fmt(theta*Math.PI/180))+' · '+math('r\\approx '+fmt(2*Math.sin(theta*Math.PI/180)))+'. '+B('The radius starts at the pole.','Jari-jari diukur dari kutub.'));
        }else{
          p.legend([[B('Outer radius','Jari-jari luar'),palette.teal],[B('Inner radius','Jari-jari dalam'),amber]]);
          p.say(math('x='+fmt(x,2))+' · '+math('R=2')+' · '+math('r='+fmt(2-x,2))+'. '+B('Both distances start at y = 2.','Kedua jarak diukur dari y = 2.'));
        }
        render();
      }
      p.choices([['polar',B('Polar area','Luas polar')],['washer',B('Washer slice','Irisan cincin')]],mode,value=>{mode=value;update();});
      const thetaControl=p.range(B('Angle','Sudut'),0,180,1,theta,v=>{theta=v;update();},v=>v+'°');
      const xControl=p.range('x',0,1,.01,x,v=>{x=v;update();});
      update();
    }

    function slices(root){
      const p=panel(root,B('Change the direction of slicing. The region is the same, but the start and end of a strip change.',
        'Ganti arah irisan. Daerahnya sama, tetapi titik awal dan akhir irisan berubah.'),
        B('A triangle with either a horizontal or vertical moving slice.','Segitiga dengan irisan horizontal atau vertikal yang bisa digeser.'));
      let mode='vertical',a=.85;
      const render=plotter(p,frame(-.16,2.22,-.16,2.23,[0,1,2],[0,1,2]),(ctx,{X,Y,curve,shade})=>{
        shade(0,2,x=>x,()=>0);curve(x=>x,0,2);line(ctx,[[X(2),Y(0)],[X(2),Y(2)]],palette.teal,2);
        const ends=mode==='vertical'?[[a,0],[a,a]]:[[a,a],[2,a]];
        line(ctx,ends.map(([x,y])=>[X(x),Y(y)]),amber,3);
        ends.forEach(([x,y])=>dot(ctx,X(x),Y(y),amber,3.8));
      });
      function update(){
        p.say(mode==='vertical'?math('x='+fmt(a))+' · '+B('From bottom to top','Dari bawah ke atas')+' '+math('0\\le y\\le'+fmt(a)):
          math('y='+fmt(a))+' · '+B('From left to right','Dari kiri ke kanan')+' '+math(fmt(a)+'\\le x\\le2'));
        render();
      }
      p.choices([['vertical',B('Vertical','Vertikal')],['horizontal',B('Horizontal','Horizontal')]],mode,value=>{mode=value;update();});
      p.range(B('Slice position','Posisi irisan'),0,2,.01,a,v=>{a=v;update();});
      update();
    }

    return {'10.0':approach,'13.3':taylor,'13.5':radical,'13.6':sums,
      '13.7':singular,'13.8':parametric,'13.9':geometry,'13.11':slices};
  };
})();
