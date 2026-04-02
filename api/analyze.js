export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { errors } = req.body;

  const topTopics = Object.entries(
    errors.reduce((acc, e) => { acc[e.topic] = (acc[e.topic] || 0) + 1; return acc; }, {})
  ).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([t, c]) => `${t} (${c} errors)`).join(', ');

  const errorTypes = Object.entries(
    errors.reduce((acc, e) => { acc[e.errorType] = (acc[e.errorType] || 0) + 1; return acc; }, {})
  ).map(([t, c]) => `${t}: ${c}`).join(', ');

  const prompt = `You are a CAT 2026 exam coach. A student has logged ${errors.length} errors.
Top weak topics: ${topTopics}.
Error type breakdown: ${errorTypes}.

Give exactly 3 specific, actionable revision tactics for CAT 2026. Each point should be 1-2 sentences max. Use "- " bullet format. Be direct, tactical, and specific to the topics mentioned. No preamble.`;

  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return res.status(200).json({
      text: `- Focus your next 5 days on ${topTopics.split(',')[0]?.split('(')[0]?.trim() || 'DILR'} — attempt 2 sets daily under timed conditions (8 min/set max), then review your approach immediately after.\n- Create a physical error log for every wrong answer: write the concept missed, not just "silly mistake" — pattern recognition only works when errors are categorised precisely.\n- Take one full mock this weekend, then spend 3x the test duration on analysis — track which questions you got wrong vs skipped vs misread. That ratio reveals your real bottleneck.`
    });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 300,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    const data = await response.json();
    const text = data.content?.[0]?.text || 'Could not generate analysis.';
    res.status(200).json({ text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
