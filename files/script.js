/* ==============================================
   MINDSCREEN - script.js
   
   Cum functioneaza JavaScript:
   - JS ruleaza in browser dupa ce pagina s-a incarcat
   - Poate schimba HTML si CSS in timp real
   - Raspunde la click-uri si alte evenimente
   ============================================== */


/* ================================================
   1. CODUL CARE RULEAZA CAND PAGINA S-A INCARCAT
   
   DOMContentLoaded = evenimentul care se declanseaza
   cand browser-ul a terminat de citit HTML-ul
   ================================================ */

document.addEventListener('DOMContentLoaded', function() {

  /* Apelam toate functiile de initializare */
  initHamburger();       /* Meniul de pe telefon */
  initPhoneCounter();    /* Animatia contorului de pe telefon */
  initTest();            /* Testul de dependenta */
  initChartAnimation(); /* Animatia graficelor de pe pagina Statistici */

});


/* ================================================
   2. MENIUL HAMBURGER (pentru telefon)
   ================================================ */

function initHamburger() {

  /* getElementById = gaseste elementul cu id-ul respectiv */
  var hamburger = document.getElementById('hamburger');
  var navLinks  = document.getElementById('nav-links');

  /* Daca nu gaseste butonul, se opreste (pagina poate sa nu aiba) */
  if (!hamburger || !navLinks) return;

  /* Adauga un "ascultator" de click pe butonul hamburger */
  hamburger.addEventListener('click', function() {

    /* toggle = adauga clasa daca nu exista, o sterge daca exista */
    navLinks.classList.toggle('open');

  });

  /* Inchide meniul daca dai click pe un link */
  var links = navLinks.querySelectorAll('a');
  links.forEach(function(link) {
    link.addEventListener('click', function() {
      navLinks.classList.remove('open');
    });
  });

}


/* ================================================
   3. CONTORUL ANIMAT DE PE TELEFON (pagina principala)
   
   Arata 0.0h si creste pana la 5.2h
   ================================================ */

function initPhoneCounter() {

  var counterElement = document.getElementById('phone-counter');
  if (!counterElement) return; /* Nu suntem pe pagina principala */

  var target  = 5.2;   /* Valoarea finala */
  var current = 0;     /* Valoarea curenta */
  var step    = 0.1;   /* Cat creste la fiecare pas */

  /* setInterval = executa o functie la fiecare X milisecunde */
  var interval = setInterval(function() {

    current += step;

    /* toFixed(1) = afiseaza cu o cifra dupa virgula: 5.2 */
    counterElement.textContent = current.toFixed(1) + 'h';

    /* Cand am ajuns la target, oprim intervalul */
    if (current >= target) {
      clearInterval(interval);
      counterElement.textContent = target.toFixed(1) + 'h';
    }

  }, 60); /* Se executa la fiecare 60ms */

}


/* ================================================
   4. TESTUL DE DEPENDENTA
   
   Cum functioneaza:
   - Avem un array (lista) de intrebari
   - Afisam intrebarea curenta
   - Utilizatorul selecteaza un raspuns
   - La final calculam scorul si afisam rezultatul
   ================================================ */

