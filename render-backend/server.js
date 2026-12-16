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
  body { margin:0;padding:0;background-color:#f2f2f2 !important;color:#111 !important; }
  a { color:#111 !important; }
</style>
</head>
<body style="margin:0;padding:0;background-color:#f2f2f2;font-family:Georgia,'Times New Roman',Times,serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f2f2f2;padding:32px 0;">
<tr><td align="center" style="padding:0 16px;">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;">

  <!-- Logo -->
  <tr><td style="padding:24px 32px 20px 32px;background-color:#ffffff;">
    <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="36" height="36" style="display:block;border-radius:8px;" />
  </td></tr>
  <!-- Banner -->
  <tr><td style="background-color:#f0ede6;padding:36px 32px 36px 32px;text-align:left;">
    <table cellpadding="0" cellspacing="0"><tr>
      <td style="padding-right:20px;vertical-align:middle;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="72" height="72" style="display:block;border-radius:16px;box-shadow:0 2px 8px rgba(0,0,0,0.12);" />
      </td>
      <td style="vertical-align:middle;">
        <p style="margin:0;font-size:22px;font-weight:700;line-height:1.25;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">Your study plan is ready.</p>
        <p style="margin:12px 0 0 0;font-size:14px;color:#555555;font-family:Georgia,serif;font-style:italic;">Every note, flashcard and quiz — personalised to you.</p>
      </td>
    </tr></table>
  </td></tr>
  <!-- Body -->
  <tr><td style="padding:28px 32px 0 32px;background-color:#ffffff;">
    
    <p style="margin:0 0 4px 0;font-size:13px;color:#9ca3af;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Hi ${firstName || "there"},</p>
    <p style="margin:0 0 20px 0;font-size:26px;font-weight:700;line-height:1.3;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">Your ExamGlow account is live.</p>
    <p style="margin:0 0 20px 0;font-size:16px;line-height:1.75;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">ExamGlow turns your notes and syllabus into a personalised study plan — flashcards, practice questions, and an AI tutor that knows your subject.</p>

  </td></tr>
  <tr><td style="padding:0 32px;background-color:#ffffff;">
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:4px;">
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;margin-right:12px;">01</strong>Upload your syllabus or class notes</td></tr>
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;margin-right:12px;">02</strong>Get your personalised study plan</td></tr>
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;margin-right:12px;">03</strong>Practice with flashcards and quizzes</td></tr>
      <tr><td style="padding:11px 0;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;margin-right:12px;">04</strong>Ask your AI tutor anything, any time</td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:20px 32px 0 32px;background-color:#ffffff;"><table width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
  <!-- CTA -->
  <tr><td style="padding:0 32px 28px 32px;background-color:#ffffff;">
    <a href="https://examglow.com" style="display:inline-block;padding:13px 26px;background-color:#111111;color:#ffffff !important;text-decoration:none;font-size:15px;font-weight:600;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Start studying &#8594;</a>
  </td></tr>
  <tr><td style="padding:0 32px;background-color:#ffffff;"><table width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
  <!-- Feature card -->
  <tr><td style="padding:0 32px 32px 32px;background-color:#ffffff;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5edd6;padding:0;">
      <tr><td style="padding:24px 24px 20px 24px;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="44" height="44" style="display:block;border-radius:10px;margin-bottom:14px;" />
        <p style="margin:0 0 6px 0;font-size:19px;font-weight:700;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">ExamGlow Pro</p>
        <p style="margin:0 0 14px 0;font-size:14px;color:#555555;line-height:1.5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Unlimited chapters, unlimited AI messages, full study plan — no limits.</p>
        <p style="margin:0;font-size:12px;color:#888888;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Free plan: 5 chapters &bull; 3 AI messages &nbsp;&bull;&nbsp; Pro: Unlimited everything</p>
      </td></tr>
    </table>
  </td></tr>
  <!-- Footer -->
  <tr><td style="padding:16px 32px 24px 32px;border-top:1px solid #e5e7eb;background-color:#ffffff;">
    <p style="margin:0;font-size:12px;color:#9ca3af;line-height:1.7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">You&rsquo;re receiving this because you just created an ExamGlow account. Questions? Just reply.<br>To unsubscribe, reply with &ldquo;unsubscribe&rdquo;.</p>
  </td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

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
  body { margin:0;padding:0;background-color:#f2f2f2 !important;color:#111 !important; }
  a { color:#111 !important; }
</style>
</head>
<body style="margin:0;padding:0;background-color:#f2f2f2;font-family:Georgia,'Times New Roman',Times,serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f2f2f2;padding:32px 0;">
<tr><td align="center" style="padding:0 16px;">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;">

  <!-- Logo -->
  <tr><td style="padding:24px 32px 20px 32px;background-color:#ffffff;">
    <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="36" height="36" style="display:block;border-radius:8px;" />
  </td></tr>
  <!-- Banner -->
  <tr><td style="background-color:#f0ede6;padding:36px 32px 36px 32px;text-align:left;">
    <table cellpadding="0" cellspacing="0"><tr>
      <td style="padding-right:20px;vertical-align:middle;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="72" height="72" style="display:block;border-radius:16px;box-shadow:0 2px 8px rgba(0,0,0,0.12);" />
      </td>
      <td style="vertical-align:middle;">
        <p style="margin:0;font-size:22px;font-weight:700;line-height:1.25;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">Full access unlocked.</p>
        <p style="margin:12px 0 0 0;font-size:14px;color:#555555;font-family:Georgia,serif;font-style:italic;">Your ${planLabel} plan is now active.</p>
      </td>
    </tr></table>
  </td></tr>
  <!-- Body -->
  <tr><td style="padding:28px 32px 0 32px;background-color:#ffffff;">
    
    <p style="margin:0 0 4px 0;font-size:13px;color:#9ca3af;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Hi ${firstName || "there"},</p>
    <p style="margin:0 0 20px 0;font-size:26px;font-weight:700;line-height:1.3;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">You&rsquo;re now on ExamGlow ${planLabel}.</p>
    <p style="margin:0 0 20px 0;font-size:16px;line-height:1.75;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Thank you for upgrading. Your account now has full access &mdash; no limits on chapters, AI messages, or any other feature.</p>

  </td></tr>
  <tr><td style="padding:0 32px;background-color:#ffffff;">
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:4px;">
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;">Unlimited chapters</strong> &mdash; every topic across all subjects</td></tr>
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;">Unlimited AI messages</strong> &mdash; ask your tutor as much as you need</td></tr>
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;">Full study plan</strong> &mdash; personalised to your syllabus and exam date</td></tr>
      <tr><td style="padding:11px 0;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;">All flashcards and quizzes</strong> &mdash; across every chapter</td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:20px 32px 0 32px;background-color:#ffffff;"><table width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
  <!-- CTA -->
  <tr><td style="padding:0 32px 28px 32px;background-color:#ffffff;">
    <a href="https://examglow.com" style="display:inline-block;padding:13px 26px;background-color:#111111;color:#ffffff !important;text-decoration:none;font-size:15px;font-weight:600;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Open ExamGlow &#8594;</a>
  </td></tr>
  <tr><td style="padding:0 32px;background-color:#ffffff;"><table width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
  <!-- Feature card -->
  <tr><td style="padding:0 32px 32px 32px;background-color:#ffffff;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5edd6;padding:0;">
      <tr><td style="padding:24px 24px 20px 24px;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="44" height="44" style="display:block;border-radius:10px;margin-bottom:14px;" />
        <p style="margin:0 0 6px 0;font-size:19px;font-weight:700;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">ExamGlow ${planLabel}</p>
        <p style="margin:0 0 14px 0;font-size:14px;color:#555555;line-height:1.5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Active subscription &bull; Full access enabled.</p>
        <p style="margin:0;font-size:12px;color:#888888;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Questions about your plan? Just reply to this email.</p>
      </td></tr>
    </table>
  </td></tr>
  <!-- Footer -->
  <tr><td style="padding:16px 32px 24px 32px;border-top:1px solid #e5e7eb;background-color:#ffffff;">
    <p style="margin:0;font-size:12px;color:#9ca3af;line-height:1.7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">You&rsquo;re receiving this because you upgraded your ExamGlow account.<br>To unsubscribe from non-billing emails, reply with &ldquo;unsubscribe&rdquo;.</p>
  </td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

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
  body { margin:0;padding:0;background-color:#f2f2f2 !important;color:#111 !important; }
  a { color:#111 !important; }
</style>
</head>
<body style="margin:0;padding:0;background-color:#f2f2f2;font-family:Georgia,'Times New Roman',Times,serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f2f2f2;padding:32px 0;">
<tr><td align="center" style="padding:0 16px;">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;">

  <!-- Logo -->
  <tr><td style="padding:24px 32px 20px 32px;background-color:#ffffff;">
    <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="36" height="36" style="display:block;border-radius:8px;" />
  </td></tr>
  <!-- Banner -->
  <tr><td style="background-color:#f0ede6;padding:36px 32px 36px 32px;text-align:left;">
    <table cellpadding="0" cellspacing="0"><tr>
      <td style="padding-right:20px;vertical-align:middle;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="72" height="72" style="display:block;border-radius:16px;box-shadow:0 2px 8px rgba(0,0,0,0.12);" />
      </td>
      <td style="vertical-align:middle;">
        <p style="margin:0;font-size:22px;font-weight:700;line-height:1.25;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">Your study plan is ready.</p>
        <p style="margin:12px 0 0 0;font-size:14px;color:#555555;font-family:Georgia,serif;font-style:italic;">Every note, flashcard and quiz — personalised to you.</p>
      </td>
    </tr></table>
  </td></tr>
  <!-- Body -->
  <tr><td style="padding:28px 32px 0 32px;background-color:#ffffff;">
    
    <p style="margin:0 0 4px 0;font-size:13px;color:#9ca3af;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Hi ${firstName || "there"},</p>
    <p style="margin:0 0 20px 0;font-size:26px;font-weight:700;line-height:1.3;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">Your ExamGlow account is live.</p>
    <p style="margin:0 0 20px 0;font-size:16px;line-height:1.75;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">ExamGlow turns your notes and syllabus into a personalised study plan — flashcards, practice questions, and an AI tutor that knows your subject.</p>

  </td></tr>
  <tr><td style="padding:0 32px;background-color:#ffffff;">
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:4px;">
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;margin-right:12px;">01</strong>Upload your syllabus or class notes</td></tr>
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;margin-right:12px;">02</strong>Get your personalised study plan</td></tr>
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;margin-right:12px;">03</strong>Practice with flashcards and quizzes</td></tr>
      <tr><td style="padding:11px 0;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;margin-right:12px;">04</strong>Ask your AI tutor anything, any time</td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:20px 32px 0 32px;background-color:#ffffff;"><table width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
  <!-- CTA -->
  <tr><td style="padding:0 32px 28px 32px;background-color:#ffffff;">
    <a href="https://examglow.com" style="display:inline-block;padding:13px 26px;background-color:#111111;color:#ffffff !important;text-decoration:none;font-size:15px;font-weight:600;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Start studying &#8594;</a>
  </td></tr>
  <tr><td style="padding:0 32px;background-color:#ffffff;"><table width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
  <!-- Feature card -->
  <tr><td style="padding:0 32px 32px 32px;background-color:#ffffff;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5edd6;padding:0;">
      <tr><td style="padding:24px 24px 20px 24px;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="44" height="44" style="display:block;border-radius:10px;margin-bottom:14px;" />
        <p style="margin:0 0 6px 0;font-size:19px;font-weight:700;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">ExamGlow Pro</p>
        <p style="margin:0 0 14px 0;font-size:14px;color:#555555;line-height:1.5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Unlimited chapters, unlimited AI messages, full study plan — no limits.</p>
        <p style="margin:0;font-size:12px;color:#888888;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Free plan: 5 chapters &bull; 3 AI messages &nbsp;&bull;&nbsp; Pro: Unlimited everything</p>
      </td></tr>
    </table>
  </td></tr>
  <!-- Footer -->
  <tr><td style="padding:16px 32px 24px 32px;border-top:1px solid #e5e7eb;background-color:#ffffff;">
    <p style="margin:0;font-size:12px;color:#9ca3af;line-height:1.7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">You&rsquo;re receiving this because you just created an ExamGlow account. Questions? Just reply.<br>To unsubscribe, reply with &ldquo;unsubscribe&rdquo;.</p>
  </td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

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
  body { margin:0;padding:0;background-color:#f2f2f2 !important;color:#111 !important; }
  a { color:#111 !important; }
</style>
</head>
<body style="margin:0;padding:0;background-color:#f2f2f2;font-family:Georgia,'Times New Roman',Times,serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f2f2f2;padding:32px 0;">
<tr><td align="center" style="padding:0 16px;">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;">

  <!-- Logo -->
  <tr><td style="padding:24px 32px 20px 32px;background-color:#ffffff;">
    <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="36" height="36" style="display:block;border-radius:8px;" />
  </td></tr>
  <!-- Banner -->
  <tr><td style="background-color:#f0ede6;padding:36px 32px 36px 32px;text-align:left;">
    <table cellpadding="0" cellspacing="0"><tr>
      <td style="padding-right:20px;vertical-align:middle;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="72" height="72" style="display:block;border-radius:16px;box-shadow:0 2px 8px rgba(0,0,0,0.12);" />
      </td>
      <td style="vertical-align:middle;">
        <p style="margin:0;font-size:22px;font-weight:700;line-height:1.25;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">${nudge.tag}</p>
        <p style="margin:12px 0 0 0;font-size:14px;color:#555555;font-family:Georgia,serif;font-style:italic;">ExamGlow &mdash; your personalised study platform.</p>
      </td>
    </tr></table>
  </td></tr>
  <!-- Body -->
  <tr><td style="padding:28px 32px 0 32px;background-color:#ffffff;">
    
    <p style="margin:0 0 4px 0;font-size:13px;color:#9ca3af;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">${greeting}</p>
    <p style="margin:0 0 20px 0;font-size:26px;font-weight:700;line-height:1.3;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">${headlineText}</p>
    <p style="margin:0 0 20px 0;font-size:16px;line-height:1.75;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">${bodyText}</p>

  </td></tr>  <tr><td style="padding:0 32px 0 32px;background-color:#ffffff;"><table width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
  <!-- CTA -->
  <tr><td style="padding:0 32px 28px 32px;background-color:#ffffff;">
    <a href="https://examglow.com" style="display:inline-block;padding:13px 26px;background-color:#111111;color:#ffffff !important;text-decoration:none;font-size:15px;font-weight:600;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">${nudge.cta} &#8594;</a>
  </td></tr>
  <tr><td style="padding:0 32px;background-color:#ffffff;"><table width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
  <!-- Feature card -->
  <tr><td style="padding:0 32px 32px 32px;background-color:#ffffff;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5edd6;padding:0;">
      <tr><td style="padding:24px 24px 20px 24px;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="44" height="44" style="display:block;border-radius:10px;margin-bottom:14px;" />
        <p style="margin:0 0 6px 0;font-size:19px;font-weight:700;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">ExamGlow</p>
        <p style="margin:0 0 14px 0;font-size:14px;color:#555555;line-height:1.5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Your notes, flashcards, quizzes and AI tutor in one place.</p>
        <p style="margin:0;font-size:12px;color:#888888;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Free: 5 chapters &bull; 3 AI messages &nbsp;&bull;&nbsp; Pro: Unlimited everything</p>
      </td></tr>
    </table>
  </td></tr>
  <!-- Footer -->
  <tr><td style="padding:16px 32px 24px 32px;border-top:1px solid #e5e7eb;background-color:#ffffff;">
    <p style="margin:0;font-size:12px;color:#9ca3af;line-height:1.7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">You have an ExamGlow account. To unsubscribe, reply with &ldquo;unsubscribe&rdquo;.</p>
  </td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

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
  body { margin:0;padding:0;background-color:#f2f2f2 !important;color:#111 !important; }
  a { color:#111 !important; }
</style>
</head>
<body style="margin:0;padding:0;background-color:#f2f2f2;font-family:Georgia,'Times New Roman',Times,serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f2f2f2;padding:32px 0;">
<tr><td align="center" style="padding:0 16px;">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;">

  <!-- Logo -->
  <tr><td style="padding:24px 32px 20px 32px;background-color:#ffffff;">
    <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="36" height="36" style="display:block;border-radius:8px;" />
  </td></tr>
  <!-- Banner -->
  <tr><td style="background-color:#f0ede6;padding:36px 32px 36px 32px;text-align:left;">
    <table cellpadding="0" cellspacing="0"><tr>
      <td style="padding-right:20px;vertical-align:middle;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="72" height="72" style="display:block;border-radius:16px;box-shadow:0 2px 8px rgba(0,0,0,0.12);" />
      </td>
      <td style="vertical-align:middle;">
        <p style="margin:0;font-size:22px;font-weight:700;line-height:1.25;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">Your study plan is ready.</p>
        <p style="margin:12px 0 0 0;font-size:14px;color:#555555;font-family:Georgia,serif;font-style:italic;">Every note, flashcard and quiz — personalised to you.</p>
      </td>
    </tr></table>
  </td></tr>
  <!-- Body -->
  <tr><td style="padding:28px 32px 0 32px;background-color:#ffffff;">
    
    <p style="margin:0 0 4px 0;font-size:13px;color:#9ca3af;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Hi ${firstName || "there"},</p>
    <p style="margin:0 0 20px 0;font-size:26px;font-weight:700;line-height:1.3;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">Your ExamGlow account is live.</p>
    <p style="margin:0 0 20px 0;font-size:16px;line-height:1.75;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">ExamGlow turns your notes and syllabus into a personalised study plan — flashcards, practice questions, and an AI tutor that knows your subject.</p>

  </td></tr>
  <tr><td style="padding:0 32px;background-color:#ffffff;">
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:4px;">
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;margin-right:12px;">01</strong>Upload your syllabus or class notes</td></tr>
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;margin-right:12px;">02</strong>Get your personalised study plan</td></tr>
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;margin-right:12px;">03</strong>Practice with flashcards and quizzes</td></tr>
      <tr><td style="padding:11px 0;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;margin-right:12px;">04</strong>Ask your AI tutor anything, any time</td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:20px 32px 0 32px;background-color:#ffffff;"><table width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
  <!-- CTA -->
  <tr><td style="padding:0 32px 28px 32px;background-color:#ffffff;">
    <a href="https://examglow.com" style="display:inline-block;padding:13px 26px;background-color:#111111;color:#ffffff !important;text-decoration:none;font-size:15px;font-weight:600;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Start studying &#8594;</a>
  </td></tr>
  <tr><td style="padding:0 32px;background-color:#ffffff;"><table width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
  <!-- Feature card -->
  <tr><td style="padding:0 32px 32px 32px;background-color:#ffffff;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5edd6;padding:0;">
      <tr><td style="padding:24px 24px 20px 24px;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="44" height="44" style="display:block;border-radius:10px;margin-bottom:14px;" />
        <p style="margin:0 0 6px 0;font-size:19px;font-weight:700;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">ExamGlow Pro</p>
        <p style="margin:0 0 14px 0;font-size:14px;color:#555555;line-height:1.5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Unlimited chapters, unlimited AI messages, full study plan — no limits.</p>
        <p style="margin:0;font-size:12px;color:#888888;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Free plan: 5 chapters &bull; 3 AI messages &nbsp;&bull;&nbsp; Pro: Unlimited everything</p>
      </td></tr>
    </table>
  </td></tr>
  <!-- Footer -->
  <tr><td style="padding:16px 32px 24px 32px;border-top:1px solid #e5e7eb;background-color:#ffffff;">
    <p style="margin:0;font-size:12px;color:#9ca3af;line-height:1.7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">You&rsquo;re receiving this because you just created an ExamGlow account. Questions? Just reply.<br>To unsubscribe, reply with &ldquo;unsubscribe&rdquo;.</p>
  </td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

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
  body { margin:0;padding:0;background-color:#f2f2f2 !important;color:#111 !important; }
  a { color:#111 !important; }
</style>
</head>
<body style="margin:0;padding:0;background-color:#f2f2f2;font-family:Georgia,'Times New Roman',Times,serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f2f2f2;padding:32px 0;">
<tr><td align="center" style="padding:0 16px;">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;">

  <!-- Logo -->
  <tr><td style="padding:24px 32px 20px 32px;background-color:#ffffff;">
    <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="36" height="36" style="display:block;border-radius:8px;" />
  </td></tr>
  <!-- Banner -->
  <tr><td style="background-color:#f0ede6;padding:36px 32px 36px 32px;text-align:left;">
    <table cellpadding="0" cellspacing="0"><tr>
      <td style="padding-right:20px;vertical-align:middle;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="72" height="72" style="display:block;border-radius:16px;box-shadow:0 2px 8px rgba(0,0,0,0.12);" />
      </td>
      <td style="vertical-align:middle;">
        <p style="margin:0;font-size:22px;font-weight:700;line-height:1.25;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">Full access unlocked.</p>
        <p style="margin:12px 0 0 0;font-size:14px;color:#555555;font-family:Georgia,serif;font-style:italic;">Your ${planLabel} plan is now active.</p>
      </td>
    </tr></table>
  </td></tr>
  <!-- Body -->
  <tr><td style="padding:28px 32px 0 32px;background-color:#ffffff;">
    
    <p style="margin:0 0 4px 0;font-size:13px;color:#9ca3af;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Hi ${firstName || "there"},</p>
    <p style="margin:0 0 20px 0;font-size:26px;font-weight:700;line-height:1.3;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">You&rsquo;re now on ExamGlow ${planLabel}.</p>
    <p style="margin:0 0 20px 0;font-size:16px;line-height:1.75;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Thank you for upgrading. Your account now has full access &mdash; no limits on chapters, AI messages, or any other feature.</p>

  </td></tr>
  <tr><td style="padding:0 32px;background-color:#ffffff;">
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:4px;">
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;">Unlimited chapters</strong> &mdash; every topic across all subjects</td></tr>
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;">Unlimited AI messages</strong> &mdash; ask your tutor as much as you need</td></tr>
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;">Full study plan</strong> &mdash; personalised to your syllabus and exam date</td></tr>
      <tr><td style="padding:11px 0;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;">All flashcards and quizzes</strong> &mdash; across every chapter</td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:20px 32px 0 32px;background-color:#ffffff;"><table width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
  <!-- CTA -->
  <tr><td style="padding:0 32px 28px 32px;background-color:#ffffff;">
    <a href="https://examglow.com" style="display:inline-block;padding:13px 26px;background-color:#111111;color:#ffffff !important;text-decoration:none;font-size:15px;font-weight:600;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Open ExamGlow &#8594;</a>
  </td></tr>
  <tr><td style="padding:0 32px;background-color:#ffffff;"><table width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
  <!-- Feature card -->
  <tr><td style="padding:0 32px 32px 32px;background-color:#ffffff;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5edd6;padding:0;">
      <tr><td style="padding:24px 24px 20px 24px;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="44" height="44" style="display:block;border-radius:10px;margin-bottom:14px;" />
        <p style="margin:0 0 6px 0;font-size:19px;font-weight:700;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">ExamGlow ${planLabel}</p>
        <p style="margin:0 0 14px 0;font-size:14px;color:#555555;line-height:1.5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Active subscription &bull; Full access enabled.</p>
        <p style="margin:0;font-size:12px;color:#888888;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Questions about your plan? Just reply to this email.</p>
      </td></tr>
    </table>
  </td></tr>
  <!-- Footer -->
  <tr><td style="padding:16px 32px 24px 32px;border-top:1px solid #e5e7eb;background-color:#ffffff;">
    <p style="margin:0;font-size:12px;color:#9ca3af;line-height:1.7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">You&rsquo;re receiving this because you upgraded your ExamGlow account.<br>To unsubscribe from non-billing emails, reply with &ldquo;unsubscribe&rdquo;.</p>
  </td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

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
  body { margin:0;padding:0;background-color:#f2f2f2 !important;color:#111 !important; }
  a { color:#111 !important; }
</style>
</head>
<body style="margin:0;padding:0;background-color:#f2f2f2;font-family:Georgia,'Times New Roman',Times,serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f2f2f2;padding:32px 0;">
<tr><td align="center" style="padding:0 16px;">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;">

  <!-- Logo -->
  <tr><td style="padding:24px 32px 20px 32px;background-color:#ffffff;">
    <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="36" height="36" style="display:block;border-radius:8px;" />
  </td></tr>
  <!-- Banner -->
  <tr><td style="background-color:#f0ede6;padding:36px 32px 36px 32px;text-align:left;">
    <table cellpadding="0" cellspacing="0"><tr>
      <td style="padding-right:20px;vertical-align:middle;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="72" height="72" style="display:block;border-radius:16px;box-shadow:0 2px 8px rgba(0,0,0,0.12);" />
      </td>
      <td style="vertical-align:middle;">
        <p style="margin:0;font-size:22px;font-weight:700;line-height:1.25;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">Your study plan is ready.</p>
        <p style="margin:12px 0 0 0;font-size:14px;color:#555555;font-family:Georgia,serif;font-style:italic;">Every note, flashcard and quiz — personalised to you.</p>
      </td>
    </tr></table>
  </td></tr>
  <!-- Body -->
  <tr><td style="padding:28px 32px 0 32px;background-color:#ffffff;">
    
    <p style="margin:0 0 4px 0;font-size:13px;color:#9ca3af;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Hi ${firstName || "there"},</p>
    <p style="margin:0 0 20px 0;font-size:26px;font-weight:700;line-height:1.3;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">Your ExamGlow account is live.</p>
    <p style="margin:0 0 20px 0;font-size:16px;line-height:1.75;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">ExamGlow turns your notes and syllabus into a personalised study plan — flashcards, practice questions, and an AI tutor that knows your subject.</p>

  </td></tr>
  <tr><td style="padding:0 32px;background-color:#ffffff;">
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:4px;">
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;margin-right:12px;">01</strong>Upload your syllabus or class notes</td></tr>
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;margin-right:12px;">02</strong>Get your personalised study plan</td></tr>
      <tr><td style="padding:11px 0;border-bottom:1px solid #f3f4f6;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;margin-right:12px;">03</strong>Practice with flashcards and quizzes</td></tr>
      <tr><td style="padding:11px 0;font-size:15px;color:#374151;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><strong style="color:#111;margin-right:12px;">04</strong>Ask your AI tutor anything, any time</td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:20px 32px 0 32px;background-color:#ffffff;"><table width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
  <!-- CTA -->
  <tr><td style="padding:0 32px 28px 32px;background-color:#ffffff;">
    <a href="https://examglow.com" style="display:inline-block;padding:13px 26px;background-color:#111111;color:#ffffff !important;text-decoration:none;font-size:15px;font-weight:600;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Start studying &#8594;</a>
  </td></tr>
  <tr><td style="padding:0 32px;background-color:#ffffff;"><table width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background-color:#e5e7eb;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
  <!-- Feature card -->
  <tr><td style="padding:0 32px 32px 32px;background-color:#ffffff;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5edd6;padding:0;">
      <tr><td style="padding:24px 24px 20px 24px;">
        <img src="https://examglow.com/logo-mark.png" alt="ExamGlow" width="44" height="44" style="display:block;border-radius:10px;margin-bottom:14px;" />
        <p style="margin:0 0 6px 0;font-size:19px;font-weight:700;color:#111111;font-family:Georgia,'Times New Roman',Times,serif;">ExamGlow Pro</p>
        <p style="margin:0 0 14px 0;font-size:14px;color:#555555;line-height:1.5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Unlimited chapters, unlimited AI messages, full study plan — no limits.</p>
        <p style="margin:0;font-size:12px;color:#888888;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">Free plan: 5 chapters &bull; 3 AI messages &nbsp;&bull;&nbsp; Pro: Unlimited everything</p>
      </td></tr>
    </table>
  </td></tr>
  <!-- Footer -->
  <tr><td style="padding:16px 32px 24px 32px;border-top:1px solid #e5e7eb;background-color:#ffffff;">
    <p style="margin:0;font-size:12px;color:#9ca3af;line-height:1.7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">You&rsquo;re receiving this because you just created an ExamGlow account. Questions? Just reply.<br>To unsubscribe, reply with &ldquo;unsubscribe&rdquo;.</p>
  </td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;