const cases = [
  {
    id: "sla",
    index: "01",
    domain: "Operations analytics · Service desk",
    title: "SLA early-warning & backlog triage",
    subtitle:
      "Turning a raw ticket extract into a daily risk list: which queues will miss first-response SLA in the next four hours, and where should agents be rebalanced today?",
    dataset:
      "Self-directed case study on a 12,480-ticket synthetic service-desk extract — 6 queues, 30 days, fixed 18 Mar 2026 09:42 IST snapshot. No employer or client data. Repo holds the generator, SQL and dashboard.",
    dashboard: "/work/cs-sla-dashboard.png",
    dashboardAlt:
      "SLA dashboard sample: 92.0% SLA attainment, 1,284 open tickets, 53 at risk within 4 hours, 13 already breached, a daily created-versus-resolved chart, and a queue risk table led by Billing with 27 at risk.",
    dashboardCaption:
      "HTML/CSS dashboard demo rendered from the repo — not a native Power BI report. Every metric comes from running the MySQL 8 queries on the synthetic extract.",
    repo: "https://github.com/reck07/sla-triage-case-study",
    tools: ["SQL (MySQL 8)", "Data-quality gates", "Dashboard design"],
    kpis: [
      { value: "92.0%", label: "SLA attainment" },
      { value: "1,284", label: "Open backlog" },
      { value: "53", label: "At risk < 4h" },
      { value: "3.9h", label: "Avg first response" },
    ],
    questions: [
      "Which queues hold the highest share of open tickets inside the 4-hour breach window, once breached tickets are separated out?",
      "Which single ticket is most urgent in each queue, and when does it breach?",
      "Did the extract reconcile against raw rows and pass duplicate, dimension and timestamp checks before the fixed snapshot loaded?",
    ],
    findings: [
      "At the 18 Mar 2026 09:42 IST snapshot, Billing held 27 of the 53 unresponded tickets at risk within 4 hours — 50.9% of the risk from 40.7% of unresponded tickets. Its next ticket (T0012351) had 0.2 hours left.",
      "13 unresponded tickets had already breached and were kept separate from the at-risk list. Over the last 14 full days, created tickets outpaced resolved by 1,065 (456.6 vs 380.6 a day). Recommendation: clear the breached tickets first, move agents to Billing before its next breach, then re-run the same fixed-snapshot query; monthly SLA attainment was 92.0%.",
    ],
    sqlTitle: "Open-ticket SLA risk by queue",
    sql: `-- Unresponded open tickets vs a fixed snapshot (no now()).
-- Breached tickets are separate and excluded from the next-breach pick.
with params as (
    select cast('2026-03-18 09:42:00' as datetime) as as_of
),
unresponded as (
    select
        t.ticket_id,
        q.queue_name,
        t.created_at,
        timestampdiff(minute, t.created_at, p.as_of) / 60 as age_hrs,
        timestampdiff(
            minute,
            p.as_of,
            date_add(t.created_at, interval q.sla_first_response_hrs hour)
        ) / 60 as hrs_left
    from fact_tickets t
    join dim_queue q on q.queue_id = t.queue_id
    cross join params p
    where t.status in ('OPEN', 'PENDING')
      and t.first_response_at is null
),
ranked as (
    select
        u.*,
        row_number() over (
            partition by queue_name, case when hrs_left >= 0 then 1 else 0 end
            order by hrs_left
        ) as rn
    from unresponded u
)
select
    queue_name,
    count(*) as unresponded,
    sum(hrs_left < 0) as breached,
    sum(hrs_left >= 0 and hrs_left < 4) as at_risk_4h,
    round(avg(age_hrs), 1) as avg_age_hrs,
    max(case when hrs_left >= 0 and rn = 1 then ticket_id end) as next_ticket,
    round(max(case when hrs_left >= 0 and rn = 1 then hrs_left end), 1) as next_breach_hrs
from ranked
group by queue_name
order by at_risk_4h desc, next_breach_hrs;`,
    dq: [
      {
        check: "Duplicate keys",
        rule: "ticket_id appears more than once in stg_tickets_raw",
        result: "84 duplicate rows quarantined (0.7%). None reached the dashboard.",
      },
      {
        check: "Null / unknown dimensions",
        rule: "queue_id or agent_id missing / not in dimension; priority or status outside the allowed list",
        result: "37 rows rejected (0.3%); row IDs sent back to the source team.",
      },
      {
        check: "Impossible timestamps",
        rule: "created_at missing, or first_response / resolved before created; resolved before first response",
        result: "19 tickets flagged and excluded from SLA maths.",
      },
      {
        check: "Row reconciliation",
        rule: "raw rows = clean rows + quarantined rows",
        result: "12,620 = 12,480 + 140. Refresh blocks if the gap is not zero.",
      },
    ],
  },
  {
    id: "cashflow",
    index: "02",
    domain: "Consumer finance analytics · Personal ledger",
    title: "Savings trend & spend-anomaly rules",
    subtitle:
      "Moving a monthly money tracker from totals to behaviour: why the savings rate slides through the year, which categories are creeping up, and which transactions need a human check before they distort the numbers.",
    dataset:
      "Self-directed case study on an 11,626-transaction synthetic ledger loaded from an 11,640-row raw extract — 12 months (Jan–Dec 2026), 4 account types. No real user or client data. Repo holds the generator, SQL and dashboard.",
    dashboard: "/work/cs-cashflow-dashboard.png",
    dashboardAlt:
      "Cash-flow dashboard sample: ₹2,97,462 net saved in 2026, 19.7% median savings rate, December savings rate 16.0%, 35 flagged transactions worth ₹3,462, a monthly savings-rate chart, category-creep table and review queue.",
    dashboardCaption:
      "HTML/CSS dashboard demo rendered from the repo — not a native Power BI report. Every metric comes from running the MySQL 8 queries on the synthetic ledger.",
    repo: "https://github.com/reck07/cashflow-anomaly-case-study",
    tools: ["SQL (MySQL 8)", "Data-quality gates", "Dashboard design"],
    kpis: [
      { value: "₹2,97,462", label: "Net saved · 2026" },
      { value: "19.7%", label: "Median savings rate" },
      { value: "16.0%", label: "Dec savings rate" },
      { value: "35", label: "Flags to review" },
    ],
    questions: [
      "Which spending categories are creeping up month over month, after smoothing with a 3-month rolling average?",
      "Is the savings rate holding up through 2026, and when does it start to slide?",
      "Which transactions look like possible duplicate payments or spend outliers that a human should verify?",
    ],
    findings: [
      "Median monthly savings rate was 19.7%, but it slid from 24.1% in January to 16.0% in December. December income was ₹1,25,800 versus ₹1,25,200 in January, while outflow rose 11.2% to ₹1,05,718.91 — led by Food Delivery (+16.9% MoM), Shopping (+13.2%) and Subscriptions (+9.2%). Transport fell 3.6%.",
      "35 flags worth ₹3,462.19 form a review queue, not auto-deletions: 24 possible duplicate payments (₹1,214.60) and 11 spend outliers above 3× the category-month average (₹2,247.59). Recommendation: verify the duplicates first, then review the December Food Delivery jump and the 11 outliers before trusting category totals.",
    ],
    sqlTitle: "Category creep + review flags",
    sql: `-- Category spend per month with MoM change and a 3-month rolling avg
with monthly as (
    select
        c.category_name,
        date_format(t.txn_date, '%Y-%m') as ym,
        sum(t.amount) as spend
    from fact_transactions t
    join dim_category c on c.category_id = t.category_id
    where t.direction = 'OUT'
      and c.category_name <> 'Uncategorised'
    group by c.category_name, date_format(t.txn_date, '%Y-%m')
),
trend as (
    select
        category_name,
        ym,
        spend,
        lag(spend) over (partition by category_name order by ym) as prev_spend,
        avg(spend) over (
            partition by category_name
            order by ym
            rows between 2 preceding and current row
        ) as avg_3m
    from monthly
)
select
    category_name,
    ym,
    round(spend, 2) as spend,
    round(avg_3m, 0) as rolling_avg_3m,
    round(100 * (spend - prev_spend) / nullif(prev_spend, 0), 1) as mom_pct
from trend
where ym = '2026-12'
order by mom_pct desc;

-- Review queue: possible duplicates or spend above 3x category-month avg
with ranked as (
    select
        t.txn_id,
        t.account_id,
        t.category_id,
        t.txn_date,
        t.amount,
        t.merchant_norm,
        row_number() over (
            partition by t.account_id, t.txn_date, t.amount, t.merchant_norm
            order by t.txn_id
        ) as rn,
        avg(t.amount) over (
            partition by t.category_id, date_format(t.txn_date, '%Y-%m')
        ) as cat_month_avg
    from fact_transactions t
    where t.direction = 'OUT'
)
select
    txn_id,
    txn_date,
    amount,
    merchant_norm,
    case when rn > 1 then 'possible duplicate' else 'spend outlier' end as flag
from ranked
where rn > 1
   or (
       amount > 3 * cat_month_avg
       and category_id <> (select category_id from dim_category where category_name = 'Uncategorised')
   )
order by flag, amount desc;`,
    dq: [
      {
        check: "Possible duplicate payments",
        rule: "ROW_NUMBER() over account + date + amount + merchant; flag rn > 1",
        result: "24 candidates for review, never auto-deleted (₹1,214.60).",
      },
      {
        check: "Category integrity",
        rule: "Missing raw category mapped to Uncategorised; excluded from creep and outlier rules",
        result: "93 rows (0.8% of loaded transactions) mapped to Uncategorised; kept in totals, skipped by category rules.",
      },
      {
        check: "Import parse failures",
        rule: "raw_date not a valid YYYY-MM-DD or raw_amount not a plain decimal",
        result: "14 staging rows held back (0.1% of raw); they never reach fact_transactions.",
      },
      {
        check: "Row reconciliation",
        rule: "raw rows = loaded rows + parse failures",
        result: "11,640 = 11,626 + 14. Zero unresolved rows.",
      },
    ],
  },
];

