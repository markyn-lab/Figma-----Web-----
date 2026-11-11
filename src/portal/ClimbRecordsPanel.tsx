import { useLayoutEffect, useRef } from "react"
import { ClimbDashboard } from "./ClimbRecords"

export default function ClimbRecordsPanel() {
  const panel = useRef<HTMLDetailsElement>(null)
  useLayoutEffect(() => {
    const reveal = () => {
      if (window.location.hash === "#climb-records" && panel.current) {
        panel.current.open = true
        panel.current.scrollIntoView({ block: "start", behavior: "instant" })
      }
    }
    reveal()
    window.addEventListener("hashchange", reveal)
    return () => window.removeEventListener("hashchange", reveal)
  }, [])
  return (
    <details
      ref={panel}
      id="climb-records"
      className="climb-records-panel mt-8 scroll-mt-4 rounded-lg border border-[#dce2da] bg-white p-4"
    >
      <summary className="text-lg font-bold text-[#285344]">
        登頂記録・達成率
      </summary>
      <div className="mt-4">
        <ClimbDashboard />
      </div>
    </details>
  )
}
