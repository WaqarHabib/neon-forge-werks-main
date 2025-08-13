
import { useState } from "react";
import { Mail, CheckCircle, AlertCircle } from "lucide-react";
import { toast } from "sonner";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset previous error
    setError("");
    
    // Validation
    if (!email.trim()) {
      setError("Please enter your email address");
      toast.error("Please enter your email address");
      return;
    }
    
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      toast.error("Please enter a valid email address");
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // Simulate occasional errors for testing
          if (Math.random() > 0.9) {
            reject(new Error("Network error"));
          } else {
            resolve(true);
          }
        }, 1500);
      });
      
      setIsSubscribed(true);
      toast.success("Successfully subscribed to our newsletter!");
      
      // Reset form after success animation
      setTimeout(() => {
        setEmail("");
        setIsSubscribed(false);
      }, 3000);
      
    } catch (error) {
      setError("Failed to subscribe. Please try again.");
      toast.error("Failed to subscribe. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-20 bg-gradient-industrial relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-5" />
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <Mail size={48} className="text-primary mx-auto mb-4" />
          </div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-6">
            Stay Ahead of the
            <span className="text-primary"> Manufacturing Curve</span>
          </h2>
          
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed px-4">
            Join industry leaders who trust our insights. Get exclusive manufacturing trends, 
            cutting-edge technologies, and expert analysis delivered to your inbox.
          </p>
          
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto px-4">
            <div className="flex-1 relative">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(""); // Clear error on input change
                }}
                placeholder="Enter your professional email"
                className={`w-full px-4 sm:px-6 py-3 sm:py-4 bg-background/80 backdrop-blur-sm border rounded-lg focus:border-primary focus:outline-none transition-all duration-300 text-foreground placeholder-muted-foreground ${
                  error ? 'border-destructive' : 'border-border'
                }`}
                disabled={isSubscribed || isLoading}
                aria-describedby={error ? "email-error" : undefined}
              />
              {isSubscribed && (
                <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-primary animate-scale-in" size={20} />
              )}
              {error && (
                <AlertCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-destructive" size={20} />
              )}
            </div>
            
            <button 
              type="submit"
              disabled={isSubscribed || isLoading}
              className={`btn-neon whitespace-nowrap px-6 sm:px-8 py-3 sm:py-4 font-semibold transition-all duration-300 ${
                isSubscribed ? 'bg-primary text-primary-foreground' : ''
              } ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}`}
              aria-label={isLoading ? 'Subscribing...' : isSubscribed ? 'Subscribed!' : 'Subscribe to newsletter'}
            >
              {isLoading ? 'Subscribing...' : isSubscribed ? 'Subscribed!' : 'Subscribe Now'}
            </button>
          </form>
          
          {error && (
            <p id="email-error" className="text-destructive text-sm mt-2" role="alert">
              {error}
            </p>
          )}
          
          <p className="text-xs sm:text-sm text-muted-foreground mt-4 px-4">
            Join 2,500+ manufacturing professionals. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
