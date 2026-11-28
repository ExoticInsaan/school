(function () {
  document.documentElement.classList.add('js');
  var D = {
    'Back to Home':'मुख्य पृष्ठ पर वापस','Gyan Jyoti Public School':'ज्ञान ज्योति पब्लिक स्कूल','Mushkan Residential Gyan Jyoti Public School':'मुश्कान रेज़िडेंशियल ज्ञान ज्योति पब्लिक स्कूल','Home':'मुख्य पृष्ठ','School':'विद्यालय','Admission':'प्रवेश','Our School':'हमारा विद्यालय','Explore Our School':'हमारे विद्यालय को जानें','Apply Now':'अभी आवेदन करें','How to apply':'आवेदन कैसे करें','Learn more →':'और जानें →','Sign in':'साइन इन','Parent':'अभिभावक','Teacher':'शिक्षक','Admin':'एडमिन',
    'About':'हमारे बारे में','Features':'विशेषताएँ','Classes':'कक्षाएँ','Gallery':'गैलरी','Notices':'सूचनाएँ','Contact':'संपर्क','Life at our school':'हमारे विद्यालय का जीवन','Learning, Celebrating & Growing Together':'साथ सीखना, उत्सव मनाना और आगे बढ़ना','View full gallery →':'पूरी गैलरी देखें →','All':'सभी','Events':'कार्यक्रम','Classroom':'कक्षा','Campus Life':'विद्यालय जीवन','Admission is going on':'प्रवेश जारी है','Calendar':'कैलेंडर','Academic Calendar':'शैक्षणिक कैलेंडर','Policies':'नीतियाँ','School Policies':'विद्यालय की नीतियाँ','Academic Calendar 2026–2027':'शैक्षणिक कैलेंडर 2026–2027','Month-wise Plan':'माह-वार योजना','Important School Activities':'महत्वपूर्ण विद्यालय गतिविधियाँ','Parent Information':'अभिभावकों के लिए सूचना','Login':'लॉगिन',
    'Gyan Jyoti':'ज्ञान ज्योति','Public School':'पब्लिक स्कूल','📍 Baheliya Bigha, Tekari, Gaya, Bihar':'📍 बहेलिया बिगहा, टेकरी, गया, बिहार',
    'English & Hindi medium education with experienced teachers, weekly tests and a safe, caring campus.':'अनुभवी शिक्षकों, साप्ताहिक परीक्षा और सुरक्षित, स्नेहपूर्ण परिसर के साथ अंग्रेज़ी व हिंदी माध्यम की शिक्षा।',
    'Apply for Admission':'प्रवेश के लिए आवेदन करें','Why our school':'हमारा विद्यालय क्यों',
    'Years of trust':'वर्षों का भरोसा','Classes':'कक्षाएँ','Mediums':'माध्यम','Tutor support':'ट्यूटर सहायता',
    'About Our School':'हमारे विद्यालय के बारे में','Our Leadership':'हमारा नेतृत्व','Message from the Principal':'प्रधानाचार्या का संदेश','Message from the Director':'निदेशक का संदेश','Principal':'प्रधानाचार्या','Director':'निदेशक',
    'Our Features':'हमारी विशेषताएँ','Our School Facilities':'हमारे विद्यालय की सुविधाएँ','Our Commitment':'हमारी प्रतिबद्धता','Classes Offered':'उपलब्ध कक्षाएँ','Gallery & Activities':'गैलरी और गतिविधियाँ',
    'Latest Notices':'नवीनतम सूचनाएँ','Admission Enquiry':'प्रवेश पूछताछ','Send Enquiry':'पूछताछ भेजें','Contact Us':'संपर्क करें'
  };
  var orig = new Map();
  function swap(lang) {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (n) {
      var t = n.nodeValue.trim();
      if (lang === 'hi') { if (D[t]) { orig.set(n, n.nodeValue); n.nodeValue = n.nodeValue.replace(t, D[t]); } }
      else if (orig.has(n)) { n.nodeValue = orig.get(n); orig.delete(n); }
    });
  }
  function count(el) {
    var end = +el.dataset.count, t0 = null;
    function step(t) { if (!t0) t0 = t; var p = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + (el.dataset.suffix || ''); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }

  function gallery() {
    var grid = document.getElementById('galleryGrid');
    if (!grid) return;
    var figs = [].slice.call(grid.querySelectorAll('figure'));
    var btns = [].slice.call(document.querySelectorAll('#galleryFilters button'));
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.dataset.filter;
        btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        figs.forEach(function (fg) { fg.hidden = !(f === 'all' || fg.dataset.cat === f); });
      });
    });
    var ov = document.createElement('div'), cur = 0, list = [];
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Photo viewer');
    ov.style.cssText = 'position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;flex-direction:column;gap:.75rem;background:rgba(7,17,31,.94);padding:1rem';
    var img = document.createElement('img'), cap = document.createElement('p');
    img.style.cssText = 'max-width:92vw;max-height:78vh;border-radius:.75rem;box-shadow:0 20px 60px rgba(0,0,0,.5);object-fit:contain';
    cap.style.cssText = 'color:#EBD798;font-weight:600;text-align:center';
    function mk(txt, label, css) { var b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.setAttribute('aria-label', label); b.style.cssText = 'position:absolute;color:#fff;background:rgba(255,255,255,.12);border-radius:9999px;width:2.75rem;height:2.75rem;font-size:1.5rem;line-height:1;cursor:pointer;' + css; return b; }
    var x = mk('✕', 'Close', 'top:1rem;right:1rem'), pv = mk('‹', 'Previous photo', 'left:.75rem;top:50%'), nx = mk('›', 'Next photo', 'right:.75rem;top:50%');
    ov.appendChild(img); ov.appendChild(cap); ov.appendChild(x); ov.appendChild(pv); ov.appendChild(nx); document.body.appendChild(ov);
    function show(i) { cur = (i + list.length) % list.length; var f = list[cur]; img.src = f.querySelector('img').src; img.alt = f.querySelector('img').alt; cap.textContent = f.querySelector('figcaption').textContent; }
    function open(f) { list = figs.filter(function (g) { return !g.hidden; }); show(list.indexOf(f)); ov.style.display = 'flex'; document.body.style.overflow = 'hidden'; x.focus(); }
    function close() { ov.style.display = 'none'; document.body.style.overflow = ''; }
    figs.forEach(function (f) { f.addEventListener('click', function () { open(f); }); });
    x.addEventListener('click', close); pv.addEventListener('click', function () { show(cur - 1); }); nx.addEventListener('click', function () { show(cur + 1); });
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.addEventListener('keydown', function (e) { if (ov.style.display !== 'flex') return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
  }
  function init() {
    gallery();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); e.target.querySelectorAll('[data-count]').forEach(count); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
    var lang = document.getElementById('lang'), hi = false;
    if (lang) lang.addEventListener('click', function () {
      hi = !hi; lang.setAttribute('aria-checked', hi); swap(hi ? 'hi' : 'en');
      lang.querySelector('.knob').style.transform = hi ? 'translateX(36px)' : 'none';
      document.getElementById('l-en').style.color = hi ? '#1B3763' : '#fff';
      document.getElementById('l-hi').style.color = hi ? '#fff' : '#1B3763';
    });
    var mb = document.getElementById('menuBtn'), mn = document.getElementById('mobileNav');
    if (mb && mn) {
      mb.addEventListener('click', function () { var o = mn.classList.toggle('hidden'); mb.setAttribute('aria-expanded', !o); });
      mn.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { mn.classList.add('hidden'); }); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