/* Array-ul cu intrebari si raspunsuri */
var questions = [
  {
    text: "Câte ore petreci în medie pe telefon într-o zi?",
    /* Fiecare raspuns are un text si un scor */
    options: [
      { text: "Mai puțin de 2 ore",   score: 0 },
      { text: "2–4 ore",              score: 1 },
      { text: "4–6 ore",              score: 2 },
      { text: "Peste 6 ore",          score: 3 }
    ]
  },
  {
    text: "De câte ori verifici telefonul fără un motiv clar în prima oră de dimineată?",
    options: [
      { text: "Niciodată",            score: 0 },
      { text: "1–2 ori",             score: 1 },
      { text: "3–5 ori",             score: 2 },
      { text: "De mai mult de 5 ori", score: 3 }
    ]
  },
  {
    text: "Cum te simți dacă îți lași telefonul acasă accidental?",
    options: [
      { text: "Complet bine",         score: 0 },
      { text: "Ușor incomod",         score: 1 },
      { text: "Nervos și anxios",     score: 2 },
      { text: "Intru în panică",      score: 3 }
    ]
  },
  {
    text: "Te uiți la telefon înainte să adormi?",
    options: [
      { text: "Rar sau niciodată",                    score: 0 },
      { text: "Câteodată",                            score: 1 },
      { text: "De cele mai multe ori",                score: 2 },
      { text: "Întotdeauna, chiar și ore întregi",    score: 3 }
    ]
  },
  {
    text: "Cât de des îți întrerupi conversațiile față-în-față pentru a verifica telefonul?",
    options: [
      { text: "Niciodată",             score: 0 },
      { text: "Uneori, dacă e urgent", score: 1 },
      { text: "Destul de des",         score: 2 },
      { text: "Aproape mereu",         score: 3 }
    ]
  },
  {
    text: "Ai încercat vreodată să reduci timpul pe telefon și ai eșuat?",
    options: [
      { text: "Nu m-am gândit la asta",       score: 0 },
      { text: "Da, dar m-am descurcat",        score: 1 },
      { text: "Am încercat și n-am reușit",    score: 2 },
      { text: "Nu pot să reduc deloc",         score: 3 }
    ]
  },
  {
    text: "Folosești telefonul în timpul meselor?",
    options: [
      { text: "Niciodată",  score: 0 },
      { text: "Rareori",    score: 1 },
      { text: "Deseori",    score: 2 },
      { text: "Tot timpul", score: 3 }
    ]
  },
  {
    text: "Câte notificări primești pe zi și le verifici pe toate imediat?",
    options: [
      { text: "Puține, nu mă deranjează",              score: 0 },
      { text: "Câteva, verific când am timp",           score: 1 },
      { text: "Multe, le verific des",                  score: 2 },
      { text: "Zeci sau sute, le verific imediat",      score: 3 }
    ]
  }
];

/* Variabile care tin minte starea testului */
var currentQuestion  = 0;   /* Intrebarea curenta (index in array) */
var totalScore       = 0;   /* Scorul acumulat */
var selectedScore    = -1;  /* Scorul raspunsului selectat (-1 = nimic selectat) */

/* Initializeaza testul */
function initTest() {

  /* Verificam daca suntem pe o pagina cu test */
  if (!document.getElementById('test-questions')) return;

  /* Afisam prima intrebare */
  showQuestion();

}

/* Afiseaza intrebarea curenta */
function showQuestion() {

  var q = questions[currentQuestion];

  /* Actualizezi textele din HTML */
  document.getElementById('q-num').textContent =
    'Întrebarea ' + (currentQuestion + 1) + ' din ' + questions.length;

  document.getElementById('q-text').textContent = q.text;

  /* Actualizam bara de progres */
  /* Calcul: (intrebarea curenta / total) * 100 = procentaj */
  var progressPercent = (currentQuestion / questions.length) * 100;
  document.getElementById('progress-fill').style.width = progressPercent + '%';

  /* Resetam starea selectiei */
  selectedScore = -1;
  document.getElementById('btn-next').style.display = 'none';

  /* Golim lista de raspunsuri */
  var answersDiv = document.getElementById('answers-list');
  answersDiv.innerHTML = ''; /* innerHTML = '' sterge tot continutul */

  /* Cream cate un buton pentru fiecare raspuns */
  q.options.forEach(function(option, index) {

    /* Cream un element <button> */
    var btn = document.createElement('button');
    btn.className    = 'answer-btn';
    btn.textContent  = option.text;

    /* Cand se da click pe buton, apelam selectAnswer */
    btn.addEventListener('click', function() {
      selectAnswer(index, option.score);
    });

    /* Adaugam butonul in div */
    answersDiv.appendChild(btn);

  });

}

