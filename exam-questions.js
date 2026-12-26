(() => {
  'use strict';

  const pair = (en, id) => [en, id];
  const part = (marks, en, id) => ({ marks, text: pair(en, id) });
  const mark = (marks, en, id) => ({ marks, text: pair(en, id) });
  const q = (id, title, setup, parts, hints, rubric) => ({ id, title, setup, parts, hints, rubric });
  const p = pair;
  const t = String.raw;

  const diagnostic = [
    q('d1', p('A normal without a diagram', 'Garis normal tanpa diagram'),
      t`The curve is ⟦y=\sqrt{3x+1}⟧.`,
      [part(4, 'Find the equation of the normal at the point where ⟦x=1⟧.', 'Tentukan persamaan garis normal di titik dengan ⟦x=1⟧.')],
      [p('What two things do you need to write the equation of a line?', 'Dua informasi apa yang dibutuhkan untuk menulis persamaan garis?'), p(t`The derivative gives the tangent gradient. Take its negative reciprocal and use the point ⟦(1,2)⟧.`, t`Turunan memberi gradien garis singgung. Ambil kebalikan dengan tanda berlawanan, lalu gunakan titik ⟦(1,2)⟧.`)],
      [mark(1,'Find the point.','Tentukan titik.'), mark(1,'Differentiate and evaluate the gradient.','Turunkan fungsi dan hitung gradien.'), mark(1,'Obtain the normal gradient.','Dapatkan gradien normal.'), mark(1,'Write the equation.','Tulis persamaan garis.')]),
    q('d2', p('Justify the turning points', 'Buktikan jenis titik stasioner'),
      t`The curve is ⟦y=x^3-3x^2⟧.`,
      [part(4, 'Find the coordinates of both stationary points and determine their nature.', 'Tentukan koordinat kedua titik stasioner dan jenisnya.')],
      [p('How does the tangent lie at a stationary point?', 'Bagaimana posisi garis singgung di titik stasioner?'), p(t`Factor ⟦y'=3x(x-2)⟧. Use the sign of ⟦y''⟧ at each root.`, t`Faktorkan ⟦y'=3x(x-2)⟧. Gunakan tanda ⟦y''⟧ di masing-masing akar.`)],
      [mark(1,'Differentiate.','Hitung turunan.'), mark(1,'Solve the stationary equation.','Selesaikan persamaan titik stasioner.'), mark(1,'Give both coordinates.','Tulis kedua koordinat.'), mark(1,'Justify both classifications.','Beri alasan untuk kedua klasifikasi.')]),
    q('d3', p('Integral and area', 'Integral dan luas'),
      t`Consider ⟦y=x-1⟧ on ⟦0\le x\le 3⟧.`,
      [part(2, t`Evaluate ⟦\int_0^3(x-1)\,dx⟧.`, t`Hitung ⟦\int_0^3(x-1)\,dx⟧.`), part(2,'Find the total area between the line and the x-axis over this interval.','Tentukan luas total antara garis dan sumbu x pada interval ini.')],
      [p('Where does the line meet the x-axis?', 'Di mana garis memotong sumbu x?'), p('The part below the axis contributes negatively to the integral. For area, add the two positive triangle areas.', 'Bagian di bawah sumbu menyumbang nilai negatif pada integral. Untuk luas, jumlahkan dua luas segitiga yang positif.')],
      [mark(1,'Find an antiderivative.','Cari antiturunan.'), mark(1,'Evaluate the signed integral.','Hitung integral bertanda.'), mark(1,'Split the area at the zero.','Pisahkan luas di titik potong sumbu.'), mark(1,'Add the areas correctly.','Jumlahkan luas dengan benar.')]),
    q('d4', p('Choose an integration method', 'Pilih metode integral'),
      t`Compare ⟦\int\frac{x}{x^2+4}\,dx⟧ and ⟦\int xe^{2x}\,dx⟧.`,
      [part(2,'Name a suitable method for each integral and briefly explain your choices.','Sebutkan metode yang sesuai untuk tiap integral dan jelaskan singkat pilihanmu.'), part(2,'Find the first integral.','Hitung integral pertama.')],
      [p('Look for an inner expression whose derivative already appears as a factor.', 'Cari fungsi dalam yang turunannya sudah muncul sebagai faktor.'), p(t`For the first, ⟦(x^2+4)'=2x⟧. For the second, differentiating ⟦x⟧ makes it simpler.`, t`Untuk yang pertama, ⟦(x^2+4)'=2x⟧. Untuk yang kedua, menurunkan ⟦x⟧ menyederhanakan bentuknya.`)],
      [mark(1,'Explain the substitution choice.','Jelaskan pilihan substitusi.'), mark(1,'Explain the parts choice.','Jelaskan pilihan integral parsial.'), mark(1,'Account for the factor ½.','Sertakan faktor ½.'), mark(1,'Give the antiderivative with C.','Tulis antiturunan beserta C.')])
  ];

  const chapter7 = [
    q('7a', p('Mixed powers', 'Bentuk pangkat campuran'),
      t`The curve is ⟦y=(2x-1)^{3/2}+\frac{3}{x^2}⟧ for ⟦x>\tfrac12⟧.`,
      [part(3,t`Find ⟦\frac{dy}{dx}⟧. Give your answer using a square root and a fraction.`,t`Tentukan ⟦\frac{dy}{dx}⟧. Tulis hasilnya dengan bentuk akar dan pecahan.`)],
      [p(t`Rewrite ⟦3/x^2⟧ as a power before differentiating.`,t`Tulis ⟦3/x^2⟧ sebagai pangkat sebelum menurunkan.`),p(t`For the first term, multiply by the derivative of ⟦2x-1⟧.`,t`Untuk suku pertama, kalikan dengan turunan dari ⟦2x-1⟧.`)],
      [mark(1,'Apply the outer power rule.','Turunkan pangkat luar.'),mark(1,'Include the inner derivative.','Kalikan dengan turunan fungsi dalam.'),mark(1,'Differentiate the reciprocal term.','Turunkan suku pecahan dengan benar.')]),
    q('7b', p('Normal and intercept', 'Garis normal dan titik potong'),
      t`Point ⟦P⟧ lies on ⟦y=\sqrt{x^2+5}⟧ and has x-coordinate 2.`,
      [part(2,'Find the gradient of the curve at P.','Tentukan gradien kurva di P.'),part(3,'Find the y-coordinate where the normal at P meets the y-axis.','Tentukan koordinat y dari titik potong garis normal di P dengan sumbu y.')],
      [p(t`Treat ⟦x^2+5⟧ as the inner function.`,t`Perlakukan ⟦x^2+5⟧ sebagai fungsi dalam.`),p('Use the normal gradient and the coordinates of P, then set x equal to zero.', 'Gunakan gradien normal dan koordinat P, lalu ambil x sama dengan nol.')],
      [mark(1,'Differentiate the root.','Turunkan bentuk akar.'),mark(1,'Evaluate the curve gradient.','Hitung gradien kurva.'),mark(1,'Find P and the normal gradient.','Tentukan P dan gradien normal.'),mark(1,'Set up the line equation.','Susun persamaan garis.'),mark(1,'Find the intercept.','Tentukan titik potong.')]),
    q('7c', p('Recover an unknown coefficient', 'Cari koefisien yang belum diketahui'),
      t`The curve ⟦y=x^2+\frac{a}{x}⟧ has a tangent of gradient 3 where ⟦x=2⟧, with ⟦a⟧ a constant.`,
      [part(3,t`Find ⟦a⟧.`,t`Tentukan ⟦a⟧.`),part(2,'Find the equation of that tangent.','Tentukan persamaan garis singgung tersebut.')],
      [p('Which equation contains both the unknown and the given gradient?', 'Persamaan mana yang melibatkan koefisien yang dicari dan gradien yang diketahui?'),p(t`Set ⟦y'(2)=3⟧. For the line, substitute the resulting value of ⟦a⟧ into the original curve.`,t`Gunakan ⟦y'(2)=3⟧. Untuk persamaan garis, masukkan nilai ⟦a⟧ yang diperoleh ke persamaan kurva semula.`)],
      [mark(1,'Differentiate with a as a constant.','Turunkan dengan a sebagai konstanta.'),mark(1,'Use the given gradient at x = 2.','Gunakan gradien yang diberikan di x = 2.'),mark(1,'Solve for a.','Hitung a.'),mark(1,'Find the point of contact.','Tentukan titik singgung.'),mark(1,'Write the tangent equation.','Tulis persamaan garis singgung.')]),
    q('7d', p('The triangle cut off by a tangent', 'Segitiga yang dibentuk oleh garis singgung'),
      t`A tangent to ⟦y=(x+1)^3⟧ at ⟦P=(1,8)⟧ meets both coordinate axes.`,
      [part(2,'Find the equation of the tangent.','Tentukan persamaan garis singgung.'),part(3,'Find the area of the triangle enclosed by this tangent and the coordinate axes.','Tentukan luas segitiga yang dibatasi garis singgung dan kedua sumbu koordinat.')],
      [p('Find the line first. On each axis, which coordinate is zero?', 'Cari persamaan garisnya terlebih dahulu. Pada masing-masing sumbu, koordinat mana yang nol?'),p('Use the lengths of the two axis intercepts from the origin as base and height.', 'Gunakan jarak dari titik asal ke tiap titik potong sebagai alas dan tinggi.')],
      [mark(1,'Find the gradient at P.','Hitung gradien di P.'),mark(1,'Write the tangent equation.','Tulis persamaan garis singgung.'),mark(1,'Find the x-intercept.','Cari titik potong sumbu x.'),mark(1,'Find the y-intercept.','Cari titik potong sumbu y.'),mark(1,'Compute a positive area.','Hitung luas sebagai nilai positif.')])
  ];

  const chapter8 = [
    q('8a', p('Read a derivative sign chart', 'Baca tanda turunan'),
      t`Let ⟦f(x)=x^3-3x^2-9x+5⟧.`,
      [part(4,'Find and classify both stationary points.','Tentukan koordinat dan jenis kedua titik stasioner.'),part(2,t`State the open intervals on which ⟦f'(x)>0⟧.`,t`Tentukan interval terbuka dengan ⟦f'(x)>0⟧.`)],
      [p(t`Factor the quadratic ⟦f'(x)⟧ and use its two zeros to divide the number line.`,t`Faktorkan bentuk kuadrat ⟦f'(x)⟧. Gunakan kedua akarnya untuk membagi garis bilangan.`),p(t`The derivative has sign pattern ⟦+,-,+⟧ from left to right.`,t`Tanda turunannya dari kiri ke kanan adalah ⟦+,-,+⟧.`)],
      [mark(1,'Differentiate.','Hitung turunan.'),mark(1,'Solve the stationary equation.','Selesaikan persamaan titik stasioner.'),mark(1,'Find both y-coordinates.','Hitung kedua koordinat y.'),mark(1,'Justify the classifications.','Beri alasan untuk kedua klasifikasi.'),mark(1,'Give the interval to the left of −1.','Tentukan interval naik di sebelah kiri −1.'),mark(1,'Give the interval to the right of 3.','Tentukan interval naik di sebelah kanan 3.')]),
    q('8b', p('Maximise an open box', 'Maksimalkan volume kotak'),
      t`A 16 cm by 10 cm sheet is made into an open box by cutting squares of side ⟦x⟧ cm from each corner and folding the sides up.`,
      [part(2,t`Write the volume ⟦V⟧ in terms of ⟦x⟧ and state the possible values of ⟦x⟧.`,t`Nyatakan volume ⟦V⟧ dalam ⟦x⟧ dan tentukan rentang nilai ⟦x⟧ yang mungkin.`),part(4,'Find the maximum volume and justify that it is a maximum.','Tentukan volume maksimum dan jelaskan mengapa hasilnya maksimum.')],
      [p('Each base dimension loses two lengths of x. The shorter side limits x.', 'Setiap sisi alas berkurang dua kali x. Sisi pendek menentukan batas x.'),p(t`Solve ⟦V'=0⟧ and check which root is in ⟦0<x<5⟧.`,t`Selesaikan ⟦V'=0⟧ dan cek akar mana yang berada pada ⟦0<x<5⟧.`)],
      [mark(1,'Build the volume expression.','Susun ekspresi volume.'),mark(1,'State the domain.','Tulis rentang x.'),mark(1,'Differentiate.','Hitung turunan.'),mark(1,'Find the feasible critical value.','Pilih nilai stasioner yang memenuhi rentang.'),mark(1,'Justify the maximum.','Jelaskan alasan maksimum.'),mark(1,'Evaluate the volume.','Hitung volume.')]),
    q('8c', p('A shrinking circle', 'Lingkaran yang mengecil'),
      t`A circular stain is shrinking. At the instant when its radius is 5 cm, its area is decreasing at ⟦3\pi\,\mathrm{cm}^2/\mathrm{s}⟧.`,
      [part(3,'Find the rate of change of its radius at this instant.','Tentukan laju perubahan jari-jari pada saat tersebut.'),part(2,'Find the rate of change of its circumference at this instant.','Tentukan laju perubahan keliling pada saat tersebut.')],
      [p('Write the given rate with its sign before substituting.', 'Tulis laju yang diketahui beserta tandanya sebelum substitusi.'),p(t`Use ⟦\frac{dA}{dt}=2\pi r\frac{dr}{dt}⟧ and ⟦C=2\pi r⟧.`,t`Gunakan ⟦\frac{dA}{dt}=2\pi r\frac{dr}{dt}⟧ dan ⟦C=2\pi r⟧.`)],
      [mark(1,'Connect the area and radius rates.','Hubungkan laju luas dan laju jari-jari.'),mark(1,'Use a negative area rate.','Gunakan laju luas bertanda negatif.'),mark(1,'Find the radius rate.','Hitung laju perubahan jari-jari.'),mark(1,'Connect circumference and radius rates.','Hubungkan laju keliling dan laju jari-jari.'),mark(1,'Find the circumference rate.','Hitung laju perubahan keliling.')]),
    q('8d', p('The endpoints matter', 'Periksa juga ujung interval'),
      t`The function is ⟦f(x)=x^3-6x^2+9x⟧ for ⟦0\le x\le 5⟧.`,
      [part(3,'Find the values of x at the stationary points.','Tentukan nilai x di titik-titik stasioner.'),part(3,'Find the greatest and least values of f on the interval. State all x-values at which they occur.','Tentukan nilai terbesar dan terkecil f pada interval ini, beserta semua nilai x tempat keduanya tercapai.')],
      [p('On a closed interval, where else could the greatest or least value occur?', 'Pada interval tertutup, di mana lagi nilai terbesar atau terkecil mungkin tercapai?'),p('Compare f at 0, 1, 3 and 5.', 'Bandingkan nilai f di 0, 1, 3, dan 5.')],
      [mark(1,'Differentiate.','Hitung turunan.'),mark(1,'Factor and set the derivative equal to zero.','Faktorkan dan samakan turunan dengan nol.'),mark(1,'Find both stationary x-values.','Tentukan kedua nilai x stasioner.'),mark(1,'Compare the four candidate values.','Bandingkan keempat nilai kandidat.'),mark(1,'Give the greatest value and location.','Tulis nilai terbesar dan lokasinya.'),mark(1,'Give the least value and both locations.','Tulis nilai terkecil dan kedua lokasinya.')])
  ];

  const chapter9 = [
    q('9a',p('Reconstruct the curve','Cari kembali persamaan kurva'),
      t`A curve satisfies ⟦y'=6\sqrt{2x+1}-4/x^2⟧ for ⟦x>0⟧ and passes through ⟦(4,57)⟧.`,
      [part(5,'Find its equation.','Tentukan persamaan kurva tersebut.')],
      [p('To go from gradient to y, integrate each term. Keep the constant until you use the point.','Untuk memperoleh y dari gradien, integralkan tiap suku. Tahan konstanta sampai titik yang diketahui digunakan.'),p(t`Differentiate ⟦2(2x+1)^{3/2}⟧ to check the coefficient of the first term.`,t`Turunkan ⟦2(2x+1)^{3/2}⟧ untuk mengecek koefisien suku pertama.`)],
      [mark(1,'Integrate the root term.','Integralkan suku akar.'),mark(1,'Integrate the reciprocal term.','Integralkan suku pecahan.'),mark(1,'Include a constant of integration.','Sertakan konstanta integrasi.'),mark(1,'Substitute the given point.','Substitusikan titik yang diketahui.'),mark(1,'Give the final equation.','Tulis persamaan akhir.')]),
    q('9b',p('Three pieces of one region','Daerah yang terdiri dari tiga bagian'),
      t`The curve is ⟦y=x^2-4x+3⟧ on ⟦0\le x\le4⟧.`,
      [part(2,'Find where the curve crosses the x-axis.','Tentukan titik potong kurva dengan sumbu x.'),part(4,'Find the total area between the curve and the x-axis on this interval.','Tentukan luas total antara kurva dan sumbu x pada interval tersebut.')],
      [p('Find the zeros before deciding where to split the integral.','Cari akar fungsi sebelum menentukan batas pemisah integral.'),p(t`The quadratic is negative between 1 and 3. Reverse the sign of that contribution only.`,t`Fungsi kuadratnya negatif antara 1 dan 3. Ubah tanda hanya untuk kontribusi bagian tersebut.`)],
      [mark(1,'Find the first root.','Cari akar pertama.'),mark(1,'Find the second root.','Cari akar kedua.'),mark(1,'Split at both crossings with the correct signs.','Pisahkan di kedua titik potong dengan tanda yang tepat.'),mark(1,'Find an antiderivative.','Hitung antiturunan.'),mark(1,'Apply the bounds.','Substitusikan batas-batas integral.'),mark(1,'Give the total area.','Tulis luas total.')]),
    q('9c',p('A solid with a hole','Benda putar berlubang'),
      t`The region between ⟦y=5-x⟧ and ⟦y=2⟧, for ⟦0\le x\le2⟧, is rotated through ⟦360^\circ⟧ about the x-axis.`,
      [part(2,'Write an integral for the volume generated.','Susun integral untuk volume benda putar.'),part(3,t`Find the volume in terms of ⟦\pi⟧.`,t`Hitung volume dalam bentuk kelipatan ⟦\pi⟧.`)],
      [p('Both curves lie above the axis of rotation. Measure each radius from that axis.','Kedua kurva berada di atas sumbu putar. Ukur tiap jari-jari dari sumbu tersebut.'),p(t`The washer area is ⟦\pi(R^2-r^2)⟧, with ⟦R=5-x⟧ and ⟦r=2⟧.`,t`Luas penampang cincin ⟦\pi(R^2-r^2)⟧, dengan ⟦R=5-x⟧ dan ⟦r=2⟧.`)],
      [mark(1,'Identify both radii.','Tentukan dua jari-jari.'),mark(1,'Set up the washer integral.','Susun integral penampang cincin.'),mark(1,'Find an antiderivative.','Cari antiturunan.'),mark(1,'Apply the bounds.','Substitusikan batas.'),mark(1,'Give the exact volume.','Tulis volume eksak.')]),
    q('9d',p('An improper integral','Integral tak wajar'),
      '',
      [part(4,t`Evaluate ⟦\int_0^4(x^{-1/2}+1)\,dx⟧. Show how you handle the lower endpoint.`,t`Hitung ⟦\int_0^4(x^{-1/2}+1)\,dx⟧. Tunjukkan cara menangani batas bawahnya.`)],
      [p('The integrand is undefined at zero. Start at a positive lower bound and let it approach zero.','Integrannya tidak terdefinisi di nol. Mulai dari batas bawah positif, lalu dekatkan batas itu ke nol.'),p(t`Use ⟦F(x)=2\sqrt x+x⟧ and find ⟦\lim_{a\to0^+}(F(4)-F(a))⟧.`,t`Gunakan ⟦F(x)=2\sqrt x+x⟧, lalu hitung ⟦\lim_{a\to0^+}(F(4)-F(a))⟧.`)],
      [mark(1,'Use a one-sided limit.','Gunakan limit satu sisi.'),mark(1,'Find the antiderivative.','Cari antiturunan.'),mark(1,'Subtract the endpoint values.','Kurangkan nilai antiturunan di kedua batas.'),mark(1,'Evaluate the limit.','Hitung limit.')])
  ];

  const chapter10 = [
    q('10a',p('From a chord to a gradient','Dari tali busur ke gradien'),
      t`For ⟦f(x)=x^3⟧, the chord joining the points at ⟦x=2⟧ and ⟦x=2+h⟧ has gradient ⟦\frac{(2+h)^3-8}{h}⟧.`,
      [part(2,t`Simplify this expression for ⟦h\ne0⟧.`,t`Sederhanakan bentuk tersebut untuk ⟦h\ne0⟧.`),part(2,t`Find its limit as ⟦h\to0⟧ and explain its geometric meaning.`,t`Tentukan limitnya saat ⟦h\to0⟧ dan jelaskan arti geometrisnya.`)],
      [p('Expand the cube before dividing by h.','Kembangkan bentuk pangkat tiga sebelum membagi dengan h.'),p('After cancelling h, the two terms containing h approach zero.','Setelah h dicoret, kedua suku yang masih mengandung h menuju nol.')],
      [mark(1,'Expand the numerator.','Kembangkan pembilang.'),mark(1,'Cancel h correctly.','Sederhanakan dengan membagi oleh h.'),mark(1,'Find the limit.','Hitung limit.'),mark(1,'Interpret it as the tangent gradient.','Tafsirkan hasil sebagai gradien garis singgung.')]),
    q('10b',p('A trigonometric tangent','Garis singgung kurva trigonometri'),
      t`The curve is ⟦y=\sin(2x)-\cos x⟧, where x is in radians.`,
      [part(2,t`Find ⟦\frac{dy}{dx}⟧.`,t`Tentukan ⟦\frac{dy}{dx}⟧.`),part(3,t`Find the exact equation of the tangent at ⟦x=\pi/6⟧.`,t`Tentukan persamaan eksak garis singgung di ⟦x=\pi/6⟧.`)],
      [p(t`The angle ⟦2x⟧ contributes an inner derivative. Check the sign when differentiating ⟦-\cos x⟧.`,t`Sudut ⟦2x⟧ memunculkan turunan fungsi dalam. Cek tanda saat menurunkan ⟦-\cos x⟧.`),p(t`At ⟦\pi/6⟧, use ⟦\sin(\pi/3)=\cos(\pi/6)⟧ to find the point.`,t`Saat ⟦x=\pi/6⟧, gunakan ⟦\sin(\pi/3)=\cos(\pi/6)⟧ untuk mencari titiknya.`)],
      [mark(1,'Differentiate the sine term.','Turunkan suku sinus.'),mark(1,'Differentiate the cosine term.','Turunkan suku kosinus.'),mark(1,'Evaluate the exact slope.','Hitung gradien eksak.'),mark(1,'Find the point of contact.','Tentukan titik singgung.'),mark(1,'Write the tangent equation.','Tulis persamaan garis singgung.')]),
    q('10c',p('A stationary point with an exponential','Titik stasioner fungsi eksponen'),
      t`Let ⟦f(x)=(x+2)e^{-x}⟧.`,
      [part(2,t`Find and factorise ⟦f'(x)⟧.`,t`Tentukan ⟦f'(x)⟧ dalam bentuk faktor.`),part(3,'Hence find and classify the stationary point.','Gunakan hasil sebelumnya untuk menentukan koordinat dan jenis titik stasionernya.')],
      [p('Both factors depend on x. Apply the product rule.','Kedua faktor bergantung pada x. Gunakan aturan hasil kali.'),p(t`The factor ⟦e^{-x}⟧ is positive for every real x. Study the sign of the other factor.`,t`Faktor ⟦e^{-x}⟧ positif untuk setiap x real. Periksa tanda faktor lainnya.`)],
      [mark(1,'Apply the product and chain rules.','Gunakan aturan hasil kali dan rantai.'),mark(1,'Factorise correctly.','Faktorkan dengan benar.'),mark(1,'Solve the stationary equation.','Selesaikan persamaan titik stasioner.'),mark(1,'Find its y-coordinate.','Hitung koordinat y.'),mark(1,'Justify the classification.','Beri alasan untuk hasil klasifikasi.')]),
    q('10d',p('A logarithm in a quotient','Logaritma dalam bentuk hasil bagi'),
      t`The curve is ⟦y=\frac{\ln(2x+1)}{x}⟧ for ⟦x>0⟧.`,
      [part(3,t`Find ⟦\frac{dy}{dx}⟧.`,t`Tentukan ⟦\frac{dy}{dx}⟧.`),part(2,t`Find the exact gradient at ⟦x=\tfrac12⟧.`,t`Tentukan gradien eksak di ⟦x=\tfrac12⟧.`)],
      [p('Differentiate the numerator before using the quotient rule.','Turunkan pembilang sebelum menggunakan aturan hasil bagi.'),p(t`The numerator derivative is ⟦2/(2x+1)⟧. The quotient rule denominator is ⟦x^2⟧.`,t`Turunan pembilang adalah ⟦2/(2x+1)⟧. Penyebut dalam aturan hasil bagi adalah ⟦x^2⟧.`)],
      [mark(1,'Differentiate the logarithm.','Turunkan logaritma.'),mark(1,'Set up the quotient rule.','Susun aturan hasil bagi.'),mark(1,'Obtain the correct derivative.','Tulis turunan yang benar.'),mark(1,'Substitute the given x.','Substitusikan x yang diberikan.'),mark(1,'Give the exact gradient.','Tulis gradien eksak.')])
  ];

  const chapter11 = [
    q('11a',p('Three different antiderivatives','Tiga antiturunan yang berbeda'),
      '',
      [part(4,t`Find ⟦\int\left(3e^{2x}-\frac{4}{2x+1}+2\cos(3x)\right)\,dx⟧ for ⟦x\ne-\tfrac12⟧.`,t`Tentukan ⟦\int\left(3e^{2x}-\frac{4}{2x+1}+2\cos(3x)\right)\,dx⟧ untuk ⟦x\ne-\tfrac12⟧.`)],
      [p('Identify the outer function in each of the three terms.','Kenali fungsi luar di masing-masing suku.'),p('Reverse the inner factor in each term. The reciprocal integrates to a logarithm with an absolute value.','Kompensasikan faktor dari fungsi dalam. Integral bentuk kebalikan menghasilkan logaritma dengan nilai mutlak.')],
      [mark(1,'Integrate the exponential term.','Integralkan suku eksponen.'),mark(1,'Integrate the reciprocal term.','Integralkan suku pecahan.'),mark(1,'Integrate the cosine term.','Integralkan suku kosinus.'),mark(1,'Include a constant.','Sertakan konstanta.')]),
    q('11b',p('Change the limits with the variable','Ubah batas saat mengganti variabel'),
      '',
      [part(4,t`Evaluate ⟦\int_0^1\frac{4x}{(1+x^2)^2}\,dx⟧. If you use substitution, show how you handle the limits.`,t`Hitung ⟦\int_0^1\frac{4x}{(1+x^2)^2}\,dx⟧. Jika memakai substitusi, tunjukkan cara menangani batas integralnya.`)],
      [p('Which part of the denominator has a derivative proportional to the numerator?','Bagian mana di penyebut yang turunannya sebanding dengan pembilang?'),p(t`Use ⟦u=1+x^2⟧. The x-limits 0 and 1 become u-limits 1 and 2.`,t`Gunakan ⟦u=1+x^2⟧. Batas x dari 0 sampai 1 berubah menjadi batas u dari 1 sampai 2.`)],
      [mark(1,'Use a valid substitution or reverse chain rule.','Gunakan substitusi atau kebalikan aturan rantai.'),mark(1,'Account for the constant factor.','Sertakan faktor konstanta.'),mark(1,'Integrate and use limits in the same variable.','Integralkan dan gunakan batas dengan variabel yang sama.'),mark(1,'Evaluate correctly.','Hitung hasil akhirnya.')]),
    q('11c',p('A product in the integrand','Bentuk hasil kali di dalam integral'),
      '',
      [part(5,t`Evaluate ⟦\int_0^1(x+1)e^{2x}\,dx⟧ exactly. Show your working.`,t`Hitung nilai eksak ⟦\int_0^1(x+1)e^{2x}\,dx⟧. Tunjukkan langkahmu.`)],
      [p('Which factor becomes simpler if you differentiate it?','Faktor mana yang menjadi lebih sederhana ketika diturunkan?'),p(t`Take ⟦u=x+1⟧ and ⟦dv=e^{2x}\,dx⟧, so ⟦v=\tfrac12e^{2x}⟧.`,t`Pilih ⟦u=x+1⟧ dan ⟦dv=e^{2x}\,dx⟧, sehingga ⟦v=\tfrac12e^{2x}⟧.`)],
      [mark(1,'Choose u and dv and find v.','Pilih u dan dv, lalu hitung v.'),mark(1,'Set up the integration by parts.','Susun integral parsial.'),mark(1,'Integrate the remaining term.','Hitung integral sisanya.'),mark(1,'Use both bounds.','Gunakan kedua batas.'),mark(1,'Give the exact result.','Tulis hasil eksak.')]),
    q('11d',p('From partial fractions to a logarithm','Dari pecahan parsial ke logaritma'),
      t`Let ⟦g(x)=\frac{3x+5}{(x+1)(x+2)}⟧.`,
      [part(2,'Express g in partial fractions.','Nyatakan g dalam bentuk pecahan parsial.'),part(3,t`Hence express ⟦\int_0^1 g(x)\,dx⟧ as a single natural logarithm.`,t`Gunakan hasil sebelumnya untuk menyatakan ⟦\int_0^1 g(x)\,dx⟧ sebagai satu logaritma natural.`)],
      [p(t`Write ⟦3x+5=A(x+2)+B(x+1)⟧. Which x-values isolate A and B?`,t`Tulis ⟦3x+5=A(x+2)+B(x+1)⟧. Nilai x mana yang membuat A dan B bisa dicari satu per satu?`),p(t`After simplifying the definite integral, use ⟦2\ln2=\ln4⟧.`,t`Setelah menghitung integral tentu, gunakan ⟦2\ln2=\ln4⟧.`)],
      [mark(1,'Set up the numerator identity.','Susun persamaan pembilang.'),mark(1,'Find both constants.','Hitung kedua konstanta.'),mark(1,'Integrate the fractions.','Integralkan bentuk pecahan.'),mark(1,'Apply the bounds.','Substitusikan kedua batas.'),mark(1,'Combine into one logarithm.','Gabungkan menjadi satu logaritma.')]),
    q('11e',p('A particle that reverses direction','Partikel yang berbalik arah'),
      t`A particle moves in a straight line with velocity ⟦v(t)=2\cos t⟧ m/s for ⟦0\le t\le\pi⟧, with t in seconds.`,
      [part(2,'Find the displacement over this interval.','Tentukan perpindahan pada interval tersebut.'),part(3,'Find the total distance travelled.','Tentukan jarak total yang ditempuh.')],
      [p('The sign of the velocity indicates the direction. When does it change?','Tanda kecepatan menunjukkan arah gerak. Kapan tandanya berubah?'),p(t`Split the distance calculation at ⟦t=\pi/2⟧ and take the magnitude of each displacement.`,t`Pisahkan perhitungan jarak di ⟦t=\pi/2⟧, lalu ambil nilai mutlak tiap perpindahan.`)],
      [mark(1,'Find the antiderivative.','Cari antiturunan.'),mark(1,'Evaluate displacement.','Hitung perpindahan.'),mark(1,'Find the reversal time.','Tentukan waktu ketika partikel berbalik arah.'),mark(1,'Use magnitudes on both intervals.','Gunakan nilai mutlak pada kedua interval.'),mark(1,'Find the total distance.','Hitung jarak total.')]),
    q('11f',p('Rewrite a trigonometric square','Ubah bentuk kuadrat trigonometri'),
      '',
      [part(4,t`Evaluate ⟦\int_0^{\pi/4}\cos^2x\,dx⟧ exactly.`,t`Hitung nilai eksak ⟦\int_0^{\pi/4}\cos^2x\,dx⟧.`)],
      [p(t`Which double-angle identity contains ⟦\cos^2 x⟧?`,t`Identitas sudut ganda mana yang memuat ⟦\cos^2 x⟧?`),p(t`Use ⟦\cos^2x=\tfrac12(1+\cos 2x)⟧ before integrating.`,t`Gunakan ⟦\cos^2x=\tfrac12(1+\cos 2x)⟧ sebelum mengintegralkan.`)],
      [mark(1,'Use the double-angle identity.','Gunakan identitas sudut ganda.'),mark(1,'Find an antiderivative.','Cari antiturunan.'),mark(1,'Evaluate at both bounds.','Substitusikan kedua batas.'),mark(1,'Give the exact result.','Tulis hasil eksak.')])
  ];

  const mockCore = [
    q('m1a',p('Question 1','Soal 1'),
      t`The curve ⟦y=a\sqrt{x+1}+b⟧, where a and b are constants, has normal ⟦y=-2x+11⟧ at the point where ⟦x=3⟧.`,
      [part(3,t`Find ⟦a⟧ and ⟦b⟧.`,t`Tentukan ⟦a⟧ dan ⟦b⟧.`),part(3,'Find the exact area bounded by the curve, the x-axis, the y-axis and the line x = 3.','Tentukan luas eksak daerah yang dibatasi kurva, sumbu x, sumbu y, dan garis x = 3.')],
      [],
      [mark(1,'Use the normal to find the tangent gradient.','Gunakan normal untuk mencari gradien singgung.'),mark(1,'Differentiate and find a.','Turunkan dan hitung a.'),mark(1,'Find b using the point.','Tentukan b menggunakan titik yang diketahui.'),mark(1,'Use the correct integration bounds.','Gunakan batas integral yang benar.'),mark(1,'Find the antiderivative.','Cari antiturunan.'),mark(1,'Give the exact area.','Tulis luas eksak.')]),
    q('m1b',p('Question 2','Soal 2'),
      t`An open container has a square base of side ⟦x⟧ cm, vertical height ⟦h⟧ cm and volume ⟦108\,\mathrm{cm}^3⟧. Its surface consists of the base and four sides.`,
      [part(2,t`Show that its surface area is ⟦A=x^2+\frac{432}{x}⟧.`,t`Buktikan bahwa luas permukaannya ⟦A=x^2+\frac{432}{x}⟧.`),part(4,'Find the dimensions that minimise the surface area and justify your answer.','Cari ukuran yang meminimalkan luas permukaan dan jelaskan alasan hasilnya minimum.')],
      [],
      [mark(1,'Express h using the volume.','Nyatakan h dari volume.'),mark(1,'Find the surface area expression.','Susun ekspresi luas permukaan.'),mark(1,'Differentiate A.','Turunkan A.'),mark(1,'Solve for x.','Hitung x.'),mark(1,'Find the height.','Hitung tinggi.'),mark(1,'Justify the minimum.','Beri alasan minimum.')]),
    q('m1c',p('Question 3','Soal 3'),
      t`The curve ⟦y=x^2⟧ and the line ⟦y=2x+3⟧ enclose a finite region.`,
      [part(2,'Find the x-coordinates of the two points of intersection.','Tentukan koordinat x kedua titik potong.'),part(4,'Find the exact area of the enclosed region.','Tentukan luas eksak daerah yang diapit keduanya.')],
      [],
      [mark(1,'Form the intersection equation.','Susun persamaan titik potong.'),mark(1,'Find both roots.','Cari kedua akar.'),mark(1,'Identify which graph is above.','Tentukan grafik yang di atas.'),mark(1,'Set up the area integral with both bounds.','Susun integral luas dengan kedua batas.'),mark(1,'Find and evaluate the antiderivative.','Cari antiturunan dan substitusikan batas.'),mark(1,'Give the exact area.','Tulis luas eksak.')]),
    q('m1d',p('Question 4','Soal 4'),
      t`A region is bounded by ⟦y=\sqrt{2x+1}⟧, ⟦y=1⟧ and ⟦x=4⟧.`,
      [part(3,'Find the exact area of the region.','Tentukan luas eksak daerah tersebut.'),part(3,t`The region is rotated through ⟦360^\circ⟧ about the x-axis. Find the exact volume of the solid generated.`,t`Daerah diputar ⟦360^\circ⟧ terhadap sumbu x. Tentukan volume eksak benda putarnya.`)],
      [],
      [mark(1,'Use the intersection to obtain the lower bound.','Gunakan titik potong untuk menentukan batas bawah.'),mark(1,'Set up and integrate the height difference.','Susun dan integralkan selisih tinggi.'),mark(1,'Find the exact area.','Tulis luas eksak.'),mark(1,'Use the difference of squared radii.','Gunakan selisih kuadrat kedua jari-jari.'),mark(1,'Integrate with the correct bounds.','Hitung integral dengan batas yang benar.'),mark(1,'Find the exact volume.','Tulis volume eksak.')])
  ];

  const mockExtension = [
    q('m2a',p('Question 1','Soal 1'),
      t`The curve is ⟦y=e^{2x}(x-1)⟧.`,
      [part(2,t`Find and factorise ⟦\frac{dy}{dx}⟧.`,t`Tentukan ⟦\frac{dy}{dx}⟧ dalam bentuk faktor.`),part(3,'Find the exact coordinates of the stationary point and determine its nature.','Tentukan koordinat eksak titik stasioner dan jenisnya.')],
      [],
      [mark(1,'Apply the product rule with the inner factor 2.','Gunakan aturan hasil kali beserta faktor dalam 2.'),mark(1,'Factorise the derivative.','Faktorkan turunan.'),mark(1,'Find the stationary x-coordinate.','Tentukan koordinat x titik stasioner.'),mark(1,'Find the exact y-coordinate.','Tentukan koordinat y eksak.'),mark(1,'Justify the classification.','Beri alasan untuk jenis titiknya.')]),
    q('m2b',p('Question 2','Soal 2'),
      t`Let ⟦f(x)=\ln(1+\sin x)⟧ for ⟦0\le x\le\pi/2⟧.`,
      [part(3,t`Show that ⟦f'(x)=\frac{\cos x}{1+\sin x}⟧ for ⟦0<x<\pi/2⟧.`,t`Buktikan ⟦f'(x)=\frac{\cos x}{1+\sin x}⟧ untuk ⟦0<x<\pi/2⟧.`),part(3,t`Hence find exactly ⟦\int_0^{\pi/6}\frac{3\cos x}{1+\sin x}\,dx⟧.`,t`Gunakan hasil sebelumnya untuk menghitung nilai eksak ⟦\int_0^{\pi/6}\frac{3\cos x}{1+\sin x}\,dx⟧.`)],
      [],
      [mark(1,'Give the outer derivative.','Tulis turunan fungsi luar.'),mark(1,'Give the inner derivative.','Tulis turunan fungsi dalam.'),mark(1,'Multiply to show the result.','Kalikan untuk memperoleh hasil yang diminta.'),mark(1,'Recognise the link to 3f′.','Kenali hubungan dengan 3f′.'),mark(1,'Use both exact endpoint values.','Gunakan nilai eksak pada kedua batas.'),mark(1,'Give the exact integral.','Tulis nilai integral eksak.')]),
    q('m2c',p('Question 3','Soal 3'),
      '',
      [part(4,t`Evaluate ⟦I=\int_0^{\pi/2}x\sin(2x)\,dx⟧ exactly, showing your working.`,t`Hitung nilai eksak ⟦I=\int_0^{\pi/2}x\sin(2x)\,dx⟧ dan tunjukkan langkahmu.`),part(2,t`Hence evaluate ⟦\int_0^{\pi/2}(\tfrac{\pi}{2}-x)\sin(2x)\,dx⟧.`,t`Gunakan hasil tersebut untuk menghitung ⟦\int_0^{\pi/2}(\tfrac{\pi}{2}-x)\sin(2x)\,dx⟧.`)],
      [],
      [mark(1,'Choose factors and integrate dv.','Pilih faktor dan integralkan dv.'),mark(1,'Set up the parts calculation.','Susun integral parsial.'),mark(1,'Integrate the remaining term.','Hitung integral sisa.'),mark(1,'Apply the bounds and get I.','Substitusikan batas dan hitung I.'),mark(1,'Rewrite part (b) using I.','Tulis ulang bagian (b) menggunakan I.'),mark(1,'Give the exact second result.','Tulis hasil eksak integral kedua.')]),
    q('m2d',p('Question 4','Soal 4'),
      t`Let ⟦R(x)=\frac{2x+7}{(x+2)(x+3)}⟧.`,
      [part(2,t`Express ⟦R(x)⟧ in partial fractions.`,t`Nyatakan ⟦R(x)⟧ dalam bentuk pecahan parsial.`),part(3,t`Hence evaluate ⟦\int_0^1 R(x)\,dx⟧, giving a single natural logarithm.`,t`Gunakan hasil sebelumnya untuk menghitung ⟦\int_0^1 R(x)\,dx⟧. Tulis jawaban dalam satu logaritma natural.`),part(2,t`Determine whether ⟦\int_1^\infty R(x)\,dx⟧ converges, with a reason.`,t`Tentukan apakah ⟦\int_1^\infty R(x)\,dx⟧ konvergen dan beri alasan.`)],
      [],
      [mark(1,'Set up the partial fractions.','Susun pecahan parsial.'),mark(1,'Find both constants.','Hitung kedua konstanta.'),mark(1,'Integrate both fractions.','Integralkan kedua pecahan.'),mark(1,'Evaluate at the two bounds.','Substitusikan kedua batas.'),mark(1,'Combine into one logarithm.','Gabungkan menjadi satu logaritma.'),mark(1,'Consider the antiderivative at a variable upper bound.','Tinjau antiturunan pada batas atas yang berubah.'),mark(1,'Justify divergence.','Jelaskan mengapa integral divergen.')])
  ];

  const setupsId = {
    d1:t`Persamaan kurva adalah ⟦y=\sqrt{3x+1}⟧.`,
    d2:t`Persamaan kurva adalah ⟦y=x^3-3x^2⟧.`,
    d3:t`Perhatikan ⟦y=x-1⟧ pada ⟦0\le x\le 3⟧.`,
    d4:t`Bandingkan ⟦\int\frac{x}{x^2+4}\,dx⟧ dan ⟦\int xe^{2x}\,dx⟧.`,
    '7a':t`Persamaan kurva adalah ⟦y=(2x-1)^{3/2}+\frac{3}{x^2}⟧ untuk ⟦x>\tfrac12⟧.`,
    '7b':t`Titik ⟦P⟧ terletak pada ⟦y=\sqrt{x^2+5}⟧ dengan koordinat x sama dengan 2.`,
    '7c':t`Kurva ⟦y=x^2+\frac{a}{x}⟧ memiliki garis singgung bergradien 3 saat ⟦x=2⟧, dengan ⟦a⟧ konstanta.`,
    '7d':t`Garis singgung pada ⟦y=(x+1)^3⟧ di ⟦P=(1,8)⟧ memotong kedua sumbu koordinat.`,
    '8a':t`Diberikan ⟦f(x)=x^3-3x^2-9x+5⟧.`,
    '8b':t`Selembar karton 16 cm × 10 cm dipotong persegi bersisi ⟦x⟧ cm pada keempat sudutnya. Sisi-sisinya dilipat ke atas untuk membentuk kotak tanpa tutup.`,
    '8c':t`Sebuah noda berbentuk lingkaran menyusut. Saat jari-jarinya 5 cm, luasnya berkurang dengan laju ⟦3\pi\,\mathrm{cm}^2/\mathrm{s}⟧.`,
    '8d':t`Fungsinya adalah ⟦f(x)=x^3-6x^2+9x⟧ untuk ⟦0\le x\le 5⟧.`,
    '9a':t`Suatu kurva memenuhi ⟦y'=6\sqrt{2x+1}-4/x^2⟧ untuk ⟦x>0⟧ dan melalui ⟦(4,57)⟧.`,
    '9b':t`Persamaan kurva adalah ⟦y=x^2-4x+3⟧ pada ⟦0\le x\le4⟧.`,
    '9c':t`Daerah di antara ⟦y=5-x⟧ dan ⟦y=2⟧ untuk ⟦0\le x\le2⟧ diputar ⟦360^\circ⟧ terhadap sumbu x.`,
    '10a':t`Untuk ⟦f(x)=x^3⟧, gradien tali busur yang menghubungkan titik di ⟦x=2⟧ dan ⟦x=2+h⟧ adalah ⟦\frac{(2+h)^3-8}{h}⟧.`,
    '10b':t`Persamaan kurva adalah ⟦y=\sin(2x)-\cos x⟧, dengan x dalam radian.`,
    '10c':t`Diberikan ⟦f(x)=(x+2)e^{-x}⟧.`,
    '10d':t`Persamaan kurva adalah ⟦y=\frac{\ln(2x+1)}{x}⟧ untuk ⟦x>0⟧.`,
    '11d':t`Diberikan ⟦g(x)=\frac{3x+5}{(x+1)(x+2)}⟧.`,
    '11e':t`Sebuah partikel bergerak lurus dengan kecepatan ⟦v(t)=2\cos t⟧ m/s untuk ⟦0\le t\le\pi⟧, dengan t dalam detik.`,
    m1a:t`Kurva ⟦y=a\sqrt{x+1}+b⟧, dengan a dan b konstanta, memiliki garis normal ⟦y=-2x+11⟧ di titik dengan ⟦x=3⟧.`,
    m1b:t`Sebuah wadah tanpa tutup memiliki alas persegi dengan sisi ⟦x⟧ cm, tinggi ⟦h⟧ cm, dan volume ⟦108\,\mathrm{cm}^3⟧. Permukaannya terdiri dari alas dan empat sisi tegak.`,
    m1c:t`Kurva ⟦y=x^2⟧ dan garis ⟦y=2x+3⟧ mengapit sebuah daerah tertutup.`,
    m1d:t`Suatu daerah dibatasi oleh ⟦y=\sqrt{2x+1}⟧, ⟦y=1⟧, dan ⟦x=4⟧.`,
    m2a:t`Persamaan kurva adalah ⟦y=e^{2x}(x-1)⟧.`,
    m2b:t`Diberikan ⟦f(x)=\ln(1+\sin x)⟧ untuk ⟦0\le x\le\pi/2⟧.`,
    m2d:t`Diberikan ⟦R(x)=\frac{2x+7}{(x+2)(x+3)}⟧.`
  };

  const groups = {
    '7': [diagnostic[0], ...chapter7, mockCore[0]],
    '8': [diagnostic[1], ...chapter8, mockCore[1]],
    '9': [diagnostic[2], ...chapter9, ...mockCore.slice(2)],
    '10': [...chapter10, mockExtension[0]],
    '11': [diagnostic[3], ...chapter11, ...mockExtension.slice(1)]
  };

  const chapterTitles = {
    m1a: p('From a normal to an area', 'Dari garis normal ke luas'),
    m1b: p('Minimum material for a container', 'Luas bahan minimum untuk wadah'),
    m1c: p('Area between a line and a parabola', 'Luas antara garis dan parabola'),
    m1d: p('One region, two different calculations', 'Satu daerah, dua perhitungan'),
    m2a: p('An exponential product', 'Hasil kali yang memuat eksponen'),
    m2b: p('Use a derivative to find an integral', 'Gunakan turunan untuk menghitung integral'),
    m2c: p('Reuse an integral', 'Manfaatkan hasil integral sebelumnya'),
    m2d: p('Partial fractions with finite and infinite bounds', 'Pecahan parsial dengan batas hingga dan tak hingga')
  };

  const teachingStarts = {
    d1: p('A line needs a point and a gradient. Get the point from the curve and the tangent gradient from its derivative, then turn that gradient into the normal gradient.',
          'Persamaan garis butuh satu titik dan satu gradien. Ambil titiknya dari kurva, cari gradien singgung dari turunan, lalu ubah gradien itu menjadi gradien normal.'),
    d2: p('Use the two derivatives for different jobs. The first derivative finds where the curve is flat. The second tells you how the curve bends there.',
          'Kedua turunan punya tugas berbeda. Turunan pertama mencari titik saat garis singgungnya mendatar. Turunan kedua membantu menentukan jenis titik tersebut.'),
    d3: p('Sketch the line or mark where it crosses the axis. Below the axis, the integral counts a negative contribution. The area uses the positive size of each piece.',
          'Sketsa garisnya atau tandai titik potong dengan sumbu x. Integral menghitung bagian di bawah sumbu sebagai kontribusi negatif. Luas menjumlahkan besar setiap bagian sebagai bilangan positif.'),
    d4: p('Look at what would get simpler. In the first integral, the numerator nearly matches the derivative of the denominator. In the second, differentiating the factor x makes it disappear.',
          'Lihat bagian mana yang bisa disederhanakan. Pada integral pertama, pembilang hampir sama dengan turunan penyebut. Pada integral kedua, faktor x hilang setelah diturunkan.'),
    '7a': p(t`Read the two terms separately. The first raises an entire bracket to a power, so it needs the chain rule. Write the second as ⟦3x^{-2}⟧ and use the power rule.`,
            t`Baca tiap suku secara terpisah. Suku pertama mempangkatkan seluruh isi kurung, jadi gunakan aturan rantai. Tulis suku kedua sebagai ⟦3x^{-2}⟧, lalu gunakan aturan pangkat.`),
    '7b': p('Once you know the curve gradient, change it to the normal gradient. Use the normal equation to find the point on the y-axis, where x is zero.',
            'Setelah mendapat gradien kurva, ubah ke gradien normal. Gunakan persamaan normal itu untuk mencari titik pada sumbu y, yaitu saat x sama dengan nol.'),
    '7c': p(t`The value 3 describes a slope. Put it into ⟦y'(2)=3⟧ to find a. Then return to the original equation to get the point used in the tangent line.`,
            t`Angka 3 adalah gradien. Gunakan ⟦y'(2)=3⟧ untuk mencari a. Setelah itu, kembali ke persamaan kurva untuk mendapat titik yang dilalui garis singgung.`),
    '7d': p('Draw the tangent across both axes. Its intersections with the axes give the triangle’s base and height. Use their distances from the origin.',
            'Bayangkan garis singgung memotong kedua sumbu. Titik potongnya menentukan ukuran alas dan tinggi segitiga. Ambil jarak setiap titik potong dari titik asal.'),
    '8a': p('The signs on either side of each stationary point tell you whether the curve rises or falls. Use the same sign chart to answer both parts.',
            'Tanda turunan di kiri dan kanan titik stasioner menunjukkan apakah kurva naik atau turun. Satu tabel tanda bisa dipakai untuk menjawab kedua bagian.'),
    '8b': p('Picture the folded sheet. Each side of the base loses a square of width x at both ends, and the fold sets the height to x. Use the shorter side to decide which x-values are possible.',
            'Bayangkan karton setelah dilipat. Setiap sisi alas kehilangan sepanjang x di kedua ujungnya, dan tinggi lipatan sama dengan x. Sisi yang lebih pendek menentukan rentang x yang mungkin.'),
    '8c': p(t`The known rate is ⟦dA/dt⟧, but the target is ⟦dr/dt⟧. Differentiate the area formula with respect to time so the two rates appear in the same equation.`,
            t`Yang diketahui adalah ⟦dA/dt⟧, sedangkan yang ditanya ⟦dr/dt⟧. Turunkan rumus luas terhadap waktu agar kedua laju muncul dalam satu persamaan.`),
    '8d': p('On a closed interval, the greatest or least value can occur at a stationary point or at an endpoint. Make a list of candidates and compare their function values.',
            'Pada interval tertutup, nilai terbesar atau terkecil bisa muncul di titik stasioner maupun di ujung interval. Buat daftar titik kandidat lalu bandingkan nilai fungsinya.'),
    '9a': p('The derivative tells you how the curve changes. Integrating gives a family of curves that differ by a constant. The given point picks out one curve.',
            'Turunan menjelaskan bagaimana kurva berubah. Setelah diintegralkan, hasilnya masih memuat konstanta. Gunakan titik yang diketahui untuk menentukan kurva yang dimaksud.'),
    '9b': p('Find the points where the curve crosses the axis. They divide the region into three pieces. Decide the sign of each integral before you add the areas.',
            'Cari dulu titik potong kurva dengan sumbu x. Kedua titik ini membagi daerah menjadi tiga bagian. Tentukan tanda integral tiap bagian sebelum menjumlahkan luas.'),
    '9c': p('Look at one vertical slice. Rotating it makes a ring. Both radii are measured from the x-axis, so the cross-section is the area of the outer circle minus the inner circle.',
            'Perhatikan satu irisan tegak. Saat diputar, bentuknya menjadi cincin. Kedua jari-jari diukur dari sumbu x, sehingga luas penampang adalah luas lingkaran luar dikurangi luas lingkaran dalam.'),
    '9d': p('Start a little to the right of zero, where the integrand is defined. Calculate there first, then ask what happens as the lower bound approaches zero.',
            'Mulai sedikit di kanan nol, di tempat integran terdefinisi. Hitung integralnya dulu, lalu lihat apa yang terjadi saat batas bawah mendekati nol.'),
    '10a': p('The difference quotient describes the slope between two distinct points. Simplify while h is nonzero, then let the second point move towards the first.',
             'Bentuk ini menghitung gradien antara dua titik yang berbeda. Sederhanakan saat h masih bukan nol, lalu dekatkan titik kedua ke titik pertama.'),
    '10b': p(t`Separate the sine and cosine terms. Keep the angle ⟦2x⟧ inside the trigonometric function and account for its derivative. Then find the point and the slope of the tangent.`,
             t`Pisahkan suku sinus dan kosinus. Pertahankan sudut ⟦2x⟧ di dalam fungsi trigonometrinya dan kalikan dengan turunan sudutnya. Setelah itu, cari titik singgung dan gradien garisnya.`),
    '10c': p('Differentiate the two-factor product, then factor the derivative. An exponential is always positive, so the other factor decides where the derivative is zero and where its sign changes.',
             'Turunkan bentuk hasil kali, lalu faktorkan hasilnya. Faktor eksponen selalu positif. Faktor yang lain menentukan kapan turunan nol dan bagaimana tandanya berubah.'),
    '10d': p('Take the logarithm as one whole numerator. Its derivative needs the chain rule. Then apply the quotient rule to the numerator and denominator.',
             'Anggap bentuk logaritma sebagai satu pembilang utuh. Gunakan aturan rantai untuk menurunkan pembilang itu, baru pakai aturan hasil bagi.'),
    '11a': p('Integrate one term at a time. Each inner expression has a constant slope. Divide by that slope to undo the extra factor that differentiation would produce.',
             'Integralkan satu suku demi satu suku. Setiap fungsi dalam punya gradien konstan. Bagi dengan gradien itu untuk mengimbangi faktor yang akan muncul saat hasilnya diturunkan kembali.'),
    '11b': p(t`Look for the derivative of the bracket. The bracket ⟦1+x^2⟧ produces ⟦2x\,dx⟧, so the numerator supplies exactly twice the differential you need.`,
             t`Cari turunan isi kurung. Jika ⟦u=1+x^2⟧, maka ⟦du=2x\,dx⟧. Pembilangnya memberi tepat dua kali diferensial yang dibutuhkan.`),
    '11c': p('Integration by parts helps when one factor simplifies upon differentiation and the other is easy to integrate. Here the derivative of x + 1 is 1.',
             'Integral parsial cocok ketika satu faktor menjadi lebih sederhana saat diturunkan, sementara faktor lain mudah diintegralkan. Di sini turunan x + 1 adalah 1.'),
    '11d': p('Split the fraction before integrating. Each linear denominator can produce a logarithm once its coefficient is known.',
             'Pecah bentuk pecahannya dulu. Setelah koefisiennya diperoleh, tiap penyebut linear menghasilkan satu suku logaritma.'),
    '11e': p('The velocity sign tracks the direction of travel. For displacement, let the two signed pieces combine. For distance, add the length travelled in each direction.',
             'Tanda kecepatan menunjukkan arah gerak. Untuk perpindahan, jumlahkan kedua bagian beserta tandanya. Untuk jarak, jumlahkan panjang lintasan yang ditempuh pada masing-masing arah.'),
    '11f': p('Use a trigonometric identity to remove the square. The resulting constant and double-angle cosine each have a straightforward antiderivative.',
             'Gunakan identitas trigonometri untuk menghilangkan bentuk kuadrat. Hasilnya terdiri dari konstanta dan kosinus sudut ganda, yang keduanya mudah diintegralkan.'),
    m1a: p('Read two facts from the normal: the gradient and the point on the curve. These determine a and b. Use the resulting curve only after those constants are known.',
           'Ambil dua informasi dari garis normal, yaitu gradien dan titik yang dilalui kurva. Keduanya menentukan a dan b. Setelah konstanta ketemu, pakai persamaan kurva itu untuk menghitung luas.'),
    m1b: p('Surface area depends on width and height. The fixed volume ties those dimensions together, so you can replace h and optimise a function of x alone.',
           'Luas permukaan bergantung pada lebar dan tinggi. Karena volumenya tetap, kedua ukuran saling terkait. Ganti h memakai hubungan itu agar luas hanya bergantung pada x.'),
    m1c: p('The intersections supply the limits. Test one x-value between them to decide which function gives the upper edge of the region.',
           'Titik potong memberi batas integral. Uji satu nilai x di antara kedua titik itu untuk menentukan grafik mana yang menjadi batas atas daerah.'),
    m1d: p('Use the same limits for both parts. For area, the integrand is the difference in heights. For volume, look at a rotated slice and take the difference of squared radii.',
           'Kedua bagian memakai batas yang sama. Untuk luas, integralkan selisih tinggi. Untuk volume, bayangkan irisan yang diputar lalu gunakan selisih kuadrat jari-jarinya.'),
    m2a: p('After differentiating, factor out the positive exponential. The remaining linear factor shows immediately where the derivative changes from negative to positive.',
           'Setelah menurunkan, keluarkan faktor eksponen yang selalu positif. Faktor linear yang tersisa langsung menunjukkan di mana turunan berubah dari negatif ke positif.'),
    m2b: p('Use the word ‘hence’ as a cue. Part (a) gives the antiderivative needed in part (b), apart from a constant multiplier.',
           'Perhatikan instruksi ‘hence’. Hasil di bagian (a) memberi antiturunan yang diperlukan di bagian (b), dengan satu faktor pengali tambahan.'),
    m2c: p('Choose integration by parts for the product of x and sine. For the next integral, split the bracket so the calculation you already did appears again.',
           'Gunakan integral parsial untuk hasil kali x dan sinus. Pada integral berikutnya, pisahkan isi kurung supaya hasil perhitungan yang sudah diperoleh bisa dipakai kembali.'),
    m2d: p('Use the same logarithmic antiderivative for the finite and infinite intervals. To decide convergence, examine the two log terms together at a variable upper limit.',
           'Pakai antiturunan logaritma yang sama untuk batas hingga dan tak hingga. Untuk memeriksa konvergensi, amati kedua suku logaritma sekaligus saat batas atas membesar.')
  };
  for (const questions of Object.values(groups)) {
    for (const question of questions) {
      if (question.setup && !setupsId[question.id]) throw new Error('Missing translation for ' + question.id);
      question.setup = [question.setup, setupsId[question.id] || ''];
      question.title = chapterTitles[question.id] ?? question.title;
      question.start = teachingStarts[question.id];
      if (!question.start) throw new Error('Missing teaching explanation for ' + question.id);
    }
  }
  window.ExamQuestions = groups;
})();
