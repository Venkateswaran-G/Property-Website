import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ROUTES } from '@/constants/routes';
import { PageHead } from '@/components/common/PageHead';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { authApi, setGuestSession } from '@/services/api/auth.api';

function safeRedirectPath(value: string | null): string {
  if (!value || !value.startsWith('/') || value.startsWith('//')) return ROUTES.home;
  return value;
}

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = safeRedirectPath(searchParams.get('redirect'));
  const bookingReason = searchParams.get('reason') === 'booking';
  const [notice] = useState<string | null>(
    bookingReason ? 'Please sign in to complete your reservation — you will return to the villa afterwards.' : null
  );
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    setError(null);
    try {
      const session = await authApi.login(values);
      if (!session?.token || !session?.user) {
        throw new Error('Sign in failed. Please try again.');
      }
      setGuestSession(session);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : ((err as { message?: string } | null)?.message ??
            'Unable to sign in. Please check your email and password.');
      setError(message);
    }
  };

  return (
    <>
      <PageHead
        title="Sign In — AUREVA"
        description="Sign in to your AUREVA Guest, Operator, or Admin portal."
        noIndex
      />

      <div className="mx-auto max-w-md px-4 py-20">
        <div className="border border-[#E7E3DA] bg-[#FFFFFF] p-8">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#858B78]">
            Private Access
          </p>
          <h1 className="mt-2 font-editorial text-3xl text-[#171916]">Sign In to AUREVA</h1>
          <p className="mt-2 text-sm text-[#343832]">
            Access your upcoming itinerary, digital house guide, and concierge requests.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              label="Password"
              type="password"
              autoComplete="current-password"
              error={errors.password?.message}
              {...register('password')}
            />

            {error && (
              <div role="alert" className="border border-red-300 bg-red-50 p-3 text-xs text-red-800">
                {error}
              </div>
            )}

            {notice && (
              <div className="border border-[#C6A46A]/50 bg-[#F7F5EF] p-3 text-xs text-[#171916]">
                {notice}
              </div>
            )}

            <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={isSubmitting}>
              Sign In
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-[#343832]">
            New to AUREVA?{' '}
            <Link
              to={`${ROUTES.register}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`}
              className="font-medium text-[#171916] underline"
            >
              Create a guest account
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
