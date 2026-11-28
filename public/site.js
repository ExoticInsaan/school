(function () {
  document.documentElement.classList.add('js');
  var D = {
    'Back to Home':'मुख्य पृष्ठ पर वापस','Gyan Jyoti Public School':'ज्ञान ज्योति पब्लिक स्कूल','Mushkan Residential Gyan Jyoti Public School':'मुश्कान रेज़िडेंशियल ज्ञान ज्योति पब्लिक स्कूल','Home':'मुख्य पृष्ठ','School':'विद्यालय','Admission':'प्रवेश','Our School':'हमारा विद्यालय','Explore Our School':'हमारे विद्यालय को जानें','Apply Now':'अभी आवेदन करें','How to apply':'आवेदन कैसे करें','Send Enquiry on WhatsApp':'व्हाट्सऐप पर पूछताछ भेजें','Learn more →':'और जानें →','Sign in':'साइन इन','Parent':'अभिभावक','Teacher':'शिक्षक','Admin':'एडमिन',
    'About':'हमारे बारे में','Features':'विशेषताएँ','Classes':'कक्षाएँ','Gallery':'गैलरी','Notices':'सूचनाएँ','Contact':'संपर्क','Calendar':'कैलेंडर','Academic Calendar':'शैक्षणिक कैलेंडर','Policies':'नीतियाँ','School Policies':'विद्यालय की नीतियाँ','Academic Calendar 2026–2027':'शैक्षणिक कैलेंडर 2026–2027','Month-wise Plan':'माह-वार योजना','Important School Activities':'महत्वपूर्ण विद्यालय गतिविधियाँ','Parent Information':'अभिभावकों के लिए सूचना','Login':'लॉगिन',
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
  function init() {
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