// ---------- Entity-relationship diagrams (hand-built SVG) ----------

function ErdBox({ x, y, w, title, fields, accent = "var(--espresso)" }) {
  const headH = 28;
  const rowH = 15;
  const h = headH + fields.length * rowH + 9;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="9" fill="var(--cream)" stroke="var(--ink)" strokeWidth="1.6" />
      <path
        d={`M${x + 9} ${y} H${x + w - 9} Q${x + w} ${y} ${x + w} ${y + 9} V${y + headH} H${x} V${y + 9} Q${x} ${y} ${x + 9} ${y} Z`}
        fill={accent}
      />
      <text
        x={x + 11}
        y={y + 18.5}
        fill="var(--cream)"
        fontFamily="'JetBrains Mono', Consolas, monospace"
        fontWeight="600"
        fontSize="11.5"
      >
        {title}
      </text>
      {fields.map((field, index) => {
        const isKey = field.startsWith("PK") || field.startsWith("FK");
        return (
          <text
            key={field}
            x={x + 11}
            y={y + headH + 17 + index * rowH}
            fill={isKey ? "var(--espresso)" : "var(--ink)"}
            fontFamily="'DM Sans', 'Segoe UI', sans-serif"
            fontWeight={isKey ? 700 : 500}
            fontSize="10.8"
          >
            {field}
          </text>
        );
      })}
    </g>
  );
}

