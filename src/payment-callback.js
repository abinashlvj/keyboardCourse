import './styles/main.css';

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const name = params.get('name');
  const txn = params.get('txn');
  const nameEl = document.getElementById('receipt-name');
  const txnEl = document.getElementById('receipt-txn');

  if (name && nameEl) nameEl.textContent = decodeURIComponent(name);
  if (txn && txnEl) txnEl.textContent = txn;

  const simBtn = document.getElementById('simulate-callback-btn');
  const badge = document.getElementById('callback-badge');
  const heading = document.getElementById('callback-heading');
  const webhookStatus = document.getElementById('webhook-status');
  const downloadText = document.getElementById('download-status-text');

  if (simBtn && badge && heading && webhookStatus && downloadText) {
    simBtn.addEventListener('click', () => {
      badge.textContent = 'Verifying Callback...';
      heading.textContent = 'Confirming Payment Webhook...';
      webhookStatus.textContent = 'Pending • Checking';
      downloadText.textContent = 'Waiting for payment gateway callback confirmation...';

      setTimeout(() => {
        badge.textContent = 'Callback Verified';
        heading.textContent = 'Payment Successful — Your PDF is Ready';
        webhookStatus.textContent = '200 OK • Verified';
        downloadText.textContent =
          'Auto-download triggered on payment confirmation. Keep this workbook for lifetime offline practice.';
      }, 900);
    });
  }
});
