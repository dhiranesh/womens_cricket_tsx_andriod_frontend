import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock } from "lucide-react";
import { toast } from "sonner";
import AppLayout from "@/components/layout/AppLayout";
import { verifyAdminPassword, isAdminAuthConfigured } from "@/lib/adminAuth";

export default function AdminLogin() {
    const [password, setPassword] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();
    const configured = isAdminAuthConfigured();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!password.trim() || submitting) return;
        setSubmitting(true);
        try {
            const result = await verifyAdminPassword(password);
            if (result.ok) {
                setPassword("");
                toast.success("Welcome back, Admin!");
                navigate("/admin/dashboard");
            } else {
                toast.error(result.error ?? "Invalid password");
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <AppLayout>
            <div className="min-h-[70vh] flex items-center justify-center px-4 py-8">
                <Card className="w-full max-w-md shadow-lg">
                <CardHeader className="text-center space-y-4">
                    <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center">
                        <Lock className="h-8 w-8 text-primary" />
                    </div>
                    <div className="space-y-2">
                        <CardTitle className="text-2xl font-bold">Admin Access</CardTitle>
                        <CardDescription>Enter your secret key to continue</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="Enter admin password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="text-lg"
                            />
                        </div>
                        <Button type="submit" className="w-full h-12 text-lg" disabled={!configured || submitting}>
                            {submitting ? "Verifying..." : "Login"}
                        </Button>
                        {!configured && (
                            <p className="text-xs text-destructive text-center">
                                Admin login disabled: set VITE_ADMIN_PASSWORD_HASH in your environment.
                            </p>
                        )}
                    </form>
                </CardContent>
            </Card>
        </div>
        </AppLayout>
    );
}
