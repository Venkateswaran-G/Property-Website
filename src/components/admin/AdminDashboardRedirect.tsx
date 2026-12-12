import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { RouteLoader } from '@/components/common/RouteLoader';
import { adminApi, getAdminToken } from '@/services/api/admin.api';

/** The old mock-data AdminPage is retired: /admin/dashboard now lands on the signed-in user's real panel. */
export function AdminDashboardRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      if (!getAdminToken()) {
        navigate('/admin/super', { replace: true });
        return;
      }
      try {
        const res = await adminApi.me();
        if (cancelled) return;
        navigate(res.user.roles.some((r) => r.scope === 'super') ? '/admin/super' : '/admin/operations', {
          replace: true,
        });
      } catch {
        if (!cancelled) navigate('/admin/super', { replace: true });
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [navigate]);
  return <RouteLoader />;
}
