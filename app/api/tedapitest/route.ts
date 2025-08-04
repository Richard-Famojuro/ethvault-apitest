import { NextResponse } from 'next/server';
import { ethers } from 'ethers';

// ✅ Connect to Ethereum Mainnet with your Infura key
const provider = new ethers.JsonRpcProvider(
  'https://mainnet.infura.io/v3/5ce7e47d95264706a18cd5bf6925cf6f'
);

// ✅ USDT Contract on Ethereum Mainnet
const USDT_ADDRESS = '0xdAC17F958D2ee523a2206206994597C13D831ec7';
const USDT_ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function totalSupply() view returns (uint256)'
];

// ✅ API Handler
export async function GET() {
  try {
    const contract = new ethers.Contract(USDT_ADDRESS, USDT_ABI, provider);

    const name = await contract.name();
    const symbol = await contract.symbol();
    const totalSupply = await contract.totalSupply();

    const result = {
      name,
      symbol,
      totalSupply: ethers.formatUnits(totalSupply, 6) + ' USDT'
    };

    console.log('Fetched USDT data:', result);
    return NextResponse.json(result);
  } catch (error) {
    console.error('Fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch USDT data' }, { status: 500 });
  }
}
