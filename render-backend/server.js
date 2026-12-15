import express from "express";
import pg from "pg";

const app = express();
app.use(express.json({ limit: "2mb" }));

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes("localhost") ? false : { rejectUnauthorized: false },
});

const API_KEY = process.env.RENDER_API_KEY || "examglow-render-2026";

async function sendWelcomeEmail(email, name) {
  if (!process.env.RESEND_API_KEY) return;
  const firstName = name ? String(name).trim().split(" ")[0] : null;
  const htmlBody = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>Welcome to ExamGlow</title>
</head>
<body style="margin:0;padding:0;background:#0f0f0f;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0f0f0f;padding:48px 16px;">
    <tr><td align="center">
      <table width="520" cellpadding="0" cellspacing="0" style="max-width:520px;width:100%;">

        <!-- Logo -->
        <tr><td align="center" style="padding-bottom:36px;">
          <span style="font-size:20px;font-weight:700;letter-spacing:-0.5px;color:#ffffff;">Exam<span style="color:#a78bfa;">Glow</span></span>
        </td></tr>

        <!-- Card -->
        <tr><td style="background:#1a1a1a;border-radius:16px;padding:44px 40px;">

          <!-- Headline -->
          <p style="margin:0 0 8px 0;font-size:28px;font-weight:700;color:#ffffff;line-height:1.2;">
            ${firstName ? `Welcome, ${firstName} 👋` : "Welcome aboard 👋"}
          </p>
          <p style="margin:0 0 28px 0;font-size:15px;color:#a1a1aa;line-height:1.5;">
            Your account is ready. Let's get you studying.
          </p>

          <!-- Divider -->
          <div style="border-top:1px solid #2a2a2a;margin-bottom:28px;"></div>

          <!-- Body -->
          <p style="margin:0 0 20px 0;font-size:15px;color:#d4d4d8;line-height:1.7;">
            ExamGlow turns your notes and syllabus into a personalised study plan — quizzes, flashcards, and an AI tutor that knows your subject.
          </p>

          <!-- Steps -->
          <table cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:32px;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #2a2a2a;">
                <span style="font-size:13px;color:#a78bfa;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">01</span>
                <span style="font-size:14px;color:#e4e4e7;margin-left:12px;">Upload your syllabus or notes</span>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #2a2a2a;">
                <span style="font-size:13px;color:#a78bfa;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">02</span>
                <span style="font-size:14px;color:#e4e4e7;margin-left:12px;">Get your personalised study plan</span>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #2a2a2a;">
                <span style="font-size:13px;color:#a78bfa;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">03</span>
                <span style="font-size:14px;color:#e4e4e7;margin-left:12px;">Practice with quizzes and flashcards</span>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 0;">
                <span style="font-size:13px;color:#a78bfa;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">04</span>
                <span style="font-size:14px;color:#e4e4e7;margin-left:12px;">Ask your AI tutor anything</span>
              </td>
            </tr>
          </table>

          <!-- CTA -->
          <table cellpadding="0" cellspacing="0" width="100%">
            <tr><td align="center">
              <a href="https://examglow.com" style="display:inline-block;padding:14px 36px;background:#a78bfa;color:#0f0f0f;border-radius:10px;text-decoration:none;font-weight:700;font-size:15px;letter-spacing:-0.2px;">
                Start studying →
              </a>
            </td></tr>
          </table>

        </td></tr>

        <!-- Footer -->
        <tr><td align="center" style="padding-top:28px;">
          <p style="margin:0;font-size:12px;color:#52525b;line-height:1.6;">
            You're receiving this because you created an ExamGlow account.<br>
            Questions? Reply to this email — we read every one.
          </p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "ExamGlow <welcome@examglow.com>",
        to: [email],
        subject: firstName ? `Welcome to ExamGlow, ${firstName} 👋` : "Welcome to ExamGlow 👋",
        html: htmlBody,
      }),
    });
    if (!res.ok) {
      const err = await res.text();
      console.error(`[welcome] Failed to send to ${email}: ${res.status} ${err}`);
    } else {
      console.log(`[welcome] Sent to ${email}`);
    }
  } catch (err) {
    console.error(`[welcome] Error sending to ${email}:`, err);
  }
}

