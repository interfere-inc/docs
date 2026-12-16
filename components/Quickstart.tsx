import type { ReactNode } from "react";

/*
 * Mintlify renders each exported component on its own, so module-level helpers
 * are not in scope at runtime. Keep every export self-contained: define data and
 * helpers inside the function, and draw icons with the `.if-icon` and
 * `.if-status-icon` mask classes in style.css.
 */

export type StatusName =
  | "investigating"
  | "needs-attention"
  | "active"
  | "ready-to-fix"
  | "in-recovery"
  | "resolved"
  | "incorrect";

export function Status({ status, children }: { status: StatusName; children?: ReactNode }) {
  const labels: Record<StatusName, string> = {
    investigating: "Investigating",
    "needs-attention": "Needs Attention",
    active: "Active",
    "ready-to-fix": "Ready to fix",
    "in-recovery": "In Recovery",
    resolved: "Resolved",
    incorrect: "Incorrect",
  };
  return (
    <span className="if-status-chip">
      <span className={`if-status-icon if-status--${status}`} aria-hidden="true" />
      <span>{children ?? labels[status]}</span>
    </span>
  );
}

export function Keys({ keys }: { keys: string }) {
  return (
    <span className="if-keys">
      {keys.split(" ").map((key, index) => (
        <kbd key={`${key}-${index}`} className={key.length > 2 ? "if-kbd if-kbd--fit" : "if-kbd"}>
          {key}
        </kbd>
      ))}
    </span>
  );
}

type Shortcut = { keys: string; title: string; detail?: string };

export function ShortcutGrid({ items }: { items: Shortcut[] }) {
  return (
    <div className="if-shortcut-grid not-prose">
      {items.map((item) => (
        <div key={item.title} className="if-shortcut">
          <span className="if-keys">
            {item.keys.split(" ").map((key, index) => (
              <kbd
                key={`${key}-${index}`}
                className={key.length > 2 ? "if-kbd if-kbd--fit" : "if-kbd"}
              >
                {key}
              </kbd>
            ))}
          </span>
          <span className="if-shortcut__title">{item.title}</span>
          {item.detail ? <span className="if-shortcut__detail">{item.detail}</span> : null}
        </div>
      ))}
    </div>
  );
}

