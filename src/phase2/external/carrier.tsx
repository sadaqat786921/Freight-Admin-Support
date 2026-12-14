import { useState } from "react"
import { useNavigate, useParams } from "react-router"
import { AlertTriangle, BadgeCheck, Camera, CheckCircle2, Clock, Plus, Star, Truck, UserPlus } from "lucide-react"
import Text from "@/components/ui/Text"
import Logo from "@/components/common/Logo"
import { AIBox, Bar, Btn, DataTable, Field, Initials, KV, Modal, Panel, Row, Status, Td, TwoLine, inputCls, useToast } from "@/phase2/ui"
import { CodeCheck, MiniMap, PortalLayout, PortalPage, Stepper, UploadBox } from "@/phase2/external/shell"
import { carriers, deliveries, payouts, slug } from "@/phase2/data"
import cn from "@/utils/cn"

const me = carriers[0]
const offers = [
  { id: "o1", ref: "EX-24083", from: "Barcelona, ES", to: "Munich, DE", pickup: "Tomorrow 09:00", goods: "Laptops with lithium batteries · 6 pallets · 1,100 kg", category: "Electronics · Lithium batteries", van: "Light Commercial", price: "€1,690", expires: 42, docs: ["Lithium battery declaration (UN3481)", "Commercial invoice", "Packing list"] },
  { id: "o2", ref: "EX-24091", from: "Valencia, ES", to: "Marseille, FR", pickup: "Wed 06:00", goods: "Fresh citrus · 10 pallets · 5,200 kg", category: "Food (chilled)", van: "Refrigerated van", price: "€1,240", expires: 118, docs: ["Health certificate", "Phytosanitary certificate", "CMR waybill"] },
]
const active = [
  { id: "d1", ref: "EX-24081", route: "Barcelona → Lyon", driver: "Carlos Romero", van: "7310 HJP", status: "On the Road", eta: "Today 16:05", risk: true },
  { id: "d7", ref: "EX-24086", route: "Barcelona → Lyon", driver: "", van: "", status: "Assigned", eta: "Today 20:30", risk: false },
]

export function CarrierLayout() {
  return (
    <PortalLayout
      base="/portal/carrier"
      label="CARRIER"
      user="Lucía Navarro"
      org="Iberia Express Cargo · Owner"
      nav={[["", "Jobs"], ["/fleet", "Vans & Drivers"], ["/payments", "Payments"], ["/report", "Report Card"], ["/account", "Account & Documents"]]}
    />
  )
}

