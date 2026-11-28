const sidebar = document.getElementById('docs-sidebar');
const outline = document.getElementById('docs-outline');
const header = document.querySelector('.docs-header');

const siteLinks = [
  ['index.html', '首页'],
  ['articles.html', '文章教程'],
  ['question.html', '常见问题解答'],
  ['video.html', '视频教程'],
  ['https://game.yunyuan.cloud/auth/register?ref=REF6DBD76CD', 'MC面板云服', '在云鸢联机平台开设 Minecraft 云服务器，并通过网页面板管理。'],
  ['https://qm.qq.com/q/AGIm3K3ziK', '官群'],
  ['https://pd.qq.com/s/gs2gdbhia', 'QQ频道']
];

const siteNav = document.createElement('nav');
siteNav.id = 'docs-site-nav';
siteNav.className = 'docs-site-nav';
siteNav.setAttribute('aria-label', '站点导航');

const siteList = document.createElement('ul');
for (const [href, label, description] of siteLinks) {
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = href;
  link.textContent = label;
  if (link.origin !== window.location.origin) {
    link.target = '_blank';
    link.rel = 'noopener';
  } else if (link.pathname === window.location.pathname) {
    link.setAttribute('aria-current', 'page');
  }
  item.append(link);

  if (description) {
    const caption = document.createElement('span');
    caption.id = 'docs-cloud-description';
    caption.className = 'docs-site-description';
    caption.textContent = description;
    link.title = description;
    link.setAttribute('aria-describedby', caption.id);
    item.append(caption);
  }
  siteList.append(item);
}

const downloadItem = document.createElement('li');
downloadItem.append(header.querySelector('.docs-download'));
siteList.append(downloadItem);
siteNav.append(siteList);

const siteToggle = document.createElement('button');
siteToggle.type = 'button';
siteToggle.className = 'docs-site-toggle';
siteToggle.setAttribute('aria-controls', siteNav.id);
siteToggle.setAttribute('aria-expanded', 'false');
const siteIcon = document.createElement('span');
siteIcon.className = 'docs-menu-icon';
siteIcon.setAttribute('aria-hidden', 'true');
siteToggle.append(siteIcon, '站点导航');
header.querySelector('.docs-header-row').append(siteToggle, siteNav);

const navigationGroups = [
  {
    links: [
      ['index.html', '首页'],
      ['question.html', '常见问题与解答']
    ]
  },
  {
    title: '联机教程',
    links: [
      ['minecraft.html', '我的世界联机教程'],
      ['minecraft-bedrock.html', '我的世界基岩版联机教程'],
      ['stardewvalley.html', '星露谷物语联机教程'],
      ['terraria.html', '泰拉瑞亚联机教程'],
      ['palworld.html', '幻兽帕鲁联机教程'],
      ['dyson-sphere-program.html', '戴森球计划联机教程'],
      ['general.html', '其他通用说明'],
      ['articles.html', '其他教程文章']
    ]
  },
  {
    title: '其他问题',
    links: [
      ['editions.html', '普通版和高级版？'],
      ['terms.html', '隐私协议']
    ]
  }
];

for (const { title, links } of navigationGroups) {
  const group = document.createElement('div');
  group.className = 'docs-nav-group';

  if (title) {
    const label = document.createElement('p');
    label.className = 'docs-nav-title';
    label.textContent = title;
    group.append(label);
  }

  const list = document.createElement('ul');
  for (const [href, label] of links) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = href;
    link.textContent = label;
    if (link.pathname === window.location.pathname) {
      link.setAttribute('aria-current', 'page');
    }
    item.append(link);
    list.append(item);
  }

  group.append(list);
  sidebar.append(group);
}

const title = document.createElement('p');
title.className = 'docs-outline-title';
title.textContent = '本页目录';
outline.append(title);

const outlineList = document.createElement('ul');
const entries = Array.from(document.querySelectorAll('.docs-prose h2[id], .docs-prose h3[id]'), heading => {
  const item = document.createElement('li');
  if (heading.tagName === 'H3') item.className = 'docs-outline-child';
  const link = document.createElement('a');
  link.href = '#' + encodeURIComponent(heading.id);
  link.textContent = heading.textContent.trim();
  heading.tabIndex = -1;
  item.append(link);
  outlineList.append(item);
  return { heading, link };
});
outline.append(outlineList);
outline.hidden = entries.length === 0;

if (entries.length) {
  let currentLink;
  let frame;

  function updateOutline() {
    frame = undefined;
    const headerHeight = header.offsetHeight;
    const offset = headerHeight + 32;
    let current = entries[0];

    for (const entry of entries) {
      if (entry.heading.getBoundingClientRect().top > offset) break;
      current = entry;
    }

    const { scrollY, innerHeight, location } = window;
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
      current = entries.find(({ heading, link }) => {
        const top = heading.getBoundingClientRect().top;
        return link.hash === location.hash && top >= headerHeight && top < innerHeight;
      }) || (scrollY > 0 ? entries[entries.length - 1] : current);
    }

    if (current.link !== currentLink) {
      currentLink?.removeAttribute('aria-current');
      currentLink = current.link;
      currentLink.setAttribute('aria-current', 'location');

      const outlineRect = outline.getBoundingClientRect();
      const linkRect = currentLink.getBoundingClientRect();
      if (linkRect.top < outlineRect.top) outline.scrollTop += linkRect.top - outlineRect.top;
      if (linkRect.bottom > outlineRect.bottom) outline.scrollTop += linkRect.bottom - outlineRect.bottom;
    }
  }

  function queueOutlineUpdate() {
    if (frame === undefined) frame = requestAnimationFrame(updateOutline);
  }

  window.addEventListener('scroll', queueOutlineUpdate, { passive: true });
  window.addEventListener('resize', queueOutlineUpdate);
  window.addEventListener('hashchange', queueOutlineUpdate);
  window.addEventListener('load', queueOutlineUpdate);
  queueOutlineUpdate();
}

let openPanel;

function closePanel(restoreFocus = false) {
  if (!openPanel) return;
  const { button, panel } = openPanel;
  panel.classList.remove('is-open');
  button.setAttribute('aria-expanded', 'false');
  if (restoreFocus) button.focus();
  openPanel = undefined;
}

for (const button of header.querySelectorAll('.docs-site-toggle, .docs-toolbar button')) {
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  button.hidden = panel.hidden;

  button.addEventListener('click', () => {
    const wasOpen = openPanel?.panel === panel;
    closePanel();
    if (wasOpen) return;

    openPanel = { button, panel };
    panel.classList.add('is-open');
    button.setAttribute('aria-expanded', 'true');
    (panel.querySelector('[aria-current]') || panel.querySelector('a'))?.focus();
  });

  panel.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link && openPanel?.panel === panel) closePanel(link.target === '_blank');
  });
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && openPanel) {
    event.preventDefault();
    closePanel(true);
  }
});

document.addEventListener('pointerdown', event => {
  if (openPanel && !openPanel.panel.contains(event.target) && !openPanel.button.contains(event.target)) {
    closePanel();
  }
});

window.addEventListener('resize', () => {
  if (openPanel && !openPanel.button.getClientRects().length) closePanel();
});
