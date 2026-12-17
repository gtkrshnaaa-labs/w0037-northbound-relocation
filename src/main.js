(function () {
  'use strict';
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-nav-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('is-nav-open')) {
        header.classList.remove('is-nav-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
    document.querySelectorAll('.site-nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('is-nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
  window.Site = {
    storage: {
      get: function (key, fallback) {
        try {
          var raw = window.localStorage.getItem(key);
          return raw === null ? fallback : JSON.parse(raw);
        } catch (error) {
          return fallback;
        }
      },
      set: function (key, value) {
        try {
          window.localStorage.setItem(key, JSON.stringify(value));
          return true;
        } catch (error) {
          return false;
        }
      }
    },
    toast: function (message) {
      var node = document.getElementById('site-toast');
      if (!node) return;
      node.textContent = message;
      node.classList.add('is-visible');
      window.clearTimeout(window.__siteToastTimer);
      window.__siteToastTimer = window.setTimeout(function () {
        node.classList.remove('is-visible');
      }, 2800);
    }
  };
})();

(function () {
  'use strict';

  // City comparison tool
  var cityA = document.getElementById('city-a');
  if (cityA) {
    var cityB = document.getElementById('city-b');
    var verdict = document.getElementById('compare-verdict');
    var headA = document.getElementById('compare-head-a');
    var headB = document.getElementById('compare-head-b');
    var noteA = document.getElementById('compare-note-a');
    var noteB = document.getElementById('compare-note-b');
    var CITIES = {
      lisbon: { name: 'Lisbon', country: 'Portugal', rent: 1350, groceries: 380, transit: 40, visa: 'D8 work and remote permit', settle: '6 to 9 weeks', neighbourhoods: 'Principe Real, Alvalade, Campo de Ourique', best: 'Remote workers and couples who want sun, a walkable city, and a lower cost base.', note: 'Visa appointments move fastest when the file is complete before arrival. Long-term rental stock is tight near the river; widen the search two metro stops out.' },
      rotterdam: { name: 'Rotterdam', country: 'Netherlands', rent: 1650, groceries: 420, transit: 55, visa: 'Highly skilled migrant permit', settle: '4 to 6 weeks', neighbourhoods: 'Cool, Kralingen, Blijdorp', best: 'Professionals with a job offer and families who want space, bikes, and a fast settling loop.', note: 'Employer sponsorship makes the permit route straightforward. Housing viewings happen fast, so have documents and deposit ready before you land.' },
      copenhagen: { name: 'Copenhagen', country: 'Denmark', rent: 2100, groceries: 480, transit: 70, visa: 'Pay Limit and positive list schemes', settle: '8 to 12 weeks', neighbourhoods: 'Norrebro, Frederiksberg, Amager', best: 'Design and tech professionals, cyclists, and families who value calm daily routines.', note: 'The higher rent is real, but so is the quality of daily life. Start the residence card process early and budget for a larger upfront deposit.' },
      porto: { name: 'Porto', country: 'Portugal', rent: 950, groceries: 340, transit: 30, visa: 'D7 passive income and work visa', settle: '6 to 10 weeks', neighbourhoods: 'Cedofeita, Bonfim, Foz do Douro', best: 'Founders, freelancers, and families looking for the lowest monthly burn in a mid-size city.', note: 'The lowest monthly costs of the four, with a slower administrative pace. Keep scans of every document and expect a few in-person visits.' }
    };
    function formatCity(city, key) {
      if (key === 'rent' || key === 'groceries' || key === 'transit') return city[key].toLocaleString('en-US') + ' EUR';
      return city[key];
    }
    function updateCompare() {
      var a = CITIES[cityA.value];
      var b = CITIES[cityB.value];
      if (!a || !b) return;
      headA.textContent = a.name;
      headB.textContent = b.name;
      ['country', 'rent', 'groceries', 'transit', 'visa', 'settle', 'neighbourhoods', 'best'].forEach(function (key) {
        document.querySelectorAll('[data-city-a="' + key + '"]').forEach(function (node) { node.textContent = formatCity(a, key); });
        document.querySelectorAll('[data-city-b="' + key + '"]').forEach(function (node) { node.textContent = formatCity(b, key); });
      });
      noteA.innerHTML = '<strong>' + a.name + ' note:</strong> ' + a.note;
      noteB.innerHTML = '<strong>' + b.name + ' note:</strong> ' + b.note;
      var diff = Math.abs(a.rent - b.rent) / Math.max(a.rent, b.rent);
      if (a.rent === b.rent) {
        verdict.textContent = a.name + ' and ' + b.name + ' have the same indicative rent.';
      } else if (diff < 0.08) {
        verdict.textContent = a.name + ' and ' + b.name + ' are within 8% on rent.';
      } else {
        var cheaper = a.rent < b.rent ? a : b;
        var dearer = a.rent < b.rent ? b : a;
        var pct = Math.round((Math.abs(a.rent - b.rent) / dearer.rent) * 100);
        verdict.textContent = cheaper.name + ' is about ' + pct + '% cheaper on rent than ' + dearer.name + '.';
      }
    }
    cityA.addEventListener('change', updateCompare);
    cityB.addEventListener('change', updateCompare);
    updateCompare();
  }

  // Plan builder
  var planForm = document.getElementById('plan-form');
  if (planForm) {
    var planCity = document.getElementById('plan-city');
    var planWindow = document.getElementById('plan-window');
    var planBudget = document.getElementById('plan-budget');
    var planBudgetOutput = document.getElementById('plan-budget-output');
    var planHouseRadios = Array.from(planForm.querySelectorAll('input[name="household"]'));
    var planPriorityBoxes = Array.from(planForm.querySelectorAll('input[name="priority"]'));
    var planName = document.getElementById('plan-name');
    var planEmail = document.getElementById('plan-email');
    var sumCity = document.getElementById('plan-summary-city');
    var sumTagline = document.getElementById('plan-summary-tagline');
    var sumHouse = document.getElementById('plan-summary-house');
    var sumBudget = document.getElementById('plan-summary-budget');
    var sumWindow = document.getElementById('plan-summary-window');
    var sumPriorities = document.getElementById('plan-summary-priorities');
    var sumStreams = document.getElementById('plan-summary-streams');
    var planStatus = document.getElementById('plan-status');
    var planResult = document.getElementById('plan-result');
    var cityNames = {};
    Array.from(planCity.options).forEach(function (opt) { cityNames[opt.value] = opt.textContent.split(',')[0]; });
    var cityProfiles = {
      lisbon: { rent: 1350, rentNote: 'a one-bed in a central neighbourhood', permit: 'Gather your D8 work and remote permit file before you arrive.' },
      rotterdam: { rent: 1650, rentNote: 'a one-bed inside the ring', permit: 'Ask your employer to start the highly skilled migrant permit before booking flights.' },
      copenhagen: { rent: 2100, rentNote: 'a one-bed in a residential district', permit: 'Start the residence card and deposit planning at least twelve weeks out.' },
      porto: { rent: 950, rentNote: 'a one-bed in a central parish', permit: 'Prepare certified scans and book your D7 or work visa appointment early.' }
    };

    function selectedHousehold() {
      var checked = planHouseRadios.find(function (radio) { return radio.checked; });
      return checked ? checked.value : planHouseRadios[0].value;
    }
    function selectedPriorities() {
      return planPriorityBoxes.filter(function (box) { return box.checked; }).map(function (box) { return box.value; });
    }
    function budgetText() { return Number(planBudget.value).toLocaleString('en-US') + ' EUR'; }
    function updatePlan() {
      var city = cityNames[planCity.value] || planCity.value;
      var household = selectedHousehold();
      var priorities = selectedPriorities();
      var householdPhrase = household === 'Just me' ? 'one person' : household === 'Me and a partner' ? 'two people' : household === 'Family with children' ? 'a family with children' : 'a shared household';
      var months = planWindow.value === 'Next 3 months' ? '12' : planWindow.value === '3 to 6 months' ? '16' : planWindow.value === '6 to 12 months' ? '24' : 'exploratory';
      planBudgetOutput.textContent = budgetText();
      sumCity.textContent = city;
      sumTagline.textContent = months === 'exploratory' ? 'An exploratory roadmap for ' + householdPhrase : 'A ' + months + '-week roadmap for ' + householdPhrase;
      sumHouse.textContent = household;
      sumBudget.textContent = budgetText() + ' / month';
      sumWindow.textContent = planWindow.value;
      sumPriorities.textContent = priorities.length ? priorities.join(', ') : 'None selected yet';
      sumStreams.textContent = priorities.length + (priorities.length === 1 ? ' open workstream' : ' open workstreams');
    }
    function renderPlan(result) {
      var profile = cityProfiles[result.city] || cityProfiles.lisbon;
      planResult.hidden = false;
      planResult.innerHTML = '<div class="plan-result__inner"><p class="eyebrow">Plan brief received / ' + result.reference + '</p>' +
        '<h2>Thanks, ' + result.name + '. Here is the first shape of your ' + result.cityName + ' move.</h2>' +
        '<p>For <strong>' + result.household + '</strong> on a <strong>' + result.budget.toLocaleString('en-US') + ' EUR</strong> monthly housing budget, your <strong>' + result.window + '</strong> window gives us room to sequence the work properly.</p>' +
        '<ul><li>Confirm the permit route: ' + profile.permit + '</li><li>Stress-test the budget against ' + profile.rentNote + ' (indicative ' + profile.rent.toLocaleString('en-US') + ' EUR).</li><li>Open the workstreams: ' + result.priorities.join(', ') + '.</li><li>Reply copy sent to ' + result.email + ' with a first call slot.</li></ul></div>';
    }
    planForm.addEventListener('input', updatePlan);
    planForm.addEventListener('change', updatePlan);
    planForm.addEventListener('submit', function (event) {
      event.preventDefault();
      planStatus.classList.remove('is-error');
      var priorities = selectedPriorities();
      if (!planForm.checkValidity()) {
        planStatus.textContent = 'Add your name and a valid email so we can send the plan.';
        planStatus.classList.add('is-error');
        planForm.reportValidity();
        return;
      }
      if (!priorities.length) {
        planStatus.textContent = 'Choose at least one priority so we know where to start.';
        planStatus.classList.add('is-error');
        planPriorityBoxes[0].focus();
        return;
      }
      var digest = 0;
      var combined = planName.value + planEmail.value + planCity.value + priorities.join('');
      for (var i = 0; i < combined.length; i++) digest = (digest + combined.charCodeAt(i) * (i + 7)) % 9000;
      var result = {
        reference: 'NB-2026-' + String(1000 + digest),
        city: planCity.value,
        cityName: cityNames[planCity.value],
        household: selectedHousehold(),
        budget: Number(planBudget.value),
        window: planWindow.value,
        priorities: priorities,
        name: planName.value.trim(),
        email: planEmail.value.trim()
      };
      Site.storage.set('nb-plan', result);
      renderPlan(result);
      planStatus.textContent = 'Plan brief saved on this device. We reply within two working days.';
      Site.toast('Plan brief sent: ' + result.reference);
      planResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    var params = new URLSearchParams(window.location.search);
    var preset = params.get('city');
    if (preset && cityNames[preset]) planCity.value = preset;
    updatePlan();
    var saved = Site.storage.get('nb-plan', null);
    if (saved && saved.reference) renderPlan(saved);
  }
})();
