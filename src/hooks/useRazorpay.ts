type RazorpaySuccessResponse = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};

type RazorpayFailureResponse = {
  error?: {
    code?: string | number;
    description?: string;
    source?: string;
    step?: string;
    reason?: string;
    metadata?: {
      order_id?: string;
      payment_id?: string;
    };
  };
};

type OpenCheckoutOptions = {
  key: string;
  amount: number;
  currency: string;
  orderId: string;
  name: string;
  description: string;
  prefill: {
    name: string;
    contact: string;
    email: string;
  };
  theme: {
    color: string;
  };
  handler: (response: RazorpaySuccessResponse) => void;
  onPaymentFailed?: (response: RazorpayFailureResponse) => void;
  onCheckoutClosed?: () => void;
};

type RazorpayConstructor = new (options: Record<string, unknown>) => {
  on?: (event: string, callback: (response: RazorpayFailureResponse) => void) => void;
  open: () => void;
};

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

let razorpayScriptPromise: Promise<boolean> | null = null;

export function loadRazorpayScript() {
  if (typeof window === 'undefined') {
    return Promise.resolve(false);
  }

  if (window.Razorpay) {
    return Promise.resolve(true);
  }

  if (razorpayScriptPromise) {
    return razorpayScriptPromise;
  }

  razorpayScriptPromise = new Promise(resolve => {
    const existingScript = document.querySelector('script[data-razorpay="checkout"]');

    if (existingScript) {
      resolve(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.dataset.razorpay = 'checkout';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

  return razorpayScriptPromise;
}

export async function openCheckout(options: OpenCheckoutOptions) {
  const loaded = await loadRazorpayScript();

  if (!loaded || !window.Razorpay) {
    throw new Error('Unable to load Razorpay checkout');
  }

  const checkout = new window.Razorpay({
    key: options.key,
    amount: options.amount,
    currency: options.currency,
    order_id: options.orderId,
    name: options.name,
    description: options.description,
    prefill: options.prefill,
    theme: options.theme,
    handler: options.handler,
    modal: {
      ondismiss: options.onCheckoutClosed,
    },
  });

  if (options.onPaymentFailed) {
    checkout.on?.('payment.failed', options.onPaymentFailed);
  }

  checkout.open();
}