/* ---------------- Sign-up ---------------- */
export function CarrierSignup() {
  const go = useNavigate()
  const [step, setStep] = useState(0)
  const [vans, setVans] = useState(["4821 KLM"])
  const [checking, setChecking] = useState(false)
  const [up, setUp] = useState<Record<string, boolean>>({})
  const steps = ["Welcome", "Password", "Company", "Company papers", "Owner ID", "Vans", "Done"]
  const papers = ["Company registration", "Transport licence", "Goods-in-transit insurance"]
  return (
    <div className="flex h-full flex-col overflow-auto bg-canvas">
      <div className="flex h-16 shrink-0 items-center bg-sidebar px-6"><div className="w-28"><Logo /></div></div>
      <div className="mx-auto w-full max-w-3xl p-8">
        <Stepper steps={steps} at={step} />
        <div className="mt-6 rounded-2xl bg-white p-8 preserve-2">
          {step === 0 && (
            <div className="flex flex-col gap-4">
              <Text className="text-2xl font-bold text-heading">Welcome to the EXTRIA network, Lucía</Text>
              <Text className="text-sm leading-relaxed text-body">You were onboarded as a carrier. Finish these steps to start receiving job offers. Your onboarding form answers are already filled in.</Text>
              <Btn className="w-fit" onClick={() => setStep(1)}>Start</Btn>
            </div>
          )}
          {step === 1 && (
            <div className="flex flex-col gap-4">
              <Text className="text-xl font-bold text-heading">Create your password</Text>
              <Field label="Email"><input className={inputCls} defaultValue="lucia@iberiaexpress.es" disabled /></Field>
              <Field label="Password"><input type="password" className={inputCls} defaultValue="secretpass" /></Field>
              <label className="flex items-center gap-2 text-sm text-body"><input type="checkbox" defaultChecked /> I accept the Carrier Terms</label>
              <CodeCheck to="your email" onDone={() => setStep(2)} />
            </div>
          )}
          {step === 2 && (
            <div className="flex flex-col gap-4">
              <Text className="text-xl font-bold text-heading">Company details (from your onboarding form)</Text>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Company"><input className={inputCls} defaultValue="Iberia Express Cargo S.L." /></Field>
                <Field label="Base"><input className={inputCls} defaultValue="Madrid, Spain" /></Field>
                <Field label="Service area"><input className={inputCls} defaultValue="Spain, France, Germany" /></Field>
                <Field label="Vehicle types"><input className={inputCls} defaultValue="Van, Light Commercial, Refrigerated" /></Field>
              </div>
              <Btn className="w-fit" onClick={() => setStep(3)}>Looks Right</Btn>
            </div>
          )}
          {step === 3 && (
            <div className="flex flex-col gap-3">
              <Text className="text-xl font-bold text-heading">Company papers (KYB)</Text>
              <Text className="text-sm text-muted">We read the expiry dates and remind you before they run out.</Text>
              {papers.map((n) => <UploadBox key={n} label={n} done={up[n]} onDone={() => setUp({ ...up, [n]: true })} />)}
              <Btn className="mt-2 w-fit" disabled={papers.some((p) => !up[p])} onClick={() => setStep(4)}>Continue</Btn>
            </div>
          )}
          {step === 4 && (
            <div className="flex flex-col gap-4">
              <Text className="text-xl font-bold text-heading">Owner ID check (KYC)</Text>
              <div className="grid grid-cols-2 gap-3">
                {["ID card or passport", "Selfie"].map((n) => <div key={n} className="flex h-36 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border text-muted"><Camera size={24} /><Text className="text-sm font-semibold">{n}</Text></div>)}
              </div>
              <Btn className="w-fit" onClick={() => setStep(5)}>Take Photos & Check</Btn>
            </div>
          )}
          {step === 5 && (
            <div className="flex flex-col gap-4">
              <Text className="text-xl font-bold text-heading">Add your vans</Text>
              <Text className="text-sm text-muted">You need at least one van to receive jobs. You can add more later.</Text>
              {vans.map((v, i) => (
                <div key={i} className="grid grid-cols-4 gap-3">
                  <Field label="Plate"><input className={inputCls} value={v} onChange={(e) => setVans(vans.map((x, j) => (j === i ? e.target.value : x)))} placeholder="e.g. 7310 HJP" /></Field>
                  <Field label="Type"><select className={inputCls}><option>Light Commercial</option><option>Refrigerated van</option><option>Van</option><option>Box truck</option></select></Field>
                  <Field label="Max load"><input className={inputCls} defaultValue="3.5 t" /></Field>
                  <Field label="Vehicle papers"><UploadBox label="Papers" done={!!v} onDone={() => {}} /></Field>
                </div>
              ))}
              <Btn kind="outline" className="w-fit" icon={<Plus size={14} />} onClick={() => setVans([...vans, ""])}>Add Another Van</Btn>
              <Btn className="w-fit" disabled={!vans.some((v) => v.trim())} onClick={() => { setStep(6); setChecking(true); window.setTimeout(() => setChecking(false), 1600) }}>Finish</Btn>
            </div>
          )}
          {step === 6 && checking && (
            <div className="flex flex-col gap-3">
              <Text className="text-xl font-bold text-heading">Checking your papers…</Text>
              {["Company registration", "Owner ID and selfie", "Transport licence", "Insurance"].map((n) => (
                <div key={n} className="flex items-center gap-3 rounded-xl border border-border px-4 py-3 text-sm text-body"><span className="h-4 w-4 animate-spin rounded-full border-2 border-brand border-t-transparent" />{n}</div>
              ))}
              <Text className="text-xs text-muted">Until every check passes, the account stays inactive and gets no job offers.</Text>
            </div>
          )}
          {step === 6 && !checking && (
            <div className="flex flex-col items-center gap-3 py-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success-bg text-success"><BadgeCheck size={32} /></div>
              <Text className="text-2xl font-bold text-heading">You're verified and active</Text>
              <Text className="max-w-md text-sm text-muted">Job offers will arrive by push notification and email. Next, add a dispatcher login for your office and your drivers.</Text>
              <Btn onClick={() => go("/portal/carrier")}>Go to Jobs</Btn>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ---------------- Jobs: offers + active ---------------- */
export function CarrierHome() {
  const go = useNavigate()
  const [list, setList] = useState(offers)
  const [toast, show] = useToast()
  return (
    <PortalPage title="Jobs" sub="New offers matched to your vans, and your deliveries in progress.">
      <div className="grid grid-cols-4 gap-4">
        {[["New offers", list.length, "Reply before they expire"], ["On the road", 1, "1 small delay"], ["Done this month", 23, "96% on time"], ["Money owed to you", "€6,240", "Next payout Fri"]].map(([k, v, s]) => (
          <div key={k as string} className="rounded-2xl bg-white p-5 preserve-2">
            <Text className="text-sm font-medium text-muted">{k}</Text>
            <Text className="mt-2 text-3xl font-bold text-heading">{v}</Text>
            <Text className="mt-1 text-xs font-semibold text-muted">{s}</Text>
          </div>
        ))}
      </div>
      <Panel title="New job offers">
        <div className="flex flex-col gap-3">
          {list.length === 0 && <Text className="py-6 text-center text-sm text-muted">No new offers right now.</Text>}
          {list.map((o) => (
            <div key={o.id} className="flex items-center gap-5 rounded-xl border border-border p-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand"><Truck size={20} /></div>
              <div className="flex-1">
                <Text className="font-bold text-heading">{o.from} → {o.to}</Text>
                <Text className="mt-0.5 text-xs text-muted">{o.ref} · Pickup {o.pickup} · {o.goods}</Text>
                <span className="mt-1.5 inline-block rounded-full bg-neutral-bg px-2.5 py-0.5 text-xs font-semibold text-body">{o.category} · needs {o.van}</span>
              </div>
              <div className="text-right"><Text className="text-xl font-extrabold text-heading">{o.price}</Text><Text className="flex items-center justify-end gap-1 text-xs font-semibold text-shade-d97706"><Clock size={12} /> {o.expires} min left</Text></div>
              <div className="flex gap-2">
                <select aria-label="Decline with a reason" value="" onChange={(e) => { if (!e.target.value) return; setList(list.filter((x) => x.id !== o.id)); show(`Declined: ${e.target.value}. The offer goes to the next carrier.`) }} className="h-9 rounded-lg border border-border bg-white px-3 text-sm font-bold text-body">
                  <option value="">Decline…</option>
                  <option>No van free</option>
                  <option>No driver free</option>
                  <option>Route not covered</option>
                  <option>Price too low</option>
                </select>
                <Btn onClick={() => go(`/portal/carrier/jobs/${o.id}`)}>Accept</Btn>
              </div>
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="In progress">
        <DataTable head={["Reference", "Route", "Driver", "Van", "Arrival", "Status", ""]}>
          {active.map((a) => (
            <Row key={a.id} onClick={() => go(`/portal/carrier/jobs/${a.id}`)}>
              <Td className="font-bold text-heading">{a.ref}</Td><Td>{a.route}</Td>
              <Td>{a.driver || <span className="font-semibold text-shade-d97706">Add a driver</span>}</Td><Td>{a.van || "—"}</Td><Td>{a.eta}</Td>
              <Td><Status value={a.risk ? "At Risk" : a.status} /></Td>
              <Td><Btn kind="ghost">Open</Btn></Td>
            </Row>
          ))}
        </DataTable>
      </Panel>
      {toast}
    </PortalPage>
  )
}

/* ---------------- Job: assign van & driver, room, problem ---------------- */
export function CarrierJob() {
  const { id } = useParams()
  const offer = offers.find((o) => o.id === id)
  const job = active.find((a) => a.id === id)
  const [van, setVan] = useState(job?.van || "")
  const [driver, setDriver] = useState(job?.driver || "")
  const [assigned, setAssigned] = useState(!!job?.driver)
  const [problem, setProblem] = useState(false)
  const [toast, show] = useToast()
  const title = offer ? `${offer.from} → ${offer.to}` : job?.route || ""
  return (
    <PortalPage title={title} sub={`${offer?.ref || job?.ref} · ${offer?.goods || "Iberia Pharma Labs · Pharma (2–8 °C)"}`} right={assigned ? <Btn kind="danger" icon={<AlertTriangle size={14} />} onClick={() => setProblem(true)}>Report a Problem</Btn> : undefined}>
      {!assigned ? (
        <div className="grid grid-cols-3 gap-5">
          <Panel title="Choose the van and the driver" className="col-span-2">
            <div className="flex flex-col gap-4">
              <Field label="Van">
                <select value={van} onChange={(e) => setVan(e.target.value)} className={inputCls}>
                  <option value="">Choose a van…</option>
                  {me.vans.filter((v) => v.papers !== "Expired").map((v) => <option key={v.plate} value={v.plate}>{v.plate} · {v.type} · {v.capacity} · {v.status}</option>)}
                </select>
              </Field>
              <Field label="Driver">
                <select value={driver} onChange={(e) => setDriver(e.target.value)} className={inputCls}>
                  <option value="">Choose a driver…</option>
                  {me.drivers.map((d) => <option key={d.name} value={d.name}>{d.name} · {d.language} · ★ {d.rating.toFixed(1)} · {d.status}</option>)}
                </select>
              </Field>
              <Text className="text-xs text-muted">Not sure yet? You can confirm now and add the driver later from the Transport Room. The EXTRIA team can also add the driver for you.</Text>
              <Btn className="w-fit" disabled={!van} onClick={() => { setAssigned(true); show(driver ? `${driver} gets an SMS invite to the driver app` : "Job confirmed. Add the driver before pickup.") }}>Confirm Job</Btn>
            </div>
          </Panel>
          <div className="flex flex-col gap-4">
            <Panel title="Job details"><KV cols={1} items={[["Pickup", offer?.pickup || "—"], ["Goods", offer?.category || "—"], ["You get paid", offer?.price || "—"]]} /></Panel>
            <AIBox title="Documents the driver must carry">{offer?.docs.join(" · ")}. They are already checked and will be in the driver's app.</AIBox>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 flex flex-col gap-5">
            <div className="overflow-hidden rounded-2xl bg-white preserve-2">
              <MiniMap progress={job ? 0.6 : 0.05} h={220} />
              <div className="flex items-center justify-between p-5">
                <TwoLine top={job?.risk ? "Arriving 16:05 (+25 min)" : "Waiting for pickup"} bottom={`Van ${van || "—"} · Live GPS`} />
                <Status value={job?.risk ? "At Risk" : "Assigned"} />
              </div>
            </div>
            <Panel title="Transport Room">
              {[["AI Helper", "Heavy traffic near Perpignan. New arrival time 16:05."], ["Laura Méndez (customer)", "Please call the Lyon warehouse 30 minutes before arrival."], ["You", "Noted, Carlos will call ahead."]].map(([w, t]) => (
                <div key={t} className="border-b border-neutral-bg py-2.5 last:border-0"><Text className="text-xs font-bold text-muted">{w}</Text><Text className="mt-0.5 text-sm text-body">{t}</Text></div>
              ))}
            </Panel>
          </div>
          <div className="flex flex-col gap-4">
            <Panel title="Driver">
              {driver ? (
                <div className="flex items-center gap-3"><Initials name={driver} square={false} size={40} /><TwoLine top={driver} bottom="Joined the room · sharing location" /></div>
              ) : (
                <div className="flex flex-col gap-3">
                  <Text className="text-sm text-muted">No driver yet. Pickup is at 13:00.</Text>
                  <Btn icon={<UserPlus size={14} />} onClick={() => { setDriver("Andrei Popa"); show("Andrei gets an SMS invite to the driver app") }}>Add Driver</Btn>
                </div>
              )}
            </Panel>
            <Panel title="When it's delivered"><Text className="text-sm text-muted">The driver uploads the photo and signature. Then upload your invoice in Payments, and EXTRIA Finance approves the payout.</Text></Panel>
          </div>
        </div>
      )}
      {problem && (
        <Modal title="Report a problem" sub="The EXTRIA team is alerted straight away." onClose={() => setProblem(false)}
          footer={<><Btn kind="outline" onClick={() => setProblem(false)}>Cancel</Btn><Btn kind="danger" onClick={() => { setProblem(false); show("Problem reported. The AI is finding a backup van — EXTRIA will approve.") }}>Send Report</Btn></>}>
          <div className="grid grid-cols-2 gap-2">
            {["Van broke down", "Delay / traffic", "Accident", "Goods damaged", "Can't reach customer", "Other"].map((p, i) => (
              <label key={p} className={cn("flex items-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold", i === 0 ? "border-danger bg-danger-bg text-danger" : "border-border text-body")}><input type="radio" name="p" defaultChecked={i === 0} /> {p}</label>
            ))}
          </div>
          <textarea placeholder="What happened? (optional)" className="mt-3 h-20 w-full rounded-xl border border-border p-3 text-sm outline-none focus:border-brand" />
        </Modal>
      )}
      {toast}
    </PortalPage>
  )
}

/* ---------------- Vans, drivers & team ---------------- */
export function CarrierFleet() {
  const go = useNavigate()
  const [add, setAdd] = useState<"" | "van" | "driver" | "user">("")
  const [toast, show] = useToast()
  return (
    <PortalPage title="Vans & drivers" sub="Your fleet, your drivers and who can log in for your company.">
      <Panel title="Logins" right={<Btn kind="outline" icon={<UserPlus size={14} />} onClick={() => setAdd("user")}>Add Dispatcher</Btn>}>
        <DataTable head={["Name", "Role", "Can see", "Status"]}>
          <Row><Td><b className="text-heading">Lucía Navarro</b></Td><Td>Owner</Td><Td>Everything, including payments</Td><Td><Status value="Active" /></Td></Row>
          <Row><Td><b className="text-heading">Raúl Campos</b></Td><Td>Carrier dispatcher</Td><Td>Jobs, vans, drivers, Transport Rooms</Td><Td><Status value="Active" /></Td></Row>
        </DataTable>
      </Panel>
      <Panel title="Vans" right={<Btn kind="outline" icon={<Plus size={14} />} onClick={() => setAdd("van")}>Add Van</Btn>}>
        <DataTable head={["Plate", "Type", "Capacity", "Papers", "EXTRIA branding", "Now"]}>
          {me.vans.map((v) => <Row key={v.plate} onClick={() => go(`/portal/carrier/fleet/van/${slug(v.plate)}`)}><Td className="font-bold text-heading">{v.plate}</Td><Td>{v.type}</Td><Td>{v.capacity}</Td><Td><Status value={v.papers} /></Td><Td>{v.branded ? <span className="rounded bg-purple-bg px-2 py-0.5 text-xs font-bold text-purple">Branded · earns bonus</span> : "—"}</Td><Td>{v.status}</Td></Row>)}
        </DataTable>
      </Panel>
      <Panel title="Drivers" right={<Btn kind="outline" icon={<Plus size={14} />} onClick={() => setAdd("driver")}>Add Driver</Btn>}>
        <DataTable head={["Driver", "Phone", "App language", "Licence", "Customer rating", "Trips", "Now"]}>
          {me.drivers.map((d) => <Row key={d.name} onClick={() => go(`/portal/carrier/fleet/driver/${slug(d.name)}`)}><Td><div className="flex items-center gap-3"><Initials name={d.name} square={false} size={30} /><b className="text-heading">{d.name}</b></div></Td><Td>{d.phone}</Td><Td>{d.language}</Td><Td>{d.licence}</Td><Td><span className="inline-flex items-center gap-1 font-semibold"><Star size={13} className="fill-warning text-warning" />{d.rating.toFixed(1)}</span></Td><Td>{d.trips}</Td><Td>{d.status}</Td></Row>)}
        </DataTable>
      </Panel>
      {add && (
        <Modal title={add === "van" ? "Add a van" : add === "driver" ? "Add a driver" : "Add a dispatcher login"} onClose={() => setAdd("")}
          footer={<><Btn kind="outline" onClick={() => setAdd("")}>Cancel</Btn><Btn onClick={() => { setAdd(""); show("Saved") }}>Save</Btn></>}>
          <div className="flex flex-col gap-3">
            {add === "van" && <><Field label="Plate"><input className={inputCls} /></Field><Field label="Type"><select className={inputCls}><option>Van</option><option>Light Commercial</option><option>Refrigerated van</option></select></Field><UploadBox label="Vehicle papers" /></>}
            {add === "driver" && <><Field label="Full name"><input className={inputCls} /></Field><Field label="Mobile number"><input className={inputCls} /></Field><Field label="App language"><select className={inputCls}><option>Spanish</option><option>English</option><option>Romanian</option></select></Field></>}
            {add === "user" && <><Field label="Full name"><input className={inputCls} /></Field><Field label="Email"><input className={inputCls} /></Field><Text className="text-xs text-muted">Dispatchers see jobs, vans, drivers and Transport Rooms — not payments.</Text></>}
          </div>
        </Modal>
      )}
      {toast}
    </PortalPage>
  )
}

/* ---------------- Payments ---------------- */
export function CarrierPayments() {
  type P = { id: string; delivery: string; customer: string; amount: string; proof: boolean; invoice: boolean; status: string; date: string; reason?: string }
  const [rows, setRows] = useState<P[]>([
    ...(payouts.filter((p) => p.carrier === me.company) as P[]),
    { id: "x", delivery: "EX-24081", customer: "Iberia Pharma Labs", amount: "€1,190", proof: false, invoice: false, status: "Pending", date: "In progress" },
    { id: "h1", delivery: "EX-24030", customer: "Valencia Fresh Foods", amount: "€980", proof: false, invoice: true, status: "On Hold", date: "Since 28 Nov", reason: "The proof of delivery photo is missing the receiver's signature." },
  ])
  const [open, setOpen] = useState<P | null>(null)
  const [reply, setReply] = useState("")
  const [toast, show] = useToast()
  const update = (id: string, patch: Partial<P>) => setRows((all) => all.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  return (
    <PortalPage title="Payments" sub="Only the owner sees this page. Click a line to see its details.">
      <div className="grid grid-cols-3 gap-4">
        {[["To be paid", "€6,240", "Next payout Friday"], ["Paid this month", "€14,880", "23 deliveries"], ["Branding bonus · Nov", "€736.80", "18,420 km · 2 branded vans"]].map(([k, v, s]) => (
          <div key={k} className="rounded-2xl bg-white p-5 preserve-2"><Text className="text-sm font-medium text-muted">{k}</Text><Text className="mt-2 text-3xl font-bold text-heading">{v}</Text><Text className="mt-1 text-xs font-semibold text-muted">{s}</Text></div>
        ))}
      </div>
      <DataTable head={["Delivery", "Customer", "Amount", "Proof", "Your invoice", "Status", ""]}>
        {rows.map((p) => (
          <Row key={p.id} onClick={() => setOpen(p)}>
            <Td className="font-bold text-heading">{p.delivery}</Td><Td>{p.customer}</Td><Td className="font-semibold">{p.amount}</Td>
            <Td>{p.proof ? <CheckCircle2 size={16} className="text-success" /> : "—"}</Td>
            <Td>{p.invoice ? <CheckCircle2 size={16} className="text-success" /> : <span onClick={(e) => e.stopPropagation()}><Btn kind="soft" onClick={() => { update(p.id, { invoice: true, status: p.status === "Pending" ? "Pending" : "Checking" }); show("Invoice uploaded and linked to the delivery") }}>Upload</Btn></span>}</Td>
            <Td><Status value={p.status} /></Td><Td className="text-xs text-muted">{p.date}</Td>
          </Row>
        ))}
      </DataTable>
      {open && (() => {
        const p = rows.find((r) => r.id === open.id) || open
        return (
          <Modal title={`Payment for ${p.delivery}`} sub={`${p.customer} · ${p.amount}`} width={520} onClose={() => { setOpen(null); setReply("") }}
            footer={p.status === "On Hold"
              ? <><Btn kind="outline" onClick={() => { setOpen(null); setReply("") }}>Close</Btn><Btn disabled={!reply.trim()} onClick={() => { update(p.id, { status: "Checking", date: "Reply sent today" }); setOpen(null); setReply(""); show("Reply sent to EXTRIA Finance. They will check again.") }}>Send Reply</Btn></>
              : <Btn kind="outline" onClick={() => setOpen(null)}>Close</Btn>}>
            <div className="flex flex-col gap-3">
              <KV cols={2} items={[["Status", <Status value={p.status} />], ["Date", p.date], ["Proof of delivery", p.proof ? "Received" : "Missing"], ["Your invoice", p.invoice ? "Received" : "Not uploaded yet"]]} />
              {p.status === "On Hold" && (
                <>
                  <div className="rounded-xl bg-danger-bg px-4 py-3 text-sm text-danger"><b>Why it is on hold:</b> {p.reason}</div>
                  <Field label="Your reply to Finance"><textarea value={reply} onChange={(e) => setReply(e.target.value)} placeholder="For example: the driver has added the signed delivery note." className="h-24 w-full rounded-lg border border-border p-3 text-sm outline-none focus:border-brand" /></Field>
                </>
              )}
              {p.status === "Pending" && <Text className="text-sm text-muted">The delivery is still running. Upload your invoice after delivery to get paid.</Text>}
              {p.status === "Paid" && <Text className="text-sm text-success">The money was sent by the payment provider.</Text>}
            </div>
          </Modal>
        )
      })()}
      {toast}
    </PortalPage>
  )
}

/* ---------------- Report card ---------------- */
export function CarrierReport() {
  return (
    <PortalPage title="Your report card" sub="Only you and EXTRIA see this. A higher score means more job offers.">
      <div className="grid grid-cols-3 gap-5">
        <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-6 preserve-2">
          <div className="flex h-36 w-36 items-center justify-center rounded-full" style={{ background: `conic-gradient(var(--color-brand) ${me.score * 3.6}deg, var(--color-neutral-bg) 0)` }}>
            <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white"><Text className="text-4xl font-extrabold text-heading">{me.score}</Text><Text className="text-xs text-muted">out of 100</Text></div>
          </div>
          <Text className="mt-4 text-sm font-semibold text-success">+2 since last month</Text>
        </div>
        <Panel title="What makes your score" className="col-span-2">
          <div className="flex flex-col gap-4">
            {[["On-time deliveries", me.onTime, `${me.onTime}%`], ["Accepts job offers", me.accept, `${me.accept}%`], ["Few problems", 90, `${me.problems} per 100`], ["Driver ratings", me.rating * 20, `★ ${me.rating}`], ["Documents up to date", 80, "1 van's papers expire soon"]].map(([k, v, t]) => (
              <div key={k as string}><div className="mb-1.5 flex justify-between text-sm"><span className="font-semibold text-heading">{k}</span><span className="text-muted">{t}</span></div><Bar value={v as number} color={(v as number) > 85 ? "var(--color-brand)" : "var(--color-warning)"} /></div>
            ))}
          </div>
        </Panel>
      </div>
      <AIBox title="How to improve">Renew the papers for van 1209 GTR before 15 Dec, and reply to offers within 30 minutes — fast replies count for 15% of your score.</AIBox>
    </PortalPage>
  )
}

/* ---------------- Account & documents ---------------- */
export function CarrierAccount() {
  return (
    <PortalPage title="Account & documents" sub="We remind you 30 and 7 days before any document expires.">
      <div className="grid grid-cols-2 gap-5">
        <Panel title="Company">
          <KV cols={2} items={[["Company", me.company], ["Status", <span className="inline-flex items-center gap-1 font-bold text-success"><BadgeCheck size={14} /> Verified</span>], ["Base", me.location], ["Service area", me.area.join(", ")], ["Owner", me.owner], ["Programme", "Branding Partner"]]} />
        </Panel>
        <Panel title="Documents">
          {[["Company registration", "Checked 11 Sep 2026", "Passed"], ["Transport licence", `Expires ${me.licenceExpiry}`, "Valid"], ["Goods-in-transit insurance", `Expires ${me.insuranceExpiry}`, "Valid"], ["Van 1209 GTR papers", "Expires 15 Dec 2026", "Expiring Soon"]].map(([n, s, st]) => (
            <div key={n} className="flex items-center justify-between border-b border-neutral-bg py-3 last:border-0"><TwoLine top={n} bottom={s} /><Status value={st} /></div>
          ))}
        </Panel>
      </div>
    </PortalPage>
  )
}

/* ---------------- One van or driver (full page) ---------------- */
export function CarrierFleetItem() {
  const { kind, id } = useParams()
  const go = useNavigate()
  const [toast, show] = useToast()
  const van = kind === "van" ? me.vans.find((v) => slug(v.plate) === id) : undefined
  const driver = kind === "driver" ? me.drivers.find((d) => slug(d.name) === id) : undefined
  const trips = deliveries.filter((x) => (van && x.van === van.plate) || (driver && x.driver === driver.name))
  if (!van && !driver) return <PortalPage title="Not found"><Btn onClick={() => go("/portal/carrier/fleet")}>Back to Vans & Drivers</Btn></PortalPage>
  return (
    <PortalPage
      title={van ? van.plate : driver!.name}
      sub={van ? `${van.type} · ${van.capacity}` : `${driver!.phone} · App in ${driver!.language}`}
      right={<Btn kind="outline" onClick={() => go("/portal/carrier/fleet")}>← Vans & Drivers</Btn>}
    >
      <div className="grid grid-cols-3 gap-5">
        <Panel title="Details" className="col-span-2">
          {van ? (
            <KV items={[["Type", van.type], ["Capacity", van.capacity], ["Papers", <Status value={van.papers} />], ["Branding", van.branded ? "EXTRIA branded · earns €0.04 / km" : "Not branded"], ["Now", van.status]]} />
          ) : (
            <KV items={[["Mobile", driver!.phone], ["App language", driver!.language], ["Licence", driver!.licence], ["Customer rating", `★ ${driver!.rating.toFixed(1)}`], ["Trips", driver!.trips], ["Now", driver!.status]]} />
          )}
        </Panel>
        <Panel title="Actions">
          <div className="flex flex-col gap-2">
            {van ? (
              <>
                <Btn kind="outline" onClick={() => show("Papers uploaded. The AI is reading the expiry date.")}>Upload New Papers</Btn>
                <Btn kind="outline" onClick={() => show("Van marked as not available today")}>Mark Not Available Today</Btn>
              </>
            ) : (
              <>
                <Btn kind="outline" onClick={() => show(`App invite sent again to ${driver!.phone}`)}>Resend App Invite</Btn>
                <Btn kind="outline" onClick={() => show(`Calling ${driver!.name}…`)}>Call Driver</Btn>
              </>
            )}
          </div>
        </Panel>
      </div>
      <Panel title="Trips">
        {trips.length === 0 ? (
          <Text className="py-4 text-sm text-muted">No trips in the sample data yet.</Text>
        ) : (
          <DataTable head={["Delivery", "Route", "Status"]}>
            {trips.map((t) => (
              <Row key={t.id} onClick={() => go("/portal/carrier")}>
                <Td className="font-bold text-heading">{t.ref}</Td><Td>{t.from} → {t.to}</Td><Td><Status value={t.status} /></Td>
              </Row>
            ))}
          </DataTable>
        )}
      </Panel>
      {toast}
    </PortalPage>
  )
}
