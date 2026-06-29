'use client';
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { fetchAPI } from '@/lib/api';
import { FaCheckCircle, FaCrown, FaReceipt, FaChevronRight } from 'react-icons/fa';
import confetti from 'canvas-confetti';

function PaymentSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { checkUserSession } = useAuth();
  
  const [loading, setLoading] = useState(true);
  const [payment, setPayment] = useState(null);
  const [error, setError] = useState('');

  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (!sessionId) {
      setError("Missing Stripe Session ID.");
      setLoading(false);
      return;
    }

    const confirmPayment = async () => {
      try {
        const data = await fetchAPI('/payments/confirm', {
          method: 'POST',
          body: { sessionId }
        });
        setPayment(data.payment);
        
        
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });

        
        await checkUserSession();
      } catch (err) {
        console.error("Confirm payment failure:", err);
        setError(err.message || "Failed to confirm payment status.");
      } finally {
        setLoading(false);
      }
    };

    confirmPayment();
  }, [sessionId]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] py-20 flex-1">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary border-t-transparent mb-4" />
        <span className="text-sm font-semibold text-muted-foreground">Confirming Stripe transaction status...</span>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto my-16 px-4 py-8 bg-card border border-border rounded-2xl shadow-xl flex-1 flex flex-col justify-center items-center text-center">
      {error ? (
        <>
          <div className="text-4xl mb-4">❌</div>
          <h2 className="text-xl font-bold text-foreground mb-2">Payment Verification Failed</h2>
          <p className="text-sm text-muted-foreground mb-6">{error}</p>
          <button
            onClick={() => router.push('/dashboard')}
            className="px-6 py-2.5 bg-primary text-primary-foreground text-sm font-bold rounded-xl shadow-sm transition-colors"
          >
            Go to Dashboard
          </button>
        </>
      ) : (
        <>
          <div className="h-16 w-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center rounded-full text-3xl shadow-sm mb-6">
            <FaCheckCircle />
          </div>
          
          <h1 className="text-2xl font-black text-foreground mb-2">Payment Successful!</h1>
          <p className="text-sm text-muted-foreground mb-8">
            Thank you! Your transaction has been completed, and your access has been unlocked.
          </p>

          {}
          {payment && (
            <div className="w-full bg-secondary/40 border border-border p-5 rounded-xl text-left space-y-3 mb-8">
              <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2">
                <FaReceipt /> Transaction Info
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Amount Paid:</span>
                <span className="font-bold text-foreground">${payment.amount?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Type:</span>
                <span className="font-semibold text-foreground flex items-center gap-1">
                  {payment.recipeId ? 'Recipe Unlock' : (
                    <>
                      <FaCrown className="text-yellow-500" /> Premium Membership
                    </>
                  )}
                </span>
              </div>
              <div className="flex flex-col gap-1 pt-2 border-t border-border">
                <span className="text-[10px] uppercase font-bold text-muted-foreground">Transaction ID</span>
                <span className="text-xs font-mono text-muted-foreground break-all">{payment.transactionId}</span>
              </div>
            </div>
          )}

          <button
            onClick={() => router.push(payment?.recipeId ? `/recipes/${payment.recipeId}` : '/dashboard')}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary/95 text-primary-foreground font-bold rounded-xl text-sm shadow-md transition-colors"
          >
            <span>{payment?.recipeId ? 'View Unlocked Recipe' : 'Go to Dashboard'}</span>
            <FaChevronRight className="h-3 w-3" />
          </button>
        </>
      )}
    </div>
  );
}

export default function PaymentSuccess() {
  return (
    <Suspense fallback={
      <div className="flex flex-col items-center justify-center min-h-[50vh] py-20 flex-1">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary border-t-transparent mb-4" />
        <span className="text-sm font-semibold text-muted-foreground">Verifying payment...</span>
      </div>
    }>
      <PaymentSuccessContent />
    </Suspense>
  );
}
