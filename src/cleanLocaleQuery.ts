// Nginx 已在响应中写入语言偏好。路由初始化前清掉一次性参数，
// 避免 Docusaurus 将旧参数和下一次语言切换的参数拼在一起。
if (typeof window !== "undefined") {
  const url = new URL(window.location.href);
  if (url.searchParams.has("persistLocale")) {
    url.searchParams.delete("persistLocale");
    window.history.replaceState(window.history.state, "", url.href);
  }
}
