class BloodInventory {
  constructor() {
    this.inventory = [];
    this.distributionData = {
      'O+': 15,
      'O-': 4,
      'A+': 10,
      'A-': 2,
      'B+': 12,
      'B-': 3,
      'AB+': 8,
      'AB-': 1
    }; 
  }

  init() {
    if (this.inventory.length === 0) {
      const bloodTypes = ['O+', 'A+', 'B+', 'O-', 'AB+', 'B-'];
      const volumes = [250, 350, 450];
      const now = new Date();

      for (let i = 0; i < 8; i++) {
        const bloodType = bloodTypes[i % bloodTypes.length];
        const volume = volumes[i % volumes.length];
        const donationDate = new Date(now.getTime() - (i * 3 * 24 * 60 * 60 * 1000)); // days ago
        const expiryDate = new Date(donationDate.getTime() + (42 * 24 * 60 * 60 * 1000)); // 42 days shelf life
        
        const unitId = `BU-${Math.floor(10000000 + Math.random() * 90000000)}`;

        this.inventory.push({
          unit_id: unitId,
          blood_type: bloodType,
          volume_ml: volume,
          donation_date: donationDate.toLocaleString('en-US'),
          expiry_date: expiryDate.toLocaleString('en-US'),
          status: i % 4 === 0 ? 'Distributed' : 'Stored',
          location: i % 4 === 0 ? 'Bach Mai Hospital' : 'Central Storage',
          tx_hash: '0x' + Array(64).fill(0).map(() => Math.floor(Math.random()*16).toString(16)).join('')
        });
      }
    }
    this.updateDashboardCharts();
  }

  addBloodUnit(bloodType, volume, txHash) {
    const now = new Date();
    const expiry = new Date(now.getTime() + (42 * 24 * 60 * 60 * 1000));
    const unitId = `BU-${Math.floor(10000000 + Math.random() * 90000000)}`;

    const newUnit = {
      unit_id: unitId,
      blood_type: bloodType,
      volume_ml: parseInt(volume, 10) || 350,
      donation_date: now.toLocaleString('en-US'),
      expiry_date: expiry.toLocaleString('en-US'),
      status: 'Stored',
      location: 'Central Storage',
      tx_hash: txHash
    };

    this.inventory.unshift(newUnit); 
    
    const volumeLiters = newUnit.volume_ml / 1000;
    if (this.distributionData[bloodType] !== undefined) {
      this.distributionData[bloodType] = parseFloat((this.distributionData[bloodType] + volumeLiters).toFixed(2));
    }

    this.updateDashboardCharts();
    return newUnit;
  }

  distributeBloodUnit(unitId, destination) {
    const unit = this.inventory.find(u => u.unit_id === unitId);
    if (unit && unit.status === 'Stored') {
      unit.status = 'Distributed';
      unit.location = destination;
      
      const volumeLiters = unit.volume_ml / 1000;
      if (this.distributionData[unit.blood_type] !== undefined) {
        this.distributionData[unit.blood_type] = Math.max(0, parseFloat((this.distributionData[unit.blood_type] - volumeLiters).toFixed(2)));
      }
      
      this.updateDashboardCharts();
      return { success: true, unit: unit };
    }
    return { success: false, reason: 'Blood bag does not exist or has already been distributed.' };
  }

  updateDashboardCharts() {
    const totalUnitsEl = document.getElementById('total-units-count');
    const availableLitersEl = document.getElementById('available-liters-count');

    const activeUnits = this.inventory.filter(u => u.status === 'Stored');
    const totalMockVolume = Object.values(this.distributionData).reduce((acc, curr) => acc + curr, 0);

    if (totalUnitsEl) totalUnitsEl.textContent = activeUnits.length;
    if (availableLitersEl) availableLitersEl.textContent = totalMockVolume.toFixed(1) + ' L';

    const maxVolume = Math.max(...Object.values(this.distributionData), 1);
    Object.keys(this.distributionData).forEach(type => {
      const vol = this.distributionData[type];
      const fillBar = document.getElementById(`chart-bar-${type.replace('+', 'pos').replace('-', 'neg')}`);
      const valText = document.getElementById(`chart-val-${type.replace('+', 'pos').replace('-', 'neg')}`);
      
      if (fillBar) {
        const percent = (vol / maxVolume) * 100;
        fillBar.style.width = `${percent}%`;
      }
      if (valText) {
        valText.textContent = `${vol.toFixed(1)} L`;
      }
    });
  }
}

window.bloodInventory = new BloodInventory();