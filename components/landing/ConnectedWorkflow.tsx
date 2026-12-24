"use client";

import { ArrowRight, CalendarDays, Check, ChevronDown, CircleUserRound, FileText, Globe2, Mail, MessageSquareText, Play, SlidersHorizontal, Users } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./ConnectedWorkflow.module.css";

const flows = {
  booking: {
    label: "Bookings", action: "Simulate a booking", description: "See what happens when a customer books online.",
    sourceLabel: "Your website", sourceTitle: "Book an appointment", SourceIcon: CalendarDays,
    choices: ["Tuesday, 10:00", "Wednesday, 14:00", "Friday, 11:30"], choiceLabel: "Appointment time", submit: "Confirm booking",
    adminTitle: "Bookings", AdminIcon: CalendarDays, recordLabel: "New booking", recordName: "Alex Morgan", success: "Confirmed", pending: "Awaiting booking",
    receipt: "Booking processed successfully",
    outputs: [
      { name: "Calendar", result: "Slot reserved", Icon: CalendarDays },
      { name: "Email", result: "Confirmation sent", Icon: Mail },
      { name: "Customer record", result: "Details stored", Icon: CircleUserRound },
    ],
  },
  enquiry: {
    label: "Enquiries", action: "Simulate an enquiry", description: "See where a new customer enquiry goes.",
    sourceLabel: "Your website", sourceTitle: "Request a quote", SourceIcon: MessageSquareText,
    choices: ["New website", "Online bookings", "Custom system"], choiceLabel: "Enquiry topic", submit: "Send enquiry",
    adminTitle: "Enquiries", AdminIcon: MessageSquareText, recordLabel: "New enquiry", recordName: "Alex Morgan", success: "Received", pending: "Awaiting enquiry",
    receipt: "Enquiry processed successfully",
    outputs: [
      { name: "Customer record", result: "Details stored", Icon: CircleUserRound },
      { name: "Email", result: "Reply sent", Icon: Mail },
      { name: "Your team", result: "Team notified", Icon: Users },
    ],
  },
  content: {
    label: "Content updates", action: "Simulate an update", description: "Make a change once and see it go live.",
    sourceLabel: "Your admin panel", sourceTitle: "Edit a service", SourceIcon: FileText,
    choices: ["New consultation", "Updated opening hours", "New service price"], choiceLabel: "Example content update", submit: "Publish update",
    adminTitle: "Content", AdminIcon: FileText, recordLabel: "Content update", recordName: "Service page", success: "Published", pending: "Awaiting update",
    receipt: "Content published successfully",
    outputs: [
      { name: "Public website", result: "Page updated", Icon: Globe2 },
      { name: "Content library", result: "Change saved", Icon: FileText },
      { name: "Your team", result: "Team notified", Icon: Users },
    ],
  },
} as const;

type Flow = keyof typeof flows;
const orderedFlows: Flow[] = ["booking", "enquiry", "content"];

function Wire({ d, enabled = true, complete = false, delay = 0 }: { d: string; enabled?: boolean; complete?: boolean; delay?: number }) {
  return <g data-enabled={enabled} data-complete={complete}>
    <path className={styles.trace} d={d} vectorEffect="non-scaling-stroke" />
    {enabled && <path className={styles.signal} d={d} pathLength={100} vectorEffect="non-scaling-stroke" style={{ animationDelay: `-${delay}s` }} />}
  </g>;
}

