import { OWNER_CONFIG } from '../config/owner';

export interface ReceiptData {
  referenceId: string;
  issuedAt: string;
  customerName: string;
  customerEmail: string;
  customerCountry: string;
  customerPhone: string;
  destination: string;
  experienceType: string;
  travelers: number;
  travelPeriod: string;
  estimatedDays: number;
  currency: string;
  estimatedTotalFormatted: string;
  perPersonFormatted: string;
  destinationsList: string[];
  spotsList: string[];
  experiencesList: string[];
  message?: string;
}

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function generateReceiptId(): string {
  return `DTN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function downloadTravelReceipt(data: ReceiptData): void {
  const destHtml =
    data.destinationsList.length > 0
      ? data.destinationsList.map((d) => `<li>${escapeHtml(d)}</li>`).join('')
      : `<li>${escapeHtml(data.destination)}</li>`;

  const spotsHtml =
    data.spotsList.length > 0
      ? data.spotsList.map((s) => `<li>${escapeHtml(s)}</li>`).join('')
      : '<li>None shortlisted yet</li>';

  const expHtml =
    data.experiencesList.length > 0
      ? data.experiencesList.map((e) => `<li>${escapeHtml(e)}</li>`).join('')
      : `<li>${escapeHtml(data.experienceType)}</li>`;

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Travel Booking Receipt — ${escapeHtml(data.referenceId)}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
      background: #F1EAE0;
      color: #1E1D1B;
      padding: 28px 16px;
      line-height: 1.55;
    }
    .sheet {
      max-width: 780px;
      margin: 0 auto;
      background: #FFFFFF;
      border: 1px solid #DFCCA8;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 12px 36px rgba(13, 30, 24, 0.1);
    }
    .header {
      background: #142C24;
      color: #FAF7F2;
      padding: 28px 32px;
      border-bottom: 4px solid #B08D57;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      flex-wrap: wrap;
      gap: 16px;
    }
    .brand { font-family: Georgia, serif; font-size: 26px; font-weight: 600; color: #FFFFFF; }
    .tagline { font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #DFCCA8; margin-top: 3px; }
    .ref-box { text-align: right; }
    .ref-label { font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #C6A46D; }
    .ref-id { font-size: 20px; font-weight: 700; color: #FFFFFF; margin-top: 2px; }
    .body { padding: 28px 32px; }
    .status {
      background: #EDF2EF;
      border: 1px solid #C4D2CC;
      color: #142C24;
      padding: 12px 16px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 24px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 18px;
      margin-bottom: 24px;
      padding-bottom: 20px;
      border-bottom: 1px solid #E5DDD0;
    }
    h3 {
      font-size: 11px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #7B5F35;
      margin-bottom: 8px;
    }
    .val { font-size: 14px; color: #1E1D1B; margin-bottom: 4px; }
    ul { padding-left: 18px; font-size: 13.5px; color: #43403B; }
    li { margin-bottom: 4px; }
    .summary-box {
      background: #FAF7F2;
      border: 1px solid #E5DDD0;
      border-radius: 10px;
      padding: 18px 20px;
      margin-top: 18px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }
    .total { font-size: 26px; font-weight: 700; color: #142C24; }
    .footer {
      background: #F6F1E9;
      padding: 18px 32px;
      font-size: 12px;
      color: #6C675F;
      border-top: 1px solid #E5DDD0;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
    }
    .actions {
      max-width: 780px;
      margin: 16px auto 0;
      text-align: center;
    }
    .print-btn {
      background: #142C24;
      color: #FAF7F2;
      border: none;
      padding: 11px 22px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }
    @media print {
      body { background: #FFFFFF; padding: 0; }
      .sheet { box-shadow: none; border-radius: 0; }
      .actions { display: none; }
    }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="header">
      <div>
        <div class="brand">${escapeHtml(OWNER_CONFIG.brandName)}</div>
        <div class="tagline">${escapeHtml(OWNER_CONFIG.tagline)}</div>
      </div>
      <div class="ref-box">
        <div class="ref-label">Booking Request Receipt</div>
        <div class="ref-id">${escapeHtml(data.referenceId)}</div>
        <div style="font-size:12px;color:#E7E0D4;margin-top:2px;">Issued: ${escapeHtml(data.issuedAt)}</div>
      </div>
    </div>

    <div class="body">
      <div class="status">
        Status: Request Prepared &amp; Sent to Travel Desk via WhatsApp — Final confirmation will be shared directly by our team.
      </div>

      <div class="grid">
        <div>
          <h3>Guest Details</h3>
          <div class="val"><strong>${escapeHtml(data.customerName || 'Valued Guest')}</strong></div>
          <div class="val">${escapeHtml(data.customerCountry)}</div>
          <div class="val">${escapeHtml(data.customerEmail || '-')}</div>
          <div class="val">${escapeHtml(data.customerPhone || '-')}</div>
        </div>
        <div>
          <h3>Trip Summary</h3>
          <div class="val"><strong>Travellers:</strong> ${data.travelers}</div>
          <div class="val"><strong>Travel Period:</strong> ${escapeHtml(data.travelPeriod || 'Flexible')}</div>
          <div class="val"><strong>Estimated Duration:</strong> ${data.estimatedDays} Days</div>
          <div class="val"><strong>Experience Focus:</strong> ${escapeHtml(data.experienceType)}</div>
        </div>
      </div>

      <div class="grid" style="border-bottom:none;margin-bottom:8px;padding-bottom:0;">
        <div>
          <h3>Selected Destinations</h3>
          <ul>${destHtml}</ul>
        </div>
        <div>
          <h3>Nearby Attractions (40 km)</h3>
          <ul>${spotsHtml}</ul>
        </div>
      </div>

      <div style="margin-top:16px;">
        <h3>Shortlisted Experiences</h3>
        <ul>${expHtml}</ul>
      </div>

      ${
        data.message
          ? `<div style="margin-top:18px;"><h3>Guest Message / Notes</h3><p style="font-size:13.5px;color:#43403B;background:#FAF7F2;padding:12px;border-radius:8px;border:1px solid #E5DDD0;">${escapeHtml(data.message)}</p></div>`
          : ''
      }

      <div class="summary-box">
        <div>
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#7B5F35;">Estimated Touring Budget (${escapeHtml(data.currency)})</div>
          <div style="font-size:12.5px;color:#6C675F;">Per traveller: ${escapeHtml(data.perPersonFormatted)} • Reference planning estimate</div>
        </div>
        <div class="total">${escapeHtml(data.estimatedTotalFormatted)}</div>
      </div>
    </div>

    <div class="footer">
      <span><strong>Owner Contact:</strong> ${escapeHtml(OWNER_CONFIG.displayPhone)} • ${escapeHtml(OWNER_CONFIG.email)}</span>
      <span>${escapeHtml(OWNER_CONFIG.address)}</span>
    </div>
  </div>

  <div class="actions">
    <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Discover-Tamil-Nadu-Receipt-${data.referenceId}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
