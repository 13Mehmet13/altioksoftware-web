import { useState } from 'react'

// Temsili örnek: tek bir özelliğin ("iş emri aç") üç katmandaki hali.
const files = [
  {
    name: 'work_order.dart',
    layer: 'Arayüz',
    code: `Future<WorkOrder> createWorkOrder(String plate, String job) async {
  final response = await api.post('/work-orders', body: {
    'plate': plate,
    'job': job,
  });
  return WorkOrder.fromJson(response.data);
}`,
  },
  {
    name: 'work_orders.py',
    layer: 'Sunucu',
    code: `@router.post("/work-orders", status_code=201)
def create_work_order(
    data: WorkOrderIn,
    db: Session = Depends(get_db),
    user: User = Depends(current_user),
):
    order = WorkOrder(**data.model_dump(), shop_id=user.shop_id)
    db.add(order)
    db.commit()
    return order`,
  },
  {
    name: 'schema.sql',
    layer: 'Veri',
    code: `CREATE TABLE work_orders (
  id          SERIAL PRIMARY KEY,
  shop_id     INTEGER NOT NULL REFERENCES shops(id),
  plate       TEXT    NOT NULL,
  job         TEXT    NOT NULL,
  status      TEXT    NOT NULL DEFAULT 'accepted',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);`,
  },
]

const keywords = /\b(Future|async|await|final|return|def|CREATE|TABLE|PRIMARY|KEY|NOT|NULL|REFERENCES|DEFAULT|SERIAL|INTEGER|TEXT|TIMESTAMPTZ)\b/
const tokens = new RegExp(`('[^']*'|"[^"]*"|@[\\w.]+|${keywords.source})`, 'g')

function highlight(line) {
  return line.split(tokens).filter((part, i, all) => part !== undefined && !(i > 0 && all[i - 1] === part && keywords.test(part))).map((part, i) => {
    if (/^['"]/.test(part)) return <span key={i} className="text-emerald-300">{part}</span>
    if (part.startsWith('@')) return <span key={i} className="text-amber-300">{part}</span>
    if (new RegExp(`^${keywords.source}$`).test(part)) return <span key={i} className="text-brand">{part}</span>
    return part
  })
}

function CodeWindow() {
  const [index, setIndex] = useState(0)
  const file = files[index]

  return (
    <div className="overflow-hidden rounded-xl border border-edge bg-[#0a0e14] shadow-[0_30px_80px_-30px_rgba(46,163,255,0.35)]">
      <div className="flex items-center gap-3 border-b border-edge bg-raised px-4">
        <div className="hidden gap-1.5 sm:flex" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex overflow-x-auto" role="group" aria-label="Kod örneği dosyaları">
          {files.map((f, i) => (
            <button
              key={f.name}
              type="button"
              onClick={() => setIndex(i)}
              aria-pressed={i === index}
              className={`whitespace-nowrap border-b-2 px-3 py-3 font-mono text-xs transition-colors ${i === index ? 'border-brand text-fg' : 'border-transparent text-mute hover:text-fg'}`}
            >
              {f.name}
            </button>
          ))}
        </div>
      </div>
      <pre className="min-h-[18rem] overflow-x-auto p-4 font-mono text-xs leading-6 text-fg sm:p-5 sm:text-[13px]">
        <code>
          {file.code.split('\n').map((line, i) => (
            <span key={`${file.name}-${i}`} className="flex">
              <span className="mr-4 w-5 shrink-0 select-none text-right text-mute/50" aria-hidden="true">{i + 1}</span>
              <span className="whitespace-pre">{highlight(line)}</span>
            </span>
          ))}
        </code>
      </pre>
      <p className="flex justify-between border-t border-edge px-4 py-2 font-mono text-[11px] text-mute">
        <span>Katman: {file.layer}</span>
        <span>Örnek kod</span>
      </p>
    </div>
  )
}

export default CodeWindow
