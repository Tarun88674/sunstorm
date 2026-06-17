export function loadRazorpayScript() {
  if (typeof window === 'undefined') {
    return Promise.resolve(false);
  }

  if (window.Razorpay) {
    return Promise.resolve(true);
  }

  const existingScript = document.querySelector('script[data-razorpay="checkout"]');
  if (existingScript) {
    return Promise.resolve(true);
  }

  return new Promise(resolve => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.dataset.razorpay = 'checkout';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export async function openCheckout(options) {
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
