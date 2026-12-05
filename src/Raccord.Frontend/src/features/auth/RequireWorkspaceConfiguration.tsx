import { Navigate, Outlet } from "react-router";
import { useAuth } from "./AuthProvider";
import { Loading } from "../../shared/ui/States";

export function RequireWorkspaceConfiguration() {
    const auth = useAuth();
    if (auth.status === "loading") return <Loading />;
    if (!auth.user?.canConfigureWorkspace) return <Navigate to="/projects" replace />;
    return <Outlet />;
}