export function ConnectedWorkflow() {
  const [flow, setFlow] = useState<Flow>("booking");
  const [choice, setChoice] = useState(0);
  const [enabled, setEnabled] = useState([true, true, true]);
  const [stage, setStage] = useState(0);
  const [visible, setVisible] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const title = useId();
  const selectId = useId();
  const current = flows[flow];
  const { SourceIcon, AdminIcon } = current;
  const busy = stage > 0 && stage < 5;
  const received = stage >= 2;
  const complete = stage === 5;
  const activeCount = enabled.filter(Boolean).length;

  function cancel() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    if (!sectionRef.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  function selectFlow(next: Flow) {
    if (next === flow) return;
    cancel();
    setFlow(next);
    setChoice(0);
    setEnabled([true, true, true]);
    setStage(0);
  }

  function toggleOutput(index: number) {
    cancel();
    setStage(0);
    setEnabled(old => old.map((value, i) => i === index ? !value : value));
  }

  function run() {
    if (!activeCount || busy) return;
    cancel();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage(5);
      return;
    }
    setStage(1);
    [2, 3, 4, 5].forEach((next, i) => {
      timers.current.push(setTimeout(() => setStage(next), [550, 1000, 1350, 1700][i]));
    });
  }

  const status = complete
    ? activeCount === 3 ? current.receipt : `Example complete · ${activeCount} connected action${activeCount === 1 ? "" : "s"}`
    : busy ? (received ? "Updating your connected tools…" : "Sending to your management system…")
    : activeCount ? "Ready to run an example" : "Connect a tool to run the example";

  return (
    <section ref={sectionRef} id="integrations" className={styles.section} aria-labelledby={title} data-visible={visible} data-stage={stage}>
      <div className={styles.inner}>
        <header className={styles.heading}>
          <div>
            <p className={styles.kicker}>Integrations &amp; automation</p>
            <h2 id={title}>Everything works together.</h2>
          </div>
          <p className={styles.intro}>Your website, management system and everyday tools. Connected around the way your business works.</p>
        </header>

        <div className={styles.board}>
          <aside className={styles.controls}>
            <h3>Choose a workflow</h3>
            <div className={styles.tabs} role="group" aria-label="Choose a workflow">
              {orderedFlows.map(key => <button key={key} type="button" aria-pressed={flow === key} onClick={() => selectFlow(key)}>
                <span>{flows[key].label}</span>
                <span className={styles.tabArrow} aria-hidden="true"><ArrowRight /></span>
              </button>)}
            </div>
            <p>{current.description}</p>
            <button type="button" className={styles.run} onClick={run} disabled={busy || !activeCount}>
              <Play fill="currentColor" aria-hidden="true" />
              <span>{busy ? "Running example…" : current.action}</span>
            </button>
          </aside>

          <div className={styles.diagram} aria-label={`${current.label} example workflow`}>
            <div className={styles.network}>
              <h3 className={styles.sourceLabel}>{current.sourceLabel}</h3>
              <h3 className={styles.adminLabel}>Your management system</h3>
              <h3 className={styles.toolsLabel}>Connected tools</h3>

              <div className={styles.source} key={`${flow}-source`}>
                <div className={styles.sourceHeading}><SourceIcon aria-hidden="true" /><strong>{current.sourceTitle}</strong></div>
                <div className={styles.selectWrap}>
                  <label className={styles.srOnly} htmlFor={selectId}>{current.choiceLabel}</label>
                  <select id={selectId} value={choice} disabled={busy} onChange={event => { cancel(); setChoice(Number(event.target.value)); setStage(0); }}>
                    {current.choices.map((value, i) => <option key={value} value={i}>{value}</option>)}
                  </select>
                  <ChevronDown aria-hidden="true" />
                </div>
                <button type="button" className={styles.sourceAction} onClick={run} disabled={busy || !activeCount}>{current.submit}</button>
              </div>

              <div className={styles.sourceWire} aria-hidden="true">
                <svg className={styles.horizontalWire} viewBox="0 0 100 300" preserveAspectRatio="none"><Wire d="M0 150 H100" complete={received} /></svg>
                <svg className={styles.verticalWire} viewBox="0 0 100 100" preserveAspectRatio="none"><Wire d="M50 0 V100" complete={received}/></svg>
              </div>

              <div className={styles.admin} key={`${flow}-admin`} data-received={received}>
                <div className={styles.adminHeading}>
                  <AdminIcon aria-hidden="true"/><strong>{current.adminTitle}</strong><SlidersHorizontal className={styles.adminFilter} aria-hidden="true" />
                </div>
                <div className={styles.record}>
                  <span className={styles.recordLabel}>{current.recordLabel}</span>
                  <strong className={styles.recordName}>{received ? current.recordName : "Ready for input"}</strong>
                  <span className={styles.recordDetail}>{received ? current.choices[choice] : "Example record"}</span>
                  <span className={styles.recordStatus} data-received={received}>{received ? current.success : current.pending}</span>
                </div>
              </div>

              <div className={styles.branchWire} aria-hidden="true">
                <svg className={styles.horizontalWire} viewBox="0 0 100 300" preserveAspectRatio="none">
                  <Wire d="M0 150 H43" enabled={activeCount > 0} complete={received} />
                  {["M43 150 V64 Q43 50 60 50 H100", "M43 150 H100", "M43 150 V236 Q43 250 60 250 H100"].map((d, i) => <Wire key={d} d={d} enabled={enabled[i]} complete={enabled[i] && stage >= i + 3} delay={i * 0.65} />)}
                </svg>
                <svg className={styles.verticalWire} viewBox="0 0 100 100" preserveAspectRatio="none"><Wire d="M50 0 V100" enabled={activeCount > 0} complete={received}/></svg>
              </div>

              <div className={styles.outputs}>
                {current.outputs.map(({ name, result, Icon }, i) => {
                  const done = enabled[i] && stage >= i + 3;
                  return <div className={styles.outputSlot} key={name}>
                    <button type="button" className={styles.output} aria-pressed={enabled[i]} aria-label={`${name}: ${enabled[i] ? "connected" : "not connected"}`} title={`${enabled[i] ? "Disconnect" : "Connect"} ${name}`} data-enabled={enabled[i]} data-done={done} onClick={() => toggleOutput(i)}>
                      <span className={styles.outputPort} aria-hidden="true"/>
                      <span className={styles.outputIcon}><Icon aria-hidden="true"/></span>
                      <span className={styles.outputCopy}><strong>{name}</strong><small>{done ? result : enabled[i] ? "Connected" : "Disconnected"}</small></span>
                      {done && <Check className={styles.outputCheck} aria-hidden="true" />}
                    </button>
                  </div>;
                })}
              </div>
            </div>
            <p className={styles.status} role="status" data-complete={complete}>
              <span className={styles.statusIcon} aria-hidden="true">{complete ? <Check /> : <span />}</span>{status}
            </p>
          </div>
        </div>
        <p className={styles.note}>Choose which tools to connect, then run the example. All actions are simulated.</p>
      </div>
    </section>
  );
}
