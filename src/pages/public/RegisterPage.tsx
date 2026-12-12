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
import { queueToastNotification } from '@/components/common/toast';

function safeRedirectPath(value: string | null): string {
  if (!value || !value.startsWith('/') || value.startsWith('//')) return ROUTES.home;
  return value;
}

const registerSchema = z
  .object({
    firstName: z.string().trim().min(1, 'First name is required.'),
    lastName: z.string().trim().min(1, 'Last name is required.'),
    email: z.string().email('Please enter a valid email address.'),
    mobile: z
      .string()
      .trim()
      .min(7, 'Mobile number is required.')
      .regex(/^[+0-9][0-9\s\-()]*$/, 'Enter a valid mobile number.'),
    password: z.string().min(8, 'Password must be at least 8 characters.'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const loginPath = `${ROUTES.login}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;
  const [error, setError] = useState<string | null>(null);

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
        mobile: values.mobile.trim(),
        password: values.password,
        confirmPassword: values.confirmPassword,
        acceptTerms: true,
      });
      if (!session?.token || !session?.user) {
        throw new Error('Account creation failed. Please try again.');
      }
      setGuestSession(session);
      queueToastNotification({
        title: 'Account Created Successfully!',
        message: `Welcome to AUREVA! Your account is ready.`,
      });
      navigate(safeRedirectPath(searchParams.get('redirect')), { replace: true });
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
              label="Mobile Number"
              type="tel"
              placeholder="+44 7700 900123"
              error={errors.mobile?.message}
              {...register('mobile')}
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
        </div>
      </div>
    </>
  );
}
