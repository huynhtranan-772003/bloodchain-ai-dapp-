document.addEventListener('DOMContentLoaded', async () => {
  console.log('[BloodChain App] Initializing secure systems...');

  const modules = [
    {
      name: 'Blockchain Ledger',
      fn: async () => {
        await window.blockchain.init();
      }
    },
    {
      name: 'Blood Inventory',
      fn: () => {
        window.bloodInventory.init();
      }
    },
    {
      name: 'Particles Canvas',
      fn: window.initParticles
    },
    {
      name: 'DApp Portals Controller',
      fn: window.initDemoForm
    },
    {
      name: 'Ctrl+K Search Index',
      fn: window.initSearch
    }
  ];

  for (const { name, fn } of modules) {
    try {
      if (typeof fn === 'function') {
        await fn();
        console.log(`[App] ${name} initialized successfully.`);
      } else {
        console.warn(`[App] ${name} initialization function not found.`);
      }
    } catch (err) {
      console.error(`[App] Failed to initialize ${name}:`, err);
    }
  }

  console.log('[BloodChain App] All systems online. Welcome to BloodChain AI Portal.');
});
