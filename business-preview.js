// Discovery shortcuts stay optional; the full archive remains available.
document.addEventListener('DOMContentLoaded', () => {
  const choices = {
    sales: ['Plan an offer, launch and content around a sales or booking objective.', 'Explore the UP launch', '#case-up'],
    audience: ['Build an audience with channel planning, content and campaign activity.', 'Explore the UP launch', '#case-up'],
    creators: ['Find, brief and coordinate creators, then review the content and available results.', 'Explore the commerce case', '#case-commerce'],
    creative: ['Turn the brief into scripts, videos, graphics and creative variations.', 'Explore the work', '#gallery'],
    workflow: ['Map the steps behind recurring work and identify opportunities to simplify them.', 'Explore a workflow', '#tools']
  };
  const result = document.getElementById('objectiveResult');
  document.querySelectorAll('[data-objective]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-objective]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const [description, label, href] = choices[button.dataset.objective];
    result.replaceChildren();
    const text = document.createElement('p'); text.textContent = description;
    const link = document.createElement('a'); link.href = href; link.textContent = label;
    result.append(text, link);
  }));
  document.querySelectorAll('[data-brand-link]').forEach(link => link.addEventListener('click', () => {
    const select = document.getElementById('workBrand');
    select.value = link.dataset.brandLink;
    workState.brand = select.value;
    renderSamples('all', 'all');
  }));
  const openCase = () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.matches('details.case-detail')) target.open = true;
  };
  window.addEventListener('hashchange', openCase);
  openCase();
});
