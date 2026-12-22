(function(){
  'use strict';

  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var links = document.querySelector('.nav-links');
  if(toggle && links){
    toggle.addEventListener('click', function(){
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Close' : 'Menu';
    });
    // close on link click (mobile)
    links.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        if(links.classList.contains('open')){
          links.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          toggle.textContent = 'Menu';
        }
      });
    });
  }

  // About navigation dropdown
  var aboutDropdown = document.querySelector('.nav-dropdown');
  var aboutDropdownToggle = document.querySelector('.nav-dropdown-toggle');
  if(aboutDropdown && aboutDropdownToggle){
    aboutDropdownToggle.addEventListener('click', function(event){
      event.stopPropagation();
      var open = aboutDropdown.classList.toggle('open');
      aboutDropdownToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function(event){
      if(!aboutDropdown.contains(event.target)){
        aboutDropdown.classList.remove('open');
        aboutDropdownToggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function(event){
      if(event.key === 'Escape'){
        aboutDropdown.classList.remove('open');
        aboutDropdownToggle.setAttribute('aria-expanded', 'false');
        aboutDropdownToggle.focus();
      }
    });
    aboutDropdown.querySelectorAll('.nav-dropdown-menu a').forEach(function(link){
      link.addEventListener('click', function(){
        aboutDropdown.classList.remove('open');
        aboutDropdownToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Package filter
  var filterWrap = document.querySelector('[data-filters]');
  if(filterWrap){
    var buttons = filterWrap.querySelectorAll('[data-filter]');
    var cards = document.querySelectorAll('[data-category]');
    buttons.forEach(function(btn){
      btn.addEventListener('click', function(){
        var f = btn.getAttribute('data-filter');
        buttons.forEach(function(b){ b.classList.remove('active'); b.setAttribute('aria-pressed','false'); });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed','true');
        cards.forEach(function(card){
          var cats = (card.getAttribute('data-category') || '').split(' ');
          var show = f === 'all' || cats.indexOf(f) > -1;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }

  // Hero slider
  var slides = document.querySelectorAll('.slide');
  if(slides.length > 1){
    var dotsWrap = document.querySelector('.hero-dots');
    var dots = dotsWrap ? dotsWrap.querySelectorAll('button') : [];
    var i = 0;
    function show(n){
      slides[i].classList.remove('active');
      if(dots[i]) dots[i].classList.remove('active');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('active');
      if(dots[i]) dots[i].classList.add('active');
    }
    var timer = setInterval(function(){ show(i+1); }, 6500);
    dots.forEach(function(d, idx){ d.addEventListener('click', function(){ clearInterval(timer); show(idx); }); });
    var prev = document.querySelector('.hero-arrow.prev');
    var next = document.querySelector('.hero-arrow.next');
    if(prev) prev.addEventListener('click', function(){ clearInterval(timer); show(i-1); });
    if(next) next.addEventListener('click', function(){ clearInterval(timer); show(i+1); });
  }

  // Enquiry tabs
  var tabs = document.querySelectorAll('.enquiry-tab');
  if(tabs.length){
    tabs.forEach(function(tab){
      tab.addEventListener('click', function(){
        var target = tab.getAttribute('data-tab');
        tabs.forEach(function(t){ t.classList.remove('active'); });
        tab.classList.add('active');
        document.querySelectorAll('.enquiry-panel').forEach(function(p){ p.classList.remove('active'); });
        var panel = document.querySelector('.enquiry-panel[data-panel="'+target+'"]');
        if(panel) panel.classList.add('active');
      });
    });
  }

  // Enquiry form -> WhatsApp
  document.querySelectorAll('[data-enquiry-form]').forEach(function(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var fd = new FormData(form);
      var lines = [];
      fd.forEach(function(v,k){ if(v) lines.push(k+': '+v); });
      var msg = encodeURIComponent(lines.join('\n'));
      window.open('https://wa.me/256706227296?text='+msg, '_blank', 'noopener');
    });
  });

  // 3D tilt on cards (desktop only, subtle)
  if(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches){
    document.querySelectorAll('.card, .service-card, .vehicle-card, .team-card, .blog-card').forEach(function(card){
      card.addEventListener('mousemove', function(e){
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(1000px) rotateY(' + (x*4) + 'deg) rotateX(' + (-y*4) + 'deg) translateY(-6px)';
      });
      card.addEventListener('mouseleave', function(){ card.style.transform = ''; });
    });
  }

  // Smooth scroll for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      var id = a.getAttribute('href');
      if(!id || id === '#') return;
      var el = document.querySelector(id);
      if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth', block:'start'}); }
    });
  });

  // Header scroll state
  var header = document.querySelector('.header');
  if(header){
    function onScroll(){
      if(window.scrollY > 12){ header.classList.add('scrolled'); }
      else { header.classList.remove('scrolled'); }
    }
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }

  // Scroll progress bar
  var bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);
  function updateProgress(){
    var h = document.documentElement;
    var scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
    if(!isFinite(scrolled)) scrolled = 0;
    bar.style.transform = 'scaleX(' + Math.max(0, Math.min(1, scrolled)) + ')';
  }
  window.addEventListener('scroll', updateProgress, {passive:true});
  updateProgress();

  // Scroll reveal
  var revealSelectors = ['.section-head', '.card', '.service-card', '.vehicle-card', '.team-card', '.blog-card', '.step', '.review', '.box', '.stat', '.dest-tile', '.split', '.enquiry', '.cta-band-inner > div', '.footer-grid > div', '.mini-stats .stat'];
  var revealEls = [];
  revealSelectors.forEach(function(sel){
    document.querySelectorAll(sel).forEach(function(el){ revealEls.push(el); });
  });
  // stagger within grids
  ['.grid-2','.grid-3','.grid-4','.grid-5','.service-grid','.vehicle-grid','.team-grid','.blog-grid','.dest-grid','.stats-strip','.mini-stats','.steps','.reviews','.footer-grid'].forEach(function(sel){
    document.querySelectorAll(sel).forEach(function(grid){
      var kids = Array.prototype.slice.call(grid.children);
      kids.forEach(function(k, idx){ k.style.setProperty('--i', Math.min(idx, 8)); k.classList.add('reveal-stagger-child'); });
    });
  });
  revealEls.forEach(function(el){ el.classList.add('reveal'); });
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('is-visible'); });
  }
})();