function ErdLink({ d, points = [], label, labelX, labelY }) {
  return (
    <g>
      <path d={d} fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      {points.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.2" fill="var(--ink)" />
      ))}
      {label && (
        <text
          x={labelX}
          y={labelY}
          fill="rgba(23, 20, 31, 0.68)"
          fontFamily="'DM Sans', 'Segoe UI', sans-serif"
          fontWeight="600"
          fontSize="9.8"
        >
          {label}
        </text>
      )}
    </g>
  );
}

function SlaErd() {
  return (
    <svg viewBox="0 0 660 372" role="img" aria-labelledby="erd-sla-title erd-sla-desc">
      <title id="erd-sla-title">Schema for the service-desk SLA case study</title>
      <desc id="erd-sla-desc">
        Five tables: staging tickets, fact tickets, queue dimension, agent dimension and data-quality quarantine.
      </desc>
      <ErdLink d="M335 119 V216" points={[[335, 216]]} label="1 : many" labelX={343} labelY={170} />
      <ErdLink d="M104 105 V180 H250 V216" points={[[250, 216]]} label="1 : many" labelX={112} labelY={174} />
      <ErdLink d="M556 120 V190 H420 V216" points={[[420, 216]]} label="1 : 1 valid rows" labelX={486} labelY={184} />
      <ErdLink d="M454 284 H470" points={[[470, 284]]} label="flags" labelX={445} labelY={272} />

      <ErdBox x={14} y={14} w={180} title="dim_agent" fields={["PK agent_id", "agent_name, team", "shift"]} />
      <ErdBox x={240} y={14} w={190} title="dim_queue" fields={["PK queue_id", "queue_name", "sla_first_response_hrs"]} />
      <ErdBox
        x={466}
        y={14}
        w={180}
        title="stg_tickets_raw"
        fields={["PK ticket_id", "queue_raw, priority_raw", "agent_raw, source_file", "created_at"]}
        accent="var(--espresso)"
      />
      <ErdBox
        x={222}
        y={216}
        w={232}
        title="fact_tickets"
        fields={[
          "PK ticket_id",
          "FK queue_id → dim_queue",
          "FK agent_id → dim_agent",
          "priority, status",
          "created_at, first_response_at",
          "resolved_at",
        ]}
        accent="var(--ink)"
      />
      <ErdBox
        x={470}
        y={226}
        w={176}
        title="dq_quarantine"
        fields={["PK issue_id", "ticket_id", "check_name, severity", "quarantined_at"]}
        accent="var(--espresso)"
      />
    </svg>
  );
}

