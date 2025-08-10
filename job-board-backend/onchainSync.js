// job-board-backend/onchainSync.js
// Listens for JobPosted events and syncs to MongoDB

const { ethers } = require('ethers');
const mongoose = require('mongoose');
const Job = require('./models/Job');

const CONTRACT_ADDRESS = '0xA5107fB543503096f7d2DF264880DDc7e46AB5AF'; // Replace with your contract address
const ABI = [
  'event JobPosted(address indexed employer, uint256 amount, string jobId)'
];

const MONGO_URI = 'mongodb://localhost:27017/job-board'; // Update if needed

async function main() {
  await mongoose.connect(MONGO_URI);
  const provider = new ethers.JsonRpcProvider('https://mainnet.infura.io/v3/YOUR_INFURA_PROJECT_ID'); // Replace with your provider
  const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);

  contract.on('JobPosted', async (employer, amount, jobId, event) => {
    console.log('JobPosted event:', { employer, amount: amount.toString(), jobId });
    // Save to MongoDB
    await Job.create({
      title: jobId.split('-')[0],
      postedBy: employer,
      salary: ethers.formatEther(amount),
      jobId,
      txHash: event.transactionHash,
      onChain: true
    });
  });

  console.log('Listening for JobPosted events...');
}

main().catch(console.error);
