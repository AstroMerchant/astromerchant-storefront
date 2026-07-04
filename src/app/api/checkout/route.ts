import { NextResponse } from 'next/server';
import { apiClient } from '@/lib/api-client';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerName, customerEmail, amount, items } = body;

    const merchantToken = process.env.MERCHANT_JWT;
    if (!merchantToken) {
      return NextResponse.json({ message: 'Merchant configuration missing' }, { status: 500 });
    }

    const invoice = await apiClient.invoices.create({
      customerName,
      customerEmail,
      amount,
      description: `Order for ${items.length} items`,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    }, merchantToken);

    return NextResponse.json(invoice);
  } catch (error: any) {
    return NextResponse.json({ message: error.message || 'Checkout failed' }, { status: 500 });
  }
}
