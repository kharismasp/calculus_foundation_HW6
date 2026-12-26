(() => {
  'use strict';

  const pair = parts => parts.raw[0].split('§').map(part => part.trim());
  const tex = parts => parts.raw[0];
  const q = (prompt, hints, working, answer, expected='') => ({
    prompt:prompt[0], promptId:prompt[1], hintsEn:hints.map(p=>p[0]), hints:hints.map(p=>p[1]),
    workingEn:working[0], workingId:working[1],
    answer:Array.isArray(answer)?answer[0]:answer, answerId:Array.isArray(answer)?answer[1]:answer, expected,
    target:'Value requested', targetId:'Nilai yang diminta'
  });
  const add = (id,title,idea,link,formula,concept,prompt,steps,practice,feedback,explore=false) => {
    window.LESSONS[id] = {id,title:title[0],titleId:title[1],idea,link,formula,explore,feedback,
      concept:concept.map(p=>p[0]),ind:concept.map(p=>p[1]),
      example:{prompt:prompt[0],promptId:prompt[1],stepsEn:steps.map(p=>p[0]),steps:steps.map(p=>p[1])},
      practice:practice.map((item,i)=>({...item,level:['core','challenge','advanced'][i]}))};
  };

  add('10.0', pair`What does a limit measure? § Apa yang diukur oleh limit?`,
    pair`Imagine moving along a graph toward a point. A limit asks what the heights are approaching. § Bayangkan berjalan di sepanjang grafik menuju suatu titik. Limit menanyakan nilai yang didekati oleh tinggi grafiknya.`,
    pair`This is the same “getting closer” idea as the secant in 7.1. Here we follow the height first; in 10.1 we follow the slope. § Ini ide “makin dekat” seperti pada garis sekan di 7.1. Di sini amati tinggi grafik dulu. Di 10.1, perhatikan gradiennya.`,
    tex`\lim_{x\to a^-} f(x)=\lim_{x\to a^+} f(x)=L\quad\Longrightarrow\quad\lim_{x\to a}f(x)=L`,
    [
      pair`Read the left and right separately. Start at a point beside ⟦a⟧, then move closer in smaller steps. What height do you see on each side? § Baca kiri dan kanan secara terpisah. Mulai di samping ⟦a⟧, lalu ambil langkah makin kecil. Tinggi berapa yang didekati dari tiap sisi?`,
      pair`An open circle can have a limit. A solid dot records ⟦f(a)⟧. To be continuous at ⟦a⟧, the two sides must approach that same dot. § Lingkaran kosong masih bisa punya limit. Titik penuh mencatat ⟦f(a)⟧. Agar fungsi kontinu di ⟦a⟧, limit dari kedua sisi harus sama dengan nilai di titik penuh.`,
      pair`If the sides approach different heights, the two-sided limit does not exist. If the values grow without bound, describe the direction as ⟦+\infty⟧ or ⟦-\infty⟧. § Jika kedua sisi menuju tinggi berbeda, limit dua sisinya tidak ada. Jika nilainya terus membesar atau mengecil tanpa batas, tulis arahnya sebagai ⟦+\infty⟧ atau ⟦-\infty⟧.`,
      pair`For a limit as ⟦x\to\infty⟧, follow the graph farther to the right. A small factor such as ⟦1/x⟧ can shrink a bounded term to zero. § Saat ⟦x\to\infty⟧, ikuti grafik makin jauh ke kanan. Faktor seperti ⟦1/x⟧ dapat membuat suku yang terbatas mengecil menuju nol.`
    ],
    pair`Let ⟦f(x)=(x^2-1)/(x-1)⟧ for ⟦x\ne1⟧ and ⟦f(1)=5⟧. Find the limit at ⟦1⟧ and decide if ⟦f⟧ is continuous there. § Untuk ⟦x\ne1⟧, ⟦f(x)=(x^2-1)/(x-1)⟧, dan ⟦f(1)=5⟧. Cari limit di ⟦1⟧ dan tentukan apakah ⟦f⟧ kontinu di sana.`,
    [pair`Factor the numerator as ⟦(x-1)(x+1)⟧. We can cancel ⟦x-1⟧ at the nearby points because they have ⟦x\ne1⟧. § Faktorkan pembilang menjadi ⟦(x-1)(x+1)⟧. Kita boleh mencoret ⟦x-1⟧ di titik sekitar ⟦1⟧ karena di sana ⟦x\ne1⟧.`,
     pair`From both sides, ⟦x+1\to2⟧. The dot at ⟦(1,5)⟧ records a separate value. § Dari kedua sisi, ⟦x+1\to2⟧. Titik di ⟦(1,5)⟧ menunjukkan nilai fungsi yang diberikan di ⟦x=1⟧.`,
     pair`The limit is ⟦2⟧; continuity fails because ⟦2\ne5⟧. To repair it, set ⟦f(1)=2⟧. § Limitnya ⟦2⟧. Fungsi tidak kontinu karena ⟦2\ne5⟧. Agar kontinu, tetapkan ⟦f(1)=2⟧.`],
    [q(pair`Find the value of ⟦f(2)⟧ that makes ⟦f(x)=(x^2-4)/(x-2)⟧ continuous at ⟦2⟧. § Tentukan nilai ⟦f(2)⟧ agar ⟦f(x)=(x^2-4)/(x-2)⟧ kontinu di ⟦2⟧.`,
      [pair`Factor the difference of squares. § Faktorkan selisih dua kuadrat.`],pair`The nearby expression is ⟦x+2⟧, which approaches ⟦4⟧. § Di sekitarnya, fungsi sama dengan ⟦x+2⟧, yang mendekati ⟦4⟧.`,tex`⟦4⟧`,'4'),
     q(pair`For ⟦x<0⟧, ⟦g(x)=x+2⟧. For ⟦x\ge0⟧, ⟦g(x)=x^2+1⟧. Find both one-sided limits and decide if the two-sided limit exists. § Untuk ⟦x<0⟧, ⟦g(x)=x+2⟧. Untuk ⟦x\ge0⟧, ⟦g(x)=x^2+1⟧. Cari limit kiri dan kanan, lalu periksa apakah limit dua sisi ada.`,
      [pair`Read each side using its own formula. § Baca tiap sisi dengan rumusnya sendiri.`],pair`The left side approaches ⟦2⟧ and the right side approaches ⟦1⟧. Changing the value at zero cannot make the sides agree. § Dari kiri hasilnya ⟦2⟧ dan dari kanan ⟦1⟧. Mengubah nilai di nol tidak membuat kedua sisi cocok.`,tex`⟦\lim_{x\to0^-}g(x)=2,\quad\lim_{x\to0^+}g(x)=1⟧`),
     q(pair`Find ⟦\lim_{x\to\infty}(2x+\cos x)/x⟧. Give a bound that explains why. § Cari ⟦\lim_{x\to\infty}(2x+\cos x)/x⟧. Beri batas yang menjelaskan hasilnya.`,
      [pair`For ⟦x>0⟧, bound the second term between ⟦-1/x⟧ and ⟦1/x⟧. § Untuk ⟦x>0⟧, apit suku kedua di antara ⟦-1/x⟧ dan ⟦1/x⟧.`],pair`Both bounds tend to zero. The term ⟦\cos x/x⟧ is squeezed to zero, leaving ⟦2⟧. § Kedua batas menuju nol. Suku ⟦\cos x/x⟧ terjepit menuju nol, sehingga tersisa ⟦2⟧.`,tex`⟦2⟧`,'2')],
    'Baca nilai di sekitar titik dulu. Baru setelah itu periksa apakah nilai tepat di titik sama dengan limitnya.',true);

  add('13.1',pair`Inverse and logarithmic differentiation § Turunan invers dan logaritmik`,
    pair`A useful change of form makes the derivative easier. An inverse swaps input and output; a logarithm turns a moving exponent into a product. § Mengubah bentuk bisa mempermudah turunan. Fungsi invers menukar input dan output. Logaritma mengubah pangkat yang memuat variabel menjadi faktor pengali.`,
    pair`Use the chain rule from 7.2 and the derivative of the natural log from 10.3. § Gunakan aturan rantai dari 7.2 dan turunan logaritma natural dari 10.3.`,
    tex`(f^{-1})'(f(a))=\frac{1}{f'(a)}\quad(f'(a)\ne0),\qquad (\ln y)'=\frac{y'}{y}\quad(y>0)`,
    [pair`For a differentiable inverse, start from ⟦f(g(x))=x⟧. The chain rule gives ⟦f'(g(x))g'(x)=1⟧. Match the coordinates before taking the reciprocal. § Untuk invers yang dapat diturunkan, mulai dari ⟦f(g(x))=x⟧. Aturan rantai memberi ⟦f'(g(x))g'(x)=1⟧. Cocokkan koordinatnya sebelum membalik gradien.`,
     pair`For ⟦y=\arctan x⟧, rewrite ⟦\tan y=x⟧. Then ⟦\sec^2y\,y'=1⟧, and ⟦\sec^2y=1+x^2⟧. Similarly, ⟦(\arcsin x)'=1/\sqrt{1-x^2}⟧ on ⟦|x|<1⟧ using the branch where ⟦\cos y>0⟧. § Untuk ⟦y=\arctan x⟧, tulis ⟦\tan y=x⟧. Maka ⟦\sec^2y\,y'=1⟧ dan ⟦\sec^2y=1+x^2⟧. Serupa dengan itu, ⟦(\arcsin x)'=1/\sqrt{1-x^2}⟧ pada ⟦|x|<1⟧ dengan cabang ⟦\cos y>0⟧.`,
     pair`If ⟦y=u(x)^{v(x)}⟧ and ⟦u(x)>0⟧, take logs, differentiate ⟦\ln y=v\ln u⟧, then multiply by ⟦y⟧. § Jika ⟦y=u(x)^{v(x)}⟧ dan ⟦u(x)>0⟧, ambil logaritma, turunkan ⟦\ln y=v\ln u⟧, lalu kalikan dengan ⟦y⟧.`,
     pair`A hyperbolic inverse follows the same swap. Write ⟦\tanh y=(e^{2y}-1)/(e^{2y}+1)=x⟧; then ⟦e^{2y}=(1+x)/(1-x)⟧. So ⟦\operatorname{artanh}x=\tfrac12\ln((1+x)/(1-x))⟧ for ⟦|x|<1⟧. § Invers hiperbolik juga menukar input dan output. Tulis ⟦\tanh y=(e^{2y}-1)/(e^{2y}+1)=x⟧. Maka ⟦e^{2y}=(1+x)/(1-x)⟧, sehingga ⟦\operatorname{artanh}x=\tfrac12\ln((1+x)/(1-x))⟧ untuk ⟦|x|<1⟧.`],
    pair`Differentiate ⟦y=(2+x)^x⟧ for ⟦x>-2⟧. § Turunkan ⟦y=(2+x)^x⟧ untuk ⟦x>-2⟧.`,
    [pair`The base is positive, so ⟦\ln y=x\ln(2+x)⟧. § Bilangan pokoknya positif, sehingga ⟦\ln y=x\ln(2+x)⟧.`,
     pair`Differentiate the two sides. The left gives ⟦y'/y⟧ and the right gives ⟦\ln(2+x)+x/(2+x)⟧. § Turunkan kedua ruas. Ruas kiri menjadi ⟦y'/y⟧ dan ruas kanan menjadi ⟦\ln(2+x)+x/(2+x)⟧.`,
     pair`Multiply by the original ⟦y⟧ to get ⟦y'=(2+x)^x[\ln(2+x)+x/(2+x)]⟧. § Kalikan dengan ⟦y⟧ asal. Hasilnya ⟦y'=(2+x)^x[\ln(2+x)+x/(2+x)]⟧.`],
    [q(pair`Find the slope of ⟦\arctan(3x)⟧ at zero. § Cari gradien ⟦\arctan(3x)⟧ di nol.`,
      [pair`Keep the inner factor of ⟦3⟧. § Pertahankan faktor ⟦3⟧ dari fungsi dalam.`],pair`The derivative is ⟦3/(1+9x^2)⟧. § Turunannya ⟦3/(1+9x^2)⟧.`,tex`⟦3⟧`,'3'),
     q(pair`For ⟦f(x)=x+x^3⟧, find ⟦(f^{-1})'(2)⟧. § Untuk ⟦f(x)=x+x^3⟧, cari ⟦(f^{-1})'(2)⟧.`,
      [pair`Find which input gives output ⟦2⟧ first. § Cari input yang menghasilkan output ⟦2⟧ dulu.`],pair`The function is strictly increasing and ⟦f(1)=2⟧. Since ⟦f'(1)=4⟧, the inverse slope is ⟦1/4⟧. § Fungsinya naik ketat dan ⟦f(1)=2⟧. Karena ⟦f'(1)=4⟧, gradien inversnya ⟦1/4⟧.`,tex`⟦1/4⟧`,'1/4'),
     q(pair`Find the domain and derivative of ⟦\operatorname{artanh}(x/3)⟧. § Cari domain dan turunan ⟦\operatorname{artanh}(x/3)⟧.`,
      [pair`Use the logarithm form and the condition ⟦|x/3|<1⟧. § Gunakan bentuk logaritma dan syarat ⟦|x/3|<1⟧.`],pair`Write it as ⟦\tfrac12[\ln(3+x)-\ln(3-x)]⟧ on ⟦(-3,3)⟧. After differentiating, combine ⟦1/[2(3+x)]+1/[2(3-x)]⟧. § Tulis sebagai ⟦\tfrac12[\ln(3+x)-\ln(3-x)]⟧ pada ⟦(-3,3)⟧. Sesudah diturunkan, gabungkan ⟦1/[2(3+x)]+1/[2(3-x)]⟧.`,tex`⟦|x|<3,\quad 3/(9-x^2)⟧`)],
    'Pada turunan invers, ambil kebalikan gradien di titik asal yang menghasilkan output tersebut.');

  add('13.2',pair`Higher derivatives and Leibniz’s rule § Turunan tingkat tinggi dan aturan Leibniz`,
    pair`When a product is differentiated several times, each differentiation can land on either factor. Count how many times each factor was chosen. § Saat hasil kali diturunkan berulang, setiap langkah bisa mengenai salah satu faktor. Hitung berapa kali tiap faktor mendapat turunan.`,
    pair`Start with the product rule in 10.4. The coefficients follow the same pattern as binomial coefficients in Chapter 6. § Mulai dari aturan hasil kali di 10.4. Pola koefisiennya sama seperti koefisien binomial di Bab 6.`,
    tex`(uv)^{(n)}=\sum_{k=0}^{n}\binom nk u^{(k)}v^{(n-k)},\qquad u^{(0)}=u`,
    [pair`Try two derivatives first. ⟦(uv)''=u''v+2u'v'+uv''⟧. The middle term occurs twice, because either factor can be differentiated first. § Coba dua kali turunan dulu. ⟦(uv)''=u''v+2u'v'+uv''⟧. Suku tengah muncul dua kali karena faktor pertama atau kedua bisa diturunkan dulu.`,
     pair`For ⟦n⟧ derivatives, there are ⟦\binom nk⟧ ways to assign ⟦k⟧ derivatives to ⟦u⟧. For a polynomial of degree ⟦m⟧, the terms with ⟦k>m⟧ vanish. § Untuk ⟦n⟧ turunan, ada ⟦\binom nk⟧ cara memberikan ⟦k⟧ turunan ke ⟦u⟧. Untuk polinom derajat ⟦m⟧, semua suku dengan ⟦k>m⟧ hilang.`,
     pair`For ⟦e^{ax}⟧, each derivative contributes one factor ⟦a⟧. With sine or cosine, the signs and functions cycle through four derivatives. § Pada ⟦e^{ax}⟧, tiap turunan menyumbang faktor ⟦a⟧. Pada sinus dan kosinus, tanda dan fungsinya berulang setiap empat turunan.`],
    pair`Find the fourth derivative of ⟦xe^{2x}⟧. § Cari turunan keempat dari ⟦xe^{2x}⟧.`,
    [pair`Choose ⟦u=x⟧. Only ⟦u⟧ and ⟦u'⟧ survive. § Ambil ⟦u=x⟧. Hanya ⟦u⟧ dan ⟦u'⟧ yang tersisa.`,
     pair`The term with no derivative on ⟦u⟧ is ⟦x\cdot 2^4e^{2x}⟧. § Suku tanpa turunan pada ⟦u⟧ adalah ⟦x\cdot2^4e^{2x}⟧.`,
     pair`For one derivative on ⟦u⟧, there are four choices. The extra term is ⟦4\cdot2^3e^{2x}⟧, so the answer is ⟦(16x+32)e^{2x}⟧. § Untuk satu turunan pada ⟦u⟧, ada empat pilihan. Suku tambahannya ⟦4\cdot2^3e^{2x}⟧, jadi hasilnya ⟦(16x+32)e^{2x}⟧.`],
    [q(pair`Find the fourth derivative of ⟦\cos x⟧ at ⟦0⟧. § Cari turunan keempat ⟦\cos x⟧ di ⟦0⟧.`,
      [pair`Write the four-step derivative cycle. § Tulis empat langkah siklus turunannya.`],pair`After four derivatives the function is ⟦\cos x⟧ again. § Setelah empat kali turun, fungsinya kembali menjadi ⟦\cos x⟧.`,tex`⟦1⟧`,'1'),
     q(pair`Find ⟦f^{(3)}(0)⟧ for ⟦f(x)=xe^{-x}⟧. § Cari ⟦f^{(3)}(0)⟧ untuk ⟦f(x)=xe^{-x}⟧.`,
      [pair`At zero the term containing the original ⟦x⟧ vanishes. § Di nol, suku yang masih memuat ⟦x⟧ hilang.`],pair`The remaining term is ⟦\binom31(-1)^2e^0⟧. § Suku yang tersisa adalah ⟦\binom31(-1)^2e^0⟧.`,tex`⟦3⟧`,'3'),
     q(pair`Find ⟦f^{(n)}(0)⟧ for ⟦f(x)=x^2e^{2x}⟧, ⟦n\ge2⟧. § Cari ⟦f^{(n)}(0)⟧ untuk ⟦f(x)=x^2e^{2x}⟧, ⟦n\ge2⟧.`,
      [pair`Which derivative of ⟦x^2⟧ has a nonzero value at zero? § Turunan ⟦x^2⟧ yang mana bernilai tak nol di nol?`],pair`Only the second derivative contributes. Multiply ⟦2\binom n2⟧ by ⟦2^{n-2}⟧. § Hanya turunan kedua yang menyumbang. Kalikan ⟦2\binom n2⟧ dengan ⟦2^{n-2}⟧.`,tex`⟦n(n-1)2^{n-2}⟧`)],
    'Koefisien binomial menghitung banyak cara memilih langkah turunan. Cek suku yang nol sejak awal.');

  add('13.3',pair`Taylor polynomials and error § Taylor dan batas galat`,
    pair`Taylor matches a graph near a chosen centre. The remainder tells you how far the approximation can be from the true value. § Taylor membuat polinom yang mengikuti grafik di dekat titik pusat. Suku sisa memberi batas seberapa jauh hampiran dari nilai aslinya.`,
    pair`Maclaurin in 12.4 uses centre zero. Now choose any useful centre, such as a point where a root is easy to calculate. § Maclaurin di 12.4 memakai pusat nol. Sekarang pilih pusat yang memudahkan hitungan, misalnya bilangan dengan akar yang mudah dihitung.`,
    tex`P_n(a+h)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}h^k,\qquad R_n=\frac{f^{(n+1)}(\xi)}{(n+1)!}h^{n+1}`,
    [pair`Start with ⟦h=x-a⟧. The polynomial matches height, slope and successive derivatives at ⟦h=0⟧. § Mulai dari ⟦h=x-a⟧. Polinom menyamakan tinggi, gradien, dan turunan-turunan berikutnya saat ⟦h=0⟧.`,
     pair`For the smooth functions here, Taylor’s remainder uses a point ⟦\xi⟧ between ⟦a⟧ and ⟦a+h⟧. Bound the next derivative on that entire interval. Its sign can also tell you whether the estimate is high or low. § Untuk fungsi mulus di sini, sisa Taylor memakai titik ⟦\xi⟧ di antara ⟦a⟧ dan ⟦a+h⟧. Batasi turunan berikutnya di seluruh interval itu. Tandanya juga bisa menunjukkan apakah hampiran terlalu tinggi atau rendah.`,
     pair`For limits, expand far enough to see the first term left after cancellation. ⟦O(h^k)⟧ means the remainder is at most a constant times ⟦|h|^k⟧ near zero. After division by ⟦h^m⟧ it tends to zero if ⟦k>m⟧. § Untuk limit, ambil suku sampai terlihat suku pertama yang tersisa setelah pembatalan. ⟦O(h^k)⟧ berarti besar sisanya dibatasi konstanta kali ⟦|h|^k⟧ dekat nol. Setelah dibagi ⟦h^m⟧, sisanya menuju nol jika ⟦k>m⟧.`,
     pair`A bound can also come from an integral. For ⟦t>0⟧, ⟦1-t^2<1/(1+t^2)<1⟧. Integrate on ⟦[0,x]⟧ to compare ⟦\arctan x⟧ with ⟦x-x^3/3⟧ and ⟦x⟧. § Batas galat juga bisa datang dari integral. Untuk ⟦t>0⟧, ⟦1-t^2<1/(1+t^2)<1⟧. Integralkan pada ⟦[0,x]⟧ untuk membandingkan ⟦\arctan x⟧ dengan ⟦x-x^3/3⟧ dan ⟦x⟧.`],
    pair`Use the tangent at ⟦x=9⟧ to estimate ⟦\sqrt{9.3}⟧ and bound the error. § Gunakan garis singgung di ⟦x=9⟧ untuk menghampiri ⟦\sqrt{9.3}⟧ dan batasi galatnya.`,
    [pair`Write ⟦a=9⟧ and ⟦h=0.3⟧. Since ⟦f(9)=3⟧ and ⟦f'(9)=1/6⟧, the linear estimate is ⟦3+0.3/6=3.05⟧. § Ambil ⟦a=9⟧ dan ⟦h=0.3⟧. Karena ⟦f(9)=3⟧ dan ⟦f'(9)=1/6⟧, hampiran linearnya ⟦3+0.3/6=3.05⟧.`,
     pair`On the interval, ⟦f''(x)=-1/(4x^{3/2})⟧ is negative and ⟦|f''(x)|\le1/108⟧. The tangent is above the curve. § Pada interval tersebut, ⟦f''(x)=-1/(4x^{3/2})⟧ negatif dan ⟦|f''(x)|\le1/108⟧. Garis singgung ada di atas kurva.`,
     pair`The absolute error is at most ⟦(1/108)(0.3)^2/2=1/2400⟧. § Galat absolutnya paling besar ⟦(1/108)(0.3)^2/2=1/2400⟧.`],
    [q(pair`Find the quadratic coefficient of the Taylor polynomial of ⟦1/x⟧ at ⟦x=2⟧, in powers of ⟦x-2⟧. § Cari koefisien kuadrat Taylor dari ⟦1/x⟧ di ⟦x=2⟧, dalam pangkat ⟦x-2⟧.`,
      [pair`Use ⟦f''(2)/2!⟧. § Gunakan ⟦f''(2)/2!⟧.`],pair`⟦f''(2)=2/2^3=1/4⟧, so divide by two. § ⟦f''(2)=2/2^3=1/4⟧, lalu bagi dua.`,tex`⟦1/8⟧`,'1/8'),
     q(pair`Find ⟦\lim_{x\to0}(\sin x-x)/x^3⟧ using a polynomial. § Cari ⟦\lim_{x\to0}(\sin x-x)/x^3⟧ dengan polinom.`,
      [pair`The linear terms cancel. Keep the cubic term. § Suku linear habis. Pertahankan suku kubik.`],pair`⟦\sin x=x-x^3/6+O(x^5)⟧. The remainder divided by ⟦x^3⟧ tends to zero. § ⟦\sin x=x-x^3/6+O(x^5)⟧. Sisa dibagi ⟦x^3⟧ menuju nol.`,tex`⟦-1/6⟧`,'-1/6'),
     q(pair`Show that the degree-two Taylor estimate for ⟦e^{-x}⟧ centred at ⟦0⟧ and evaluated at ⟦0.2⟧ lies above ⟦e^{-0.2}⟧. Bound the error. § Buktikan bahwa hampiran Taylor derajat dua untuk ⟦e^{-x}⟧ berpusat di ⟦0⟧ berada di atas ⟦e^{-0.2}⟧. Batasi galatnya.`,
      [pair`Look at the sign and magnitude of ⟦f'''(\xi)=-e^{-\xi}⟧ for ⟦0<\xi<0.2⟧. § Lihat tanda dan besar ⟦f'''(\xi)=-e^{-\xi}⟧ pada ⟦0<\xi<0.2⟧.`],pair`The estimate is ⟦1-0.2+0.2^2/2=0.82⟧. The remainder is negative and has magnitude at most ⟦0.2^3/6=1/750⟧. § Hampirannya ⟦1-0.2+0.2^2/2=0.82⟧. Sisanya negatif dan besarnya paling banyak ⟦0.2^3/6=1/750⟧.`,tex`⟦0<0.82-e^{-0.2}\le1/750⟧`)],
    'Pilih orde sesuai pembagian yang diminta. Jika pembilang dibagi pangkat tiga, suku sampai pangkat dua bisa belum cukup.',true);

  add('13.4',pair`Rational integrals: log or arctan? § Integral rasional: log atau arktangen?`,
    pair`Factor the denominator where possible. When a quadratic stays positive, look for its derivative in the numerator, then complete the square. § Faktorkan penyebut jika bisa. Kalau bentuk kuadratnya selalu positif, cari bagian pembilang yang mirip dengan turunannya, lalu lengkapi kuadrat.`,
    pair`This builds on partial fractions from 11.4 and the inverse tangent derivative from 13.1. § Lanjutkan pecahan parsial dari 11.4 dan turunan arktangen dari 13.1.`,
    tex`\int\frac{Q'(x)}{Q(x)}\,dx=\ln|Q(x)|+C,\qquad
    \int\frac{dx}{(x-a)^2+b^2}=\frac1b\arctan\frac{x-a}{b}+C\quad(b>0)`,
    [pair`If the numerator’s degree is at least the denominator’s, divide first. For a repeated linear factor, include every power up to the multiplicity. A factor ⟦(x-a)^2⟧ needs both ⟦A/(x-a)⟧ and ⟦B/(x-a)^2⟧. § Jika derajat pembilang minimal sama dengan penyebut, lakukan pembagian polinom dulu. Untuk faktor linear berulang, masukkan tiap pangkat sampai pangkat tertingginya. Faktor ⟦(x-a)^2⟧ perlu ⟦A/(x-a)⟧ dan ⟦B/(x-a)^2⟧.`,
     pair`For a positive quadratic ⟦Q⟧, split a linear numerator into a multiple of ⟦Q'⟧ and a constant. The first piece integrates to a log. § Untuk kuadrat positif ⟦Q⟧, pisahkan pembilang linear menjadi kelipatan ⟦Q'⟧ dan sebuah konstanta. Bagian pertama memberi logaritma.`,
     pair`Complete the square in the second piece, then scale the variable to turn the denominator into ⟦1+u^2⟧. This gives an arctangent. § Lengkapi kuadrat di bagian kedua, lalu ubah skala variabel hingga penyebutnya berbentuk ⟦1+u^2⟧. Bagian ini memberi arktangen.`],
    pair`Find ⟦\int (2x+5)/(x^2+2x+5)\,dx⟧. § Cari ⟦\int (2x+5)/(x^2+2x+5)\,dx⟧.`,
    [pair`Let ⟦Q=x^2+2x+5⟧. The numerator ⟦2x+5=Q'+3⟧. § Ambil ⟦Q=x^2+2x+5⟧. Pembilangnya ⟦2x+5=Q'+3⟧.`,
     pair`The first part is ⟦\ln Q⟧ because ⟦Q=(x+1)^2+4>0⟧. § Bagian pertama menjadi ⟦\ln Q⟧ karena ⟦Q=(x+1)^2+4>0⟧.`,
     pair`In the remaining part, ⟦u=(x+1)/2⟧ gives ⟦\tfrac32\int du/(1+u^2)⟧. Together the answer is ⟦\ln Q+\tfrac32\arctan((x+1)/2)+C⟧. § Di bagian sisanya, ⟦u=(x+1)/2⟧ memberi ⟦\tfrac32\int du/(1+u^2)⟧. Jadi hasilnya ⟦\ln Q+\tfrac32\arctan((x+1)/2)+C⟧.`],
    [q(pair`Find ⟦\int dx/(x^2+16)⟧. § Cari ⟦\int dx/(x^2+16)⟧.`,[pair`Set ⟦u=x/4⟧. § Ambil ⟦u=x/4⟧.`],pair`The numerator contributes ⟦dx=4du⟧ and the denominator contributes ⟦16(1+u^2)⟧. § Pembilang memberi ⟦dx=4du⟧ dan penyebut memberi ⟦16(1+u^2)⟧.`,tex`⟦\tfrac14\arctan(x/4)+C⟧`),
     q(pair`Decompose and integrate ⟦1/[x(x-1)^2]⟧. § Uraikan dan integralkan ⟦1/[x(x-1)^2]⟧.`,
      [pair`Use denominators ⟦x,x-1,(x-1)^2⟧. § Pakai penyebut ⟦x,x-1,(x-1)^2⟧.`],pair`Clearing denominators gives ⟦1=A(x-1)^2+Bx(x-1)+Cx⟧. Evaluate at 0 and 1 to get ⟦A=C=1⟧; then ⟦B=-1⟧. § Kalikan penyebut bersama hingga ⟦1=A(x-1)^2+Bx(x-1)+Cx⟧. Masukkan 0 dan 1 sehingga ⟦A=C=1⟧. Lalu ⟦B=-1⟧.`,tex`⟦\ln|x|-\ln|x-1|-\dfrac1{x-1}+C⟧`)],
    'Periksa faktor skala saat penyebut diubah ke bentuk ⟦1+u^2⟧. Turunkan jawaban untuk mengecek koefisiennya.');

  add('13.5',pair`Trig and radical integrals § Integral trigonometri dan bentuk akar`,
    pair`Read the shape before choosing a substitution. An identity is useful when it turns the integrand into a form you already know. § Baca bentuk integrannya sebelum memilih substitusi. Identitas berguna kalau mengubah integran ke bentuk yang sudah bisa dihitung.`,
    pair`Use the change of variable and of bounds from 11.2. The domain of the new angle tells you the sign of any square root. § Pakai perubahan variabel dan batas dari 11.2. Daerah sudut baru membantu menentukan tanda akar.`,
    tex`\cos^2\theta=\frac{1+\cos(2\theta)}2,\qquad u=\tan\theta,\qquad x=a\sin\theta\ (a>0)`,
    [pair`For an even power such as ⟦\cos^4 x⟧, use the half-angle identity on each remaining square. With an odd sine power, save one ⟦\sin x\,dx⟧ and write the rest using cosine. § Untuk pangkat genap seperti ⟦\cos^4 x⟧, pakai identitas setengah sudut pada tiap kuadrat yang tersisa. Pada pangkat sinus ganjil, sisakan satu ⟦\sin x\,dx⟧ lalu ubah sisanya ke bentuk kosinus.`,
     pair`In a rational expression of ⟦\sin^2 x⟧ and ⟦\cos^2 x⟧, try ⟦u=\tan x⟧. Then ⟦dx=du/(1+u^2)⟧ and ⟦\cos^2x=1/(1+u^2)⟧. Stay on a branch where tangent is continuous. § Untuk pecahan yang memuat ⟦\sin^2 x⟧ dan ⟦\cos^2 x⟧, coba ⟦u=\tan x⟧. Maka ⟦dx=du/(1+u^2)⟧ dan ⟦\cos^2x=1/(1+u^2)⟧. Gunakan cabang tempat tangen kontinu.`,
     pair`For ⟦\sqrt{a^2-x^2}⟧, set ⟦x=a\sin\theta⟧ with ⟦-\pi/2\le\theta\le\pi/2⟧. Then ⟦a|\cos\theta|=a\cos\theta⟧. § Untuk ⟦\sqrt{a^2-x^2}⟧, ambil ⟦x=a\sin\theta⟧ dengan ⟦-\pi/2\le\theta\le\pi/2⟧. Di cabang ini ⟦a|\cos\theta|=a\cos\theta⟧.`],
    pair`Evaluate ⟦\int_0^1\sqrt{4-x^2}\,dx⟧. § Hitung ⟦\int_0^1\sqrt{4-x^2}\,dx⟧.`,
    [pair`Set ⟦x=2\sin\theta⟧. The bounds become ⟦0\le\theta\le\pi/6⟧; on these bounds cosine is positive. § Ambil ⟦x=2\sin\theta⟧. Batasnya menjadi ⟦0\le\theta\le\pi/6⟧, dengan kosinus positif.`,
     pair`The square root and ⟦dx⟧ each contribute a factor ⟦2\cos\theta⟧. This gives ⟦4\int_0^{\pi/6}\cos^2\theta\,d\theta⟧. § Akar dan ⟦dx⟧ masing-masing menyumbang faktor ⟦2\cos\theta⟧. Hasilnya ⟦4\int_0^{\pi/6}\cos^2\theta\,d\theta⟧.`,
     pair`Use the half-angle identity and evaluate ⟦[2\theta+\sin(2\theta)]_0^{\pi/6}=\pi/3+\sqrt3/2⟧. § Pakai identitas setengah sudut, lalu hitung ⟦[2\theta+\sin(2\theta)]_0^{\pi/6}=\pi/3+\sqrt3/2⟧.`],
    [q(pair`Evaluate ⟦\int_0^{\pi/2}\sin^2x\,dx⟧. § Hitung ⟦\int_0^{\pi/2}\sin^2x\,dx⟧.`,
      [pair`Use ⟦\sin^2x=(1-\cos 2x)/2⟧. § Gunakan ⟦\sin^2x=(1-\cos 2x)/2⟧.`],pair`The cosine term contributes zero because ⟦\sin(2x)=0⟧ at both endpoints. § Suku kosinus menyumbang nol karena ⟦\sin(2x)=0⟧ pada kedua batas.`,tex`⟦\pi/4⟧`,'pi/4'),
     q(pair`Evaluate ⟦\int_0^{\pi/4}dx/(2+2\cos^2x)⟧ with ⟦u=\tan x⟧. § Hitung ⟦\int_0^{\pi/4}dx/(2+2\cos^2x)⟧ dengan ⟦u=\tan x⟧.`,
      [pair`The new bounds are 0 and 1. § Batas barunya 0 dan 1.`],pair`After cancelling ⟦1+u^2⟧, the integral is ⟦\int_0^1du/(4+2u^2)⟧. Scale so the denominator contains ⟦1+w^2⟧. § Setelah ⟦1+u^2⟧ habis, integralnya ⟦\int_0^1du/(4+2u^2)⟧. Ubah skala supaya penyebutnya memuat ⟦1+w^2⟧.`,tex`⟦\dfrac{1}{2\sqrt2}\arctan(1/\sqrt2)⟧`)],
    'Saat mengubah variabel, ubah pembatas dan ⟦dx⟧. Cek tanda sebelum membuang nilai mutlak.',true);

  add('13.6',pair`Accumulation and Riemann sums § Akumulasi dan jumlah Riemann`,
    pair`Start from a narrow rectangle. Adding its area shows how accumulation changes. Adding many narrow rectangles builds the integral itself. § Mulai dari persegi panjang tipis. Penambahannya menunjukkan laju akumulasi. Banyak persegi panjang tipis membentuk integral itu sendiri.`,
    pair`In 9.5 you evaluated a definite integral using an antiderivative. Here you also differentiate an integral and recognise one inside a sum. § Di 9.5, integral tentu dihitung dengan antiturunan. Di sini kita juga menurunkan integral dan mengenalinya di dalam suatu jumlah.`,
    tex`\frac{d}{dx}\int_{a(x)}^{b(x)} f(t)\,dt=f(b(x))b'(x)-f(a(x))a'(x)`,
    [pair`Think of ⟦G(s)=\int_0^s f(t)\,dt⟧. If ⟦f⟧ is continuous, then ⟦G'(s)=f(s)⟧ by the fundamental theorem of calculus. A change in one bound adds or removes a thin rectangle. § Bayangkan ⟦G(s)=\int_0^s f(t)\,dt⟧. Jika ⟦f⟧ kontinu, maka ⟦G'(s)=f(s)⟧ dari teorema dasar kalkulus. Saat satu batas bergeser, sebidang persegi panjang tipis bertambah atau berkurang.`,
     pair`Write a moving-bound integral as ⟦G(b(x))-G(a(x))⟧. Apply the chain rule to each bound. The lower bound carries a minus sign. § Tulis integral berbatas bergerak sebagai ⟦G(b(x))-G(a(x))⟧. Pakai aturan rantai pada masing-masing batas. Batas bawah membawa tanda minus.`,
     pair`In a sum on ⟦[0,1]⟧, look for ⟦(1/n)\sum_{k=1}^n f(k/n)⟧. Here ⟦1/n⟧ is the width, ⟦k/n⟧ the right sample, and ⟦f(k/n)⟧ the height. For continuous ⟦f⟧ this tends to ⟦\int_0^1 f(x)\,dx⟧. § Pada jumlah di ⟦[0,1]⟧, cari bentuk ⟦(1/n)\sum_{k=1}^n f(k/n)⟧. Lebarnya ⟦1/n⟧, titik sampelnya ⟦k/n⟧, dan tingginya ⟦f(k/n)⟧. Untuk ⟦f⟧ kontinu, jumlah itu menuju ⟦\int_0^1 f(x)\,dx⟧.`],
    pair`Find ⟦F'(x)⟧ for ⟦F(x)=\int_{x}^{2x}\sin(t^2)\,dt⟧. § Cari ⟦F'(x)⟧ untuk ⟦F(x)=\int_{x}^{2x}\sin(t^2)\,dt⟧.`,
    [pair`Call the accumulation from zero to ⟦s⟧ by the name ⟦G(s)⟧. Then ⟦F=G(2x)-G(x)⟧. § Beri nama ⟦G(s)⟧ untuk akumulasi dari nol ke ⟦s⟧. Maka ⟦F=G(2x)-G(x)⟧.`,
     pair`Use ⟦G'(s)=\sin(s^2)⟧. The upper endpoint moves at speed ⟦2⟧ and the lower at speed ⟦1⟧. § Gunakan ⟦G'(s)=\sin(s^2)⟧. Batas atas bergerak dengan laju ⟦2⟧ dan batas bawah dengan laju ⟦1⟧.`,
     pair`Subtract the two rates. ⟦F'=2\sin(4x^2)-\sin(x^2)⟧. § Kurangi kedua laju itu. ⟦F'=2\sin(4x^2)-\sin(x^2)⟧.`],
    [q(pair`Find the derivative of ⟦\int_0^{x^2}e^{-t}\,dt⟧ at ⟦x=0⟧. § Cari turunan ⟦\int_0^{x^2}e^{-t}\,dt⟧ di ⟦x=0⟧.`,[pair`How fast does the upper bound move at zero? § Berapa laju perubahan batas atas di nol?`],
      pair`The derivative is ⟦2xe^{-x^2}⟧, so the requested value is zero. § Turunannya ⟦2xe^{-x^2}⟧, jadi nilai yang diminta nol.`,tex`⟦0⟧`,'0'),
     q(pair`Convert ⟦\lim_{n\to\infty}\sum_{k=1}^n k^2/n^3⟧ into an integral and evaluate it. § Ubah ⟦\lim_{n\to\infty}\sum_{k=1}^n k^2/n^3⟧ menjadi integral dan hitung nilainya.`,[pair`Separate one factor of ⟦1/n⟧ for the width. § Pisahkan satu faktor ⟦1/n⟧ untuk lebarnya.`],
      pair`Each term is ⟦(1/n)(k/n)^2⟧. Use the area under ⟦x^2⟧ on ⟦[0,1]⟧. § Tiap suku adalah ⟦(1/n)(k/n)^2⟧. Gunakan luas di bawah ⟦x^2⟧ pada ⟦[0,1]⟧.`,tex`⟦1/3⟧`,'1/3')],
    'Ganti nama variabel integran dengan ⟦t⟧ agar jelas bahwa aturan rantai diterapkan pada batas yang memuat ⟦x⟧.',true);

  add('13.7',pair`Improper integrals and convergence § Integral tak wajar dan konvergensi`,
    pair`Keep the integral ordinary at first. Move a safe, finite bound toward the troublesome point and see whether the accumulated value settles. § Mulai dengan integral pada batas aman dan berhingga. Geser batas menuju titik yang bermasalah dan amati apakah nilainya mendekati angka tertentu.`,
    pair`Use the endpoint activity in 9.8. Here the main questions are when the limit is finite and what to do with a singularity inside the interval. § Gunakan demo batas di 9.8. Sekarang periksa kapan limitnya berhingga dan apa yang perlu dilakukan kalau titik masalah ada di dalam interval.`,
    tex`\int_0^1 x^{-p}\,dx<\infty\Longleftrightarrow\ p<1,\qquad
    \int_1^\infty x^{-p}\,dx<\infty\Longleftrightarrow\ p>1`,
    [pair`At a finite singular endpoint, integrate to a nearby safe bound and then take a one-sided limit. For an infinite endpoint, use a finite cutoff ⟦R⟧ before letting ⟦R\to\infty⟧. § Di ujung berhingga yang bermasalah, integralkan sampai batas aman di dekatnya, lalu ambil limit satu sisi. Untuk ujung tak hingga, pilih batas sementara ⟦R⟧ dulu sebelum ⟦R\to\infty⟧.`,
     pair`The power ⟦1-p⟧ comes from the antiderivative. Near zero, a positive power tends to zero. At infinity, a negative power tends to zero. The case ⟦p=1⟧ gives a logarithm and diverges at either problematic endpoint. § Pangkat ⟦1-p⟧ datang dari antiturunan. Dekat nol, pangkat positif menuju nol. Di tak hingga, pangkat negatif menuju nol. Kasus ⟦p=1⟧ menghasilkan logaritma yang divergen pada kedua jenis ujung itu.`,
     pair`If there is a singular point inside, split there. Both one-sided integrals must converge separately. A symmetric cutoff can produce a principal value by real cancellation, even when the improper integral itself diverges. § Jika titik masalah ada di tengah, pecah integral di sana. Kedua sisi harus konvergen sendiri-sendiri. Potongan simetris bisa memberi nilai utama lewat pembatalan, walaupun integral tak wajarnya divergen.`],
    pair`Decide whether ⟦\int_1^\infty dx/x^{3/2}⟧ converges, and evaluate it if it does. § Periksa apakah ⟦\int_1^\infty dx/x^{3/2}⟧ konvergen. Jika ya, hitung nilainya.`,
    [pair`Replace infinity with a finite upper bound ⟦R>1⟧. § Ganti tak hingga dengan batas atas berhingga ⟦R>1⟧.`,
     pair`The antiderivative is ⟦-2/\sqrt x⟧. Evaluation gives ⟦2-2/\sqrt R⟧. § Antiturunannya ⟦-2/\sqrt x⟧. Substitusi batas memberi ⟦2-2/\sqrt R⟧.`,
     pair`The tail term tends to zero, so the integral converges to ⟦2⟧. § Suku terakhir menuju nol, sehingga integral konvergen ke ⟦2⟧.`],
    [q(pair`Evaluate ⟦\int_0^1dx/\sqrt x⟧. § Hitung ⟦\int_0^1dx/\sqrt x⟧.`,[pair`Integrate from ⟦\varepsilon⟧ to 1 first. § Integralkan dari ⟦\varepsilon⟧ ke 1 dulu.`],pair`The value with cutoff is ⟦2-2\sqrt\varepsilon⟧. Let ⟦\varepsilon\to0^+⟧. § Nilai dengan batas sementara adalah ⟦2-2\sqrt\varepsilon⟧. Ambil ⟦\varepsilon\to0^+⟧.`,tex`⟦2⟧`,'2'),
     q(pair`On ⟦[-2,2]⟧, compare the symmetric cutoff for ⟦1/x⟧ with the ordinary improper integral. § Pada ⟦[-2,2]⟧, bandingkan potongan simetris untuk ⟦1/x⟧ dengan integral tak wajarnya.`,[pair`Calculate each side using ⟦\ln|x|⟧. § Hitung masing-masing sisi dengan ⟦\ln|x|⟧.`],
      pair`The left integral tends to ⟦-\infty⟧, the right to ⟦+\infty⟧. The symmetric cutoff gives zero by cancellation. § Integral kiri menuju ⟦-\infty⟧, yang kanan menuju ⟦+\infty⟧. Potongan simetris menghasilkan nol karena kedua nilai saling hapus.`,pair`⟦\operatorname{PV}=0⟧. The improper integral diverges. § ⟦\operatorname{PV}=0⟧. Integral tak wajarnya divergen.`),
     q(pair`Find the values of ⟦p\in\mathbb R⟧ for which ⟦\int_1^\infty x^{1-2p}\,dx⟧ converges. § Untuk nilai ⟦p\in\mathbb R⟧ mana ⟦\int_1^\infty x^{1-2p}\,dx⟧ konvergen?`,[pair`Write the exponent as ⟦-(2p-1)⟧. § Tulis pangkatnya sebagai ⟦-(2p-1)⟧.`],pair`The tail condition is ⟦2p-1>1⟧. At equality the integrand is ⟦1/x⟧. § Syarat di tak hingga adalah ⟦2p-1>1⟧. Saat sama dengan satu, integrannya ⟦1/x⟧.`,tex`⟦p>1⟧`)],
    'Kalau ada titik singular di tengah, hitung limit kiri dan kanan terpisah. Pembatalan paksa tidak membuktikan konvergensi.',true);

  add('13.8',pair`Parametric area and arc length § Luas parametrik dan panjang kurva`,
    pair`If a point moves along a curve, its horizontal change builds area, while its full movement builds length. § Saat titik bergerak di sepanjang kurva, perpindahan mendatarnya dipakai untuk menghitung luas. Untuk panjang kurva, gerak mendatar dan vertikal sama-sama berperan.`,
    pair`Recall the parametric curve in 12.1 and the area under a curve in 9.6. § Ingat kurva parametrik di 12.1 dan luas di bawah kurva di 9.6.`,
    tex`A=\int_a^b y(t)x'(t)\,dt,\qquad L=\int_a^b\sqrt{[x'(t)]^2+[y'(t)]^2}\,dt`,
    [pair`To find area under a nonnegative curve traced left to right, start from ⟦y\,dx⟧ and replace ⟦dx⟧ by ⟦x'(t)\,dt⟧. Check the direction and split if the trace changes direction or sign. § Untuk luas di bawah kurva nonnegatif yang ditelusuri ke kanan, mulai dari ⟦y\,dx⟧ lalu ganti ⟦dx⟧ dengan ⟦x'(t)\,dt⟧. Cek arah gerak. Jika arah atau tanda berubah, pecah lintasannya dahulu dan tentukan daerah yang dihitung.`,
     pair`For length, a short move has perpendicular components ⟦x'\,dt⟧ and ⟦y'\,dt⟧. Pythagoras gives the speed; adding short lengths gives the arc length. An isolated time with zero speed is allowed for a smooth path. § Untuk panjang, langkah kecil punya dua komponen tegak lurus ⟦x'\,dt⟧ dan ⟦y'\,dt⟧. Pythagoras memberi kelajuan. Jumlah langkah kecil memberi panjang busur. Pada lintasan mulus, kelajuannya boleh nol sesaat.`,
     pair`A parametric trace can retrace part of a curve. Check the parameter interval, so you know whether you are measuring a region once or counting a repeated journey. § Kurva parametrik bisa melewati jejak yang sama lebih dari sekali. Periksa interval parameternya agar jelas apakah daerah dihitung sekali atau lintasan sedang diulang.`],
    pair`For ⟦x=t^2,\ y=t^3,\ 0\le t\le1⟧, set up the area under the curve and find it. Then write the speed for arc length. § Untuk ⟦x=t^2,\ y=t^3,\ 0\le t\le1⟧, susun integral luas di bawah kurva dan hitung. Lalu tulis kelajuan untuk panjang busur.`,
    [pair`⟦x'(t)=2t\ge0⟧, so the curve moves right. Since ⟦y=t^3\ge0⟧, this is an area above the axis. § ⟦x'(t)=2t\ge0⟧, jadi kurva bergerak ke kanan. Karena ⟦y=t^3\ge0⟧, daerahnya di atas sumbu.`,
     pair`Area uses only the horizontal change: ⟦\int_0^1 t^3(2t)\,dt=2/5⟧. § Luas menggunakan perubahan mendatar: ⟦\int_0^1 t^3(2t)\,dt=2/5⟧.`,
     pair`Length uses both changes. With ⟦y'=3t^2⟧, the speed is ⟦\sqrt{4t^2+9t^4}=t\sqrt{4+9t^2}⟧ on these bounds. § Panjang memakai kedua perubahan. Karena ⟦y'=3t^2⟧, kelajuannya ⟦\sqrt{4t^2+9t^4}=t\sqrt{4+9t^2}⟧ pada interval ini.`],
    [q(pair`Find the area under ⟦x=2t,\ y=1-t,\ 0\le t\le1⟧ using the parameter. § Cari luas di bawah ⟦x=2t,\ y=1-t,\ 0\le t\le1⟧ menggunakan parameter.`,
      [pair`The horizontal factor is ⟦x'=2⟧. § Faktor mendatarnya adalah ⟦x'=2⟧.`],pair`Integrate ⟦2(1-t)⟧ from zero to one. The result also equals the area of a triangle. § Integralkan ⟦2(1-t)⟧ dari nol ke satu. Hasil ini juga sama dengan luas segitiga.`,tex`⟦1⟧`,'1'),
     q(pair`Find the length of ⟦x=3\cos t,\ y=3\sin t,\ 0\le t\le\pi/3⟧. § Cari panjang ⟦x=3\cos t,\ y=3\sin t,\ 0\le t\le\pi/3⟧.`,
      [pair`Factor ⟦9⟧ out of the squared speed. § Keluarkan faktor ⟦9⟧ dari kuadrat kelajuan.`],pair`The speed is ⟦\sqrt{9\sin^2t+9\cos^2t}=3⟧. Multiply by the length of the parameter interval. § Kelajuannya ⟦\sqrt{9\sin^2t+9\cos^2t}=3⟧. Kalikan dengan panjang interval parameter.`,tex`⟦\pi⟧`,'pi')],
    'Luas memakai perubahan mendatar. Panjang memakai kelajuan penuh, termasuk komponen vertikal.',true);

  add('13.9',pair`Polar area and shifted rotation axes § Luas polar dan sumbu putar yang bergeser`,
    pair`Both problems begin with a distance. In polar area it is measured from the pole. In a volume of revolution it is measured from the rotation axis. § Dua soal ini sama-sama dimulai dari jarak. Pada luas polar, ukur jarak dari kutub. Pada volume putar, ukur jarak dari sumbu putarnya.`,
    pair`Use the slice idea from 9.9. Draw a small slice first so that the radius is visible. § Pakai ide irisan dari 9.9. Gambar satu irisan kecil dulu supaya jari-jarinya terlihat.`,
    tex`A=\frac12\int_\alpha^\beta r^2\,d\theta,\qquad V=\pi\int_a^b (R^2-r^2)\,dx`,
    [pair`A polar wedge of angle ⟦d\theta⟧ has area about ⟦\tfrac12r^2\,d\theta⟧, since it is a fraction of a circle. Pick an interval that traces the region once. § Irisan polar bersudut ⟦d\theta⟧ punya luas sekitar ⟦\tfrac12r^2\,d\theta⟧, sebab itu bagian dari lingkaran. Pilih interval yang menelusuri daerah satu kali.`,
     pair`For a petal, start by finding consecutive zeros of ⟦r⟧ around its tip. When ⟦r<0⟧, the point lies on the opposite ray. This matters when counting petals. § Untuk satu kelopak, mulai dengan mencari dua akar ⟦r=0⟧ yang mengapit ujungnya. Saat ⟦r<0⟧, titiknya berada pada sinar yang berlawanan. Ini penting saat menghitung kelopak.`,
     pair`For washers about a horizontal line, measure each vertical distance to that line. If the line is outside the slice, subtract the smaller disk from the larger disk. When the line crosses the slice, it is a disk with no gap and radius equal to the farther endpoint. § Untuk penampang cincin terhadap sumbu horizontal, ukur jarak vertikal ke sumbu. Jika sumbu ada di luar irisan, kurangi cakram besar dengan cakram kecil. Jika sumbu memotong irisan, bentuknya cakram tanpa lubang, dengan radius dari ujung yang lebih jauh.`],
    pair`Find the area of the loop of ⟦r=2\sin\theta⟧ traced for ⟦0\le\theta\le\pi⟧, then check the answer from its Cartesian shape. § Cari luas satu putaran tertutup dari ⟦r=2\sin\theta⟧ pada ⟦0\le\theta\le\pi⟧, lalu cek dari bentuk Cartesiusnya.`,
    [pair`The radius is nonnegative between the two zeros. Integrate ⟦\tfrac12(2\sin\theta)^2⟧. § Jari-jarinya nonnegatif di antara dua akar. Integralkan ⟦\tfrac12(2\sin\theta)^2⟧.`,
     pair`Use ⟦2\sin^2\theta=1-\cos(2\theta)⟧. The cosine part has zero integral on ⟦[0,\pi]⟧, so the area is ⟦\pi⟧. § Gunakan ⟦2\sin^2\theta=1-\cos(2\theta)⟧. Integral suku kosinus pada ⟦[0,\pi]⟧ nol, jadi luasnya ⟦\pi⟧.`,
     pair`Multiplying by ⟦r⟧ gives ⟦x^2+y^2=2y⟧, a circle of radius ⟦1⟧ with centre ⟦(0,1)⟧. § Kalikan dengan ⟦r⟧ sehingga ⟦x^2+y^2=2y⟧, yaitu lingkaran berjari-jari ⟦1⟧ dan berpusat di ⟦(0,1)⟧.`],
    [q(pair`Find the polar area for ⟦r=3⟧ on ⟦0\le\theta\le\pi/3⟧. § Cari luas polar untuk ⟦r=3⟧ pada ⟦0\le\theta\le\pi/3⟧.`,[pair`This is a sector with constant radius. § Ini juring dengan jari-jari tetap.`],pair`Multiply ⟦9/2⟧ by the angle ⟦\pi/3⟧. § Kalikan ⟦9/2⟧ dengan sudut ⟦\pi/3⟧.`,tex`⟦3\pi/2⟧`,'3pi/2'),
     q(pair`Rotate the region ⟦0\le x\le1,\ 0\le y\le x⟧ about ⟦y=2⟧. Find the volume. § Putar daerah ⟦0\le x\le1,\ 0\le y\le x⟧ terhadap ⟦y=2⟧. Cari volumenya.`,
      [pair`The outer distance goes to ⟦y=0⟧ and the inner distance goes to ⟦y=x⟧. § Jarak luar menuju ⟦y=0⟧, dan jarak dalam menuju ⟦y=x⟧.`],pair`Use ⟦R=2⟧ and ⟦r=2-x⟧. Integrate ⟦\pi(4x-x^2)⟧ from zero to one. § Pakai ⟦R=2⟧ dan ⟦r=2-x⟧. Integralkan ⟦\pi(4x-x^2)⟧ dari nol ke satu.`,tex`⟦5\pi/3⟧`,'5pi/3')],
    'Pada luas polar, cek apakah interval menelusuri daerah tepat sekali. Pada volume putar, ukur jari-jari dari sumbu yang diberikan.',true);

  add('13.10',pair`Partial derivatives and a minimum § Turunan parsial dan titik minimum`,
    pair`Imagine walking on a surface. A partial derivative measures the slope while you move in just one coordinate direction. § Bayangkan berjalan di atas permukaan. Turunan parsial mengukur kemiringan saat kita bergerak sepanjang satu arah koordinat saja.`,
    pair`Start from a slope of a one-variable curve. Hold one coordinate fixed so you are looking at a slice of the surface. § Mulai dari gradien kurva satu variabel. Tahan satu koordinat tetap agar yang dilihat hanya satu irisan permukaan.`,
    tex`f_x=\frac{\partial f}{\partial x},\qquad f_y=\frac{\partial f}{\partial y},\qquad
      \nabla f=(f_x,f_y)`,
    [pair`To get ⟦f_x⟧, treat ⟦y⟧ as a constant. For ⟦f_y⟧, hold ⟦x⟧ constant. A term such as ⟦xy⟧ gives ⟦y⟧ in the first case and ⟦x⟧ in the second. § Untuk ⟦f_x⟧, anggap ⟦y⟧ sebagai konstanta. Untuk ⟦f_y⟧, tahan ⟦x⟧ tetap. Suku ⟦xy⟧ memberi ⟦y⟧ pada kasus pertama dan ⟦x⟧ pada kasus kedua.`,
     pair`At a differentiable interior minimum, both partial derivatives vanish. Solving both equations finds a candidate. To confirm a minimum for a quadratic, shift to the candidate and complete the square. § Pada minimum interior yang dapat diturunkan, kedua turunan parsial nol. Penyelesaian kedua persamaan memberi kandidat. Untuk fungsi kuadrat, geser pusat ke kandidatnya lalu lengkapi kuadrat untuk membuktikan minimum.`],
    pair`Find the minimum of ⟦f(x,y)=x^2+xy+y^2-2x-y⟧ on ⟦\mathbb R^2⟧. § Cari minimum ⟦f(x,y)=x^2+xy+y^2-2x-y⟧ pada ⟦\mathbb R^2⟧.`,
    [pair`The two equations are ⟦2x+y-2=0⟧ and ⟦x+2y-1=0⟧. Their solution is ⟦(1,0)⟧. § Persamaannya ⟦2x+y-2=0⟧ dan ⟦x+2y-1=0⟧. Solusinya ⟦(1,0)⟧.`,
     pair`Write ⟦u=x-1⟧ and expand ⟦f+1=u^2+uy+y^2⟧. § Tulis ⟦u=x-1⟧, lalu uraikan menjadi ⟦f+1=u^2+uy+y^2⟧.`,
     pair`Complete the square: ⟦f+1=(u+y/2)^2+3y^2/4\ge0⟧. Both terms vanish only at ⟦(1,0)⟧, so the global minimum is ⟦-1⟧. § Lengkapi kuadrat: ⟦f+1=(u+y/2)^2+3y^2/4\ge0⟧. Keduanya nol hanya saat ⟦(x,y)=(1,0)⟧, jadi minimum globalnya ⟦-1⟧.`],
    [q(pair`For ⟦f(x,y)=x^2y+\sin y⟧, find ⟦f_x(1,2)⟧. § Untuk ⟦f(x,y)=x^2y+\sin y⟧, cari ⟦f_x(1,2)⟧.`,[pair`Hold ⟦y⟧ fixed. § Tahan ⟦y⟧ tetap.`],pair`⟦f_x=2xy⟧ because the sine term is constant in the ⟦x⟧ direction. § ⟦f_x=2xy⟧ karena suku sinus tetap terhadap perubahan ⟦x⟧.`,tex`⟦4⟧`,'4'),
     q(pair`Find the minimum of ⟦x^2+2xy+2y^2-2y⟧. § Cari minimum ⟦x^2+2xy+2y^2-2y⟧.`,
      [pair`Group ⟦x^2+2xy+y^2⟧ first. § Kelompokkan ⟦x^2+2xy+y^2⟧ dulu.`],pair`The expression is ⟦(x+y)^2+(y-1)^2-1⟧. The two squares vanish when ⟦y=1⟧ and ⟦x=-1⟧. § Bentuknya ⟦(x+y)^2+(y-1)^2-1⟧. Kedua kuadrat nol saat ⟦y=1⟧ dan ⟦x=-1⟧.`,tex`⟦f(-1,1)=-1⟧`,'-1')],
    'Gradien nol memberi calon titik. Susunan kuadrat nonnegatif memberi alasan bahwa nilainya paling kecil.');

  add('13.11',pair`Double integrals and reversing order § Integral ganda dan membalik urutan`,
    pair`Slice a region into thin strips. You can count the same region with vertical strips or with horizontal strips. § Iris daerah menjadi strip tipis. Daerah yang sama bisa dihitung dengan irisan vertikal atau horizontal.`,
    pair`An inner integral sums through one strip. The outer integral moves through all the strips. § Integral dalam menjumlahkan isi satu irisan. Integral luar menggeser irisan itu melintasi seluruh daerah.`,
    tex`\iint_D f(x,y)\,dA=\int_a^b\int_{g(x)}^{h(x)}f(x,y)\,dy\,dx
       =\int_c^d\int_{u(y)}^{v(y)}f(x,y)\,dx\,dy`,
    [pair`For vertical slices, choose a fixed ⟦x⟧. The inner limits are bottom to top in ⟦y⟧. The outer limits span the range of ⟦x⟧. § Untuk irisan vertikal, pilih satu ⟦x⟧ tetap. Batas dalam bergerak dari bawah ke atas dalam ⟦y⟧. Batas luar mencakup rentang ⟦x⟧.`,
     pair`For horizontal slices, choose a fixed ⟦y⟧. Read left to right in ⟦x⟧. Redraw or solve the inequalities for ⟦x⟧ before writing the new limits. § Untuk irisan horizontal, pilih satu ⟦y⟧ tetap. Baca dari kiri ke kanan dalam ⟦x⟧. Gambar ulang atau selesaikan pertidaksamaan untuk ⟦x⟧ sebelum menulis batas baru.`,
     pair`If an edge changes partway, split the range of the outer variable. For the continuous integrands here, either correctly described slicing gives the same integral. § Jika tepinya berganti di tengah jalan, bagi rentang variabel luar. Untuk integran kontinu di sini, kedua cara mengiris menghasilkan integral yang sama jika batasnya benar.`],
    pair`On ⟦0\le x\le2,\ 0\le y\le x⟧, write ⟦\iint_D y\,dA⟧ in both orders. Evaluate with horizontal slices. § Pada ⟦0\le x\le2,\ 0\le y\le x⟧, tulis ⟦\iint_D y\,dA⟧ dalam dua urutan. Hitung dengan irisan horizontal.`,
    [pair`A vertical slice goes from ⟦y=0⟧ to ⟦y=x⟧, so write ⟦\int_0^2\int_0^x y\,dy\,dx⟧. § Irisan vertikal dari ⟦y=0⟧ ke ⟦y=x⟧, jadi tulis ⟦\int_0^2\int_0^x y\,dy\,dx⟧.`,
     pair`For a fixed ⟦0\le y\le2⟧, a horizontal slice goes from ⟦x=y⟧ to ⟦x=2⟧. Write ⟦\int_0^2\int_y^2 y\,dx\,dy⟧. § Untuk ⟦0\le y\le2⟧ tetap, irisan horizontal dari ⟦x=y⟧ ke ⟦x=2⟧. Tulis ⟦\int_0^2\int_y^2 y\,dx\,dy⟧.`,
     pair`The inner integral is height ⟦y⟧ times width ⟦2-y⟧. Evaluate ⟦\int_0^2y(2-y)\,dy=4/3⟧. § Integral dalam adalah tinggi ⟦y⟧ kali lebar ⟦2-y⟧. Hasilnya ⟦\int_0^2y(2-y)\,dy=4/3⟧.`],
    [q(pair`For the triangular region ⟦0\le x\le1,\ 0\le y\le1-x⟧, find ⟦\iint_D1\,dA⟧. § Untuk daerah segitiga ⟦0\le x\le1,\ 0\le y\le1-x⟧, cari ⟦\iint_D1\,dA⟧.`,[pair`An integrand of one counts area. § Integran satu menghitung luas.`],pair`A vertical strip has height ⟦1-x⟧, so integrate that height on ⟦[0,1]⟧. § Irisan vertikal tingginya ⟦1-x⟧. Integralkan tinggi itu pada ⟦[0,1]⟧.`,tex`⟦1/2⟧`,'1/2'),
     q(pair`Change the order for ⟦\int_0^1\int_0^{x^2}x\,dy\,dx⟧, then evaluate. § Ubah urutan pada ⟦\int_0^1\int_0^{x^2}x\,dy\,dx⟧, lalu hitung.`,[pair`With ⟦y\le x^2⟧ and ⟦x\ge0⟧, solve for the left edge in ⟦x⟧. § Dengan ⟦y\le x^2⟧ dan ⟦x\ge0⟧, cari tepi kiri dalam ⟦x⟧.`],pair`The new order is ⟦\int_0^1\int_{\sqrt y}^1 x\,dx\,dy⟧. The inner integral is ⟦(1-y)/2⟧. § Urutan barunya ⟦\int_0^1\int_{\sqrt y}^1 x\,dx\,dy⟧. Integral dalam menghasilkan ⟦(1-y)/2⟧.`,tex`⟦1/4⟧`,'1/4')],
    'Balik urutan dengan menggambar ulang irisan. Batas lama tidak bisa sekadar ditukar tempatnya.',true);

  const limits=window.LESSONS['12.2'];
  limits.concept[0]='Try direct substitution if both functions are continuous at the point and the denominator is nonzero. At infinity, compare how the terms grow.';
  limits.ind[0]='Coba substitusi langsung jika kedua fungsi kontinu di titik tersebut dan penyebutnya tak nol. Untuk limit di tak hingga, bandingkan laju tumbuh suku-sukunya.';
  limits.ind.push(tex`Jika rasio turunan tidak punya limit, aturan L’Hôpital tidak memberi kesimpulan. Contoh ⟦(x+\cos x)/x=1+\cos x/x\to1⟧ karena ⟦\cos x⟧ terbatas, walau rasio turunannya berosilasi.`);
  limits.concept.push(tex`When the derivative quotient has no limit, L’Hôpital gives no conclusion. For example, ⟦(x+\cos x)/x=1+\cos x/x\to1⟧ because ⟦\cos x⟧ is bounded, even though the derivative quotient oscillates.`);
  limits.proofs=[{title:pair`Why the conjugate clears a radical § Kenapa bentuk sekawan membantu?`,
    idea:pair`When ⟦\sqrt{1+x}-1⟧ is near zero, rewrite the difference as a product before trying to divide by ⟦x⟧. § Ketika ⟦\sqrt{1+x}-1⟧ mendekati nol, ubah selisihnya ke bentuk perkalian sebelum membagi dengan ⟦x⟧.`,
    steps:[
      [...pair`Multiplying by the conjugate produces a difference of squares. § Kalikan dengan bentuk sekawan agar muncul selisih dua kuadrat.`,tex`(\sqrt{1+x}-1)(\sqrt{1+x}+1)=x`],
      [...pair`Work at nearby points where ⟦x\ne0⟧. Now the numerator and denominator share a factor of ⟦x⟧. § Gunakan titik sekitar nol dengan ⟦x\ne0⟧. Sekarang pembilang dan penyebut punya faktor ⟦x⟧ yang sama.`,tex`\frac{\sqrt{1+x}-1}{x}=\frac{1}{\sqrt{1+x}+1}\quad(x\ne0)`],
      [...pair`The new denominator tends to two, so direct substitution now works. § Penyebut barunya mendekati dua, jadi sekarang bisa disubstitusi langsung.`,tex`\lim_{x\to0}\frac{\sqrt{1+x}-1}{x}=\frac12`]
    ]}];
  const parts=window.LESSONS['11.4'];
  parts.concept.push(tex`Sometimes integration by parts needs two rounds. If a logarithm power drops each time, keep reducing it. If sine and cosine alternate and the original definite integral returns, give it a name and solve the resulting equation.`);
  parts.ind.push(tex`Kadang integral parsial perlu dua putaran. Jika pangkat logaritmanya terus turun, ulangi sampai sederhana. Jika sinus dan kosinus bergantian lalu integral tentu awal muncul lagi, beri nama pada integral itu dan selesaikan persamaannya.`);
  parts.practice.push({...q(
    pair`Find ⟦\int_0^1x^2e^x\,dx⟧ by using parts twice. § Cari ⟦\int_0^1x^2e^x\,dx⟧ dengan integral parsial dua kali.`,
    [pair`Choose the polynomial as ⟦u⟧ so its degree drops. § Pilih polinom sebagai ⟦u⟧ agar derajatnya turun.`],
    pair`The first step gives ⟦x^2e^x-2\int xe^x\,dx⟧. The second gives ⟦\int xe^x\,dx=(x-1)e^x+C⟧. Evaluate ⟦[(x^2-2x+2)e^x]_0^1⟧. § Langkah pertama memberi ⟦x^2e^x-2\int xe^x\,dx⟧. Dari langkah kedua, ⟦\int xe^x\,dx=(x-1)e^x+C⟧. Hitung ⟦[(x^2-2x+2)e^x]_0^1⟧.`,tex`⟦e-2⟧`),level:'advanced'});
  const implicit=window.LESSONS['12.1'];
  implicit.concept.push(tex`For a second derivative, differentiate the equation containing ⟦y'⟧ before substituting the point. In a product such as ⟦xy'⟧, the result has two terms ⟦y'+xy''⟧.`);
  implicit.ind.push(tex`Untuk turunan kedua, turunkan persamaan yang memuat ⟦y'⟧ sebelum memasukkan koordinat titik. Pada hasil kali seperti ⟦xy'⟧, muncul dua suku ⟦y'+xy''⟧.`);
  const models=window.LESSONS['12.3'];
  models.concept.push(tex`If the rate contains a gap such as ⟦y'=x(5-y)⟧, name the gap ⟦z=5-y⟧ first. Then ⟦z'=-xz⟧, with the equilibrium ⟦z=0⟧ included.`);
  models.ind.push(tex`Jika laju memuat selisih seperti ⟦y'=x(5-y)⟧, beri nama ⟦z=5-y⟧ pada selisih itu. Maka ⟦z'=-xz⟧, dengan ⟦z=0⟧ sebagai solusi setimbang.`);

  implicit.practice.push({...q(
    pair`On ⟦x^2+y^2=25⟧, find ⟦y''⟧ at ⟦(0,5)⟧. § Pada ⟦x^2+y^2=25⟧, cari ⟦y''⟧ di ⟦(0,5)⟧.`,
    [pair`Differentiate ⟦x+yy'=0⟧ before substituting the point. § Turunkan ⟦x+yy'=0⟧ sebelum memasukkan titik.`],
    pair`At the point, ⟦y'=-x/y=0⟧. Differentiating once more gives ⟦1+(y')^2+yy''=0⟧, so ⟦1+5y''=0⟧. § Di titik itu, ⟦y'=-x/y=0⟧. Turunkan sekali lagi sehingga ⟦1+(y')^2+yy''=0⟧, lalu dapat ⟦1+5y''=0⟧.`,tex`⟦-1/5⟧`,'-1/5'),level:'challenge'});
  models.practice.push({...q(
    pair`Solve ⟦y'=2(3-y)⟧, ⟦y(0)=1⟧. What is the equilibrium? § Selesaikan ⟦y'=2(3-y)⟧, ⟦y(0)=1⟧. Apa solusi setimbangnya?`,
    [pair`Set ⟦z=3-y⟧. What equation does ⟦z⟧ satisfy? § Ambil ⟦z=3-y⟧. Persamaan apa yang dipenuhi ⟦z⟧?`],
    pair`⟦z'=-2z⟧ and ⟦z(0)=2⟧ give ⟦z=2e^{-2x}⟧. The equilibrium is ⟦z=0⟧, or ⟦y=3⟧. § ⟦z'=-2z⟧ dan ⟦z(0)=2⟧ memberi ⟦z=2e^{-2x}⟧. Solusi setimbangnya ⟦z=0⟧, atau ⟦y=3⟧.`,tex`⟦y=3-2e^{-2x}\quad (y_{\mathrm{eq}}=3)⟧`),level:'challenge'});

  window.CHECKPOINTS[13] = ['13.1','13.3','13.4','13.6','13.8','13.11'].map(id=>{
    const {prompt,promptId,...rest}=window.LESSONS[id].practice[0];
    return {prompt,promptId,parts:[{...rest,prompt:'',promptId:''}]};
  });

  window.Continuation.chapters.push({id:13,title:'University calculus bridge',titleId:'Jembatan ke Kalkulus S1',
    summary:pair`Connect higher derivatives, approximation, integration techniques and geometry. § Hubungkan turunan tingkat tinggi, hampiran, teknik integral, dan geometri.`});
  window.UniversityBridge = [
    { title:pair`Read the limit first § Baca limit dulu`, intro:pair`Separate the two sides, then decide which method fits the expression. § Baca kedua sisi, lalu pilih cara yang sesuai dengan bentuknya.`, ids:['10.0','10.1','12.2','12.4','13.3'] },
    { title:pair`Build stronger derivatives § Perdalam teknik turunan`, intro:pair`Swap inputs and outputs, use higher derivatives, and read the shape of a curve. § Tukar input dan output, gunakan turunan tingkat tinggi, lalu baca bentuk kurva.`, ids:['13.1','13.2','12.1'] },
    { title:pair`Choose an integration technique § Pilih teknik integral`, intro:pair`Recognise the structure first, then check bounds and convergence. § Kenali bentuk integrannya, lalu cek batas dan konvergensinya.`, ids:['11.4','13.4','13.5','13.6','13.7'] },
    { title:pair`Read the geometry and extend it § Baca geometri dan lanjutkan`, intro:pair`Sketch a slice first. Try the last three lessons when you are ready for models and two variables. § Gambar satu irisan dulu. Tiga subtopik terakhir bisa dicoba saat sudah siap masuk ke model laju dan dua variabel.`, ids:['13.8','13.9','12.3','13.10','13.11'] }
  ];
})();
