import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2 } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { PageHead } from '@/components/common/PageHead';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { authApi, setGuestSession } from '@/services/api/auth.api';

function safeRedirectPath(value: string | null): string {
  if (!value || !value.startsWith('/') || value.startsWith('//')) return ROUTES.home;
  return value;
}

const registerSchema = z
  .object({
    firstName: z.string().trim().min(1, 'First name is required.'),
    lastName: z.string().trim().min(1, 'Last name is required.'),
    email: z.string().email('Please enter a valid email address.'),
    password: z.string().min(8, 'Password must be at least 8 characters.'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterPage() {
  const [searchParams] = useSearchParams();
  const redirectTo = safeRedirectPath(searchParams.get('redirect'));
  const hasRedirect = Boolean(searchParams.get('redirect'));
  const continuePath = hasRedirect ? redirectTo : ROUTES.villas;
  const continueLabel = hasRedirect ? 'Continue to Your Booking' : 'Browse the Villas';
  const loginPath = `${ROUTES.login}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;
  const [error, setError] = useState<string | null>(null);
  const [createdUser, setCreatedUser] = useState<{ name: string; email: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setError(null);
    try {
      const session = await authApi.register({
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        password: values.password,
        confirmPassword: values.confirmPassword,
        acceptTerms: true,
      });
      if (!session?.token || !session?.user) {
        throw new Error('Account creation failed. Please try again.');
      }
      setGuestSession(session);
      setCreatedUser({
        name: `${values.firstName.trim()} ${values.lastName.trim()}`,
        email: values.email.trim(),
      });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : ((err as { message?: string } | null)?.message ??
            'Unable to create your account. Please try again.');
      setError(message);
    }
  };

  return (
    <>
      <PageHead
        title="Request Guest Account — AUREVA"
        description="Create an AUREVA guest profile for direct villa reservations and concierge services."
        noIndex
      />

      <div className="mx-auto max-w-md px-4 py-20">
        <div className="border border-[#E7E3DA] bg-[#FFFFFF] p-8">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#858B78]">
            Guest Membership
          </p>
          {createdUser ? (
            <div className="mt-2">
              <CheckCircle2 className="h-10 w-10 text-emerald-700" aria-hidden="true" />
              <h1 className="mt-3 font-editorial text-3xl text-[#171916]">Account Successfully Created</h1>
              <p className="mt-3 text-sm text-[#343832]">
                Welcome to AUREVA,{' '}
                <strong className="font-medium text-[#171916]">{createdUser.name}</strong>. Your guest account for{' '}
                <strong className="font-medium text-[#171916]">{createdUser.email}</strong> is ready — you are now
                signed in and can request a reservation.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  to={continuePath}
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#5B4632] bg-[#5B4632] px-8 py-4 text-sm font-medium tracking-[0.08em] uppercase text-[#FAF6EE] transition-colors hover:border-[#C8792C] hover:bg-[#C8792C] hover:text-[#241B13]"
                >
                  {continueLabel}
                </Link>
                <Link
                  to={ROUTES.home}
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#5B4632]/40 bg-transparent px-8 py-4 text-sm font-medium tracking-[0.08em] uppercase text-[#241B13] transition-colors hover:border-[#5B4632] hover:bg-[#5B4632]/8"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          ) : (
            <>
              <h1 className="mt-2 font-editorial text-3xl text-[#171916]">Create Your Account</h1>
          <p className="mt-2 text-sm text-[#343832]">
            Unlock direct-booking rates, saved residences, and bespoke stay preferences.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="First Name"
                error={errors.firstName?.message}
                {...register('firstName')}
              />
              <Input
                label="Last Name"
                error={errors.lastName?.message}
                {...register('lastName')}
              />
            </div>
            <Input
              label="Email"
              type="email"
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              label="Password"
              type="password"
              error={errors.password?.message}
              {...register('password')}
            />
            <Input
              label="Confirm Password"
              type="password"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />

            {error && (
              <div role="alert" className="border border-red-300 bg-red-50 p-3 text-xs text-red-800">
                {error}
              </div>
            )}

            <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={isSubmitting}>
              Create Account
            </Button>
          </form>

              <p className="mt-6 text-center text-xs text-[#343832]">
                Already registered?{' '}
                <Link to={loginPath} className="font-medium text-[#171916] underline">
                  Sign in here
                </Link>
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
}
