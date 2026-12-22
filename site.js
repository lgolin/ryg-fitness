// Fills the "Next course" section from next-course.js. Nothing to edit here.
{
  const c = NEXT_COURSE;
  const byId = (id) => document.getElementById(id);
  const parse = (s) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    if (!m) return null;
    const d = new Date(+m[1], +m[2] - 1, +m[3]);
    return d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] ? d : null;
  };
  const words = (d) => d.toLocaleDateString('en-IE', { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', '');
  const monday = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7));

  const list = byId('class-times');
  list.replaceChildren(...c.classes.map((k) => {
    const li = document.createElement('li');
    for (const [tag, text] of [['h3', k.name], ['span', k.day], ['span', k.time]]) {
      const el = document.createElement(tag);
      el.textContent = text;
      li.append(el);
    }
    return li;
  }));

  const first = parse(c.firstClass);
  const last = parse(c.lastClass);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  if (c.published && first && last && first <= last && today <= last) {
    const off = c.weeksOff.map(parse).filter(Boolean);
    // Rounded, because the clocks change in some courses.
    const span = Math.round((monday(last) - monday(first)) / 6048e5) + 1;
    const weeks = span - off.length;
    const started = today >= first;

    byId('course-title').textContent = started ? `This course runs until ${words(last)}` : `Next course starts ${words(first)}`;
    byId('course-text').textContent = started
      ? 'Classes are under way. Send Janet a message to ask about a place, or to hear about the next course.'
      : `${weeks} ${weeks === 1 ? 'week' : 'weeks'}, with the last class on ${words(last)}.`
        + (off.length ? ` No classes in the week of ${off.map(words).join(' or ')}.` : '');
    byId('course-button').textContent = started ? 'Ask about a place' : 'Hold my place';
    byId('course-button').href = 'https://wa.me/353867780990?text=' + encodeURIComponent("Hi Janet, I'd like to ask about a place on the course.");
    if (/^https:\/\//.test(c.bookingLink || '')) {
      byId('course-button').textContent = 'Book your place';
      byId('course-button').href = c.bookingLink;
    }
    byId('times-note').hidden = true;

    const prices = c.prices.filter((p) => p.course || p.single);
    byId('prices').hidden = prices.length === 0;
    byId('prices').replaceChildren(...prices.map((p) => {
      const li = document.createElement('li');
      const name = document.createElement('span');
      const price = document.createElement('strong');
      name.textContent = p.name;
      price.textContent = p.course || p.single;
      li.append(name, price);
      const text = p.course ? (p.single ? `full course, or ${p.single} per class` : 'full course') : 'per class';
      li.append(Object.assign(document.createElement('span'), { textContent: text }));
      return li;
    }));
  }
}
