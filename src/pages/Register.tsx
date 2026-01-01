import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, UserPlus, CheckCircle, ArrowLeft, Key } from "lucide-react";
import { toast } from "sonner";
import RegisterAdmin from "@/components/RegisterAdmin";
import VerifyOfficials from "@/components/VerifyOfficials";
import UpdatePassword from "@/components/UpdatePassword";

type StepType = "verify" | "register" | "updatePassword";

const Register = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<StepType>("verify");

  // Check if user is logged in
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/");
    }
  }, [navigate]);

  const handleRegister = (data: any) => {
    console.log("Register:", data);

    // Get existing admin credentials
    const storedAdmins = localStorage.getItem("adminCredentials");
    let adminCredentials = [];

    if (storedAdmins) {
      adminCredentials = JSON.parse(storedAdmins);
    }

    // Add new admin with default password
    const newAdmin = {
      email: data.email,
      password: data.password || "default123", // Use provided password or default
      name: data.name,
      department: data.department,
      position: data.position,
    };

    adminCredentials.push(newAdmin);

    // Save updated admin credentials
    localStorage.setItem("adminCredentials", JSON.stringify(adminCredentials));

    toast.success("Administrator registered!", {
      description: `${data.name} has been added successfully with default password`,
    });
    // Stay on register page
  };

  const handleVerify = (ids: string[]) => {
    console.log("Verified:", ids);
    toast.success(`${ids.length} official(s) verified!`, {
      description: "They now have access to the system",
    });
    // Optionally reset or show completion
    // localStorage.removeItem("isLoggedIn");
    // navigate("/");
  };

  const handlePasswordUpdate = (oldPassword: string, newPassword: string) => {
    // Get current user
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      toast.error("No user logged in!");
      return;
    }

    const user = JSON.parse(currentUser);

    // Get all admin credentials
    const storedAdmins = localStorage.getItem("adminCredentials");
    if (!storedAdmins) {
      toast.error("No admin credentials found!");
      return;
    }

    let adminCredentials = JSON.parse(storedAdmins);

    // Find the current user and verify old password
    const userIndex = adminCredentials.findIndex(
      (admin: any) => admin.email === user.email && admin.password === oldPassword
    );

    if (userIndex === -1) {
      toast.error("Current password is incorrect!");
      return;
    }

    // Update password
    adminCredentials[userIndex].password = newPassword;

    // Save updated credentials
    localStorage.setItem("adminCredentials", JSON.stringify(adminCredentials));

    // Update current user session
    const updatedUser = { ...user, password: newPassword };
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    console.log("Password updated for:", user.email);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <div className="min-h-screen gradient-subtle flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="w-full max-w-lg relative z-10 px-4 sm:px-0">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary shadow-elevated mb-4">
            <Shield className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Admin Portal</h1>
          <p className="text-muted-foreground">Administrative dashboard</p>
        </div>

        {/* Logout Button */}
        <div className="flex justify-between items-center mb-4">
          <div className="text-sm text-muted-foreground">
            Logged in as: <span className="font-medium text-foreground">
              {(() => {
                const currentUser = localStorage.getItem("currentUser");
                return currentUser ? JSON.parse(currentUser).name : "Unknown";
              })()}
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Logout
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 p-1.5 bg-muted/50 rounded-xl mb-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
          <button
            onClick={() => setCurrentStep("verify")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
              currentStep === "verify"
                ? "bg-card text-foreground shadow-card"
                : "text-muted-foreground hover:text-foreground hover:bg-card/50"
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Verify Officials</span>
            <span className="sm:hidden">Verify</span>
          </button>
          <button
            onClick={() => setCurrentStep("register")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
              currentStep === "register"
                ? "bg-card text-foreground shadow-card"
                : "text-muted-foreground hover:text-foreground hover:bg-card/50"
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Admin</span>
            <span className="sm:hidden">Add</span>
          </button>
          <button
            onClick={() => setCurrentStep("updatePassword")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
              currentStep === "updatePassword"
                ? "bg-card text-foreground shadow-card"
                : "text-muted-foreground hover:text-foreground hover:bg-card/50"
            }`}
          >
            <Key className="w-4 h-4" />
            <span className="hidden sm:inline">Update Password</span>
            <span className="sm:hidden">Password</span>
          </button>
        </div>

        {/* Main Card */}
        <div className="bg-card rounded-2xl shadow-elevated border border-border p-6 sm:p-8" style={{ animationDelay: "200ms" }}>
          {currentStep === "verify" && (
            <VerifyOfficials onVerify={handleVerify} />
          )}
          {currentStep === "register" && (
            <RegisterAdmin onRegister={handleRegister} />
          )}
          {currentStep === "updatePassword" && (
            <UpdatePassword onPasswordUpdate={handlePasswordUpdate} />
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-muted-foreground mt-6 animate-fade-in" style={{ animationDelay: "300ms" }}>
          Protected by enterprise-grade security
        </p>
      </div>
    </div>
  );
};

export default Register;