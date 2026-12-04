import assert from 'node:assert/strict';

const E = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));

// A public overview can introduce a developing project without empty results sections.
export function publicProjectOverview(project, people) {
  const overview = project.publicOverview;
  const members = overview.team.map(id => {
    const person = people.find(p => p.id === id);
    assert.ok(person && person.project === project.id, 'Project membership must match the people record');
    return person;
  });
  const sections = [['overview', 'About the project'], ...overview.sections.map(s => [s.id, s.title]), ['team', 'Our team'], ['contact', 'Get involved']];
  return `<div class="container">
    <nav class="ser-breadcrumb" aria-label="Breadcrumb"><a href="../index.html">Home</a><span aria-hidden="true">/</span><a href="../${E(overview.parent.path)}.html">${E(overview.parent.title)}</a><span aria-hidden="true">/</span><span aria-current="page">${E(overview.heading)}</span></nav>
    <section class="ser-project-hero"><div><h1>${E(overview.heading)}</h1><p class="lead">${E(project.question)}</p></div><aside class="ser-facts" aria-label="Project information"><dl><dt>Research area</dt><dd><a href="../${E(overview.parent.path)}.html">${E(project.topic)}</a></dd><dt>Approach</dt><dd>Long-term longitudinal research</dd><dt>Stage</dt><dd>${E(project.status)}</dd></dl></aside></section>
    <div class="ser-article-layout"><nav class="ser-contents" aria-label="On this page"><p>On this page</p>${sections.map(([id, title]) => `<a href="#${E(id)}">${E(title)}</a>`).join('')}</nav>
    <div class="ser-article-body">
      <section id="overview"><h2>About the project</h2><p>${E(project.summary)}</p><p>${E(overview.nameExplanation).replace('פנים', '<bdi lang="he">פנים</bdi>')}</p></section>
      ${overview.sections.map(section => `<section id="${E(section.id)}"><h2>${E(section.title)}</h2>${(section.paragraphs || []).map(text => `<p>${E(text)}</p>`).join('')}${(section.topics || []).map(topic => `<h3>${E(topic.title)}</h3><p>${E(topic.text)}</p>`).join('')}</section>`).join('')}
      <section id="team"><h2>Our team</h2><p>${E(overview.teamIntroduction)}</p><ul>${members.map(person => `<li><a href="../people.html#${E(person.id)}">${E(person.name)}</a>: ${E(person.topic)}</li>`).join('')}</ul></section>
      <section id="contact"><h2>${E(overview.contactTitle)}</h2><p>${E(overview.contactText)}</p><a class="button" href="../contact.html#contact-inquiry">${E(overview.contactLabel)}</a></section>
    </div></div>
    <div class="ser-closing"><a class="text-link" href="../${E(overview.parent.path)}.html">Explore our antisemitism research</a></div>
  </div>`;
}