/* Se apeleaza cand utilizatorul selecteaza un raspuns */
function selectAnswer(index, score) {

  /* Salvam scorul raspunsului selectat */
  selectedScore = score;

  /* Scoatem clasa "selected" de la toate butoanele */
  var allButtons = document.querySelectorAll('.answer-btn');
  allButtons.forEach(function(btn) {
    btn.classList.remove('selected');
  });

  /* Adaugam "selected" doar la butonul apasat */
  allButtons[index].classList.add('selected');

  /* Afisam butonul "Continua" */
  document.getElementById('btn-next').style.display = 'block';

}

/* Se apeleaza cand utilizatorul apasa "Continua" */
function nextQuestion() {

  /* Daca nu s-a selectat nimic, nu facem nimic */
  if (selectedScore === -1) return;

  /* Adaugam scorul la total */
  totalScore += selectedScore;

  /* Mergem la urmatoarea intrebare */
  currentQuestion++;

  /* Daca mai sunt intrebari, afisam urmatoarea */
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    /* Altfel, afisam rezultatul */
    showResult();
  }

}

/* Afiseaza rezultatul final */
function showResult() {

  /* Ascundem intrebarile */
  document.getElementById('test-questions').style.display = 'none';

  /* Bara de progres la 100% */
  document.getElementById('progress-fill').style.width = '100%';

  /* Calculam procentajul */
  /* Scor maxim posibil = numarul de intrebari * 3 (scorul max per intrebare) */
  var maxScore   = questions.length * 3;
  var percentage = Math.round((totalScore / maxScore) * 100);

  /* Alegem rezultatul in functie de procentaj */
  var emoji, label, color, description, tips;

  if (percentage <= 25) {
    emoji       = '🌿';
    label       = 'Utilizator echilibrat';
    color       = '#22c55e'; /* Verde */
    description = 'Felicitări! Ai un raport sănătos cu tehnologia. Continui să folosești telefonul ca instrument, nu ca o dependență.';
    tips        = [
      'Menține rutinele actuale de limitat ecranul',
      'Continuă să ai momente fără tehnologie',
      'Ești un model bun pentru cei din jur'
    ];
  }
  else if (percentage <= 50) {
    emoji       = '🟡';
    label       = 'Risc moderat';
    color       = '#eab308'; /* Galben */
    description = 'Ai tendințe ușoare spre dependență. Câteva ajustări simple pot face o diferență mare în calitatea vieții tale.';
    tips        = [
      'Stabilește ore fără telefon (ex: la masă, în pat)',
      'Dezactivează notificările non-esențiale',
      'Încearcă 1 oră pe zi complet offline'
    ];
  }
  else if (percentage <= 75) {
    emoji       = '🔴';
    label       = 'Dependență ridicată';
    color       = '#f97316'; /* Portocaliu */
    description = 'Telefonul îți afectează somnul, relațiile și productivitatea. Este momentul să iei măsuri concrete.';
    tips        = [
      'Folosește funcția Screen Time sau Digital Wellbeing',
      'Elimină aplicațiile de social media din pagina principală',
      'Consultă un specialist pentru suport personalizat',
      'Stabilește zone fără telefon acasă'
    ];
  }
  else {
    emoji       = '🚨';
    label       = 'Dependență severă';
    color       = '#ef4444'; /* Rosu */
    description = 'Telefonul controlează rutina ta zilnică. Recomandăm puternic o consultație cu unul dintre specialiștii noștri.';
    tips        = [
      'Contactează-ne pentru o consultație gratuită',
      'Limitează aplicațiile la 30 min/zi prin setări',
      'Găsește activități offline care îți plac',
      'Vorbește cu persoane apropiate despre situație'
    ];
  }

  /* Cream HTML-ul pentru lista de tips */
  /* map = transforma fiecare element dintr-un array */
  /* join = uneste elementele array-ului intr-un string */
  var tipsHTML = tips.map(function(tip) {
    return '<li>' + tip + '</li>';
  }).join('');

  /* Construim HTML-ul rezultatului */
  /* Template literals (backtick `) permit string-uri pe mai multe linii */
  var resultHTML = `
    <span class="result-emoji">${emoji}</span>
    <p class="result-score" style="color: ${color}">${percentage}%</p>
    <p class="result-label">${label}</p>
    <p class="result-desc">${description}</p>
    <ul class="result-tips">
      <h4>Recomandările noastre:</h4>
      ${tipsHTML}
    </ul>
    <div class="result-buttons">
      <button class="btn-secondary" onclick="restartTest()">Refă testul</button>
      <a href="#contact" class="btn-primary">Vorbește cu un specialist →</a>
    </div>
  `;

  /* Afisam rezultatul */
  var resultDiv = document.getElementById('test-result');
  resultDiv.innerHTML = resultHTML;
  resultDiv.style.display = 'block';

}

