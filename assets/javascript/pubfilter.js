// Filters on /publications/: topic, first or corresponding author, and year.
// Each entry carries data-topic, data-year and data-lead (set in _layouts/bibtemplate.html).
(function () {
  var bar = document.getElementById('pub-filter');
  if (!bar) return;

  var topicButtons = [].slice.call(bar.querySelectorAll('[data-topic]'));
  var leadButton = document.getElementById('pub-lead');
  var yearSelect = document.getElementById('pub-year');
  var status = document.getElementById('pub-status');

  var sections = [].map.call(document.querySelectorAll('.pub-section'), function (el) {
    var rows = [].slice.call(el.querySelectorAll('.pub-row'));
    var items = rows.map(function (row, i) {
      var li = row.closest('li');
      // Write each number out, so that it stays the same when other entries are hidden
      li.setAttribute('data-n', rows.length - i);
      return { li: li, topic: row.dataset.topic, year: row.dataset.year, lead: 'lead' in row.dataset };
    });
    return { el: el, items: items, badge: el.querySelector('.count-badge') };
  });
  var all = sections.reduce(function (list, s) { return list.concat(s.items); }, []);

  all.map(function (i) { return i.year; })
    .filter(function (y, i, years) { return y && years.indexOf(y) === i; })
    .sort().reverse()
    .forEach(function (y) { yearSelect.add(new Option(y, y)); });

  var state = { topic: '', lead: false, year: '' };

  function apply() {
    var active = state.topic || state.lead || state.year;
    var shown = 0;
    sections.forEach(function (s) {
      var n = 0;
      s.items.forEach(function (i) {
        var ok = (!state.topic || i.topic === state.topic) && (!state.lead || i.lead) && (!state.year || i.year === state.year);
        i.li.hidden = !ok;
        if (ok) n++;
      });
      shown += n;
      s.el.hidden = n === 0;
      s.badge.textContent = n === s.items.length ? n : n + ' of ' + s.items.length;
      // Year headings go when nothing is left under them
      [].forEach.call(s.el.querySelectorAll('h4.bibliography'), function (h) {
        h.hidden = !h.nextElementSibling.querySelector('li:not([hidden])');
      });
    });
    // The first entry still shown in each list has no rule above it
    [].forEach.call(document.querySelectorAll('.pub-section ol'), function (ol) {
      var first = ol.querySelector('li:not([hidden])');
      [].forEach.call(ol.children, function (li) { li.classList.toggle('is-first', li === first); });
    });
    topicButtons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.topic === state.topic); });
    leadButton.setAttribute('aria-pressed', state.lead);
    yearSelect.value = state.year;
    status.textContent = !active ? '' : shown ? 'Showing ' + shown + ' of ' + all.length : 'Nothing matches these filters';

    var q = new URLSearchParams();
    if (state.topic) q.set('topic', state.topic);
    if (state.lead) q.set('lead', '1');
    if (state.year) q.set('year', state.year);
    q = q.toString();
    history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash);
  }

  topicButtons.forEach(function (b) {
    b.addEventListener('click', function () { state.topic = b.dataset.topic; apply(); });
  });
  leadButton.addEventListener('click', function () { state.lead = !state.lead; apply(); });
  yearSelect.addEventListener('change', function () { state.year = yearSelect.value; apply(); });

  // Start from the address, ignoring values that do not exist
  var params = new URLSearchParams(location.search);
  var topic = params.get('topic') || '', year = params.get('year') || '';
  if (topicButtons.some(function (b) { return b.dataset.topic === topic; })) state.topic = topic;
  if ([].some.call(yearSelect.options, function (o) { return o.value === year; })) state.year = year;
  state.lead = params.get('lead') === '1';
  bar.hidden = false;
  apply();
})();