async function ensureTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS paid_users (
      account_key TEXT PRIMARY KEY,
      email TEXT,
      sub TEXT,
      name TEXT,
      picture TEXT,
      auth_method TEXT,
      plan TEXT NOT NULL DEFAULT 'free',
      renewal_due BIGINT,
      auto_renew BOOLEAN DEFAULT TRUE,
      order_id TEXT,
      user_data TEXT,
      updated_at BIGINT NOT NULL
    );
  `);
  await pool.query(`ALTER TABLE paid_users ADD COLUMN IF NOT EXISTS user_data TEXT;`);
  await pool.query(`ALTER TABLE paid_users ADD COLUMN IF NOT EXISTS last_emailed_at BIGINT;`);
}

function authMiddleware(req, res, next) {
  const key = req.headers["x-api-key"] || req.query.apiKey;
  if (API_KEY && key !== API_KEY) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

function parseUserData(raw) {
  if (!raw) return undefined;
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

app.get("/health", (_req, res) => res.json({ ok: true }));

app.get("/accounts", authMiddleware, async (_req, res) => {
  await ensureTable();
  const { rows } = await pool.query("SELECT * FROM paid_users ORDER BY updated_at DESC");
  res.json({
    accounts: rows.map((r) => ({
      email: r.email || undefined,
      sub: r.sub || undefined,
      name: r.name || undefined,
      picture: r.picture || undefined,
      authMethod: r.auth_method || undefined,
      plan: r.plan || "free",
      renewalDue: r.renewal_due ? Number(r.renewal_due) : undefined,
      autoRenew: r.auto_renew !== false,
      orderId: r.order_id || undefined,
      userData: parseUserData(r.user_data),
      updatedAt: Number(r.updated_at) || Date.now(),
    })),
  });
});

app.get("/account", authMiddleware, async (req, res) => {
  await ensureTable();
  const email = String(req.query.email || "").trim().toLowerCase();
  const sub = String(req.query.sub || "").trim();
  if (!email && !sub) return res.status(400).json({ error: "email or sub required" });

  const { rows } = await pool.query(
    "SELECT * FROM paid_users WHERE email = $1 OR sub = $2 LIMIT 1",
    [email || "", sub || ""]
  );
  const r = rows[0];
  if (!r) return res.json({ found: false, plan: "free" });
  res.json({
    found: true,
    account: {
      email: r.email || undefined,
      sub: r.sub || undefined,
      name: r.name || undefined,
      picture: r.picture || undefined,
      authMethod: r.auth_method || undefined,
      plan: r.plan || "free",
      renewalDue: r.renewal_due ? Number(r.renewal_due) : undefined,
      autoRenew: r.auto_renew !== false,
      orderId: r.order_id || undefined,
      userData: parseUserData(r.user_data),
      updatedAt: Number(r.updated_at) || Date.now(),
    },
  });
});

app.post("/account", authMiddleware, async (req, res) => {
  await ensureTable();
  const b = req.body || {};
  const email = b.email ? String(b.email).trim().toLowerCase() : null;
  const sub = b.sub ? String(b.sub).trim() : null;
  const accountKey = email || sub;
  if (!accountKey) return res.status(400).json({ error: "email or sub required" });

  const { rows } = await pool.query(
    "SELECT account_key FROM paid_users WHERE account_key = $1 LIMIT 1",
    [accountKey]
  );
  const isNewUser = rows.length === 0;

  const userDataStr = b.userData ? JSON.stringify(b.userData) : null;

  await pool.query(
    `INSERT INTO paid_users (account_key, email, sub, name, picture, auth_method, plan, renewal_due, auto_renew, order_id, user_data, updated_at)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
     ON CONFLICT (account_key) DO UPDATE SET
       email = COALESCE(EXCLUDED.email, paid_users.email),
       sub = COALESCE(EXCLUDED.sub, paid_users.sub),
       name = COALESCE(EXCLUDED.name, paid_users.name),
       picture = COALESCE(EXCLUDED.picture, paid_users.picture),
       auth_method = COALESCE(EXCLUDED.auth_method, paid_users.auth_method),
       plan = EXCLUDED.plan,
       renewal_due = EXCLUDED.renewal_due,
       auto_renew = EXCLUDED.auto_renew,
       order_id = COALESCE(EXCLUDED.order_id, paid_users.order_id),
       user_data = COALESCE(EXCLUDED.user_data, paid_users.user_data),
       updated_at = EXCLUDED.updated_at`,
    [
      accountKey,
      email,
      sub,
      b.name || null,
      b.picture || null,
      b.authMethod || null,
      b.plan || "free",
      b.renewalDue ?? null,
      b.autoRenew !== false,
      b.orderId || null,
      userDataStr,
      b.updatedAt || Date.now(),
    ]
  );
  if (isNewUser && email) {
    sendWelcomeEmail(email, b.name || null).catch(() => {});
  }
  res.json({ success: true });
});

app.delete("/account", authMiddleware, async (req, res) => {
  await ensureTable();
  const email = String(req.body?.email || req.query.email || "").trim().toLowerCase();
  const sub = String(req.body?.sub || req.query.sub || "").trim();
  await pool.query("DELETE FROM paid_users WHERE email = $1 OR sub = $2 OR account_key = $3", [
    email || "",
    sub || "",
    email || sub || "",
  ]);
  res.json({ success: true });
});

// Runs automatically every 24 hours on server start. No cron job needed.
// Gates sends to once per 4 days per user based on last_emailed_at.
async function runDigest() {
  await ensureTable();

  const { rows } = await pool.query(
    `SELECT * FROM paid_users WHERE email IS NOT NULL AND email != ''`
  );

  const fourDaysMs = 4 * 24 * 60 * 60 * 1000;
  const now = Date.now();
  const eligible = rows.filter(
    (u) => u.last_emailed_at === null || Number(u.last_emailed_at) < now - fourDaysMs
  );

  if (!process.env.RESEND_API_KEY) {
    console.warn("[digest] RESEND_API_KEY is not set — skipping all sends.");
    return;
  }

  const studyTips = [
    "Try spaced repetition: review material 1 day, 3 days, 7 days, then 21 days after first seeing it.",
    "Use the Pomodoro Technique: 25 minutes of focused study, then a 5-minute break.",
    "Active recall beats re-reading. Close your notes and try to write down what you remember.",
    "Teach it back. Explain a concept out loud as if teaching someone else — gaps become obvious fast.",
    "Interleave subjects. Switching between topics in one session improves long-term retention.",
    "Test yourself before you feel ready. Retrieval practice is more effective than studying.",
    "Use the Feynman Technique: simplify any concept until you can explain it to a 10-year-old.",
    "Write summaries by hand — the slower pace helps encode information more deeply.",
    "Break big topics into chunks of 3–5 key ideas before diving into detail.",
    "Sleep matters. Memory consolidation happens during sleep, so study before bed.",
    "Eliminate distractions before you start. Even background music with lyrics can hurt recall.",
    "Review your mistakes more than your successes — errors are where the real learning is.",
  ];

  const didYouKnowFacts = [
    "Students who explain material to others retain up to 90% more than passive readers.",
    "Taking a test on material you haven't studied yet actually improves later learning.",
    "The average human attention span during lectures drops sharply after 10–15 minutes.",
    "Handwriting notes activates different (and deeper) cognitive processing than typing.",
    "Exercise before studying can improve memory retention by up to 20%.",
    "Colour-coding notes engages visual memory and can improve recall during exams.",
  ];

  const oneThings = [
    "Review 5 flashcards right now — it takes less than 3 minutes.",
    "Read one page of your notes and summarise it in a single sentence.",
    "Write down the 3 most important things you remember from your last study session.",
    "Set a 10-minute timer and tackle the topic you've been avoiding.",
    "Make one new flashcard for something you learned this week.",
  ];

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function buildEmail(user) {
    const name = user.name ? String(user.name).trim() : null;
    const greeting = name ? `Hi ${name},` : "Hi there,";
    const angleIndex = Math.floor(Math.random() * 5); // 0–4

    let subjectLine = "";
    let mainContent = "";

    if (angleIndex === 0) {
      // "You left off..."
      const updatedAt = user.updated_at ? Number(user.updated_at) : null;
      const daysAgo = updatedAt ? Math.round((now - updatedAt) / (24 * 60 * 60 * 1000)) : null;
      let userData = null;
      try { userData = user.user_data ? JSON.parse(user.user_data) : null; } catch { userData = null; }
      const topicMention = userData?.topic || userData?.subject || userData?.currentTopic || null;
      const daysText = daysAgo !== null && daysAgo >= 0
        ? `You were studying ${daysAgo === 0 ? "today" : daysAgo === 1 ? "yesterday" : `${daysAgo} days ago`} — ready to pick back up?`
        : "It's been a while — ready to pick back up?";
      const topicText = topicMention ? ` You left off on <strong>${topicMention}</strong>.` : "";
      subjectLine = name ? `Ready to pick back up, ${name}?` : "Ready to pick back up?";
      mainContent = `<p style="font-size:16px;line-height:1.6;color:#374151;">${daysText}${topicText}</p>`;
    } else if (angleIndex === 1) {
      // "Quick tip"
      const tip = pickRandom(studyTips);
      subjectLine = "A study tip for you ✏️";
      mainContent = `<p style="font-size:16px;line-height:1.6;color:#374151;"><strong>Quick study tip:</strong></p><p style="font-size:16px;line-height:1.6;color:#374151;background:#f3f4f6;padding:12px 16px;border-left:4px solid #6366f1;border-radius:4px;">${tip}</p>`;
    } else if (angleIndex === 2) {
      // "Did you know?"
      const fact = pickRandom(didYouKnowFacts);
      subjectLine = "Did you know this about studying? 🧠";
      mainContent = `<p style="font-size:16px;line-height:1.6;color:#374151;"><strong>Did you know?</strong></p><p style="font-size:16px;line-height:1.6;color:#374151;background:#f3f4f6;padding:12px 16px;border-left:4px solid #6366f1;border-radius:4px;">${fact}</p>`;
    } else if (angleIndex === 3) {
      // "Your streak is waiting"
      subjectLine = "Your streak is waiting for you 🔥";
      mainContent = `<p style="font-size:16px;line-height:1.6;color:#374151;">Consistency is the secret weapon of top students. Even 15 minutes today keeps your momentum alive.</p>`;
    } else {
      // "One thing"
      const action = pickRandom(oneThings);
      subjectLine = "One small thing you can do right now 📚";
      mainContent = `<p style="font-size:16px;line-height:1.6;color:#374151;"><strong>One small thing:</strong></p><p style="font-size:16px;line-height:1.6;color:#374151;background:#f3f4f6;padding:12px 16px;border-left:4px solid #6366f1;border-radius:4px;">${action}</p>`;
    }

    const htmlBody = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f9fafb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9fafb;padding:40px 0;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;padding:40px;box-shadow:0 1px 3px rgba(0,0,0,0.08);">
        <tr><td>
          <p style="font-size:24px;font-weight:700;color:#111827;margin:0 0 24px 0;">ExamGlow</p>
          <p style="font-size:16px;line-height:1.6;color:#374151;">${greeting}</p>
          ${mainContent}
          <p style="margin:32px 0;">
            <a href="https://examglow.com" style="display:inline-block;padding:12px 24px;background:#6366f1;color:#fff;border-radius:8px;text-decoration:none;font-weight:600;">Open ExamGlow →</a>
          </p>
          <hr style="border:none;border-top:1px solid #e5e7eb;margin:32px 0;">
          <p style="font-size:13px;color:#9ca3af;">You're receiving this because you have an ExamGlow account. To unsubscribe, reply to this email.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

    return { subjectLine, htmlBody, angleIndex };
  }

  let sent = 0;
  let skipped = rows.length - eligible.length;

  for (const user of eligible) {
    try {
      const { subjectLine, htmlBody, angleIndex } = buildEmail(user);
      const fromAddress =
        angleIndex === 0 ? "ExamGlow <reminder@examglow.com>"   // you left off
      : angleIndex === 1 ? "ExamGlow <tips@examglow.com>"       // quick tip
      : angleIndex === 2 ? "ExamGlow <tips@examglow.com>"       // did you know
      : angleIndex === 3 ? "ExamGlow <reminder@examglow.com>"   // streak waiting
      :                    "ExamGlow <reminder@examglow.com>";  // one thing
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [user.email],
          subject: subjectLine,
          html: htmlBody,
        }),
      });
      if (!response.ok) {
        const errText = await response.text();
        console.error(`[digest] Failed to send to ${user.email}: ${response.status} ${errText}`);
        skipped++;
        continue;
      }
      await pool.query(
        `UPDATE paid_users SET last_emailed_at = $1 WHERE account_key = $2`,
        [now, user.account_key]
      );
      sent++;
    } catch (err) {
      console.error(`[digest] Error sending to ${user.email}:`, err);
      skipped++;
    }
  }

  console.log(`[digest] Done — sent: ${sent}, skipped: ${skipped}`);
}

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`ExamGlow Render accounts API running on :${port}`);
  // Run once on startup, then every 24 hours
  runDigest().catch((err) => console.error("[digest] Error on startup run:", err));
  setInterval(() => {
    runDigest().catch((err) => console.error("[digest] Error on interval run:", err));
  }, 24 * 60 * 60 * 1000);
});