function CashflowErd() {
  return (
    <svg viewBox="0 0 660 372" role="img" aria-labelledby="erd-cash-title erd-cash-desc">
      <title id="erd-cash-title">Schema for the cash-flow and anomaly case study</title>
      <desc id="erd-cash-desc">
        Five tables: staging CSV rows, fact transactions, account dimension, category dimension and anomaly flags.
      </desc>
      <ErdLink d="M109 120 V176 H238 V220" points={[[238, 220]]} label="1 : 1 parsed" labelX={118} labelY={170} />
      <ErdLink d="M330 105 V220" points={[[330, 220]]} label="1 : many" labelX={338} labelY={168} />
      <ErdLink d="M551 105 V176 H420 V220" points={[[420, 220]]} label="1 : many" labelX={470} labelY={170} />
      <ErdLink d="M450 282 H478" points={[[478, 282]]} label="flags" labelX={442} labelY={270} />

      <ErdBox
        x={14}
        y={14}
        w={190}
        title="stg_csv_rows"
        fields={["PK row_id", "source_file, raw_date", "raw_amount, raw_merchant", "raw_category"]}
      />
      <ErdBox x={236} y={14} w={188} title="dim_category" fields={["PK category_id", "category_name", "spend_type (FIXED/VAR)"]} />
      <ErdBox x={456} y={14} w={190} title="dim_account" fields={["PK account_id", "account_name", "account_type"]} />
      <ErdBox
        x={202}
        y={220}
        w={248}
        title="fact_transactions"
        fields={[
          "PK txn_id",
          "FK account_id → dim_account",
          "FK category_id → dim_category",
          "FK source_row_id → stg_csv_rows",
          "txn_date, amount, direction",
          "merchant_norm",
        ]}
        accent="var(--ink)"
      />
      <ErdBox
        x={478}
        y={228}
        w={168}
        title="anomaly_flags"
        fields={["PK flag_id", "FK txn_id", "rule_code, severity", "status"]}
        accent="var(--espresso)"
      />
    </svg>
  );
}

