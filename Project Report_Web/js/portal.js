window.initDemoForm = function () {
  const landingPage = document.getElementById('landing-page');
  const portalContainer = document.getElementById('portal-container');

  const loginMedicalBtn = document.getElementById('btn-login-medical');
  const loginHospitalBtn = document.getElementById('btn-login-hospital');
  const logoutBtn = document.getElementById('btn-logout');

  function showPortal(initialView) {
    if (landingPage && portalContainer) {
      landingPage.style.display = 'none';
      portalContainer.classList.add('active');

      const targetMenuItem = document.querySelector(`.menu-item[data-view="${initialView}"]`);
      if (targetMenuItem) {
        targetMenuItem.click();
      }
    }
  }

  function showLanding() {
    if (landingPage && portalContainer) {
      portalContainer.classList.remove('active');
      landingPage.style.display = 'flex';
      window.scrollTo(0, 0);
      updateLandingCounters();
    }
  }

  if (loginMedicalBtn) loginMedicalBtn.addEventListener('click', (e) => { e.preventDefault(); showPortal('screening'); });
  if (loginHospitalBtn) loginHospitalBtn.addEventListener('click', (e) => { e.preventDefault(); showPortal('inventory'); });
  if (logoutBtn) logoutBtn.addEventListener('click', (e) => { e.preventDefault(); showLanding(); });

  function updateLandingCounters() {
    const heightEl = document.getElementById('landing-block-height');
    const latestTxEl = document.getElementById('landing-latest-tx');
    if (heightEl && window.blockchain) {
      heightEl.textContent = `Block #${window.blockchain.chain.length}`;
    }
    if (latestTxEl && window.blockchain && window.blockchain.chain.length > 1) {
      const latestBlock = window.blockchain.getLatestBlock();
      if (latestBlock.transactions && latestBlock.transactions.length > 0) {
        const tx = latestBlock.transactions[0];
        latestTxEl.innerHTML = `tx_hash: ${tx.tx_hash.substring(0, 32)}...<br>status: ${tx.status} | Blood: ${tx.blood_type}`;
      }
    }
  }

  const menuItems = document.querySelectorAll('.menu-item');
  const pageViews = document.querySelectorAll('.page-view');
  const viewTitle = document.getElementById('view-title-text');

  menuItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetView = item.getAttribute('data-view');

      menuItems.forEach(mi => mi.classList.remove('active'));
      item.classList.add('active');

      pageViews.forEach(view => {
        view.classList.remove('active');
        if (view.id === `${targetView}-view`) {
          view.classList.add('active');
        }
      });

      if (viewTitle) {
        const titles = {
          'dashboard': 'System Dashboard (DApp Dashboard)',
          'screening': 'AI Health Screening & Reception Station',
          'lookup': 'Blockchain Ledger Verification & Lookup',
          'inventory': 'Blood Storage & Distribution Management',
          'blockchain': 'Blockchain Explorer Ledger'
        };
        viewTitle.textContent = titles[targetView] || 'BloodChain AI DApp Portal';
      }

      if (targetView === 'blockchain') {
        renderBlockchainExplorer();
      } else if (targetView === 'inventory') {
        renderInventoryTable();
      }
    });
  });

  const testCaseButtons = document.querySelectorAll('.test-case-btn');
  const screeningForm = document.getElementById('screening-form');

  const testCaseRecords = {
    '1': { name: 'Nguyễn Văn A', cccd: '123456789012', age: 25, weight: 65, blood_type: 'O+', systolic: 120, diastolic: 80, hemoglobin: 140, temperature: 36.6, last_donation_days: 90, volume: 350 },
    '2': { name: 'Trần Bằng', cccd: '234567890123', age: 17, weight: 50, blood_type: 'A+', systolic: 115, diastolic: 75, hemoglobin: 130, temperature: 36.5, last_donation_days: 120, volume: 250 },
    '3': { name: 'Lê Mỹ Chi', cccd: '345678901234', age: 20, weight: 42, blood_type: 'B-', systolic: 105, diastolic: 65, hemoglobin: 120, temperature: 36.4, last_donation_days: 180, volume: 250 },
    '4': { name: 'Phạm Hùng', cccd: '456789012345', age: 45, weight: 75, blood_type: 'AB+', systolic: 185, diastolic: 105, hemoglobin: 135, temperature: 36.8, last_donation_days: 95, volume: 350 },
    '5': { name: 'Vũ Thanh', cccd: '567890123456', age: 28, weight: 48, blood_type: 'A-', systolic: 85, diastolic: 55, hemoglobin: 128, temperature: 36.2, last_donation_days: 100, volume: 250 },
    '6': { name: 'Đỗ Mạnh', cccd: '678901234567', age: 30, weight: 68, blood_type: 'O-', systolic: 120, diastolic: 80, hemoglobin: 142, temperature: 36.7, last_donation_days: 45, volume: 350 },
    '7': { name: 'Lê Văn C', cccd: '789012345678', age: 42, weight: 50, blood_type: 'B+', systolic: 145, diastolic: 92, hemoglobin: 132, temperature: 36.5, last_donation_days: 90, volume: 350 },
    '8': { name: 'Hoàng Kim', cccd: '890123456789', age: 60, weight: 58, blood_type: 'AB-', systolic: 130, diastolic: 85, hemoglobin: 138, temperature: 36.6, last_donation_days: 110, volume: 350 }
  };

  testCaseButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const tc = btn.getAttribute('data-tc');
      const data = testCaseRecords[tc];
      if (data && screeningForm) {
        document.getElementById('screen-cccd').value = data.cccd;
        document.getElementById('screen-name').value = data.name;
        document.getElementById('screen-age').value = data.age;
        document.getElementById('screen-weight').value = data.weight;
        document.getElementById('screen-blood').value = data.blood_type;
        document.getElementById('screen-volume').value = data.volume;
        document.getElementById('screen-systolic').value = data.systolic;
        document.getElementById('screen-diastolic').value = data.diastolic;
        document.getElementById('screen-hemoglobin').value = data.hemoglobin;
        document.getElementById('screen-temp').value = data.temperature;
        document.getElementById('screen-last-donation').value = data.last_donation_days;

        testCaseButtons.forEach(b => {
          b.classList.remove('active');
          b.style.borderColor = 'var(--border-light)';
          b.style.background = 'rgba(255, 255, 255, 0.03)';
        });
        btn.classList.add('active');
        btn.style.borderColor = 'var(--color-secondary)';
        btn.style.background = 'rgba(0, 199, 190, 0.08)';

        document.getElementById('screening-result-placeholder').style.display = 'flex';
        document.getElementById('screening-result-content').style.display = 'none';
      }
    });
  });

  let currentScreeningResult = null;
  if (screeningForm) {
    screeningForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const cccd = document.getElementById('screen-cccd').value.trim();
      const name = document.getElementById('screen-name').value.trim();
      const age = parseInt(document.getElementById('screen-age').value, 10);
      const weight = parseFloat(document.getElementById('screen-weight').value);
      const bloodType = document.getElementById('screen-blood').value;
      const volume = document.getElementById('screen-volume').value;
      const systolic = parseInt(document.getElementById('screen-systolic').value, 10);
      const diastolic = parseInt(document.getElementById('screen-diastolic').value, 10);
      const hemoglobin = parseFloat(document.getElementById('screen-hemoglobin').value);
      const temperature = parseFloat(document.getElementById('screen-temp').value);
      const lastDonationDays = parseInt(document.getElementById('screen-last-donation').value, 10);

      const aiResult = window.screenDonor(age, weight, systolic, diastolic, hemoglobin, temperature, lastDonationDays);

      document.getElementById('screening-result-placeholder').style.display = 'none';
      const resultWrap = document.getElementById('screening-result-content');
      resultWrap.style.display = 'flex';

      const scoreVal = document.getElementById('score-value');
      const ringFill = document.getElementById('score-ring-fill');
      let statusColor = 'var(--color-secondary)';
      if (aiResult.status === 'Rejected') statusColor = 'var(--color-primary)';
      else if (aiResult.status === 'Deferred') statusColor = 'var(--color-orange)';
      else if (aiResult.status === 'Eligible') statusColor = 'var(--color-green)';

      scoreVal.textContent = '0';
      scoreVal.style.color = statusColor;
      if (ringFill) {
        ringFill.style.stroke = statusColor;
        ringFill.style.strokeDashoffset = '408';
      }

      let start = null;
      function animateScore(now) {
        if (!start) start = now;
        const progress = Math.min((now - start) / 800, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentScore = Math.floor(eased * aiResult.score);
        scoreVal.textContent = currentScore;

        if (ringFill) {
          const offset = 408 - (eased * aiResult.score / 100 * 408);
          ringFill.style.strokeDashoffset = offset;
        }

        if (progress < 1) {
          requestAnimationFrame(animateScore);
        }
      }
      requestAnimationFrame(animateScore);

      const statusTitle = document.getElementById('result-status-title');
      const detailBox = document.getElementById('result-details-box');
      const warningWrap = document.getElementById('result-warnings-wrap');
      const actionWrap = document.getElementById('screening-action-wrap');

      const statusTexts = {
        'Eligible': 'Eligible for blood donation ✓',
        'Deferred': 'Deferred blood donation ⏸️',
        'Rejected': 'Rejected blood donation ✗'
      };

      statusTitle.textContent = statusTexts[aiResult.status];
      statusTitle.style.color = statusColor;

      detailBox.innerHTML = `
        <div class="result-detail-item"><span>Donor Anonymous Hash:</span><strong>[Hashed: SHA-256 Encrypted]</strong></div>
        <div class="result-detail-item"><span>Blood Type:</span><strong>${bloodType}</strong></div>
        <div class="result-detail-item"><span>Age:</span><strong>${age} years old</strong></div>
        <div class="result-detail-item"><span>Weight:</span><strong>${weight} kg</strong></div>
        <div class="result-detail-item"><span>Blood Pressure:</span><strong>${systolic}/${diastolic} mmHg</strong></div>
        <div class="result-detail-item"><span>Hemoglobin:</span><strong>${hemoglobin} g/L</strong></div>
        <div class="result-detail-item"><span>Body Temp:</span><strong>${temperature} °C</strong></div>
      `;

      warningWrap.innerHTML = '';
      if (aiResult.flags.length === 0) {
        warningWrap.innerHTML = `
          <div class="warning-item success">
            ✓ Health indicators meet the gold standard. Safe and eligible for blood donation.
          </div>
        `;
      } else {
        aiResult.flags.forEach(flag => {
          const div = document.createElement('div');
          div.className = `warning-item ${flag.type === 'critical' ? 'critical' : ''}`;
          div.textContent = `⚠️ ${flag.message}`;
          warningWrap.appendChild(div);
        });
      }

      currentScreeningResult = {
        cccd: cccd,
        name: name,
        age: age,
        weight: weight,
        blood_type: bloodType,
        volume: volume,
        systolic: systolic,
        diastolic: diastolic,
        hemoglobin: hemoglobin,
        temperature: temperature,
        last_donation_days: lastDonationDays,
        ai_score: aiResult.score,
        status: aiResult.status
      };

      actionWrap.innerHTML = '';
      if (aiResult.status === 'Eligible') {
        actionWrap.innerHTML = `
          <button class="btn btn-primary" id="btn-commit-tx" style="width:100%;">
            ✍️ Digital Sign &amp; Commit Data to Blockchain
          </button>
        `;

        document.getElementById('btn-commit-tx').addEventListener('click', async (btnE) => {
          btnE.preventDefault();
          const btn = btnE.target;
          btn.disabled = true;
          btn.textContent = '⏳ Signing wallet key & Mining block...';

          setTimeout(async () => {
            const result = await window.blockchain.addTransactionBlock(currentScreeningResult);

            const bloodUnit = window.bloodInventory.addBloodUnit(
              currentScreeningResult.blood_type,
              currentScreeningResult.volume,
              result.tx.tx_hash
            );

            actionWrap.innerHTML = `
              <div class="blockchain-success-card" style="animation: fadeInUp 0.4s ease;">
                <div class="blockchain-success-header">
                  <span class="dot" style="width:6px;height:6px;background:var(--color-secondary);border-radius:50%;box-shadow:0 0 6px var(--color-secondary);display:inline-block;"></span>
                  Approval Signed &amp; Transaction Deployed Successfully!
                </div>
                <div class="blockchain-success-hash">
                  <strong>Blood Bag ID:</strong> ${bloodUnit.unit_id}<br>
                  <strong>Tx Hash:</strong> ${result.tx.tx_hash}
                </div>
              </div>
            `;

            const donorsCountEl = document.getElementById('active-donors-count');
            if (donorsCountEl) {
              donorsCountEl.textContent = parseInt(donorsCountEl.textContent, 10) + 1;
            }

            updateLandingCounters();
          }, 800);
        });
      } else {
        actionWrap.innerHTML = `
          <div style="color:var(--text-secondary);font-size:0.8rem;text-align:center;padding:12px;background:rgba(255,255,255,0.02);border-radius:var(--radius-sm);width:100%;">
            🔒 <strong>Signing Blocked:</strong> Only records that pass the AI Agent's medical screening ruleset will be issued a digital signature to write to the immutable ledger.
          </div>
        `;
      }
    });
  }

  const lookupBtn = document.getElementById('btn-lookup');
  const lookupInput = document.getElementById('lookup-input');
  const lookupResultWrap = document.getElementById('lookup-result-wrap');

  const landingLookupBtn = document.getElementById('btn-landing-lookup');
  const landingLookupInput = document.getElementById('landing-lookup-input');
  const landingLookupResultWrap = document.getElementById('landing-lookup-result-wrap');

  async function performLookup(code, resultContainer) {
    if (!resultContainer) return;
    resultContainer.innerHTML = '';

    if (!code) {
      resultContainer.innerHTML = '<div style="color:var(--color-primary);font-size:0.9rem;margin-top:20px;text-align:center;">Please provide a Transaction Hash (Tx Hash) or Blood Bag ID to lookup.</div>';
      return;
    }

    let matchUnit = window.bloodInventory.inventory.find(u => u.unit_id === code || u.tx_hash === code);
    let txHash = matchUnit ? matchUnit.tx_hash : code;

    let onChainTx = null;
    let blockIndex = 0;
    let blockTime = '';

    for (const block of window.blockchain.chain) {
      const found = block.transactions.find(t => t.tx_hash === txHash);
      if (found) {
        onChainTx = found;
        blockIndex = block.index;
        blockTime = block.timestamp;
        break;
      }
    }

    const rawSecret = window.blockchain.donorDatabase[txHash];

    if (!rawSecret || !onChainTx) {
      resultContainer.innerHTML = '<div style="color:var(--color-primary);font-size:0.9rem;margin-top:20px;text-align:center;">⚠️ Error: No matching record or blood bag code found on the Blockchain ledger.</div>';
      return;
    }

    const isDistributed = matchUnit && matchUnit.status === 'Distributed';
    const location = matchUnit ? matchUnit.location : 'Central Storage';

    resultContainer.innerHTML = `
      <div style="margin-top:32px;text-align:left;animation: fadeInUp 0.4s ease;width:100%;">
        <h3 style="margin-bottom:16px;font-size:1.05rem;color:var(--color-secondary);font-family:var(--font-mono);">
          🔐 VERIFICATION SUCCESSFUL — BLOCK #00${blockIndex} DECRYPTED
        </h3>
        
        <div style="background:rgba(255,255,255,0.01);border:1px solid var(--border-light);border-radius:12px;padding:20px;margin-bottom:32px;">
          <strong style="color:var(--text-primary);display:block;margin-bottom:12px;font-size:0.88rem;">👤 Decrypted Identity Info (Medical Private Vault):</strong>
          <div style="display:grid;grid-template-columns:repeat(2, 1fr);gap:10px 20px;font-size:0.85rem;color:var(--text-secondary);">
            <div>Donor Full Name: <strong style="color:var(--text-primary);">${rawSecret.name}</strong></div>
            <div>Age for Verification: <strong style="color:var(--text-primary);">${rawSecret.age} years old</strong></div>
            <div>Recorded BP: <strong style="color:var(--text-primary);">${rawSecret.systolic}/${rawSecret.diastolic} mmHg</strong></div>
            <div>Validated Blood Type: <strong style="color:var(--text-primary);">${onChainTx.blood_type}</strong></div>
            <div>Hemoglobin Conc.: <strong style="color:var(--text-primary);">${rawSecret.hemoglobin || '140'} g/L</strong></div>
            <div>Recorded Body Temp: <strong style="color:var(--text-primary);">${rawSecret.temperature || '36.5'} °C</strong></div>
          </div>
        </div>

        <h3 style="margin-bottom:16px;font-size:1.05rem;color:var(--color-primary);font-family:var(--font-mono);text-align:left;">
          🩸 BLOOD BAG COLD CHAIN SUPPLY TIMELINE
        </h3>
        
        <div class="timeline-container">
          <!-- Step 1: AI Screening -->
          <div class="timeline-item completed">
            <div class="timeline-dot"></div>
            <div class="timeline-card glass-card">
              <div class="timeline-header">
                <span class="timeline-title" style="color:var(--color-green);">AI Agent Automated Clinical Screening</span>
                <span class="timeline-date">${blockTime}</span>
              </div>
              <p class="timeline-desc">AI clinical safety score: ${onChainTx.ai_score}/100. Meets criteria for blood collection.</p>
              <div class="timeline-meta">
                <span>Donor Hash (SHA-256):</span>
                <span>${onChainTx.donor_hash.substring(0, 32)}...</span>
              </div>
            </div>
          </div>

          <!-- Step 2: Blockchain consensus -->
          <div class="timeline-item completed">
            <div class="timeline-dot"></div>
            <div class="timeline-card glass-card">
              <div class="timeline-header">
                <span class="timeline-title" style="color:var(--color-secondary);">Block Registry &amp; Ganache Node Consensus</span>
                <span class="timeline-date">${blockTime}</span>
              </div>
              <p class="timeline-desc">Transaction successfully packed into Block #${blockIndex}. Blood bag status locked immutably.</p>
              <div class="timeline-meta">
                <span>Tx Hash:</span>
                <span>${txHash}</span>
              </div>
            </div>
          </div>

          <!-- Step 3: Cold Chain Storage -->
          <div class="timeline-item ${isDistributed ? 'completed' : 'active'}">
            <div class="timeline-dot"></div>
            <div class="timeline-card glass-card">
              <div class="timeline-header">
                <span class="timeline-title" style="color:${isDistributed ? 'var(--color-green)' : 'var(--color-primary)'};">
                  ${isDistributed ? 'Testing & Storage Completed' : 'Cold Chain Storage Active'}
                </span>
                <span class="timeline-date">${blockTime}</span>
              </div>
              <p class="timeline-desc">Blood bag unit ID <strong>${matchUnit ? matchUnit.unit_id : 'BU-xxxxxx'}</strong> completed infectious disease screening and is stored in central cold storage at 4°C.</p>
            </div>
          </div>

          <!-- Step 4: Supply Chain Distribution -->
          <div class="timeline-item ${isDistributed ? 'active' : ''}">
            <div class="timeline-dot"></div>
            <div class="timeline-card glass-card">
              <div class="timeline-header">
                <span class="timeline-title" style="color:${isDistributed ? 'var(--color-primary)' : 'var(--text-muted)'};">
                  ${isDistributed ? 'Clinically Distributed' : 'Ready for Distribution'}
                </span>
                <span class="timeline-date">${isDistributed ? matchUnit.donation_date : '--/--/----'}</span>
              </div>
              <p class="timeline-desc">
                ${isDistributed
        ? `Blood bag urgently distributed and successfully transferred to **${location}** for clinical transfusion.`
        : 'Currently in stock, ready for distribution to affiliated hospitals upon request.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (lookupBtn && lookupInput && lookupResultWrap) {
    lookupBtn.addEventListener('click', (e) => {
      e.preventDefault();
      performLookup(lookupInput.value.trim(), lookupResultWrap);
    });
  }

  if (landingLookupBtn && landingLookupInput && landingLookupResultWrap) {
    landingLookupBtn.addEventListener('click', (e) => {
      e.preventDefault();
      performLookup(landingLookupInput.value.trim(), landingLookupResultWrap);
    });
  }

  const verifyChainBtn = document.getElementById('btn-verify-chain');
  const chainStatusEl = document.getElementById('chain-validation-status');

  if (verifyChainBtn && chainStatusEl) {
    verifyChainBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      verifyChainBtn.disabled = true;
      verifyChainBtn.textContent = '⏳ Verifying signatures & comparing block hashes...';

      setTimeout(async () => {
        const isValid = await window.blockchain.isChainValid();
        chainStatusEl.style.display = 'block';
        if (isValid) {
          chainStatusEl.innerHTML = `
            <div style="padding:12px;background:rgba(48,209,88,0.08);border:1px solid rgba(48,209,88,0.25);color:var(--color-green);border-radius:6px;font-size:0.85rem;line-height:1.5;">
              ✓ <strong>Ledger 100% Intact:</strong> Re-verified hash chain connections for all blocks. No unauthorized editing, overwriting, or tampering detected. Digital signatures on-chain are valid.
            </div>
          `;
        } else {
          chainStatusEl.innerHTML = `
            <div style="padding:12px;background:rgba(255,59,48,0.08);border:1px solid rgba(255,59,48,0.25);color:var(--color-primary);border-radius:6px;font-size:0.85rem;line-height:1.5;">
              ⚠️ <strong>Security Alert:</strong> Broken block linkage or corrupted block data detected! The network has automatically unsynchronized.
            </div>
          `;
        }
        verifyChainBtn.disabled = false;
        verifyChainBtn.textContent = '🔍 Chain Integrity Validation';
      }, 700);
    });
  }

  function renderBlockchainExplorer() {
    const listEl = document.getElementById('explorer-blocks-list');
    if (!listEl) return;
    listEl.innerHTML = '';

    const chain = window.blockchain.chain;

    for (let i = chain.length - 1; i >= 0; i--) {
      const block = chain[i];
      const card = document.createElement('div');
      card.className = 'explorer-block-card';

      let txsHtml = '';
      if (block.index === 0) {
        txsHtml = `<div style="color:var(--text-muted);font-style:italic;">Genesis Block — System initialized</div>`;
      } else {
        block.transactions.forEach(tx => {
          txsHtml += `
            <div class="exp-block-tx">
              <div class="exp-tx-grid">
                <div class="exp-tx-item"><span>Tx ID:</span><span style="color:var(--color-secondary);">${tx.tx_hash.substring(0, 10)}...</span></div>
                <div class="exp-tx-item"><span>Blood Type:</span><strong>${tx.blood_type}</strong></div>
                <div class="exp-tx-item"><span>AI Score:</span><strong>${tx.ai_score}/100</strong></div>
                <div class="exp-tx-item"><span>ID Hash:</span><span>${tx.donor_hash.substring(0, 12)}...</span></div>
                <div class="exp-tx-item"><span>Status:</span><span style="color:var(--color-green);font-weight:700;">${tx.status}</span></div>
                <div class="exp-tx-item"><span>Time:</span><span>${tx.timestamp}</span></div>
              </div>
            </div>
          `;
        });
      }

      card.innerHTML = `
        <div class="exp-block-header">
          <span class="exp-block-num">BLOCK #00${block.index}</span>
          <span style="color:var(--text-muted);">${block.timestamp}</span>
        </div>
        <div class="exp-block-grid">
          <div class="exp-block-item">
            <span class="exp-block-label">Block Hash</span>
            <span class="exp-block-val" style="color:var(--color-secondary);">${block.hash}</span>
          </div>
          <div class="exp-block-item">
            <span class="exp-block-label">Previous Hash</span>
            <span class="exp-block-val" style="color:var(--text-muted);">${block.previousHash}</span>
          </div>
          <div class="exp-block-item">
            <span class="exp-block-label">Nonce</span>
            <span class="exp-block-val">${block.nonce}</span>
          </div>
          <div class="exp-block-item">
            <span class="exp-block-label">Difficulty</span>
            <span class="exp-block-val">1 (Min PoW)</span>
          </div>
        </div>
        ${txsHtml}
      `;
      listEl.appendChild(card);
    }
  }

  function renderInventoryTable() {
    const tableBody = document.getElementById('inventory-table-body');
    if (!tableBody) return;
    tableBody.innerHTML = '';

    const list = window.bloodInventory.inventory;

    if (list.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-secondary);padding:30px;">No blood units stored in the inventory.</td></tr>`;
      return;
    }

    list.forEach(unit => {
      const tr = document.createElement('tr');

      const badgeClass = unit.status === 'Stored' ? 'badge-success' : 'badge-info';
      const isStored = unit.status === 'Stored';

      const actionHtml = isStored
        ? `<button class="btn btn-secondary btn-distribute" data-id="${unit.unit_id}" style="padding:6px 12px;font-size:0.75rem;border-radius:4px;">Distribute</button>`
        : `<span style="font-size:0.8rem;color:var(--text-muted);font-style:italic;">N/A</span>`;

      tr.innerHTML = `
        <td style="font-family:var(--font-mono);font-weight:700;color:var(--text-primary);">${unit.unit_id}</td>
        <td><span class="badge badge-info" style="font-family:var(--font-mono);">${unit.blood_type}</span></td>
        <td style="font-family:var(--font-mono);">${unit.volume_ml} ml</td>
        <td><span class="badge ${badgeClass}">${unit.status}</span></td>
        <td style="font-size:0.82rem;">${unit.location}</td>
        <td>${actionHtml}</td>
      `;

      tableBody.appendChild(tr);
    });

    const distributeBtns = tableBody.querySelectorAll('.btn-distribute');
    distributeBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const id = btn.getAttribute('data-id');

        const destination = prompt("Enter receiving hospital name for blood distribution:", "Bach Mai Hospital");
        if (destination) {
          const res = window.bloodInventory.distributeBloodUnit(id, destination);
          if (res.success) {
            alert(`Successfully distributed blood bag ${id} to ${destination}. Transaction committed on-chain.`);
            renderInventoryTable();
          } else {
            alert(`Error: ${res.reason}`);
          }
        }
      });
    });
  }
};
