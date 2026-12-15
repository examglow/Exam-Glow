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

  const nudges = [
    {
      subject: (name) => name ? `Ready to pick back up, ${name}?` : "Ready to pick back up?",
      headline: "You left off here.",
      body: (user) => {
        const updatedAt = user.updated_at ? Number(user.updated_at) : null;
        const daysAgo = updatedAt ? Math.round((now - updatedAt) / (24 * 60 * 60 * 1000)) : null;
        let userData = null;
        try { userData = user.user_data ? JSON.parse(user.user_data) : null; } catch {}
        const topic = userData?.topic || userData?.subject || userData?.currentTopic || null;
        const when = daysAgo !== null && daysAgo >= 0
          ? daysAgo === 0 ? "You were studying earlier today."
          : daysAgo === 1 ? "You were studying yesterday."
          : `You were last here ${daysAgo} days ago.`
          : "It's been a while since you last studied.";
        return topic
          ? `${when} You left off on <strong style="color:#a78bfa;">${topic}</strong>. Pick up where you left off and keep the momentum going.`
          : `${when} Your study plan is waiting — even 15 minutes today makes a difference.`;
      },
      cta: "Continue studying →",
    },
    {
      subject: (name) => name ? `${name}, your streak is waiting 🔥` : "Your streak is waiting 🔥",
      headline: "Consistency wins.",
      body: () => `The students who score highest aren't the ones who cram — they're the ones who show up every few days. Your study plan is still here, right where you left it.`,
      cta: "Keep your streak →",
    },
    {
      subject: (name) => name ? `One small thing, ${name} 📚` : "One small thing 📚",
      headline: "Just one thing.",
      body: () => {
        const actions = [
          "Review 5 flashcards. It takes less than 3 minutes and your memory will thank you.",
          "Read one page of your notes and write a single sentence summary.",
          "Write down the 3 most important things you remember from your last session.",
          "Set a 10-minute timer and tackle the topic you've been avoiding.",
          "Make one new flashcard for something you learned this week.",
        ];
        return actions[Math.floor(Math.random() * actions.length)];
      },
      cta: "Open ExamGlow →",
    },
    {
      subject: (name) => name ? `Don't lose it, ${name}` : "Don't lose what you've built",
      headline: "You've put in the work.",
      body: () => `Memory fades fast without review — but you don't need hours. A short session today is enough to lock in everything you've already studied. Don't let it slip.`,
      cta: "Review now →",
    },
  ];

  function buildEmail(user) {
    const name = user.name ? String(user.name).trim().split(" ")[0] : null;
    const nudge = nudges[Math.floor(Math.random() * nudges.length)];
    const subjectLine = nudge.subject(name);
    const bodyText = nudge.body(user);
    const greeting = name ? `Hi ${name},` : "Hi there,";

    const htmlBody = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${subjectLine}</title>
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
          <p style="margin:0 0 6px 0;font-size:11px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:#a78bfa;">Study Reminder</p>
          <p style="margin:0 0 20px 0;font-size:26px;font-weight:700;color:#ffffff;line-height:1.25;">${nudge.headline}</p>

          <!-- Divider -->
          <div style="border-top:1px solid #2a2a2a;margin-bottom:24px;"></div>

          <!-- Greeting + body -->
          <p style="margin:0 0 12px 0;font-size:15px;color:#d4d4d8;line-height:1.7;">${greeting}</p>
          <p style="margin:0 0 32px 0;font-size:15px;color:#d4d4d8;line-height:1.7;">${bodyText}</p>

          <!-- CTA -->
          <table cellpadding="0" cellspacing="0" width="100%">
            <tr><td align="center">
              <a href="https://examglow.com" style="display:inline-block;padding:14px 36px;background:#a78bfa;color:#0f0f0f;border-radius:10px;text-decoration:none;font-weight:700;font-size:15px;letter-spacing:-0.2px;">
                ${nudge.cta}
              </a>
            </td></tr>
          </table>

        </td></tr>

        <!-- Footer -->
        <tr><td align="center" style="padding-top:28px;">
          <p style="margin:0;font-size:12px;color:#52525b;line-height:1.6;">
            You're receiving this because you have an ExamGlow account.<br>
            To unsubscribe, reply to this email.
          </p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;

    return { subjectLine, htmlBody };
  }

  let sent = 0;
  let skipped = rows.length - eligible.length;

  for (const user of eligible) {
    try {
      const { subjectLine, htmlBody } = buildEmail(user);
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "ExamGlow <reminder@examglow.com>",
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
