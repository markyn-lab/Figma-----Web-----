import { useEffect, useState } from 'react'
// 長時間開いた画面・休止タブでも再確認期限の表示を更新する。通信は行わない。
export function useReviewClock() {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const update = () => setNow(Date.now())
    const timer = window.setInterval(update, 60_000)
    document.addEventListener('visibilitychange', update)
    return () => { window.clearInterval(timer); document.removeEventListener('visibilitychange', update) }
  }, [])
  return now
}
