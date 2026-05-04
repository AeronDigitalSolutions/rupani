import React, { useState } from "react";
import { useRouter } from "next/router";
import { LogOut, Package, User } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type AuthState = "LOGIN_ENTER_EMAIL" | "SIGNUP_ENTER_EMAIL" | "VERIFY_LOGIN_OTP" | "VERIFY_SIGNUP_OTP" | "LOGGED_IN";

export default function Account() {
  const router = useRouter();
  const { tab } = router.query;
  
  const [authState, setAuthState] = useState<AuthState>("LOGIN_ENTER_EMAIL");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [otp, setOtp] = useState("");
  
  const activeTab = tab === "orders" ? "orders" : "profile";

  const handleLoginEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setAuthState("VERIFY_LOGIN_OTP");
  };

  const handleSignupEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !fullName) return;
    setAuthState("VERIFY_SIGNUP_OTP");
  };

  const handleLoginOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length === 6) {
      setAuthState("LOGGED_IN");
    }
  };

  const handleSignupOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length === 6) {
      setAuthState("LOGGED_IN");
    }
  };

  const handleLogout = () => {
    setAuthState("LOGIN_ENTER_EMAIL");
    setEmail("");
    setOtp("");
    setFullName("");
  };

  if (authState !== "LOGGED_IN") {
    return (
      <div className="container mx-auto px-4 py-24 min-h-[70vh] flex items-center justify-center">
        <div className="w-full max-w-md p-8 border border-border sharp-edges bg-background">
          {authState === "LOGIN_ENTER_EMAIL" && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h1 className="text-3xl font-bold uppercase tracking-tighter mb-4 text-center">Login</h1>
              <p className="text-center text-sm text-muted-foreground mb-8">Enter your email to receive a one-time password.</p>
              <form className="space-y-6" onSubmit={handleLoginEmailSubmit}>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">Email Address</label>
                  <Input 
                    type="email" 
                    required 
                    placeholder="you@example.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <Button type="submit" className="w-full h-12 text-md">Continue to Login</Button>
                <div className="text-center">
                  <span className="text-sm text-muted-foreground">Haven&apos;t registered yet? </span>
                  <button 
                    type="button" 
                    className="text-sm font-bold hover:underline"
                    onClick={() => setAuthState("SIGNUP_ENTER_EMAIL")}
                  >
                    Click here for signup
                  </button>
                </div>
              </form>
            </div>
          )}

          {authState === "SIGNUP_ENTER_EMAIL" && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h1 className="text-3xl font-bold uppercase tracking-tighter mb-4 text-center">Sign Up</h1>
              <p className="text-center text-sm text-muted-foreground mb-8">Enter your details to start your registration.</p>
              <form className="space-y-6" onSubmit={handleSignupEmailSubmit}>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">Full Name</label>
                  <Input 
                    type="text" 
                    required 
                    placeholder="John Doe" 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">Email Address</label>
                  <Input 
                    type="email" 
                    required 
                    placeholder="you@example.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <Button type="submit" className="w-full h-12 text-md">Continue to Sign Up</Button>
                <div className="text-center">
                  <span className="text-sm text-muted-foreground">Already registered? </span>
                  <button 
                    type="button" 
                    className="text-sm font-bold hover:underline"
                    onClick={() => setAuthState("LOGIN_ENTER_EMAIL")}
                  >
                    Click here to sign in
                  </button>
                </div>
              </form>
            </div>
          )}

          {authState === "VERIFY_LOGIN_OTP" && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <h1 className="text-3xl font-bold uppercase tracking-tighter mb-4 text-center">Verify Email</h1>
              <p className="text-center text-sm text-muted-foreground mb-8">
                We sent a 6-digit code to <span className="font-bold">{email}</span>.
              </p>
              <form className="space-y-6" onSubmit={handleLoginOtpSubmit}>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">One-Time Password</label>
                  <Input 
                    type="text" 
                    required 
                    maxLength={6}
                    placeholder="000000" 
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    className="text-center tracking-[1em] font-mono text-lg"
                  />
                </div>
                <Button type="submit" className="w-full h-12 text-md" disabled={otp.length !== 6}>
                  Verify & Login
                </Button>
                <div className="text-center">
                  <button 
                    type="button" 
                    className="text-sm font-bold hover:underline text-muted-foreground"
                    onClick={() => { setAuthState("LOGIN_ENTER_EMAIL"); setOtp(""); }}
                  >
                    Wrong email? Go back
                  </button>
                </div>
              </form>
            </div>
          )}

          {authState === "VERIFY_SIGNUP_OTP" && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <h1 className="text-3xl font-bold uppercase tracking-tighter mb-4 text-center">Verify Account</h1>
              <p className="text-center text-sm text-muted-foreground mb-8">
                We sent a 6-digit code to <span className="font-bold">{email}</span>.
              </p>
              <form className="space-y-6" onSubmit={handleSignupOtpSubmit}>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">One-Time Password</label>
                  <Input 
                    type="text" 
                    required 
                    maxLength={6}
                    placeholder="000000" 
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    className="text-center tracking-[1em] font-mono text-lg"
                  />
                </div>
                <Button type="submit" className="w-full h-12 text-md" disabled={otp.length !== 6}>
                  Verify & Create Account
                </Button>
                <div className="text-center">
                  <button 
                    type="button" 
                    className="text-sm font-bold hover:underline text-muted-foreground"
                    onClick={() => { setAuthState("SIGNUP_ENTER_EMAIL"); setOtp(""); }}
                  >
                    Go back
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 min-h-[70vh] animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <div className="w-full md:w-64 shrink-0">
          <h1 className="text-3xl font-bold uppercase tracking-tighter mb-8">My Account</h1>
          <div className="flex flex-col space-y-2">
            <button 
              className={`flex items-center p-4 text-sm font-medium transition-colors sharp-edges ${activeTab === 'profile' ? 'bg-foreground text-background' : 'hover:bg-secondary'}`}
              onClick={() => router.push('/account')}
            >
              <User className="w-4 h-4 mr-3" /> Profile details
            </button>
            <button 
              className={`flex items-center p-4 text-sm font-medium transition-colors sharp-edges ${activeTab === 'orders' ? 'bg-foreground text-background' : 'hover:bg-secondary'}`}
              onClick={() => router.push('/account?tab=orders')}
            >
              <Package className="w-4 h-4 mr-3" /> Orders
            </button>
            <button 
              className={`flex items-center p-4 text-sm font-medium transition-colors sharp-edges hover:bg-secondary`}
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4 mr-3" /> Logout
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="space-y-8 max-w-2xl animate-in fade-in">
              <div>
                <h2 className="text-xl font-bold uppercase tracking-wider mb-6 border-b border-border pb-4">Personal Information</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-1">
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2">First Name</label>
                    <Input defaultValue={fullName ? fullName.split(' ')[0] : "John"} />
                  </div>
                  <div className="col-span-1">
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2">Last Name</label>
                    <Input defaultValue={fullName ? fullName.split(' ').slice(1).join(' ') : "Doe"} />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2">Email</label>
                    <Input defaultValue={email || "john.doe@example.com"} disabled />
                  </div>
                  <div className="col-span-2">
                    <Button className="mt-4">Update Profile</Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="animate-in fade-in">
              <h2 className="text-xl font-bold uppercase tracking-wider mb-6 border-b border-border pb-4">Order History</h2>
              <div className="text-center py-16 bg-secondary sharp-edges">
                <Package className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg text-muted-foreground">You haven&apos;t placed any orders yet.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
