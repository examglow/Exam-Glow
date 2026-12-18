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
  const LOGO_URL = "https://examglow.com/logo-mark.png";
  const htmlBody = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>Welcome to ExamGlow</title>
<style>
  :root { color-scheme: light only; }
  body { margin:0; padding:0; background-color:#ffffff !important; color:#111111 !important; }
  a { color:#111111 !important; }
  img { border:0; display:block; }
</style>
</head>
<body style="margin:0;padding:0;background-color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#ffffff;width:100%;">
  <tr><td style="padding:28px 36px 20px 36px;">
    <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="40" height="40" style="display:block;border-radius:9px;" />
  </td></tr>
  <tr><td style="background-color:#f0ede6;padding:36px 36px 32px 36px;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%"><tr>
      <td style="vertical-align:middle;padding-right:24px;width:88px;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="80" height="80" style="display:block;border-radius:18px;" />
      </td>
      <td style="vertical-align:middle;">
        <p style="margin:0 0 8px 0;font-size:26px;font-weight:700;line-height:1.25;color:#111111;font-family:Georgia,'Times New Roman',serif;">Your study plan<br>is ready.</p>
        <p style="margin:0;font-size:14px;color:#666666;line-height:1.5;">Every note, flashcard and quiz — personalised to you.</p>
      </td>
    </tr></table>
  </td></tr>
  <tr><td style="padding:36px 36px 0 36px;">
    <p style="margin:0 0 6px 0;font-size:13px;color:#9ca3af;letter-spacing:0.3px;">Hi ${firstName || "there"},</p>
    <p style="margin:0 0 20px 0;font-size:28px;font-weight:700;line-height:1.3;color:#111111;font-family:Georgia,'Times New Roman',serif;">Your ExamGlow account is live.</p>
    <p style="margin:0 0 20px 0;font-size:16px;line-height:1.75;color:#374151;">ExamGlow turns your notes and syllabus into a personalised study plan — flashcards, practice questions, and an AI tutor that knows your subject inside out.</p>
    <p style="margin:0 0 24px 0;font-size:16px;line-height:1.75;color:#374151;">Every month thousands of students use ExamGlow to go from overwhelmed to confident. The ones who do best aren&rsquo;t the ones who study the hardest — they&rsquo;re the ones who study the smartest. That&rsquo;s exactly what ExamGlow helps you do.</p>
  </td></tr>
  <tr><td style="padding:0 36px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;"> </td></tr></table></td></tr>
  <tr><td style="padding:28px 36px 4px 36px;">
    <p style="margin:0 0 20px 0;font-size:16px;line-height:1.75;color:#374151;">Here&rsquo;s how to get started:</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="padding:12px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;"><strong style="color:#111111;margin-right:12px;">01</strong>Upload your syllabus or class notes</td></tr>
      <tr><td style="padding:12px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;"><strong style="color:#111111;margin-right:12px;">02</strong>Get your personalised study plan in seconds</td></tr>
      <tr><td style="padding:12px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;"><strong style="color:#111111;margin-right:12px;">03</strong>Practice with flashcards and quizzes</td></tr>
      <tr><td style="padding:12px 0;font-size:15px;color:#374151;"><strong style="color:#111111;margin-right:12px;">04</strong>Ask your AI tutor anything, any time</td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:28px 36px 36px 36px;">
    <a href="https://examglow.com" style="display:inline-block;padding:14px 28px;background-color:#111111;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;">Start studying &#8594;</a>
  </td></tr>
  <tr><td style="padding:0 36px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;"> </td></tr></table></td></tr>
  <tr><td style="padding:0 36px 40px 36px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5edd6;">
      <tr><td style="padding:28px 28px 24px 28px;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="44" height="44" style="display:block;border-radius:10px;margin-bottom:16px;" />
        <p style="margin:0 0 6px 0;font-size:20px;font-weight:700;color:#111111;font-family:Georgia,'Times New Roman',serif;">ExamGlow Pro</p>
        <p style="margin:0 0 14px 0;font-size:14px;color:#555555;line-height:1.6;">Unlock unlimited chapters, unlimited AI messages, and your full personalised study plan. No paywalls, no limits — just everything you need to ace your exams.</p>
        <p style="margin:0;font-size:12px;color:#999999;">Free plan: 5 chapters &bull; 3 AI messages &nbsp;&bull;&nbsp; Pro: Unlimited everything</p>
      </td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:20px 36px 32px 36px;border-top:1px solid #e5e7eb;">
    <p style="margin:0;font-size:12px;color:#9ca3af;line-height:1.8;">You&rsquo;re receiving this because you just created an ExamGlow account. Questions? Just reply to this email.<br>To unsubscribe, reply with &ldquo;unsubscribe&rdquo;.</p>
  </td></tr></table>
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
        subject: firstName ? `Welcome to ExamGlow, ${firstName}` : "Welcome to ExamGlow",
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

async function sendUpgradeEmail(email, name, plan) {
  if (!process.env.RESEND_API_KEY) return;
  const firstName = name ? String(name).trim().split(" ")[0] : null;
  const LOGO_URL = "https://examglow.com/logo-mark.png";
  const planLabel = plan === "weekly" ? "Weekly" : plan === "monthly" ? "Monthly" : plan === "termly" ? "Term Pass" : plan === "yearly" ? "Complete" : plan === "exam-pass" ? "Exam Pass" : "Pro";
  const htmlBody = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>You're on ExamGlow ${planLabel}</title>
<style>
  :root { color-scheme: light only; }
  body { margin:0; padding:0; background-color:#ffffff !important; color:#111111 !important; }
  a { color:#111111 !important; }
  img { border:0; display:block; }
</style>
</head>
<body style="margin:0;padding:0;background-color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#ffffff;width:100%;">
  <tr><td style="padding:28px 36px 20px 36px;">
    <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="40" height="40" style="display:block;border-radius:9px;" />
  </td></tr>
  <tr><td style="background-color:#f0ede6;padding:36px 36px 32px 36px;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%"><tr>
      <td style="vertical-align:middle;padding-right:24px;width:88px;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="80" height="80" style="display:block;border-radius:18px;" />
      </td>
      <td style="vertical-align:middle;">
        <p style="margin:0 0 8px 0;font-size:26px;font-weight:700;line-height:1.25;color:#111111;font-family:Georgia,'Times New Roman',serif;">Full access<br>unlocked.</p>
        <p style="margin:0;font-size:14px;color:#666666;line-height:1.5;">Your ${planLabel} plan is now active.</p>
      </td>
    </tr></table>
  </td></tr>
  <tr><td style="padding:36px 36px 0 36px;">
    <p style="margin:0 0 6px 0;font-size:13px;color:#9ca3af;letter-spacing:0.3px;">Hi ${firstName || "there"},</p>
    <p style="margin:0 0 20px 0;font-size:28px;font-weight:700;line-height:1.3;color:#111111;font-family:Georgia,'Times New Roman',serif;">You&rsquo;re now on ExamGlow ${planLabel}.</p>
    <p style="margin:0 0 20px 0;font-size:16px;line-height:1.75;color:#374151;">Thank you for upgrading. Your account now has full access to everything ExamGlow has to offer — no limits, no paywalls, no interruptions.</p>
    <p style="margin:0 0 24px 0;font-size:16px;line-height:1.75;color:#374151;">From this moment, every chapter, every flashcard, every practice question and every AI message is yours. We built ExamGlow to give students an unfair advantage — and now you have it.</p>
  </td></tr>
  <tr><td style="padding:0 36px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;"> </td></tr></table></td></tr>
  <tr><td style="padding:28px 36px 4px 36px;">
    <p style="margin:0 0 20px 0;font-size:16px;font-weight:700;color:#111111;">What&rsquo;s now unlocked:</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="padding:12px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;"><strong style="color:#111111;">Unlimited chapters</strong> &mdash; every topic across all subjects</td></tr>
      <tr><td style="padding:12px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;"><strong style="color:#111111;">Unlimited AI messages</strong> &mdash; ask your tutor as much as you need</td></tr>
      <tr><td style="padding:12px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;"><strong style="color:#111111;">Full personalised study plan</strong> &mdash; built around your syllabus and exam date</td></tr>
      <tr><td style="padding:12px 0;font-size:15px;color:#374151;"><strong style="color:#111111;">All flashcards and quizzes</strong> &mdash; across every chapter and subject</td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:28px 36px 36px 36px;">
    <a href="https://examglow.com" style="display:inline-block;padding:14px 28px;background-color:#111111;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;">Open ExamGlow &#8594;</a>
  </td></tr>
  <tr><td style="padding:0 36px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;"> </td></tr></table></td></tr>
  <tr><td style="padding:0 36px 40px 36px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5edd6;">
      <tr><td style="padding:28px 28px 24px 28px;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="44" height="44" style="display:block;border-radius:10px;margin-bottom:16px;" />
        <p style="margin:0 0 6px 0;font-size:20px;font-weight:700;color:#111111;font-family:Georgia,'Times New Roman',serif;">ExamGlow ${planLabel}</p>
        <p style="margin:0 0 14px 0;font-size:14px;color:#555555;line-height:1.6;">Active subscription &bull; Full access enabled. Everything is unlocked and ready for you.</p>
        <p style="margin:0;font-size:12px;color:#999999;">Questions about your plan? Just reply to this email.</p>
      </td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:20px 36px 32px 36px;border-top:1px solid #e5e7eb;">
    <p style="margin:0;font-size:12px;color:#9ca3af;line-height:1.8;">You&rsquo;re receiving this because you upgraded your ExamGlow account.<br>To unsubscribe from non-billing emails, reply with &ldquo;unsubscribe&rdquo;.</p>
  </td></tr></table>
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
        from: "ExamGlow <upgrade@examglow.com>",
        to: [email],
        subject: `You're now on ExamGlow ${planLabel} 🎉`,
        html: htmlBody,
      }),
    });
    if (!res.ok) {
      const err = await res.text();
      console.error(`[upgrade] Failed to send to ${email}: ${res.status} ${err}`);
    } else {
      console.log(`[upgrade] Sent to ${email}`);
    }
  } catch (err) {
    console.error(`[upgrade] Error sending to ${email}:`, err);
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
  } else if (!isNewUser && email && b.plan && b.plan !== "free") {
    // Check if they just upgraded from free
    const { rows: prevRows } = await pool.query(
      "SELECT plan FROM paid_users WHERE account_key = $1 LIMIT 1",
      [accountKey]
    );
    const prevPlan = prevRows[0]?.plan || "free";
    if (prevPlan === "free") {
      sendUpgradeEmail(email, b.name || null, b.plan).catch(() => {});
    }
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
// Pass forceAll=true to bypass the gate (for testing).
async function runDigest({ forceAll = false } = {}) {
  await ensureTable();

  const { rows } = await pool.query(
    `SELECT * FROM paid_users WHERE email IS NOT NULL AND email != ''`
  );

  const fourDaysMs = 4 * 24 * 60 * 60 * 1000;
  const now = Date.now();
  const eligible = forceAll
    ? rows
    : rows.filter((u) => u.last_emailed_at === null || Number(u.last_emailed_at) < now - fourDaysMs);

  if (!process.env.RESEND_API_KEY) {
    console.warn("[digest] RESEND_API_KEY is not set — skipping all sends.");
    return { sent: 0, skipped: rows.length };
  }

  const LOGO_URL = "https://examglow.com/logo-mark.png";

  const nudges = [
    // 1 — you left off (personalised with time + topic)
    {
      subject: (n) => n ? `${n}, your study plan is waiting` : "Your study plan is waiting",
      tag: "Pick Up Where You Left Off",
      headline: (user) => {
        const daysAgo = user.updated_at ? Math.round((now - Number(user.updated_at)) / 86400000) : null;
        if (daysAgo === null) return "It's been a while.";
        if (daysAgo === 0) return "You were just here.";
        if (daysAgo === 1) return "You studied yesterday.";
        if (daysAgo <= 3) return `${daysAgo} days since your last session.`;
        if (daysAgo <= 7) return `A week without studying.`;
        return `${daysAgo} days since your last session.`;
      },
      body: (user) => {
        const daysAgo = user.updated_at ? Math.round((now - Number(user.updated_at)) / 86400000) : null;
        let userData = null;
        try { userData = user.user_data ? JSON.parse(user.user_data) : null; } catch {}
        const topic = userData?.topic || userData?.subject || userData?.currentTopic || null;
        const timeMsg = daysAgo === null ? "It's been a while since your last session."
          : daysAgo === 0 ? "You were active earlier today — great work."
          : daysAgo === 1 ? "You had a session yesterday."
          : `Your last session was ${daysAgo} days ago.`;
        const topicMsg = topic
          ? `You were working on <strong>${topic}</strong>. Your notes and flashcards for that topic are ready to go.`
          : `Your notes, flashcards, and practice questions are all saved and ready.`;
        return `${timeMsg} ${topicMsg} Picking up for even 15 minutes today will make a real difference.`;
      },
      cta: "Continue Studying",
    },
    // 2 — streak
    {
      subject: (n) => n ? `Don't break your streak, ${n}` : "Don't break your streak",
      tag: "Study Consistency",
      headline: () => "Consistency is everything.",
      body: () => `The students who perform best aren't the ones who cram the night before — they're the ones who study a little, often. Your ExamGlow study plan is built around that exact approach. Showing up today, even for a short session, keeps everything fresh and builds the kind of confidence that holds up under exam pressure.`,
      cta: "Open My Study Plan",
    },
    // 3 — checking in
    {
      subject: (n) => n ? `Checking in on you, ${n}` : "Just checking in",
      tag: "From the ExamGlow Team",
      headline: () => "How's the studying going?",
      body: (user) => {
        let userData = null;
        try { userData = user.user_data ? JSON.parse(user.user_data) : null; } catch {}
        const topic = userData?.topic || userData?.subject || null;
        return topic
          ? `We noticed you've been working through <strong>${topic}</strong> — that's a solid topic to have under your belt. We just wanted to check in and remind you that your notes, flashcards, and AI tutor are ready whenever you are. No pressure, just here when you need us.`
          : `We just wanted to check in. Life gets busy — we get it. But your notes, flashcards, and AI tutor are all sitting here ready for you. Even a short session keeps the momentum going.`;
      },
      cta: "Open ExamGlow",
    },
    // 4 — memory fades
    {
      subject: (n) => n ? `${n}, memory fades faster than you think` : "Memory fades faster than you think",
      tag: "Study Science",
      headline: () => "Review before you forget.",
      body: () => `Without review, most people forget up to 70% of new information within 24 hours. The good news? A short review session resets the clock entirely. ExamGlow's flashcards and practice questions are designed around spaced repetition — the most effective review method proven by research. Jump in for 10 minutes and lock in what you've already worked for.`,
      cta: "Review Now",
    },
    // 5 — exam pressure
    {
      subject: (n) => n ? `${n}, exams don't move — but you can` : "Exams don't move — but you can",
      tag: "Heads Up",
      headline: () => "Every day counts.",
      body: () => `Exams have a fixed date. The gap between where you are now and where you need to be closes a little every time you study — and widens every time you don't. ExamGlow has your practice questions, your notes, and your study plan all in one place. Use it today and walk into that exam with confidence, not panic.`,
      cta: "Start a Session",
    },
    // 6 — you've got this
    {
      subject: (n) => n ? `You've got this, ${n}` : "You've got this",
      tag: "A Note from ExamGlow",
      headline: () => "A quick word of encouragement.",
      body: () => `Studying is genuinely hard. Staying consistent is even harder. But the fact that you signed up and started already puts you ahead of most students. ExamGlow is here to make the process easier — not to add pressure. Come back when you're ready. Everything is exactly where you left it.`,
      cta: "Open ExamGlow",
    },
    // 7 — 15 minutes
    {
      subject: (n) => n ? `${n}, 15 minutes is all it takes` : "15 minutes is all it takes",
      tag: "Quick Session",
      headline: () => "Short sessions work.",
      body: () => `You don't need a free afternoon to make progress. Research consistently shows that short, focused study sessions are more effective than long, exhausting ones. Set a 15-minute timer, open ExamGlow, and work through a handful of flashcards or a practice question. That's it. Small sessions add up faster than you'd expect.`,
      cta: "Start a 15-Minute Session",
    },
    // 8 — AI tutor
    {
      subject: (n) => n ? `${n}, your AI tutor is ready` : "Your AI tutor is ready",
      tag: "ExamGlow AI",
      headline: () => "Ask anything, any time.",
      body: () => `Stuck on a concept? Can't figure out how to approach a question? Not sure if your answer is right? Your ExamGlow AI tutor knows your subject material and is available 24/7. It won't judge you for asking the same question twice. Just ask — it's one of the most useful tools you have right now.`,
      cta: "Ask My Tutor",
    },
    // 9 — progress
    {
      subject: (n) => n ? `${n}, look how far you've come` : "Look how far you've come",
      tag: "Your Progress",
      headline: () => "You're further than you think.",
      body: () => `Every session you've put in has added up — even the short ones, even the ones where you felt like you weren't retaining anything. Progress in studying is rarely linear, but it's always there. Keep building on what you've already done. Your future self, sitting in that exam room, will be grateful you did.`,
      cta: "Keep Going",
    },
    // 10 — weekend
    {
      subject: (n) => n ? `Use the weekend wisely, ${n}` : "Use the weekend wisely",
      tag: "Weekend Reminder",
      headline: () => "Make the most of your time.",
      body: () => `Weekends are where good students pull ahead. Even a single focused session over the weekend keeps everything fresh and means you start the week in a stronger position. It doesn't have to be long — an hour with ExamGlow covers more ground than you'd think.`,
      cta: "Open ExamGlow",
    },
    // 11 — don't lose it
    {
      subject: (n) => n ? `Don't lose what you've built, ${n}` : "Don't lose what you've built",
      tag: "Study Reminder",
      headline: () => "Keep your momentum.",
      body: () => `You've put real effort into your studying. The notes are saved. The flashcards are ready. The practice questions are there. All of that work is waiting for you — but only review keeps it locked in. Come back today and make sure everything you've worked for sticks.`,
      cta: "Review My Material",
    },
    // 12 — one small thing
    {
      subject: (n) => n ? `One small thing today, ${n}` : "One small thing today",
      tag: "Quick Action",
      headline: () => "Start small. It adds up.",
      body: () => {
        const actions = [
          "Go through 5 flashcards — it takes under 3 minutes and keeps your recall sharp.",
          "Read through one page of your notes and write a one-sentence summary of it.",
          "Write down the 3 most important things you can remember from your last study session.",
          "Spend 10 minutes on the topic you've been putting off — just 10 minutes.",
          "Create one new flashcard for something you studied this week.",
        ];
        return `Here's a small thing you can do right now: ${actions[Math.floor(Math.random() * actions.length)]} Small actions done consistently are what good exam results are made of.`;
      },
      cta: "Open ExamGlow",
    },
  ];

  function buildEmail(user) {
    const name = user.name ? String(user.name).trim().split(" ")[0] : null;
    const nudge = nudges[Math.floor(Math.random() * nudges.length)];
    const subjectLine = nudge.subject(name);
    const headlineText = typeof nudge.headline === "function" ? nudge.headline(user) : nudge.headline;
    const bodyText = nudge.body(user);
    const greeting = name ? `Hi ${name},` : "Hi there,";

    const htmlBody = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${subjectLine}</title>
<style>
  :root { color-scheme: light only; }
  body { margin:0; padding:0; background-color:#ffffff !important; color:#111111 !important; }
  a { color:#111111 !important; }
  img { border:0; display:block; }
</style>
</head>
<body style="margin:0;padding:0;background-color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#ffffff;width:100%;">
  <tr><td style="padding:28px 36px 20px 36px;">
    <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="40" height="40" style="display:block;border-radius:9px;" />
  </td></tr>
  <tr><td style="background-color:#f0ede6;padding:36px 36px 32px 36px;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%"><tr>
      <td style="vertical-align:middle;padding-right:24px;width:88px;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="80" height="80" style="display:block;border-radius:18px;" />
      </td>
      <td style="vertical-align:middle;">
        <p style="margin:0 0 8px 0;font-size:26px;font-weight:700;line-height:1.25;color:#111111;font-family:Georgia,'Times New Roman',serif;">${headlineText}</p>
        <p style="margin:0;font-size:14px;color:#666666;line-height:1.5;">${nudge.tag}</p>
      </td>
    </tr></table>
  </td></tr>
  <tr><td style="padding:36px 36px 0 36px;">
    <p style="margin:0 0 6px 0;font-size:13px;color:#9ca3af;letter-spacing:0.3px;">${greeting}</p>
    <p style="margin:0 0 24px 0;font-size:16px;line-height:1.75;color:#374151;">${bodyText}</p>
  </td></tr>
  <tr><td style="padding:0 36px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;"> </td></tr></table></td></tr>
  <tr><td style="padding:28px 36px 36px 36px;">
    <a href="https://examglow.com" style="display:inline-block;padding:14px 28px;background-color:#111111;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;">${nudge.cta} &#8594;</a>
  </td></tr>
  <tr><td style="padding:0 36px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;"> </td></tr></table></td></tr>
  <tr><td style="padding:0 36px 40px 36px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5edd6;">
      <tr><td style="padding:28px 28px 24px 28px;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="44" height="44" style="display:block;border-radius:10px;margin-bottom:16px;" />
        <p style="margin:0 0 6px 0;font-size:20px;font-weight:700;color:#111111;font-family:Georgia,'Times New Roman',serif;">ExamGlow</p>
        <p style="margin:0 0 14px 0;font-size:14px;color:#555555;line-height:1.6;">Your notes, flashcards, quizzes and AI tutor — all in one place. Pick up wherever you left off.</p>
        <p style="margin:0;font-size:12px;color:#999999;">Free: 5 chapters &bull; 3 AI messages &nbsp;&bull;&nbsp; Pro: Unlimited everything</p>
      </td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:20px 36px 32px 36px;border-top:1px solid #e5e7eb;">
    <p style="margin:0;font-size:12px;color:#9ca3af;line-height:1.8;">You have an ExamGlow account. To unsubscribe, reply with &ldquo;unsubscribe&rdquo;.</p>
  </td></tr></table>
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
  return { sent, skipped };
}

// One-shot blast to ALL users regardless of last_emailed_at — for testing
app.post("/send-blast", authMiddleware, async (_req, res) => {
  const result = await runDigest({ forceAll: true }).catch((err) => {
    console.error("[blast] Error:", err);
    return { sent: 0, skipped: 0, error: String(err) };
  });
  res.json(result);
});

async function ensureTopicImagesTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS topic_images (
      image_key TEXT PRIMARY KEY,
      subject_id TEXT NOT NULL,
      chapter_number INTEGER NOT NULL,
      topic_title TEXT NOT NULL,
      image_data TEXT NOT NULL,
      updated_at BIGINT NOT NULL
    );
  `);
}

app.get("/topic-images", authMiddleware, async (req, res) => {
  await ensureTopicImagesTable();
  const subjectId = req.query.subject ? String(req.query.subject).trim() : "";
  const { rows } = subjectId
    ? await pool.query("SELECT * FROM topic_images WHERE subject_id = $1 ORDER BY updated_at DESC", [subjectId])
    : await pool.query("SELECT * FROM topic_images ORDER BY updated_at DESC");
  res.json({
    images: rows.map((r) => ({
      imageKey: r.image_key,
      subjectId: r.subject_id,
      chapterNumber: Number(r.chapter_number),
      topicTitle: r.topic_title,
      imageData: r.image_data,
      updatedAt: Number(r.updated_at) || Date.now(),
    })),
  });
});

app.post("/topic-images", authMiddleware, async (req, res) => {
  await ensureTopicImagesTable();
  const b = req.body || {};
  const imageKey = String(b.imageKey || "").trim();
  const subjectId = String(b.subjectId || "").trim();
  const chapterNumber = Number(b.chapterNumber) || 0;
  const topicTitle = String(b.topicTitle || "").trim();
  const imageData = String(b.imageData || "").trim();
  if (!imageKey || !subjectId || !topicTitle || !imageData) {
    return res.status(400).json({ error: "imageKey, subjectId, topicTitle, and imageData required" });
  }
  await pool.query(
    `INSERT INTO topic_images (image_key, subject_id, chapter_number, topic_title, image_data, updated_at)
     VALUES ($1,$2,$3,$4,$5,$6)
     ON CONFLICT (image_key) DO UPDATE SET
       image_data = EXCLUDED.image_data,
       updated_at = EXCLUDED.updated_at`,
    [imageKey, subjectId, chapterNumber, topicTitle, imageData, Date.now()]
  );
  res.json({ success: true });
});

app.delete("/topic-images", authMiddleware, async (req, res) => {
  await ensureTopicImagesTable();
  const imageKey = String(req.body?.imageKey || req.query.imageKey || "").trim();
  if (!imageKey) return res.status(400).json({ error: "imageKey required" });
  await pool.query("DELETE FROM topic_images WHERE image_key = $1", [imageKey]);
  res.json({ success: true });
});

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`ExamGlow Render accounts API running on :${port}`);
  // Run once on startup, then every 24 hours
  runDigest().catch((err) => console.error("[digest] Error on startup run:", err));
  setInterval(() => {
    runDigest().catch((err) => console.error("[digest] Error on interval run:", err));
  }, 24 * 60 * 60 * 1000);
});
