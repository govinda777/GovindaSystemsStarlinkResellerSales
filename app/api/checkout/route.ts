import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // In a real application, you would validate the body,
    // connect to Stripe, Mercado Pago, or Asaas here,
    // and generate a real checkout session URL.

    // For this demonstration, we verify they accepted the terms
    if (!body.acceptedTerms) {
        return NextResponse.json({ error: 'Os termos devem ser aceitos para prosseguir.' }, { status: 400 });
    }

    // Simulate a successful checkout session creation
    // We return the /sucesso route to simulate the post-payment redirect
    const mockCheckoutUrl = '/sucesso';

    return NextResponse.json({ url: mockCheckoutUrl });

  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