export function InboxMenus({ caption }: { caption?: string }) {
  const filters = [
    "Priority",
    "Impacted users",
    "Occurrences",
    "Category",
    "Assignee",
    "Service",
    "Environment",
    "Detected date",
  ];
  const properties = [
    { label: "Assignee", on: true },
    { label: "Priority", on: true },
    { label: "Impacted users", on: true },
    { label: "Tiers affected", on: true },
    { label: "Impacted companies", on: false },
  ];
  return (
    <figure className="if-stage if-stage--app not-prose">
      <div
        className="if-menus"
        role="img"
        aria-label="The Inbox toolbar with the filter menu open on the left, and the display options open on the right showing Display properties."
      >
        <div className="if-bar if-bar--float">
          <span className="if-bar__tools">
            <span className="if-iconbtn">
              <span className="if-icon if-icon--bug" />
            </span>
            <span className="if-iconbtn is-on">
              <span className="if-icon if-icon--filter" />
            </span>
            <span className="if-iconbtn is-on">
              <span className="if-icon if-icon--adjust" />
            </span>
            <span className="if-seg">
              <span className="is-on">Board</span>
              <span>List</span>
            </span>
          </span>
        </div>
        <div className="if-menus__row">
          <div className="if-pop">
            {filters.map((label, index) => (
              <div key={label} className={`if-pop__item${index === 0 ? " is-hover" : ""}`}>
                <span>{label}</span>
                <span className="if-icon if-icon--right if-pop__chev" />
              </div>
            ))}
            <div className="if-pop__sep" />
            <div className="if-pop__item is-muted">
              <span>Clear all filters</span>
              <span className="if-keys">
                <kbd className="if-kbd">⌥</kbd>
                <kbd className="if-kbd">⇧</kbd>
                <kbd className="if-kbd">F</kbd>
              </span>
            </div>
          </div>
          <div className="if-menus__stack">
            <div className="if-pop">
              <div className="if-pop__item">
                <span>Sort by</span>
                <span className="if-icon if-icon--right if-pop__chev" />
              </div>
              <div className="if-pop__item">
                <span>Display columns</span>
                <span className="if-pop__end">
                  <span className="if-count">6</span>
                  <span className="if-icon if-icon--right if-pop__chev" />
                </span>
              </div>
              <div className="if-pop__item is-hover">
                <span>Display properties</span>
                <span className="if-pop__end">
                  <span className="if-count">4</span>
                  <span className="if-icon if-icon--right if-pop__chev" />
                </span>
              </div>
            </div>
            <div className="if-pop if-pop--sub">
              {properties.map((property) => (
                <div key={property.label} className="if-pop__item">
                  <span className="if-pop__check">
                    <span className={`if-check${property.on ? " is-on" : ""}`} />
                    {property.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {caption ? <figcaption className="if-caption">{caption}</figcaption> : null}
    </figure>
  );
}

type FlowNode = {
  label: string;
  detail?: string;
  tone?: "brand" | "default";
  status?: StatusName;
};

export function Flow({
  nodes,
  caption,
  returnLabel,
  layout,
}: {
  nodes: FlowNode[];
  caption?: string;
  returnLabel?: string;
  layout?: "rows";
}) {
  return (
    <figure className="if-stage not-prose">
      <ol className={`if-flow${layout === "rows" ? " if-flow--rows" : ""}`}>
        {nodes.map((node) => (
          <li
            key={node.label}
            className={`if-flow__node${node.tone === "brand" ? " if-flow__node--brand" : ""}`}
          >
            {node.status ? (
              <span className="if-flow__icon">
                <span
                  className={`if-status-icon if-status-icon--lg if-status--${node.status}`}
                  aria-hidden="true"
                />
              </span>
            ) : null}
            <span className="if-flow__text">
              <span className="if-flow__label">{node.label}</span>
              {node.detail ? <span className="if-flow__detail">{node.detail}</span> : null}
            </span>
          </li>
        ))}
      </ol>
      {returnLabel ? (
        <div className="if-flow__return">
          <span className="if-flow__return-line" aria-hidden="true" />
          <span className="if-flow__return-label">{returnLabel}</span>
        </div>
      ) : null}
      {caption ? <figcaption className="if-caption">{caption}</figcaption> : null}
    </figure>
  );
}

export function TraceView({ caption }: { caption?: string }) {
  const spans = [
    {
      name: "POST /invitations/[token]",
      depth: 0,
      count: 5,
      start: 0,
      width: 100,
      ms: "",
      kind: "root",
    },
    {
      name: "middleware POST",
      depth: 1,
      count: 0,
      start: 6,
      width: 2,
      ms: "2.81ms",
      kind: "plain",
    },
    {
      name: "getTeamBySlug",
      depth: 1,
      count: 2,
      start: 14,
      width: 30,
      ms: "38.40ms",
      kind: "error",
    },
    {
      name: "db.query teams",
      depth: 2,
      count: 0,
      start: 18,
      width: 16,
      ms: "19.02ms",
      kind: "error",
    },
    {
      name: "start response",
      depth: 1,
      count: 0,
      start: 46,
      width: 1,
      ms: "0.05ms",
      kind: "plain",
    },
  ];
  const fields: [string, string][] = [
    ["op", "getTeamBySlug"],
    ["Kind", "server"],
    ["Service", "web"],
    ["Route", "/invitations/[token]"],
    ["HTTP status", "500"],
  ];
  return (
    <figure className="if-stage if-stage--app not-prose">
      <div
        className="if-win"
        role="img"
        aria-label="A trace waterfall for POST /invitations/[token]. Two failing spans are striped red. The side panel shows the selected span, getTeamBySlug, with its duration, service, route and HTTP status 500."
      >
        <div className="if-bar">
          <span className="if-icon if-icon--sidebar if-bar__side" />
          <span className="if-bar__crumb">Inbox</span>
          <span className="if-icon if-icon--right if-bar__sep" />
          <span className="if-bar__crumb">Team invite link…</span>
          <span className="if-icon if-icon--right if-bar__sep" />
          <span className="if-bar__crumb is-current">Trace · TeamNotFound</span>
          <span className="if-bar__tools">
            <span className="if-search">
              <span className="if-icon if-icon--search" />
              Search<kbd className="if-kbd">F</kbd>
            </span>
            <span className="if-iconbtn">
              <span className="if-icon if-icon--up" />
            </span>
            <span className="if-iconbtn">
              <span className="if-icon if-icon--down" />
            </span>
          </span>
        </div>
        <div className="if-trace">
          <div className="if-trace__left">
            <div className="if-trace__axis">
              <span>Trace details</span>
              <span className="if-trace__ticks">
                <span>0ms</span>
                <span>40ms</span>
                <span>80ms</span>
                <span>120ms</span>
              </span>
            </div>
            {spans.map((span) => (
              <div
                key={span.name}
                className={`if-trace__row${span.kind === "error" && span.depth === 1 ? " is-selected" : ""}`}
              >
                <span className="if-trace__name" style={{ paddingLeft: `${span.depth * 14}px` }}>
                  {span.count ? (
                    <span className="if-count">{span.count}</span>
                  ) : (
                    <span className="if-trace__dot" />
                  )}
                  <span className="if-trace__glyph">
                    <span className="if-icon if-icon--server" />
                  </span>
                  <code>{span.name}</code>
                </span>
                <span className="if-trace__track">
                  <span
                    className={`if-trace__bar is-${span.kind}`}
                    style={{ left: `${span.start}%`, width: `${span.width}%` }}
                  />
                  {span.ms ? (
                    <span
                      className="if-trace__ms"
                      style={{
                        left: `calc(${span.start + span.width}% + 4px)`,
                      }}
                    >
                      {span.ms}
                    </span>
                  ) : null}
                </span>
              </div>
            ))}
          </div>
          <div className="if-trace__panel">
            <span className="if-trace__glyph if-trace__glyph--lg">
              <span className="if-icon if-icon--server" />
            </span>
            <span className="if-trace__title">getTeamBySlug</span>
            <span className="if-trace__dur">38.40ms</span>
            <div className="if-underline">
              <span className="is-on">Summary</span>
              <span>Attributes</span>
              <span>Stack trace</span>
            </div>
            {fields.map(([label, value]) => (
              <div key={label} className="if-kv">
                <span>{label}</span>
                <span>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {caption ? <figcaption className="if-caption">{caption}</figcaption> : null}
    </figure>
  );
}

export function ReplayView({ caption }: { caption?: string }) {
  const events = [
    {
      time: "00:00:02",
      icon: "eye",
      tone: "gray",
      text: "Visited /invite/k7Qm2…",
      tag: "",
    },
    {
      time: "00:00:21",
      icon: "click",
      tone: "cyan",
      text: 'Clicked on "Join team"',
      tag: "",
      on: true,
    },
    {
      time: "00:00:21",
      icon: "wifi",
      tone: "blue",
      text: "Network request 500 POST /invitations/…",
      tag: "",
    },
    {
      time: "00:00:21",
      icon: "warning",
      tone: "red",
      text: "TeamNotFound",
      tag: "#187",
    },
    {
      time: "00:00:28",
      icon: "click",
      tone: "cyan",
      text: 'Clicked on "Join team"',
      tag: "",
    },
  ];
  return (
    <figure className="if-stage if-stage--app not-prose">
      <div
        className="if-win"
        role="img"
        aria-label="A session replay. The recording shows a user clicking Join team. The event list beside it shows the click, a network request that returned 500, and a TeamNotFound error linked to problem 187."
      >
        <div className="if-bar">
          <span className="if-icon if-icon--sidebar if-bar__side" />
          <span className="if-bar__crumb">Users</span>
          <span className="if-icon if-icon--right if-bar__sep" />
          <span className="if-bar__crumb">Dana Ortiz</span>
          <span className="if-icon if-icon--right if-bar__sep" />
          <span className="if-bar__crumb is-current">Session Dec 13, 5:59 PM</span>
        </div>
        <div className="if-replay">
          <div className="if-replay__player">
            <span className="if-replay__url">app.example.com/invite/k7Qm2…</span>
            <div className="if-replay__frame">
              <div className="if-replay__nav">
                <b>Your app</b>
                <span />
                <span />
                <span />
              </div>
              <div className="if-replay__card">
                <b>Join the design team</b>
                <span>dana@example.com was invited as an editor.</span>
                <span className="if-replay__btn">
                  Joining…
                  <span className="if-replay__cursor" />
                </span>
              </div>
            </div>
            <div className="if-replay__scrub">
              <span className="if-replay__done" />
              <span className="if-replay__knob" />
              <span className="if-replay__mark" style={{ left: "84%" }} />
            </div>
            <div className="if-replay__controls">
              <span className="if-replay__time">
                <b>00:00:21</b> / 00:00:33
              </span>
              <span className="if-replay__buttons">
                <span className="if-icon if-icon--back10" />
                <span className="if-replay__play">
                  <span className="if-icon if-icon--play" />
                </span>
                <span className="if-icon if-icon--fwd10" />
              </span>
              <span className="if-replay__right">
                <span className="if-icon if-icon--dots" />
                <span className="if-icon if-icon--fullscreen" />
              </span>
            </div>
          </div>
          <div className="if-replay__side">
            <span className="if-replay__title">
              Session <code>8c63a0f…</code>
            </span>
            <span className="if-replay__date">December 13, 2026 at 5:59 PM</span>
            <div className="if-replay__stats">
              <span>
                <small>Duration</small>33 sec
              </span>
              <span>
                <small>Problems</small>1
              </span>
            </div>
            <div className="if-replay__search">
              <span className="if-search if-search--grow">
                <span className="if-icon if-icon--search" />
                Search events…
              </span>
              <span className="if-btn">Filter</span>
            </div>
            {events.map((event) => (
              <div
                key={`${event.time}-${event.text}`}
                className={`if-ev${event.on ? " is-on" : ""}`}
              >
                <span className={`if-ev__icon if-ev__icon--${event.tone}`}>
                  <span className={`if-icon if-icon--${event.icon}`} />
                </span>
                <span className="if-ev__time">{event.time}</span>
                <span className="if-ev__text">{event.text}</span>
                {event.tag ? (
                  <span className="if-ev__tag">
                    <span className="if-icon if-icon--bug" />
                    {event.tag}
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
      {caption ? <figcaption className="if-caption">{caption}</figcaption> : null}
    </figure>
  );
}

export function ListView({ caption }: { caption?: string }) {
  type Row = {
    id: string;
    title: string;
    category: string;
    priority: "high" | "medium" | "low";
    users: number;
    tiers: [string, string, string, number][];
  };
  const groups: { status: StatusName; label: string; rows: Row[] }[] = [
    {
      status: "active",
      label: "Active",
      rows: [
        {
          id: "PRB-198",
          title: "Checkout rejects postcodes",
          category: "blue",
          priority: "high",
          users: 312,
          tiers: [
            ["Enterprise", "AC", "violet", 3],
            ["Growth", "BT", "teal", 5],
          ],
        },
        {
          id: "PRB-201",
          title: "Avatar preview is blank",
          category: "blue",
          priority: "low",
          users: 14,
          tiers: [["Starter", "KO", "navy", 2]],
        },
      ],
    },
    {
      status: "ready-to-fix",
      label: "Ready to fix",
      rows: [
        {
          id: "PRB-187",
          title: "Team invite link returns 500",
          category: "pink",
          priority: "high",
          users: 141,
          tiers: [
            ["Enterprise", "AC", "violet", 2],
            ["Starter", "KO", "navy", 6],
          ],
        },
        {
          id: "PRB-190",
          title: "Search fails on spaces",
          category: "red",
          priority: "medium",
          users: 41,
          tiers: [["Growth", "BT", "teal", 2]],
        },
      ],
    },
    {
      status: "in-recovery",
      label: "In Recovery",
      rows: [
        {
          id: "PRB-176",
          title: "Sign-in session expires",
          category: "cyan",
          priority: "high",
          users: 88,
          tiers: [["Enterprise", "AC", "violet", 1]],
        },
      ],
    },
  ];
  return (
    <figure className="if-stage if-stage--app not-prose">
      <div
        className="if-win"
        role="img"
        aria-label="The Inbox in list view, grouped into Active, Ready to fix and In Recovery. Each row shows a problem ID, category, priority, title, affected users and customer tiers."
      >
        <div className="if-bar">
          <span className="if-icon if-icon--sidebar if-bar__side" />
          <span className="if-bar__crumb is-current">Inbox</span>
          <span className="if-bar__tools">
            <span className="if-iconbtn">
              <span className="if-icon if-icon--bug" />
            </span>
            <span className="if-iconbtn">
              <span className="if-icon if-icon--filter" />
            </span>
            <span className="if-iconbtn">
              <span className="if-icon if-icon--adjust" />
            </span>
            <span className="if-seg">
              <span>Board</span>
              <span className="is-on">List</span>
            </span>
          </span>
        </div>
        {groups.map((group) => (
          <div key={group.label}>
            <div
              className={`if-lgroup${group.status === "ready-to-fix" ? " if-lgroup--brand" : ""}`}
            >
              <span className="if-icon if-icon--down" />
              <span className={`if-status-icon if-status--${group.status}`} aria-hidden="true" />
              <span className="if-col__label">{group.label}</span>
              <span className="if-count">{group.rows.length}</span>
            </div>
            {group.rows.map((row) => (
              <div key={row.id} className="if-lrow">
                <span className="if-card__id">{row.id}</span>
                <span className={`if-cat if-cat--${row.category}`}>
                  <span className="if-icon if-icon--bug" />
                </span>
                <span className={`if-icon if-icon--priority-${row.priority} if-lrow__prio`} />
                <span className="if-lrow__title">{row.title}</span>
                <span className="if-pill">
                  <span className="if-icon if-icon--users" />
                  {row.users}
                </span>
                {row.tiers.map(([name, logo, tone, count]) => (
                  <span key={name} className="if-pill if-lrow__tier">
                    <span className={`if-logo if-logo--${tone}`}>{logo}</span>
                    {name}
                    <span className="if-pill__n">{count}</span>
                  </span>
                ))}
                <span className="if-icon if-icon--user if-card__who" />
              </div>
            ))}
          </div>
        ))}
      </div>
      {caption ? <figcaption className="if-caption">{caption}</figcaption> : null}
    </figure>
  );
}

export function AgentChat({ caption }: { caption?: string }) {
  const rows = [
    {
      id: "PRB-198",
      title: "Checkout rejects postcodes",
      detail: "312 users · Active · unassigned",
    },
    {
      id: "PRB-187",
      title: "Team invite link returns 500",
      detail: "141 users · Ready to fix",
    },
    {
      id: "PRB-176",
      title: "Sign-in session expires",
      detail: "88 users · In Recovery",
    },
  ];
  return (
    <figure className="if-stage if-stage--app not-prose">
      <div
        className="if-win if-term"
        role="img"
        aria-label="A coding agent in a terminal answering: What's urgent in Interfere right now? It calls the Interfere search and execute tools, then lists three high-priority problems and one investigation waiting on the team."
      >
        <div className="if-term__dots">
          <span />
          <span />
          <span />
        </div>
        <div className="if-term__ask">What&apos;s urgent in Interfere right now?</div>
        <div className="if-term__tool">
          <b>interfere - search</b> (MCP) open problems by priority
        </div>
        <div className="if-term__tool">
          <b>interfere - execute</b> (MCP) high-priority problems in production
        </div>
        <div className="if-term__result">4 problems</div>
        <div className="if-term__answer">
          <p>Three high-priority problems and one investigation awaiting input:</p>
          {rows.map((row) => (
            <div key={row.id} className="if-term__item">
              <span className="if-term__link">{row.id}</span>
              <span>{row.title}</span>
              <span className="if-term__meta">{row.detail}</span>
            </div>
          ))}
          <p>
            <span className="if-term__link">PRB-209</span> is waiting on your team: its
            investigation needs source maps for the billing service.
          </p>
        </div>
      </div>
      {caption ? <figcaption className="if-caption">{caption}</figcaption> : null}
    </figure>
  );
}

export function MorningRun({ caption }: { caption?: string }) {
  const rows = [
    {
      id: "PRB-187",
      title: "Team invite link returns 500",
      result: "Draft pull request opened; 1 test added",
      tone: "ok",
    },
    {
      id: "PRB-190",
      title: "Search fails on spaces",
      result: "Draft pull request opened; 2 tests added",
      tone: "ok",
    },
    {
      id: "PRB-198",
      title: "Checkout rejects postcodes",
      result: "Skipped; evidence points to an address-provider outage",
      tone: "skip",
    },
    {
      id: "PRB-176",
      title: "Sign-in session expires",
      result: "Skipped; a pull request is already open",
      tone: "skip",
    },
  ];
  return (
    <figure className="if-stage if-stage--app not-prose">
      <div
        className="if-win if-term"
        role="img"
        aria-label="An example scheduled agent run at 7:00. It reviewed four problems from Interfere, opened draft pull requests with tests for two, skipped one whose evidence points to a vendor outage, and skipped one that already has an open pull request."
      >
        <div className="if-term__dots">
          <span />
          <span />
          <span />
        </div>
        <div className="if-term__ask">Example scheduled run: weekdays at 7:00</div>
        <div className="if-term__tool">
          Find open High priority problems in production with a suggested fix.
        </div>
        <div className="if-term__result">4 problems reviewed</div>
        <div className="if-term__answer">
          {rows.map((row) => (
            <div key={row.id} className="if-term__item">
              <span className="if-term__link">{row.id}</span>
              <span>{row.title}</span>
              <span className={row.tone === "ok" ? "if-term__ok" : "if-term__meta"}>
                {row.result}
              </span>
            </div>
          ))}
          <p>2 draft pull requests are ready for your review. Nothing was merged.</p>
        </div>
      </div>
      {caption ? <figcaption className="if-caption">{caption}</figcaption> : null}
    </figure>
  );
}

type Signal = { label: string; detail: string; tone?: "brand" };
type LoopStage = {
  label: string;
  detail?: string;
  status?: StatusName;
  tone?: "brand";
};

export function SignalLoop({
  signals,
  stages,
  center,
  inputsLabel = "What Interfere sees",
  caption,
}: {
  signals: Signal[];
  stages: LoopStage[];
  center?: string;
  inputsLabel?: string;
  caption?: string;
}) {
  const size = 360;
  const c = size / 2;
  const r = stages.length > 4 ? 124 : 112;
  const n = stages.length;
  const angle = (i: number) => (i / n) * 360;
  const point = (deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return { x: c + r * Math.sin(rad), y: c - r * Math.cos(rad) };
  };

  return (
    <figure className="if-stage not-prose">
      <div className={`if-loop${stages.length > 4 ? " if-loop--compact" : ""}`}>
        <div className="if-loop__signals">
          <span className="if-loop__eyebrow">{inputsLabel}</span>
          <ul>
            {signals.map((s) => (
              <li
                key={s.label}
                className={`if-loop__signal${s.tone === "brand" ? " if-loop__signal--brand" : ""}`}
              >
                <span className="if-flow__label">{s.label}</span>
                <span className="if-flow__detail">{s.detail}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="if-loop__feed" aria-hidden="true">
          <span className="if-loop__feed-line" />
          <span className="if-loop__feed-head" />
        </div>
        <div className="if-loop__ring">
          <svg viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
            <circle cx={c} cy={c} r={r} className="if-loop__circle" />
            {stages.map((_, i) => {
              const deg = angle(i) + 180 / n;
              const p = point(deg);
              return (
                <polygon
                  key={i}
                  points="-5,-4.5 5,0 -5,4.5"
                  className="if-loop__arrow"
                  transform={`translate(${p.x} ${p.y}) rotate(${deg})`}
                />
              );
            })}
          </svg>
          {center ? <span className="if-loop__center">{center}</span> : null}
          <ol>
            {stages.map((stage, i) => {
              const p = point(angle(i));
              return (
                <li
                  key={stage.label}
                  className={`if-flow__node if-loop__stage${stage.tone === "brand" ? " if-flow__node--brand" : ""}`}
                  data-side={p.x > c + 1 ? "right" : p.x < c - 1 ? "left" : undefined}
                  style={{
                    left: `${(p.x / size) * 100}%`,
                    top: `${(p.y / size) * 100}%`,
                  }}
                >
                  {stage.status ? (
                    <span className="if-flow__icon">
                      <span
                        className={`if-status-icon if-status-icon--lg if-status--${stage.status}`}
                        aria-hidden="true"
                      />
                    </span>
                  ) : null}
                  <span className="if-flow__text">
                    <span className="if-flow__label">{stage.label}</span>
                    {stage.detail ? <span className="if-flow__detail">{stage.detail}</span> : null}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      {caption ? <figcaption className="if-caption">{caption}</figcaption> : null}
    </figure>
  );
}
