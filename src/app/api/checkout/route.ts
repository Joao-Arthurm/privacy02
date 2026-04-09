import { NextResponse } from 'next/server';
import { generatePix } from '@/lib/payments';
import siteConfig from '@/data/profile.json';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { amount, description, customer } = body;

    if (!amount || !customer) {
      return NextResponse.json({ success: false, error: 'Campos obrigatórios faltando' }, { status: 400 });
    }

    const config: any = siteConfig?.apiConfig || {};

    const finalCredentials = {
      provider: config.provider || 'paradise',
      nitro: { 
        publicKey: config.nitroPublicKey || '', 
        privateKey: config.nitroPrivateKey || '' 
      },
      paradise: { 
        apiKey: config.paradiseApiKey || '', 
        shopId: config.paradiseShopId || '' 
      },
    };

    const result = await generatePix(
      amount,
      description,
      finalCredentials,
      customer
    );

    console.log('[DEBUG] Checkout API result:', result);

    return NextResponse.json(result);
  } catch (err: any) {
    console.error('[DEBUG] Checkout API error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
