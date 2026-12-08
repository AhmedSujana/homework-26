import { useState } from 'react'

const Counter = () => {
  const [c, setC] = useState(0)

  const startCounting = () => {
    setC(0)
    let i = 0
    const timer = setInterval(() => {
      i+=20
      setC(i)
      if (i >= 2000) clearInterval(timer)
    }, 20)
  }

  return (
    <div className="bg-[#0A0F1C] py-10 flex flex-col items-center gap-4">
      <h1 className="text-white text-6xl font-bold">{c}+</h1>
      <button onClick={startCounting} className="bg-[#33d3f0] text-black px-6 py-2 rounded-full font-bold">
        Click to Count
      </button>
    </div>
  )
}
export default Counter