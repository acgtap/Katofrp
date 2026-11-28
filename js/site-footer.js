if (window.location.hostname === 'katofrp.yunyuan.cloud') {
  const registration = document.querySelector('[data-site-registration]');

  if (registration) {
    registration.innerHTML = `
      <a href="https://www.skykite.net/" target="_blank" rel="noopener">重庆云鸢科技有限公司</a> |
      <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">渝ICP备2026001056号-3</a> |
      <a href="https://beian.mps.gov.cn/#/query/webSearch?code=50009802003066" target="_blank" rel="noopener">渝公网安备50009802003066号</a> |
      <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">增值业务许可证(ISP/IDC/CDN/VPN) B1-20250762</a>
    `;
    registration.hidden = false;
  }
}
