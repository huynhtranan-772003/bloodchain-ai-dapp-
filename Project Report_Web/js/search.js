window.initSearch = function () {
  const overlay = document.getElementById('search-overlay');
  const input = document.getElementById('search-input');
  const resultsContainer = document.getElementById('search-results');
  const trigger = document.getElementById('btn-header-search');
  const closeBtn = document.getElementById('btn-search-close');

  if (!overlay || !input || !resultsContainer) return;

  function openSearch() {
    overlay.classList.add('active');
    overlay.style.display = 'flex';
    input.value = '';
    resultsContainer.innerHTML = '';
    setTimeout(() => input.focus(), 100);
  }

  function closeSearch() {
    overlay.classList.remove('active');
    overlay.style.display = 'none';
    input.value = '';
    resultsContainer.innerHTML = '';
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      if (overlay.classList.contains('active')) {
        closeSearch();
      } else {
        openSearch();
      }
    }
    if (e.key === 'Escape') {
      closeSearch();
    }
  });

  if (trigger) {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openSearch();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeSearch);
  }

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeSearch();
    }
  });

  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    resultsContainer.innerHTML = '';

    if (query.length < 2) return;

    const results = [];

    const chain = window.blockchain.chain;
    chain.forEach(block => {
      if (`block ${block.index}`.includes(query) || `#${block.index}`.includes(query)) {
        results.push({
          title: `Block #${String(block.index).padStart(3, '0')}`,
          description: `Blockchain block mined on ${block.timestamp} | Hash: ${block.hash.substring(0, 16)}...`,
          action: () => {
            closeSearch();
            document.querySelector('[data-view="blockchain"]').click();
          }
        });
      }
      
      block.transactions.forEach(tx => {
        if (tx.tx_hash && tx.tx_hash.toLowerCase().includes(query)) {
          results.push({
            title: `Transaction (Tx Hash): ${tx.tx_hash.substring(0, 18)}...`,
            description: `Blood donation info: Blood type ${tx.blood_type} | AI Score: ${tx.ai_score} | Block #${block.index}`,
            action: () => {
              closeSearch();
              document.querySelector('[data-view="lookup"]').click();
              const inputLookup = document.getElementById('lookup-input');
              if (inputLookup) {
                inputLookup.value = tx.tx_hash;
                document.getElementById('btn-lookup').click();
              }
            }
          });
        }
      });
    });

    const inventory = window.bloodInventory.inventory;
    inventory.forEach(unit => {
      if (unit.unit_id.toLowerCase().includes(query) || unit.blood_type.toLowerCase().includes(query)) {
        results.push({
          title: `Blood bag: ${unit.unit_id} (Type ${unit.blood_type})`,
          description: `Volume: ${unit.volume_ml}ml | Status: ${unit.status} | Location: ${unit.location}`,
          action: () => {
            closeSearch();
            document.querySelector('[data-view="inventory"]').click();
          }
        });
      }
    });

    const views = [
      { name: 'dashboard controls general statistics overview', target: 'dashboard', label: 'General Dashboard' },
      { name: 'blood donation station registration ai health screening', target: 'screening', label: 'AI Screening Station' },
      { name: 'lookup blood bag history supply chain timeline verification', target: 'lookup', label: 'Verification & Traceability Portal' },
      { name: 'blood storage inventory distribution management hospital', target: 'inventory', label: 'Inventory & Distribution' },
      { name: 'decentralized ledger blockchain explorer blocks transaction', target: 'blockchain', label: 'Blockchain Explorer' }
    ];

    views.forEach(v => {
      if (v.name.includes(query)) {
        results.push({
          title: `DApp Feature: ${v.label}`,
          description: `Navigate immediately to: ${v.label}`,
          action: () => {
            closeSearch();
            document.querySelector(`[data-view="${v.target}"]`).click();
          }
        });
      }
    });

    if (results.length === 0) {
      resultsContainer.innerHTML = '<div style="color:var(--text-secondary);text-align:center;padding:16px;font-size:0.9rem;">No matching results found...</div>';
      return;
    }

    results.forEach(res => {
      const item = document.createElement('div');
      item.className = 'search-result-item';
      item.innerHTML = `
        <h4 style="margin:0 0 4px 0;font-size:0.92rem;font-weight:700;">${res.title}</h4>
        <p style="margin:0;font-size:0.8rem;color:var(--text-secondary);">${res.description}</p>
      `;
      item.addEventListener('click', res.action);
      resultsContainer.appendChild(item);
    });
  });
};