function CaseStudy({ study }) {
  return (
    <article className="case" id={`case-${study.id}`} aria-labelledby={`case-${study.id}-title`}>
      <header className="case-head">
        <div>
          <span className="case-index">Case study {study.index} / 02</span>
          <h3 id={`case-${study.id}-title`} className="case-title">
            {study.title}
          </h3>
          <p className="case-domain">{study.domain}</p>
        </div>
        <div className="case-side">
          <ul className="case-tools" aria-label={`Tools used in ${study.title}`}>
            {study.tools.map((tool) => (
              <li key={tool} className="work-tool">
                {tool}
              </li>
            ))}
          </ul>
          <a
            className="case-repo"
            href={study.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open the ${study.title} repository on GitHub: data generator, SQL and dashboard (opens in a new tab)`}
          >
            GitHub repo · generator + SQL + dashboard <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <p className="case-sub">{study.subtitle}</p>
      <p className="case-dataset">
        <span className="case-dataset-tag">Data note</span>
        {study.dataset}
      </p>

      <div className="case-top">
        <figure className="case-dash">
          <div className="case-dash-frame">
            <img src={study.dashboard} alt={study.dashboardAlt} width="1440" height="900" loading="lazy" decoding="async" />
          </div>
          <figcaption>
            <span>Dashboard screenshot</span>
            {study.dashboardCaption}
          </figcaption>
        </figure>

        <aside className="case-brief" aria-label={`Questions and findings for ${study.title}`}>
          <div className="case-block">
            <h4 className="case-label">Business question &amp; follow-ups</h4>
            <ol className="case-questions">
              {study.questions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ol>
          </div>

          <div className="case-block">
            <h4 className="case-label">Readout</h4>
            <ul className="case-kpis">
              {study.kpis.map((kpi) => (
                <li key={kpi.label} className="case-kpi">
                  <span className="case-kpi-value">{kpi.value}</span>
                  <span className="case-kpi-label">{kpi.label}</span>
                </li>
              ))}
            </ul>
            <div className="case-finding">
              <span className="case-finding-tag">What I found</span>
              {study.findings.map((finding) => (
                <p key={finding}>{finding}</p>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <div className="case-model">
        <div className="case-panel case-schema">
          <div className="case-panel-head">
            <h4 className="case-label">Schema</h4>
            <span className="case-panel-note">5 tables · star shape</span>
          </div>
          <div className="case-diagram" tabIndex="0" role="group" aria-label="Entity-relationship diagram (scrolls horizontally on small screens)">
            {study.id === "sla" ? <SlaErd /> : <CashflowErd />}
          </div>
        </div>

        <div className="case-panel case-sql">
          <div className="case-panel-head">
            <h4 className="case-label">SQL</h4>
            <span className="case-panel-note">{study.sqlTitle} · MySQL 8</span>
          </div>
          <pre className="case-code" tabIndex="0" aria-label={`SQL query: ${study.sqlTitle}`}>
            <code>{study.sql}</code>
          </pre>
        </div>
      </div>

      <div className="case-dq">
        <div className="case-panel-head">
          <h4 className="case-label">Data-quality gates</h4>
          <span className="case-panel-note">Checked before every dashboard refresh</span>
        </div>
        <ul className="case-dq-grid">
          {study.dq.map((item) => (
            <li key={item.check} className="case-dq-item">
              <span className="case-dq-check">{item.check}</span>
              <p className="case-dq-rule">{item.rule}</p>
              <p className="case-dq-result">{item.result}</p>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function CaseStudies() {
  return (
    <section id="case-studies" className="section cases" aria-labelledby="cases-title">
      <div className="container">
        <div className="cases-head">
          <div>
            <span className="eyebrow">BI &amp; SQL case studies</span>
            <h2 id="cases-title" className="section-title">
              SQL + dashboard, end to end.
            </h2>
          </div>
          <p className="cases-lead">
            Two self-directed analytics projects on synthetic data — business question, schema, SQL,
            data-quality gates, dashboard demo and finding. Each GitHub repo holds the generator, SQL,
            dashboard build and screenshot; every metric comes from actually running them. No employer or
            client data, and no native Power BI (.pbix) file is claimed — both dashboards are HTML/CSS
            demo builds.
          </p>
        </div>

        <div className="case-list">
          {cases.map((study) => (
            <CaseStudy key={study.id} study={study} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default CaseStudies;
