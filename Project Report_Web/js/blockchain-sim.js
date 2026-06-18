window.sha256 = async function (message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

class Block {
  constructor(index, timestamp, transactions, previousHash = '') {
    this.index = index;
    this.timestamp = timestamp;
    this.transactions = transactions; 
    this.previousHash = previousHash;
    this.nonce = 0;
    this.hash = '';
  }

  async calculateHash() {
    const dataToHash = this.index + this.timestamp + JSON.stringify(this.transactions) + this.previousHash + this.nonce;
    return await window.sha256(dataToHash);
  }

  async mineBlock(difficulty) {
    const target = Array(difficulty + 1).join('0');
    this.hash = await this.calculateHash();
    while (this.hash.substring(0, difficulty) !== target) {
      this.nonce++;
      this.hash = await this.calculateHash();
    }
  }
}

class Blockchain {
  constructor() {
    this.chain = [];
    this.difficulty = 1;  
    this.donorDatabase = {}; 
  }

  async init() {
    if (this.chain.length === 0) {
       const genesisBlock = new Block(0, new Date().toLocaleString('en-US'), [{
        info: "Genesis Block - BloodChain AI Network Established"
      }], "0000000000000000000000000000000000000000000000000000000000000000");
      await genesisBlock.mineBlock(this.difficulty);
      this.chain.push(genesisBlock);
    }
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  async addTransactionBlock(donorData) {
    const donorHashInput = donorData.name.trim() + donorData.age + donorData.blood_type;
    const donorHash = await window.sha256(donorHashInput);

    const txHashInput = donorHash + Date.now() + Math.random();
    const txHash = await window.sha256(txHashInput);

    this.donorDatabase[txHash] = {
      name: donorData.name,
      age: donorData.age,
      weight: donorData.weight,
      systolic: donorData.systolic,
      diastolic: donorData.diastolic,
      last_donation_days: donorData.last_donation_days
    };

    const transaction = {
      tx_hash: txHash,
      donor_hash: donorHash,
      blood_type: donorData.blood_type,
      ai_score: donorData.ai_score,
      status: donorData.status,
      timestamp: new Date().toLocaleString('en-US')
    };

    const latestBlock = this.getLatestBlock();
    const newBlock = new Block(
      this.chain.length,
      new Date().toLocaleString('en-US'),
      [transaction],
      latestBlock.hash
    );

    await newBlock.mineBlock(this.difficulty);
    this.chain.push(newBlock);

    return {
      block: newBlock,
      tx: transaction
    };
  }

  async verifyDonorData(name, age, bloodType, txHash) {
    const record = this.donorDatabase[txHash];
    if (!record) return { verified: false, reason: "Transaction Hash (Tx Hash) does not exist on the network." };

    const inputHashInput = name.trim() + age + bloodType;
    const inputHash = await window.sha256(inputHashInput);

    for (const block of this.chain) {
      for (const tx of block.transactions) {
        if (tx.tx_hash === txHash) {
          if (tx.donor_hash === inputHash) {
            return {
              verified: true,
              record: record,
              blockchainData: tx,
              blockIndex: block.index
            };
          }
        }
      }
    }

    return { verified: false, reason: "Personal information matching does not correspond with the hash on the blockchain." };
  }

  async isChainValid() {
    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      const recalculatedHash = await currentBlock.calculateHash();
      if (currentBlock.hash !== recalculatedHash) {
        return false;
      }

      if (currentBlock.previousHash !== previousBlock.hash) {
        return false;
      }
    }
    return true;
  }
}

window.blockchain = new Blockchain();