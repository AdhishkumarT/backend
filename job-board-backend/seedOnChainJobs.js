// job-board-backend/seedOnChainJobs.js
// Seed sample blockchain-backed jobs into MongoDB

const mongoose = require('mongoose');
const Job = require('./models/Job');

const MONGO_URI = 'mongodb://localhost:27017/job-board'; // Update if needed

const sampleOnChainJobs = [
  {
    title: 'Solidity Developer',
    postedBy: '0x8e1bA7fC2eA1bC3dF4e5F6a7B8c9D0e1F2a3B4c5',
    salary: '0.5', // ETH
    tags: ['solidity', 'smart contract', 'blockchain'],
    jobId: 'Solidity Developer-1723200000000',
    txHash: '0xabc1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcd',
    onChain: true
  },
  {
    title: 'Web3 Frontend Engineer',
    postedBy: '0x7c2dB8e1A9fC3e4dF5a6B7c8D9e0F1a2B3c4D5e6',
    salary: '0.3', // ETH
    tags: ['react', 'web3', 'ethers.js'],
    jobId: 'Web3 Frontend Engineer-1723200000001',
    txHash: '0xdef4567890abcdef1234567890abcdef1234567890abcdef1234567890abcd123',
    onChain: true
  },
  {
    title: 'Smart Contract Auditor',
    postedBy: '0x6b1cA8e2B7dC4e5fF6a7B8c9D0e1F2a3B4c5D6e7',
    salary: '0.7', // ETH
    tags: ['audit', 'security', 'solidity'],
    jobId: 'Smart Contract Auditor-1723200000002',
    txHash: '0x7890abcdef1234567890abcdef1234567890abcdef1234567890abcdef123456',
    onChain: true
  }
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  await Job.insertMany(sampleOnChainJobs);
  console.log('✅ Sample blockchain-backed jobs seeded!');
  mongoose.disconnect();
}

seed().catch(console.error);
