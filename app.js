/* ============================================================
   Wildlife Encyclopedia — interactions
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Q&A data (transcribed & corrected from the 8 source chapters) ---------- */
  var QA = {
    mammals: [
      ['Which is the biggest animal of the world?', 'Blue whale'],
      ['Which is the biggest aquatic animal of the world?', 'Blue whale'],
      ['Which is the biggest terrestrial animal of the world?', 'Elephant'],
      ['Which is the biggest terrestrial carnivorous animal of the world?', 'Polar bear'],
      ['Which is the tallest animal of the world?', 'Giraffe'],
      ['Which is the smallest mammal in the world?', 'Shrew'],
      ['Which is the fastest animal of the world?', 'Cheetah'],
      ['Which is the slowest animal of the world?', 'Three-toed sloth'],
      ['Which is the most poisonous mammal of the world?', 'Slow loris'],
      ['Which animal can shake hands like a human?', 'Chimpanzee'],
      ['Which animal is called the ship of the desert?', 'Camel'],
      ['How long can a camel go without water?', 'About 15 days'],
      ['Which animal can spit like a human?', 'Camel'],
      ['Which animal sleeps most of the time?', 'Koala'],
      ['Which animal has the highest blood pressure?', 'Giraffe'],
      ['Which mammal does not make any sound?', 'Sloth'],
      ['Which animal takes two weeks to digest food?', 'Sloth'],
      ['Which is the most fearless animal of the world?', 'Honey badger'],
      ['Which animal has four knees?', 'Elephant'],
      ['Which animal cannot jump?', 'Elephant'],
      ['Which animal cannot walk backwards?', 'Kangaroo'],
      ['Which animal has a pouch to carry its baby?', 'Kangaroo'],
      ['Which animal\u2019s body is covered with scales like a fish?', 'Pangolin'],
      ['Which animal can travel the farthest in a day?', 'Reindeer'],
      ['Which mammal reproduces by laying eggs?', 'Platypus'],
      ['Which is the only mammal that can fly?', 'Bat'],
      ['Which mammal has the widest hearing range?', 'Dolphin']
    ],
    birds: [
      ['Which is the biggest bird of the world?', 'Ostrich'],
      ['Which is the biggest flying bird of the world?', 'Wandering albatross'],
      ['Which is the heaviest flying bird of the world?', 'Kori bustard'],
      ['Which is the biggest flying bird of prey in the world?', 'Andean condor'],
      ['Which is the smallest flying bird of prey in the world?', 'Black-thighed falconet'],
      ['Which is the tallest flying bird of the world?', 'Sarus crane'],
      ['Which is the smallest bird of the world?', 'Bee hummingbird'],
      ['Which bird can fly backwards?', 'Bee hummingbird'],
      ['Which is the fastest flying bird of the world?', 'Peregrine falcon'],
      ['Which bird can travel the farthest in a day?', 'Arctic tern'],
      ['Which is the world\u2019s fastest migrating bird?', 'Common swift'],
      ['Which is the most intelligent bird in the world?', 'Crow'],
      ['Which bird is called the sweeper bird?', 'Crow'],
      ['Which bird is called the king of birds?', 'Eagle'],
      ['Which is the most dangerous bird of the world?', 'Cassowary'],
      ['Which bird can walk on water?', 'Western grebe'],
      ['Which bird can rotate its neck completely backward?', 'Owl'],
      ['Which is the most poisonous bird of the world?', 'Hooded pitohui'],
      ['Which is the most mimic bird of the world?', 'Australian lyrebird'],
      ['Which bird can mimic human speech?', 'Parrot and hill myna'],
      ['Which bird can sing the most different types of song?', 'Brown thrasher'],
      ['Which bird can see completely behind itself without turning its head?', 'Parrot'],
      ['Which bird uses its wings to form a canopy for catching fish?', 'Black heron'],
      ['Which bird can bend its knee back?', 'Flamingo'],
      ['Which bird lays more than 100 eggs in one nest?', 'Ostrich'],
      ['Which bird lays only one egg in two years?', 'Albatross']
    ],
    aquatic: [
      ['Which is the biggest aquatic animal of the world?', 'Blue whale'],
      ['Which is the biggest invertebrate animal in the world?', 'Giant squid'],
      ['What colour is a squid\u2019s blood?', 'Blue'],
      ['Which aquatic animal can travel the farthest in a day?', 'Humpback whale'],
      ['Which aquatic animal can sing sweetly?', 'Humpback whale'],
      ['Which aquatic animal can be born from its cutting arm?', 'Starfish'],
      ['Which is the most mimic aquatic animal?', 'Mimic octopus'],
      ['What colour is an octopus\u2019s blood?', 'Blue'],
      ['Which animal swims with its eyes closed?', 'Pupfish'],
      ['Which animal turns off half its brain to sleep?', 'Dolphin'],
      ['Which aquatic animal has its heart on its head?', 'Shrimp'],
      ['Which animal separates its body if it is attacked by an enemy?', 'Sea cucumber'],
      ['Which aquatic animal can produce light?', 'Jellyfish'],
      ['Which aquatic animal can produce a pearl?', 'Oyster'],
      ['Which animal can live for a year producing power only from the sun without eating anything?', 'Sea slug (solar-powered)'],
      ['Which animal has organs all over its body like a leaf?', 'Leafy sea dragon'],
      ['Which is the slowest animal of the world?', 'Snail'],
      ['Which is the biggest fish in the world?', 'Whale shark'],
      ['Which is the smallest fish in the world?', 'Photocorynus spiniceps'],
      ['Which is the fastest fish in the world?', 'Sailfish'],
      ['Which is the only fish that makes a nest?', 'Stickleback fish'],
      ['Which fish can taste with its whole body?', 'Catfish'],
      ['Which fish can blink both its eyes?', 'Shark'],
      ['Which fish can blow up its body?', 'Pufferfish'],
      ['Which fish can generate electricity?', 'Electric eel'],
      ['Which is the most venomous fish?', 'Stonefish'],
      ['Which fish can survive the longest out of water?', 'Lungfish']
    ],
    reptiles: [
      ['Which is the largest reptile of the world?', 'Saltwater crocodile'],
      ['Which is the longest reptile of the world?', 'Reticulated python'],
      ['Which is the largest lizard of the world?', 'Komodo dragon'],
      ['Which is the smallest lizard of the world?', 'Dwarf gecko'],
      ['Which is the fastest lizard of the world?', 'Common basilisk'],
      ['Which is the most venomous snake of the world?', 'Inland taipan'],
      ['Which is the longest venomous snake of the world?', 'King cobra'],
      ['Which snake spits venom?', 'Spitting cobra'],
      ['Which is the fastest snake of the world?', 'Black mamba'],
      ['Which is the most venomous lizard of the world?', 'Gila monster'],
      ['Which reptile can hurt from the first day of its birth?', 'Crocodile'],
      ['Which reptile can survive a year without food?', 'Crocodile'],
      ['Which reptile throws blood from its eyes at its enemy?', 'Short-horned lizard'],
      ['Which snake plays dead as a defence when it feels threatened?', 'Eastern hognose snake'],
      ['Which snake makes a rattle with its tail?', 'Rattlesnake'],
      ['Which lizard can walk on water?', 'Basilisk'],
      ['Which lizard has green blood?', 'New Guinea skink'],
      ['Which lizard changes its own colour?', 'Chameleon'],
      ['Which is the largest amphibian of the world?', 'Chinese giant salamander'],
      ['Which amphibian never drinks water?', 'Frog'],
      ['Which amphibian does not sleep in its lifetime?', 'Bullfrog'],
      ['Which is the most poisonous amphibian of the world?', 'Golden poison frog'],
      ['How many chambers do amphibians\u2019 hearts have?', 'Three chambers']
    ],
    human: [
      ['What is the normal body water percentage?', 'About 60%'],
      ['Which is the biggest organ of the human body?', 'Skin'],
      ['Which is the largest internal organ of the human body?', 'Liver'],
      ['How many bones are there in an adult human?', '206'],
      ['How many bones are there in a newborn baby?', 'About 270'],
      ['How many muscles are there in the human body?', 'More than 600'],
      ['How many types of muscles are there in the body?', 'Three (skeletal, cardiac and smooth)'],
      ['Which is the strongest organ of the human body?', 'Tooth'],
      ['How many vertebrae are there in the human body?', '33'],
      ['How many ribs are there in the human body?', '12 pairs'],
      ['What is the amount of blood in the human body?', '5\u20136 litres'],
      ['How many blood groups are there in the ABO system?', 'Four'],
      ['How many chambers are there in the human heart?', 'Four'],
      ['What is the average heart beat in a human body?', '72 per minute'],
      ['What is the weight of the brain in an average human being?', 'About 3 pounds'],
      ['Which is the longest bone in the human body?', 'Femur'],
      ['Which is the smallest bone in the human body?', 'Stapes']
    ],
    plants: [
      ['Which is the first plant of the world?', 'Algae'],
      ['Which is the tallest grass of the world?', 'Bamboo'],
      ['Which grass grows fastest?', 'Bamboo'],
      ['Which is the slowest growing plant in the world?', 'Saguaro cactus'],
      ['Which is the smallest flowering plant of the world?', 'Wolffia (duckweed)'],
      ['Which is the most poisonous plant?', 'Castor plant'],
      ['Which plant looks exactly like a stone?', 'Living stone plant'],
      ['Which plant produces a bag from its fibre?', 'Pathorkus'],
      ['Which plant\u2019s leaves fold up when touched?', 'Sensitive plant'],
      ['Which plant eats insects?', 'Pitcher plant'],
      ['Which plant is called the queen of poisons?', 'Aconitum plant'],
      ['Which plant contains the most sugar?', 'Sugarcane'],
      ['Which is the roughest-smelling plant of the world?', 'Titan arum'],
      ['Which is the tallest tree of the world?', 'Redwood tree'],
      ['Which is the smallest tree of the world?', 'Dwarf willow'],
      ['Which tree keeps the most water in its trunk?', 'Baobab tree'],
      ['Which tree is called \u201cthe tree of life\u201d?', 'Baobab tree'],
      ['Which is the fastest growing tree in the world?', 'Albizia'],
      ['Which is the slowest growing tree in the world?', 'White cedar (Thuja)'],
      ['Which tree has the biggest trunk?', 'Baobab tree'],
      ['Which tree can live at the lowest temperature?', 'Tamarack larch'],
      ['Which is the most dangerous tree of the world?', 'Manchineel']
    ],
    fruits: [
      ['Which is the largest fruit of the world?', 'Pumpkin'],
      ['Which is the smallest edible fruit of the world?', 'Duckweed'],
      ['Which is the sweetest fruit of the world?', 'Mango'],
      ['Which is the sourest fruit of the world?', 'Umeboshi sour plum'],
      ['Which is the most poisonous fruit of the world?', 'Othalanga'],
      ['Which fruit is called the \u201cking of fruits\u201d?', 'Mango'],
      ['Which fruit is called the \u201cqueen of fruits\u201d?', 'Mangosteen'],
      ['Which fruit contains the most vitamin C?', 'Kakadu plum'],
      ['Which fruit contains the most fat?', 'Avocado'],
      ['Which fruit has \u201cmilk\u201d inside it?', 'Coconut'],
      ['Which fruit contains the most water?', 'Watermelon'],
      ['Which fruit contains 25% air?', 'Apple'],
      ['After eating which fruit does a sour fruit also taste sweet?', 'Miracle berry'],
      ['In which fruit\u2019s skin is there 20 times more nutrition than in the juice?', 'Lemon'],
      ['Which fruit is called the natural toothbrush?', 'Apple'],
      ['Which fruit\u2019s oil is called liquid gold?', 'Olive'],
      ['Which fruit\u2019s seeds are used for making chocolate?', 'Cocoa beans'],
      ['Which fruit keeps its seeds outside its skin?', 'Strawberry'],
      ['Which fruit is useful for diabetes?', 'Wax apple'],
      ['Which fruit keeps the human heart fit?', 'Blueberry'],
      ['Which fruit\u2019s sap is used for removing spots?', 'Lemon'],
      ['Which fruit\u2019s oil is used for making ointment?', 'Olive oil'],
      ['Why are some fruits sour?', 'Because they contain more acid'],
      ['What is a dried grape called?', 'Raisin']
    ],
    food: [
      ['How many kinds of food are there?', 'Three (carbohydrates, proteins and fat)'],
      ['How many kinds of elements are there in food?', 'Six (carbohydrates, proteins, fat, vitamins, minerals and water)'],
      ['What are carbohydrate foods?', 'Rice, bread, potato, sugar'],
      ['Which foods have protein?', 'Fish, meat, egg, cheese, milk'],
      ['Which foods have fat?', 'Ghee, butter, egg, oil'],
      ['Where can man get main food from?', 'From plants and animals'],
      ['What is the staple food of Bangladesh?', 'Rice'],
      ['Which food do you must need to live?', 'Water'],
      ['How much water do you need to drink per day?', 'About 2.5 litres'],
      ['How many calories of food does a man need per day?', 'About 2,500'],
      ['Which food is called an ideal food?', 'Milk'],
      ['What is nutrition?', 'The process of providing the food necessary for health and growth'],
      ['What is a vitamin?', 'A necessary organic substance for maintaining health'],
      ['How many kinds of vitamin are there?', 'Thirteen (A, C, D, E, K and the eight B vitamins)'],
      ['Which food does not rot?', 'Honey'],
      ['What causes disease in the body?', 'A lack of vitamins']
    ]
  };

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- header / progress / to-top ---------- */
  var header = $('#siteHeader');
  var progressBar = $('#progressBar');
  var toTop = $('#toTop');
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    header.classList.toggle('scrolled', y > 40);
    toTop.classList.toggle('show', y > 700);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ---------- mobile nav ---------- */
  var navToggle = $('#navToggle');
  var mainNav = $('#mainNav');
  navToggle.addEventListener('click', function () {
    var open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  $$('#mainNav a').forEach(function (a) {
    a.addEventListener('click', function () {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- reveal on scroll ---------- */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- animated counters ---------- */
  var counters = $$('[data-count]');
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var start = null;
    var dur = 1600;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          animateCount(e.target);
          cio.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(function (el) { el.textContent = el.getAttribute('data-count') + (el.getAttribute('data-suffix') || ''); });
  }

  /* ---------- accordions ---------- */
  $$('[data-accordion]').forEach(function (acc) {
    $$('.acc-head', acc).forEach(function (head) {
      head.addEventListener('click', function () {
        var item = head.parentElement;
        var body = $('.acc-body', item);
        var isOpen = item.classList.contains('open');
        // close siblings for a tidy single-open accordion
        $$('.acc-item', acc).forEach(function (other) {
          if (other !== item && other.classList.contains('open')) {
            other.classList.remove('open');
            $('.acc-head', other).setAttribute('aria-expanded', 'false');
            $('.acc-body', other).style.maxHeight = '0px';
          }
        });
        if (isOpen) {
          item.classList.remove('open');
          head.setAttribute('aria-expanded', 'false');
          body.style.maxHeight = '0px';
        } else {
          item.classList.add('open');
          head.setAttribute('aria-expanded', 'true');
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      });
    });
  });

  /* ---------- Q&A panels ---------- */
  function buildQA(config) {
    var list = $(config.list);
    var empty = $(config.empty);
    var search = $(config.search);
    var tabs = $$('.qa-tab', $(config.tabs));
    var activeGroup = tabs[0].getAttribute('data-group');

    function render() {
      var q = (search.value || '').trim().toLowerCase();
      var items = QA[activeGroup] || [];
      var filtered = items.filter(function (pair) {
        if (!q) return true;
        return pair[0].toLowerCase().indexOf(q) !== -1 || pair[1].toLowerCase().indexOf(q) !== -1;
      });
      list.innerHTML = filtered.map(function (pair, i) {
        return '<div class="qa-item" style="animation-delay:' + Math.min(i * 18, 300) + 'ms">' +
          '<p class="qa-q">' + esc(pair[0]) + '</p>' +
          '<p class="qa-a"><strong>A.</strong> ' + esc(pair[1]) + '</p>' +
          '</div>';
      }).join('');
      empty.hidden = filtered.length > 0;
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        activeGroup = tab.getAttribute('data-group');
        render();
      });
    });
    search.addEventListener('input', render);
    render();
  }

  buildQA({ list: '#qaList', empty: '#qaEmpty', search: '#qaSearch', tabs: '#qaTabs' });
  buildQA({ list: '#qaList2', empty: '#qaEmpty2', search: '#qaSearch2', tabs: '#qaTabs2' });

  /* ---------- quiz ---------- */
  var allPairs = [];
  Object.keys(QA).forEach(function (k) {
    QA[k].forEach(function (p) { allPairs.push({ q: p[0], a: p[1], group: k }); });
  });
  var QUIZ_LEN = 10;
  var quizPool = [];
  var quizIndex = 0;
  var quizScore = 0;
  var quizAnswered = false;

  var quizQuestion = $('#quizQuestion');
  var quizOptions = $('#quizOptions');
  var quizFeedback = $('#quizFeedback');
  var quizNext = $('#quizNext');
  var quizRestart = $('#quizRestart');
  var quizProgressLabel = $('#quizProgressLabel');
  var quizProgressFill = $('#quizProgressFill');
  var quizScoreEl = $('#quizScore');
  var quizPoolEl = $('#quizPool');
  var quizTotalEl = $('#quizTotal');

  if (quizPoolEl) quizPoolEl.textContent = allPairs.length;
  if (quizTotalEl) quizTotalEl.textContent = QUIZ_LEN;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function startQuiz() {
    quizPool = shuffle(allPairs).slice(0, QUIZ_LEN);
    quizIndex = 0;
    quizScore = 0;
    quizScoreEl.textContent = 'Score: 0';
    renderQuestion();
  }

  function renderQuestion() {
    quizAnswered = false;
    var item = quizPool[quizIndex];
    quizProgressLabel.textContent = 'Question ' + (quizIndex + 1) + ' of ' + quizPool.length;
    quizProgressFill.style.width = ((quizIndex) / quizPool.length * 100) + '%';
    quizQuestion.textContent = item.q;
    quizFeedback.textContent = '';
    quizFeedback.className = 'quiz-feedback';
    quizNext.disabled = true;
    quizNext.textContent = quizIndex === quizPool.length - 1 ? 'See results' : 'Next question';

    // Build distractors from other answers in the same group first, then the whole pool
    var sameGroup = (QA[item.group] || []).map(function (p) { return p[1]; });
    var others = allPairs.map(function (p) { return p[1]; });
    var pool = shuffle(sameGroup.filter(function (a) { return a !== item.a; }));
    var fallback = shuffle(others.filter(function (a) { return a !== item.a && pool.indexOf(a) === -1; }));
    var distractors = pool.concat(fallback).slice(0, 3);
    var options = shuffle([item.a].concat(distractors));

    quizOptions.innerHTML = '';
    options.forEach(function (opt) {
      var btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.type = 'button';
      btn.textContent = opt;
      btn.addEventListener('click', function () { answer(btn, opt, item.a); });
      quizOptions.appendChild(btn);
    });
  }

  function answer(btn, chosen, correct) {
    if (quizAnswered) return;
    quizAnswered = true;
    var buttons = $$('.quiz-option', quizOptions);
    buttons.forEach(function (b) {
      b.disabled = true;
      if (b.textContent === correct) b.classList.add('correct');
    });
    if (chosen === correct) {
      quizScore++;
      quizScoreEl.textContent = 'Score: ' + quizScore;
      quizFeedback.textContent = 'Correct!';
      quizFeedback.className = 'quiz-feedback good';
    } else {
      btn.classList.add('wrong');
      quizFeedback.textContent = 'Not quite — the answer is: ' + correct;
      quizFeedback.className = 'quiz-feedback bad';
    }
    quizNext.disabled = false;
  }

  function nextQuestion() {
    if (quizIndex < quizPool.length - 1) {
      quizIndex++;
      renderQuestion();
    } else {
      showResults();
    }
  }

  function showResults() {
    quizProgressFill.style.width = '100%';
    quizProgressLabel.textContent = 'Quiz complete';
    quizQuestion.textContent = 'You scored ' + quizScore + ' out of ' + quizPool.length + '.';
    quizOptions.innerHTML = '';
    quizFeedback.textContent = quizScore === quizPool.length
      ? 'Perfect score — a true naturalist!'
      : quizScore >= quizPool.length * 0.7
        ? 'Great work — you know your wildlife.'
        : 'Good effort — explore the chapters and try again.';
    quizFeedback.className = 'quiz-feedback good';
    quizNext.disabled = true;
    quizNext.textContent = 'Next question';
  }

  if (quizQuestion) {
    quizNext.addEventListener('click', nextQuestion);
    quizRestart.addEventListener('click', startQuiz);
    startQuiz();
  }

  /* ---------- active nav link on scroll ---------- */
  var navLinks = $$('#mainNav a[href^="#"]');
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var nio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          navLinks.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { nio.observe(s); });
  }
})();
