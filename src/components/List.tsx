import { Trash2 } from 'lucide-react'

export default function List() {
  return (
    <div>
      <section className="mt-10 flex gap-60">
          <div className="flex gap-3">
            <input type="checkbox" />
            <p className="text-xl font-mono">Studing at 12 PM</p>
          </div>
          <button className="cursor-pointer">
            <Trash2 color="#fe2a2a" />
          </button>
        </section>
    </div>
  )
}
