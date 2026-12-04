import React from 'react'
import { Shield } from 'lucide-react'
const Sidbar = () => {
  return (
    <aside className='w-[220px] shrink-0 border-r border-white/10 bg-[#191919] p-4'>
<div className='mb-8  flex items-center gap-2'>
  <span className="text-lg"><Shield /></span>
    <h2 className="text-sm font-bold">SentinelAPI</h2>   
     </div>
     <nav className='space-y-2'>
    <div className="rounded-lg bg-[#353535] px-3 py-2 text-sm text-white">
Overview
        </div>
       <div className="px-3 py-2 text-sm text-gray-300">
      Traffic
    </div>

    <div className="px-3 py-2 text-sm text-gray-400">
      Endpoints
    </div>

    <div className="px-3 py-2 text-sm text-gray-400">
      Threats
    </div>

    <div className="px-3 py-2 text-sm text-gray-400">
      AI Insights
    </div>

    <div className="px-3 py-2 text-sm text-gray-400">
      Audit Log
    </div>

    <div className="px-3 py-2 text-sm text-gray-400">
      Settings
    </div>
     </nav>
    </aside>
  )
}

export default Sidbar
