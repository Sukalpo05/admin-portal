
import { useState } from "react";
import { Shield, LogIn, UserPlus, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import AdminLogin from "@/components/AdminLogin";
import RegisterAdmin from "@/components/RegisterAdmin";
import VerifyOfficials from "@/components/VerifyOfficials";

type StepType = "login" | "register" | "verify";

const Index = () => {
  const [currentStep, setCurrentStep] = useState<StepType>("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const tabs = [
    { id: "login" as StepType, label: "Login", icon: LogIn },
    { id: "register" as StepType, label: "Register Admin", icon: UserPlus },
    { id: "verify" as StepType, label: "Verify Officials", icon: CheckCircle },
  ];

  const handleLogin = (email: string, password: string) => {
    if (email === "demo@" && password === "1234") {
      setIsLoggedIn(true);
      setCurrentStep("register");
      toast.success("Login successful!", {
        description: "Welcome back, Administrator",
      });
    } else {
      toast.error("Login failed!", {
        description: "Invalid email or password",
      });
    }
  };


  const handleRegister = (data: any) => {
    console.log("Register:", data);
    toast.success("Administrator registered!", {
      description: `${data.name} has been added successfully`,
    });
    // Automatically move to verification step after registration
    setCurrentStep("verify");
  };

  const handleVerify = (ids: string[]) => {
    console.log("Verified:", ids);
    toast.success(`${ids.length} official(s) verified!`, {
      description: "They now have access to the system",
    });
    // Optionally reset or show completion
    // setCurrentStep("login");
    // setIsLoggedIn(false);
  };

  return (
    <div className="min-h-screen gradient-subtle flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="w-full max-w-lg relative z-10">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary shadow-elevated mb-4">
            <Shield className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Admin Portal</h1>
          <p className="text-muted-foreground">Secure administrative access</p>
        </div>


        {/* Step Navigation - Show tabs only before login */}
        {!isLoggedIn && (
          <div className="flex gap-2 p-1.5 bg-muted/50 rounded-xl mb-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentStep(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentStep === tab.id
                    ? "bg-card text-foreground shadow-card"
                    : "text-muted-foreground hover:text-foreground hover:bg-card/50"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Step Progress - Show after login */}
        {isLoggedIn && (
          <div className="flex items-center justify-center gap-4 mb-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              currentStep === "register" || currentStep === "verify" 
                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" 
                : "bg-card text-foreground"
            }`}>
              <LogIn className="w-4 h-4" />
              <span className="text-sm font-medium">1. Login</span>
            </div>
            <div className="w-8 h-px bg-border"></div>
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              currentStep === "register" 
                ? "bg-primary text-primary-foreground" 
                : currentStep === "verify"
                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                : "bg-muted text-muted-foreground"
            }`}>
              <UserPlus className="w-4 h-4" />
              <span className="text-sm font-medium">2. Register</span>
            </div>
            <div className="w-8 h-px bg-border"></div>
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              currentStep === "verify" 
                ? "bg-primary text-primary-foreground" 
                : "bg-muted text-muted-foreground"
            }`}>
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm font-medium">3. Verify</span>
            </div>
          </div>
        )}


        {/* Main Card */}
        <div className="bg-card rounded-2xl shadow-elevated border border-border p-6 sm:p-8" style={{ animationDelay: "200ms" }}>
          {currentStep === "login" && <AdminLogin onLogin={handleLogin} />}
          {currentStep === "register" && <RegisterAdmin onRegister={handleRegister} />}
          {currentStep === "verify" && <VerifyOfficials onVerify={handleVerify} />}
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-muted-foreground mt-6 animate-fade-in" style={{ animationDelay: "300ms" }}>
          Protected by enterprise-grade security
        </p>
      </div>
    </div>
  );
};

export default Index;
