const descriptions = {
  home: ['01 トップ：最初の画面で探し始める', '検索、地図／一覧、計画の再開を優先。特集・達成率は補助へ。'],
  browse: ['02 山を探す：同じ条件で一覧と地図を切り替える', '件数と適用中の条件を見せ、山を選ぶと詳細へ進みます。'],
  detail: ['03 山の詳細：山旅を6区画で調べる', 'ルート、アクセス、温泉・食、前泊のつながりを整理。目次から必要な位置へ。'],
  plan: ['04 登山計画：既存の入力項目を整理する', '選択した山と保存状態を先に表示。ラフの保存は表示例で、実際には保存しません。'],
  notice: ['05 確認記録：必要なときに根拠へ進む', '規制状態と確認状態、発表日と確認日時を分けます。実際の規制データは作りません。'],
  records: ['補助：登頂記録', '詳細のチェックと、達成率・記録の入出力の置き場所を分けます。'],
  help: ['補助：読みもの・掲載方針', '主要な操作から外し、必要なときに辿れる入口へ。'],
};
const frame = document.querySelector('iframe');
function showDescription(raw) {
  const page = raw.split('?')[0];
  const description = descriptions[page] || descriptions.home;
  const box = document.querySelector('#screen-description');
  box.replaceChildren();
  const title = document.createElement('strong');
  title.textContent = description[0];
  box.append(title, document.createTextNode(description[1]));
  document.querySelectorAll('[data-screen]').forEach(button => {
    const active = page === 'browse'
      ? button.dataset.screen.includes(raw.includes('view=map') ? 'view=map' : 'view=list')
      : button.dataset.screen.split('?')[0] === page;
    button.setAttribute('aria-pressed', String(active));
  });
}
document.querySelectorAll('[data-screen]').forEach(button => {
  button.addEventListener('click', () => {
    frame.src = 'screens.html#' + button.dataset.screen;
    showDescription(button.dataset.screen);
  });
});
document.querySelectorAll('[data-width]').forEach(button => {
  button.addEventListener('click', () => {
    const width = Number(button.dataset.width);
    frame.style.width = width + 'px';
    document.querySelector('#phone').style.width = (width + 16) + 'px';
    document.querySelector('.device-top').textContent = width + ' × 844 / スマートフォンの画面ラフ';
    document.querySelectorAll('[data-width]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
});
// file://で直接開いた場合にも、iframeを横断して画面名を同期できるようにする。
window.addEventListener('message', event => {
  if (event.source !== frame.contentWindow || event.data?.type !== 'sanpo-design-route') return;
  if (typeof event.data.hash === 'string') showDescription(event.data.hash);
});
