window.screenDonor = function (age, weight, systolic, diastolic, hemoglobin, temperature, lastDonationDays) {
  let score = 100;
  const flags = [];

  if (isNaN(age) || age < 18 || age > 65) {
    score -= 50;
    flags.push({
      type: 'critical',
      message: `Age ${age ? age : 'unknown'} is outside the allowable range (18 - 65 years).`
    });
  } else if (age > 60) {
    score -= 10;
    flags.push({
      type: 'warning',
      message: `Older age (${age} years). Clinical supervision by a doctor is required before donation.`
    });
  }

  if (isNaN(weight) || weight < 45) {
    score -= 45;
    flags.push({
      type: 'critical',
      message: `Weight ${weight ? weight + 'kg' : 'unknown'} is below the minimum allowable threshold (< 45kg).`
    });
  } else if (weight < 50) {
    score -= 10;
    flags.push({
      type: 'warning',
      message: `Weight at low borderline (${weight}kg). Recommended to donate a maximum of 250ml of blood.`
    });
  }

  if (!isNaN(systolic) && !isNaN(diastolic)) {
    if (systolic > 180 || diastolic > 110) {
      score -= 50;
      flags.push({
        type: 'critical',
        message: `Blood pressure too high (${systolic}/${diastolic} mmHg) - Risk of acute stroke, donation not allowed.`
      });
    } else if (systolic > 140 || diastolic > 90) {
      score -= 20;
      flags.push({
        type: 'warning',
        message: `Blood pressure at high borderline (${systolic}/${diastolic} mmHg) - Rest for 15 minutes and remeasure.`
      });
    } else if (systolic < 100 || diastolic < 60) {
      if (systolic < 90 || diastolic < 50) {
        score -= 40;
        flags.push({
          type: 'critical',
          message: `Blood pressure too low (${systolic}/${diastolic} mmHg) - Risk of anaphylactic shock, donation not allowed.`
        });
      } else {
        score -= 10;
        flags.push({
          type: 'warning',
          message: `Blood pressure slightly low (${systolic}/${diastolic} mmHg) - Sugar tea intake recommended before donation.`
        });
      }
    }
  } else {
    score -= 30;
    flags.push({
      type: 'warning',
      message: 'Missing clinical blood pressure metrics.'
    });
  }

  if (isNaN(hemoglobin) || hemoglobin < 125) {
    score -= 40;
    flags.push({
      type: 'critical',
      message: `Hemoglobin level ${hemoglobin ? hemoglobin + ' g/L' : 'unknown'} is below the standard threshold (< 125 g/L).`
    });
  } else if (hemoglobin < 130) {
    score -= 5;
    flags.push({
      type: 'warning',
      message: `Hemoglobin level near borderline (${hemoglobin} g/L). Ensure proper nutrition post-donation.`
    });
  }

  if (!isNaN(temperature)) {
    if (temperature < 36.0 || temperature > 37.5) {
      score -= 35;
      flags.push({
        type: 'critical',
        message: `Abnormal temperature (${temperature}°C). Safe biosafety range is 36.0°C - 37.5°C (suspected infection/fever).`
      });
    }
  } else {
    score -= 20;
    flags.push({
      type: 'warning',
      message: 'Missing temperature measurement info.'
    });
  }

  if (!isNaN(lastDonationDays)) {
    if (lastDonationDays < 84) {
      score -= 45;
      flags.push({
        type: 'critical',
        message: `Last donation was too recent (${lastDonationDays} days ago). A gap of ≥ 84 days is required for bone marrow recovery.`
      });
    } else if (lastDonationDays < 90) {
      score -= 5;
      flags.push({
        type: 'warning',
        message: `Donation interval near borderline (${lastDonationDays} days).`
      });
    }
  }

  score = Math.max(score, 0);

  let status = 'Eligible'; 
  if (score < 60 || flags.some(f => f.type === 'critical')) {
    status = 'Rejected'; 
  } else if (score < 85 && flags.length > 0) {
    status = 'Deferred';
  }

  return {
    score: score,
    status: status,
    flags: flags
  };
};
