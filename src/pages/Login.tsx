import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield } from "lucide-react";
import { toast } from "sonner";
import AdminLogin from "@/components/AdminLogin";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (email: string, password: string) => {
    // Get stored admin credentials
    const storedAdmins = localStorage.getItem("adminCredentials");
    let adminCredentials = [];

    if (storedAdmins) {
      adminCredentials = JSON.parse(storedAdmins);
    } else {
      // Initialize with default admin if no admins exist
      adminCredentials = [{ email: "demo@", password: "1234", name: "Default Admin" }];
      localStorage.setItem("adminCredentials", JSON.stringify(adminCredentials));
    }

    // Check if credentials match any stored admin
    const validAdmin = adminCredentials.find(
      (admin: any) => admin.email === email && admin.password === password
    );

    if (validAdmin) {
      // Store current user info
      localStorage.setItem("currentUser", JSON.stringify(validAdmin));
      localStorage.setItem("isLoggedIn", "true");
      toast.success("Login successful!", {
        description: `Welcome back, ${validAdmin.name}`,
      });
      // Navigate to register page
      navigate("/register");
    } else {
      toast.error("Login failed!", {
        description: "Invalid email or password",
      });
    }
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
          <p className="text-muted-foreground">Secure administrative access</p>
        </div>

        {/* Login Card */}
        <div className="bg-card rounded-2xl shadow-elevated border border-border p-6 sm:p-8 animate-fade-in" style={{ animationDelay: "200ms" }}>
          <AdminLogin onLogin={handleLogin} />
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-muted-foreground mt-6 animate-fade-in" style={{ animationDelay: "300ms" }}>
          Protected by enterprise-grade security
        </p>
      </div>
    </div>
  );
};

export default Login;