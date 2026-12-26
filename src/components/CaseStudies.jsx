const cases = [
  {
    id: "sla",
    index: "01",
    domain: "Operations analytics · Service desk",
    title: "SLA early-warning & backlog triage",
    subtitle:
      "Turning a raw ticket extract into a daily risk list: which queues will miss first-response SLA in the next four hours, and where should agents be rebalanced today?",
    dataset:
      "Self-directed case study on a 12,480-ticket synthetic service-desk extract — 6 queues, 30 days. No employer or client data.",
    dashboard: "/work/cs-sla-dashboard.png",
    dashboardAlt:
      "SLA dashboard sample: 92.4% SLA attainment, 1,284 open tickets, 61 at risk within 4 hours, a daily created-versus-resolved chart, and a queue risk table led by Billing.",
    dashboardCaption:
      "Dashboard screenshot from the portfolio demo build — metrics computed on the synthetic extract.",
    tools: ["SQL", "Power BI", "DAX", "Power Query"],
    kpis: [
      { value: "92.4%", label: "SLA attainment" },
      { value: "1,284", label: "Open backlog" },
      { value: "61", label: "At risk < 4h" },
      { value: "2.8h", label: "Avg first response" },
    ],
    questions: [
      "Which queues hold the highest share of open tickets inside the 4-hour breach window?",
      "Which single ticket is most urgent in each queue, and when does it breach?",
      "Did the morning extract reconcile and pass freshness checks before the dashboard refreshed?",
    ],
    findings: [
      "Billing holds 24 of the 61 tickets at risk of breaching within 4 hours — 39% of the risk on 22% of the open backlog. Its most urgent ticket breaches in 0.6 hours.",
      "Recommendation: move two agents from General and Complaints to Billing for the 12:00–16:00 window, then re-run the risk list at 15:00. SLA attainment was 92.4% for the month; the daily gate is whether that holds during the afternoon peak.",
    ],
    sqlTitle: "Open-ticket SLA risk by queue",
    sql: `-- Open tickets whose first-response SLA is still running
with open_tickets as (
    select
        t.ticket_id,
        q.queue_name,
        t.created_at,
        timestampdiff(minute, t.created_at, now()) / 60 as age_hrs,
        timestampdiff(
            minute,
            now(),
            date_add(t.created_at, interval q.sla_first_response_hrs hour)
        ) / 60 as hrs_left
    from fact_tickets t
    join dim_queue q on q.queue_id = t.queue_id
    where t.first_response_at is null
      and t.status != 'CLOSED'
),
ranked as (
    select
        o.*,
        row_number() over (
            partition by queue_name
            order by hrs_left
        ) as rn
    from open_tickets o
)
select
    queue_name,
    count(*) as open_tickets,
    sum(hrs_left < 4) as at_risk_4h,
    round(avg(age_hrs), 1) as avg_age_hrs,
    round(100 * avg(hrs_left < 4), 1) as pct_at_risk,
    max(case when rn = 1 then ticket_id end) as most_urgent_ticket,
    round(max(case when rn = 1 then hrs_left end), 1) as next_breach_hrs
from ranked
group by queue_name
order by pct_at_risk desc;`,
    dq: [
      {
        check: "Duplicate keys",
        rule: "ROW_NUMBER() over ticket_id > 1",
        result: "84 duplicate rows quarantined (0.7%). None reached the dashboard.",
      },
      {
        check: "Null / unknown dimensions",
        rule: "queue_id IS NULL OR priority not in allowed list",
        result: "37 rows rejected (0.3%); row IDs sent back to the source team.",
      },
      {
        check: "Impossible timestamps",
        rule: "first_response_at < created_at OR resolved_at < first_response_at",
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
    title: "Cash-flow cohorts & spend-anomaly rules",
    subtitle:
      "Moving a monthly money tracker from totals to behaviour: which categories are creeping, which cohorts save, and which transactions need a human check before they distort the numbers.",
    dataset:
      "Self-directed case study on an 11,640-transaction synthetic ledger — 12 months, 4 account types. No real user or client data.",
    dashboard: "/work/cs-cashflow-dashboard.png",
    dashboardAlt:
      "Cash-flow dashboard sample: ₹1,42,850 net saved, 18.6% median savings rate, ₹19,400 monthly recurring spend, 42 flagged transactions, a monthly savings-rate trend, category creep bars and a review queue.",
    dashboardCaption:
      "Dashboard screenshot from the portfolio demo build — metrics computed on the synthetic ledger.",
    tools: ["SQL", "Power BI", "DAX", "Python", "pandas"],
    kpis: [
      { value: "₹1,42,850", label: "Net saved YTD" },
      { value: "18.6%", label: "Median savings rate" },
      { value: "₹19,400", label: "Recurring / month" },
      { value: "42", label: "Flags to review" },
    ],
    questions: [
      "Which spending categories are creeping up month over month, after smoothing with a 3-month average?",
      "Which income-band cohorts save consistently, and where does the gap come from?",
      "Which transactions look like duplicate imports or spend outliers that a human should verify?",
    ],
    findings: [
      "Savings held at a 18.6% median, but variable spend is doing the damage: Food delivery rose 18.4% month over month and eight recurring price jumps add ₹6,900 a month, while fixed costs stayed flat. The top income-band cohort saves 27.9% versus 11.2% in the lowest band.",
      "The 42 flags (₹66,740) are a review queue, not automatic deletions: 23 duplicate candidates, 11 spend outliers and 8 recurring jumps. Recommendation: clear the queue first, then cap food delivery and renegotiate the eight recurring charges.",
    ],
    sqlTitle: "Spend creep + anomaly rules",
    sql: `-- Spend by category per month, with MoM change and 3-month rolling avg
with monthly as (
    select
        c.category_name,
        date_format(t.txn_date, '%Y-%m') as ym,
        sum(t.amount) as spend
    from fact_transactions t
    join dim_category c on c.category_id = t.category_id
    where t.direction = 'OUT'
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
    spend,
    round(avg_3m, 0) as rolling_avg_3m,
    round(100 * (spend - prev_spend) / nullif(prev_spend, 0), 1) as mom_pct
from trend
order by mom_pct desc;

-- Flags to review: possible duplicate payment or outlier vs category-month avg
with ranked as (
    select
        txn_id,
        account_id,
        txn_date,
        amount,
        merchant_norm,
        row_number() over (
            partition by account_id, txn_date, amount, merchant_norm
            order by txn_id
        ) as rn,
        avg(amount) over (
            partition by category_id, date_format(txn_date, '%Y-%m')
        ) as cat_month_avg
    from fact_transactions
    where direction = 'OUT'
)
select
    txn_id,
    txn_date,
    amount,
    merchant_norm,
    case when rn > 1 then 'possible duplicate' else 'spend outlier' end as flag
from ranked
where rn > 1
   or amount > 3 * cat_month_avg
order by flag, amount desc;`,
    dq: [
      {
        check: "Duplicate payments",
        rule: "Same account + date + amount + merchant, ranked with ROW_NUMBER()",
        result: "23 candidates flagged for review, not auto-deleted (₹18,240).",
      },
      {
        check: "Category integrity",
        rule: "category_id missing OR spend_type not mapped",
        result: "0.8% of rows routed to “Uncategorised” before aggregates.",
      },
      {
        check: "Import parse failures",
        rule: "raw_amount not numeric OR txn_date outside statement period",
        result: "14 rows held in the parse log; balances still tie.",
      },
      {
        check: "Balance tie-out",
        rule: "opening + Σ inflow − Σ outflow = closing, per account",
        result: "0 mismatches across 4 accounts after 2 corrections.",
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
        <ul className="case-tools" aria-label={`Tools used in ${study.title}`}>
          {study.tools.map((tool) => (
            <li key={tool} className="work-tool">
              {tool}
            </li>
          ))}
        </ul>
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
              SQL + Power BI, end to end.
            </h2>
          </div>
          <p className="cases-lead">
            Two self-directed analytics projects on synthetic data — business question, schema, SQL,
            data-quality gates, dashboard and finding. No employer or client data is used.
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
