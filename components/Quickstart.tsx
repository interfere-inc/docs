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

export function LifecycleBoard({ caption }: { caption?: string }) {
  type Tier = { name: string; logo: string; tone: string; count: number };
  type Card = {
    id: string;
    title: string;
    category: string;
    priority?: "high" | "medium" | "low";
    users: number;
    tiers: Tier[];
    assigned?: boolean;
  };
  const enterprise = (count: number): Tier => ({
    name: "Enterprise",
    logo: "AC",
    tone: "violet",
    count,
  });
  const growth = (count: number): Tier => ({
    name: "Growth",
    logo: "BT",
    tone: "teal",
    count,
  });
  const starter = (count: number): Tier => ({
    name: "Starter",
    logo: "KO",
    tone: "navy",
    count,
  });
  const columns: {
    status: Exclude<StatusName, "incorrect">;
    label: string;
    count: number;
    cards: Card[];
  }[] = [
    {
      status: "investigating",
      label: "Investigating",
      count: 1,
      cards: [
        {
          id: "PRB-214",
          title: "Large uploads time out",
          category: "amber",
          users: 9,
          tiers: [growth(1)],
        },
      ],
    },
    {
      status: "needs-attention",
      label: "Needs Attention",
      count: 1,
      cards: [
        {
          id: "PRB-209",
          title: "Billing traces are minified",
          category: "violet",
          priority: "medium",
          users: 23,
          tiers: [enterprise(1)],
          assigned: true,
        },
      ],
    },
    {
      status: "active",
      label: "Active",
      count: 2,
      cards: [
        {
          id: "PRB-198",
          title: "Checkout rejects postcodes",
          category: "blue",
          priority: "high",
          users: 312,
          tiers: [enterprise(3), growth(5)],
        },
        {
          id: "PRB-201",
          title: "Avatar preview is blank",
          category: "blue",
          priority: "low",
          users: 14,
          tiers: [starter(2)],
        },
      ],
    },
    {
      status: "ready-to-fix",
      label: "Ready to fix",
      count: 2,
      cards: [
        {
          id: "PRB-187",
          title: "Team invite link returns 500",
          category: "pink",
          priority: "high",
          users: 141,
          tiers: [enterprise(2), starter(6)],
          assigned: true,
        },
        {
          id: "PRB-190",
          title: "Search fails on spaces",
          category: "red",
          priority: "medium",
          users: 41,
          tiers: [growth(2)],
          assigned: true,
        },
      ],
    },
    {
      status: "in-recovery",
      label: "In Recovery",
      count: 1,
      cards: [
        {
          id: "PRB-176",
          title: "Sign-in session expires",
          category: "cyan",
          priority: "high",
          users: 88,
          tiers: [enterprise(1)],
          assigned: true,
        },
      ],
    },
    {
      status: "resolved",
      label: "Resolved",
      count: 10,
      cards: [
        {
          id: "PRB-152",
          title: "CSV export drops rows",
          category: "pink",
          priority: "medium",
          users: 12,
          tiers: [starter(1)],
          assigned: true,
        },
      ],
    },
  ];
  const priorityLabel = { high: "High", medium: "Medium", low: "Low" };
  return (
    <figure className="if-stage if-stage--app not-prose">
      <div
        className="if-win"
        role="img"
        aria-label="The Inbox board with example problems in each column: Investigating, Needs Attention, Active, Ready to fix, In Recovery and Resolved. Each card shows its priority, affected users and the customer tiers it reaches."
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
              <span className="is-on">Board</span>
              <span>List</span>
            </span>
          </span>
        </div>
        <div className="if-board">
          {columns.map((column) => (
            <div
              key={column.status}
              className={`if-col${column.status === "ready-to-fix" ? " if-col--brand" : ""}`}
            >
              <div className="if-col__head">
                <span className={`if-status-icon if-status--${column.status}`} aria-hidden="true" />
                <span className="if-col__label">{column.label}</span>
                <span className="if-count">{column.count}</span>
              </div>
              {column.cards.map((card) => (
                <div key={card.id} className="if-card">
                  <div className="if-card__head">
                    <span className="if-card__id">{card.id}</span>
                    <span
                      className={`if-icon if-icon--user if-card__who${card.assigned ? " is-set" : ""}`}
                    />
                  </div>
                  <div className="if-card__title">
                    <span className={`if-cat if-cat--${card.category}`}>
                      <span className="if-icon if-icon--bug" />
                    </span>
                    <span>{card.title}</span>
                  </div>
                  <div className="if-card__meta">
                    {card.priority ? (
                      <span className="if-pill">
                        <span className={`if-icon if-icon--priority-${card.priority}`} />
                        {priorityLabel[card.priority]}
                      </span>
                    ) : null}
                    <span className="if-pill">
                      <span className="if-icon if-icon--users" />
                      {card.users}
                    </span>
                    {card.tiers.map((tier) => (
                      <span key={tier.name} className="if-pill">
                        <span className={`if-logo if-logo--${tier.tone}`}>{tier.logo}</span>
                        {tier.name}
                        <span className="if-pill__n">{tier.count}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      {caption ? <figcaption className="if-caption">{caption}</figcaption> : null}
    </figure>
  );
}

type MenuItem = {
  label: string;
  keys?: string;
  selected?: boolean;
  submenu?: boolean;
};
type MenuGroup = { heading: string; items: MenuItem[] };

export function CommandMenu({
  query = "",
  groups,
  caption,
}: {
  query?: string;
  groups?: MenuGroup[];
  caption?: string;
}) {
  const menu: MenuGroup[] = groups ?? [
    {
      heading: "Page actions",
      items: [
        { label: "Subscribe to problem", selected: true },
        { label: "Copy problem ID" },
        { label: "Copy link to problem" },
        { label: "Copy title" },
        { label: "Share feedback" },
        { label: "Assign to", submenu: true },
        { label: "Change category", submenu: true },
        { label: "Mark as incorrect" },
      ],
    },
  ];
  const renderKeys = (keys: string) => (
    <span className="if-keys">
      {keys.split(" ").map((key, index) => (
        <kbd key={`${key}-${index}`} className={key.length > 2 ? "if-kbd if-kbd--fit" : "if-kbd"}>
          {key}
        </kbd>
      ))}
    </span>
  );
  return (
    <figure className="if-stage not-prose">
      <div className="if-menu" role="img" aria-label="The Interfere command menu">
        <div className="if-menu__search">
          <svg
            viewBox="0 0 16 16"
            width={16}
            height={16}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.2}
            aria-hidden="true"
          >
            <circle cx="7" cy="7" r="4.5" />
            <path d="M10.5 10.5L14 14" strokeLinecap="round" />
          </svg>
          <span className={query ? "if-menu__query" : "if-menu__placeholder"}>
            {query || "Type a command or search…"}
          </span>
        </div>
        <div className="if-menu__list">
          {menu.map((group) => (
            <div key={group.heading} className="if-menu__group">
              <span className="if-menu__heading">{group.heading}</span>
              {group.items.map((item) => (
                <div
                  key={item.label}
                  className={`if-menu__item${item.selected ? " is-selected" : ""}`}
                >
                  <span>{item.label}</span>
                  {item.keys ? renderKeys(item.keys) : null}
                  {item.submenu ? (
                    <span className="if-menu__chevron" aria-hidden="true">
                      ›
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="if-menu__footer">
          <span className="if-menu__hint">{renderKeys("↑ ↓")} Navigate</span>
          <span className="if-menu__hint">{renderKeys("↵")} Select</span>
          <span className="if-menu__hint">{renderKeys("esc")} Close</span>
          <span className="if-menu__logo">
            <span className="if-icon if-icon--logo" aria-hidden="true" />
          </span>
        </div>
      </div>
      {caption ? <figcaption className="if-caption">{caption}</figcaption> : null}
    </figure>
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

export function ProblemAnatomy({ caption }: { caption?: string }) {
  const properties: { label: string; value: ReactNode }[] = [
    {
      label: "ID",
      value: (
        <>
          <span className="if-icon if-icon--hash if-prop__icon" />
          PRB-187
        </>
      ),
    },
    {
      label: "Category",
      value: (
        <>
          <span className="if-dot if-dot--pink" />
          Data
        </>
      ),
    },
    {
      label: "Priority",
      value: (
        <>
          <span className="if-icon if-icon--priority-high if-prop__icon" />
          High
        </>
      ),
    },
    {
      label: "Assignee",
      value: (
        <>
          <span className="if-avatar">AK</span>Alex Kim
        </>
      ),
    },
    {
      label: "Status",
      value: (
        <>
          <span className="if-status-icon if-status--ready-to-fix" />
          Ready to fix
        </>
      ),
    },
    {
      label: "Service",
      value: (
        <>
          <span className="if-icon if-icon--server if-prop__icon" />
          web
        </>
      ),
    },
    { label: "Environment", value: <span className="if-env">Production</span> },
    {
      label: "Companies",
      value: (
        <>
          <span className="if-logos">
            <span className="if-logo if-logo--violet">AC</span>
            <span className="if-logo if-logo--navy">KO</span>
            <span className="if-logo if-logo--teal">BT</span>
          </span>
          8
        </>
      ),
    },
  ];
  const timing: [string, string][] = [
    ["First seen", "Dec 11, 9:42 AM"],
    ["Last seen", "Dec 13, 6:10 PM"],
    ["Credits", "Charged"],
  ];
  return (
    <figure className="if-stage if-stage--app not-prose">
      <div
        className="if-win"
        role="img"
        aria-label="A problem page. The left panel shows its properties and an affected users chart. The Activity tab on the right shows the investigation: problem detected, root cause, suggested fix and a Fix ready card with a Copy prompt button."
      >
        <div className="if-bar">
          <span className="if-icon if-icon--sidebar if-bar__side" />
          <span className="if-bar__crumb">Inbox</span>
          <span className="if-icon if-icon--right if-bar__sep" />
          <span className="if-bar__crumb is-current">Team invite link returns 500</span>
          <span className="if-bar__tools">
            {["up", "down", "bell", "thumb", "link", "hash", "dots"].map((icon) => (
              <span key={icon} className="if-iconbtn">
                <span className={`if-icon if-icon--${icon}`} />
              </span>
            ))}
          </span>
        </div>
        <div className="if-pd">
          <div className="if-pd__side">
            <span className="if-cat if-cat--pink if-cat--lg">
              <span className="if-icon if-icon--bug" />
            </span>
            <span className="if-pd__title">Team invite link returns 500</span>
            <span className="if-pd__desc">
              Accepting an older team invite fails for invited teammates.
            </span>
            <div className="if-props">
              {properties.map((property) => (
                <div key={property.label} className="if-prop">
                  <span className="if-prop__label">{property.label}</span>
                  <span className="if-prop__value">{property.value}</span>
                </div>
              ))}
            </div>
            <div className="if-props if-props--rule">
              {timing.map(([label, value]) => (
                <div key={label} className="if-prop">
                  <span className="if-prop__label">{label}</span>
                  <span className="if-prop__value">{value}</span>
                </div>
              ))}
            </div>
            <div className="if-impact">
              <div className="if-impact__head">
                <span>
                  <span className="if-impact__label">Affected users</span>
                  <span className="if-impact__value">141</span>
                </span>
              </div>
              <svg
                className="if-impact__chart"
                viewBox="0 0 160 48"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  className="if-impact__area"
                  d="M0 47 L96 47 L104 10 L140 10 L148 14 L148 48 L0 48 Z"
                />
                <path className="if-impact__line" d="M0 47 L96 47 L104 10 L140 10 L148 14" />
                <path className="if-impact__dash" d="M148 14 L160 30" />
              </svg>
            </div>
          </div>
          <div className="if-pd__main">
            <div className="if-tabsbar">
              <span className="if-tab is-on">Activity</span>
              <span className="if-tab">Sessions</span>
              <span className="if-tab">Findings</span>
              <span className="if-tabsbar__end">
                Comments <span className="if-icon if-icon--comment" />
              </span>
            </div>
            <div className="if-tl">
              <div className="if-tl__event">Problem detected</div>
              <div className="if-tl__card">
                <div className="if-tl__cardhead">
                  <b>Root cause</b>
                  <span>Fri, Dec 11, 10:05 AM</span>
                </div>
                <p>
                  Invites created before a team was renamed still point to the old slug, so
                  accepting one looks up a team that no longer exists and throws TeamNotFound.
                </p>
                <div className="if-tl__details">
                  <span className="if-icon if-icon--right" />
                  Technical details
                </div>
              </div>
              <div className="if-tl__event">Suggested fix</div>
              <p className="if-tl__text">
                Look the team up by its ID, which never changes, instead of its slug.
              </p>
              <div className="if-diff">
                <div className="if-diff__head">
                  <span className="if-icon if-icon--down" />
                  <span className="if-diff__ts">TS</span>
                  <span className="if-diff__file">app/invitations/[token]/route.ts</span>
                  <span className="if-diff__del">-1</span>
                  <span className="if-diff__add">+1</span>
                </div>
                <div className="if-diff__fold">41 unmodified lines</div>
                <div className="if-diff__line">
                  <span>42</span>
                  <code>const invite = await getInvite(token);</code>
                </div>
                <div className="if-diff__line is-del">
                  <span>43</span>
                  <code>const team = await getTeamBySlug(invite.teamSlug);</code>
                </div>
                <div className="if-diff__line is-add">
                  <span>43</span>
                  <code>const team = await getTeamById(invite.teamId);</code>
                </div>
                <div className="if-diff__line">
                  <span>44</span>
                  <code>await addMember(team, user);</code>
                </div>
              </div>
              <div className="if-fix">
                <span className="if-fix__logo">
                  <span className="if-icon if-icon--logo" />
                </span>
                <span className="if-fix__text">
                  <span className="if-fix__eyebrow">Fix ready</span>
                  <span>
                    Copy &amp; paste this prompt into your coding agent to apply this fix using the
                    Interfere MCP.
                  </span>
                </span>
                <span className="if-fix__button">
                  <span className="if-icon if-icon--copy" />
                  Copy prompt
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {caption ? <figcaption className="if-caption">{caption}</figcaption> : null}
    </figure>
  );
}

export function FixReady({ caption }: { caption?: string }) {
  return (
    <figure className="if-stage if-stage--app not-prose">
      <div
        className="if-win"
        role="img"
        aria-label="The end of a problem's Activity timeline: the suggested fix as a one-line code change, followed by a Fix ready card with a Copy prompt button."
      >
        <div className="if-bar">
          <span className="if-icon if-icon--sidebar if-bar__side" />
          <span className="if-bar__crumb">Inbox</span>
          <span className="if-icon if-icon--right if-bar__sep" />
          <span className="if-bar__crumb is-current">Team invite link returns 500</span>
        </div>
        <div className="if-pd__main if-pd__main--solo">
          <div className="if-tabsbar">
            <span className="if-tab is-on">Activity</span>
            <span className="if-tab">Sessions</span>
            <span className="if-tab">Findings</span>
          </div>
          <div className="if-tl">
            <div className="if-tl__event">Suggested fix</div>
            <p className="if-tl__text">
              Look the team up by its ID, which never changes, instead of its slug.
            </p>
            <div className="if-diff">
              <div className="if-diff__head">
                <span className="if-icon if-icon--down" />
                <span className="if-diff__ts">TS</span>
                <span className="if-diff__file">app/invitations/[token]/route.ts</span>
                <span className="if-diff__del">-1</span>
                <span className="if-diff__add">+1</span>
              </div>
              <div className="if-diff__line is-del">
                <span>43</span>
                <code>const team = await getTeamBySlug(invite.teamSlug);</code>
              </div>
              <div className="if-diff__line is-add">
                <span>43</span>
                <code>const team = await getTeamById(invite.teamId);</code>
              </div>
            </div>
            <div className="if-fix">
              <span className="if-fix__logo">
                <span className="if-icon if-icon--logo" />
              </span>
              <span className="if-fix__text">
                <span className="if-fix__eyebrow">Fix ready</span>
                <span>
                  Copy &amp; paste this prompt into your coding agent to apply this fix using the
                  Interfere MCP.
                </span>
              </span>
              <span className="if-fix__button">
                <span className="if-icon if-icon--copy" />
                Copy prompt
              </span>
            </div>
          </div>
        </div>
      </div>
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

export function ReportMissed({ caption }: { caption?: string }) {
  return (
    <figure className="if-stage if-stage--app not-prose">
      <div
        className="if-win"
        role="img"
        aria-label="The Inbox toolbar with the bug icon selected and its tooltip, Report a missed problem, beside the report form. The form asks What did we miss? and for what broke, when it happened and who was affected."
      >
        <div className="if-bar">
          <span className="if-icon if-icon--sidebar if-bar__side" />
          <span className="if-bar__crumb is-current">Inbox</span>
          <span className="if-bar__tools">
            <span className="if-tip">
              <span className="if-iconbtn is-on">
                <span className="if-icon if-icon--bug" />
              </span>
              <span className="if-tip__label">Report a missed problem</span>
            </span>
            <span className="if-iconbtn">
              <span className="if-icon if-icon--filter" />
            </span>
            <span className="if-iconbtn">
              <span className="if-icon if-icon--adjust" />
            </span>
            <span className="if-seg">
              <span className="is-on">Board</span>
              <span>List</span>
            </span>
          </span>
        </div>
        <div className="if-report">
          <span className="if-report__title">Report a missed problem</span>
          <span className="if-field">CSV export downloads an empty file</span>
          <span className="if-field if-field--area">
            Since this morning&apos;s release, exports from the Reports page download with headers
            but no rows. Two customers emailed support about it. No problem appeared in the Inbox.
          </span>
          <div className="if-report__foot">
            <span className="if-chipfile">export-empty.png</span>
            <span className="if-report__send">
              <span className="if-icon if-icon--up" />
            </span>
          </div>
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