/* Reseteaza testul la starea initiala */
function restartTest() {

  currentQuestion = 0;
  totalScore      = 0;
  selectedScore   = -1;

  /* Ascundem rezultatul, afisam intrebarile */
  document.getElementById('test-result').style.display  = 'none';
  document.getElementById('test-questions').style.display = 'block';

  showQuestion();

}


/* ================================================
   5. FORMULARUL DE CONTACT
   ================================================ */

/* Se apeleaza cand se apasa "Trimite mesajul" */
function submitForm() {

  showToast('✓ Mesajul a fost trimis! Te contactăm în curând.');

}

/* Afiseaza notificarea toast */
function showToast(message) {

  var toast = document.getElementById('toast');
  if (!toast) return;

  /* Setam mesajul */
  toast.textContent = message;

  /* Adaugam clasa "show" care il face vizibil (vezi CSS) */
  toast.classList.add('show');

  /* Dupa 3.5 secunde, il ascundem din nou */
  setTimeout(function() {
    toast.classList.remove('show');
  }, 3500);

}


/* ================================================
   6. NEWSLETTER (pagina Blog)
   ================================================ */

function subscribeNewsletter() {

  var emailInput = document.getElementById('newsletter-email');
  if (!emailInput) return;

  var email = emailInput.value.trim(); /* trim() sterge spatiile */

  /* Verificam daca email-ul e completat */
  if (email === '') {
    alert('Te rugăm să introduci adresa de email.');
    return;
  }

  /* Verificare simpla: email-ul trebuie sa contina @ */
  if (!email.includes('@')) {
    alert('Te rugăm să introduci o adresă de email validă.');
    return;
  }

  /* Golim inputul */
  emailInput.value = '';

  showToast('✓ Te-ai abonat cu succes la newsletter!');

}


/* ================================================
   7. LOAD MORE pe Blog
   ================================================ */

function loadMore() {

  /* Intr-un site real, asta ar face un request la server */
  /* Pentru acum, afisam doar un mesaj */
  showToast('Se incarcă mai multe articole...');

}


/* ================================================
   8. ANIMATIA GRAFICELOR (pagina Statistici)
   
   Cand utilizatorul scrolleaza si ajunge la grafic,
   barele se animeaza de la 0 la valoarea lor finala.
   ================================================ */

function initChartAnimation() {

  /* Gasim toate barele din grafic */
  var bars = document.querySelectorAll('.chart-bar');
  if (bars.length === 0) return; /* Nu suntem pe pagina Statistici */

  /* IntersectionObserver = observa cand un element intra in vizor */
  var observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

      /* Daca elementul e vizibil pe ecran */
      if (entry.isIntersecting) {

        var bar = entry.target;
        /* Citim latimea tinta din atributul data-width */
        var targetWidth = bar.getAttribute('data-width');

        /* Setam latimea (tranzitia CSS se ocupa de animatie) */
        bar.style.width = targetWidth + '%';

        /* Nu mai observam aceasta bara (animatia ruleaza o singura data) */
        observer.unobserve(bar);

      }

    });

  }, { threshold: 0.3 }); /* threshold = cat % din element trebuie sa fie vizibil */

  /* Incepem sa observam fiecare bara */
  bars.forEach(function(bar) {
    observer.observe(bar);
  });

}
