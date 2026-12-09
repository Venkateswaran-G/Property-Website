import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ROUTES } from '@/constants/routes';
import { PageHead } from '@/components/common/PageHead';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

const registerSchema = z
  .object({
    firstName: z.string().min(2, 'First name is required.'),
    lastName: z.string().min(2, 'Last name is required.'),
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
  const [notice, setNotice] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setNotice(
      `Account profile validated for ${values.firstName} ${values.lastName}. Backend registration will connect in Phase 4.`
    );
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

            {notice && (
              <div className="border border-[#C6A46A]/50 bg-[#F7F5EF] p-3 text-xs text-[#171916]">
                {notice}
              </div>
            )}

            <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={isSubmitting}>
              Create Account
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-[#343832]">
            Already registered?{' '}
            <Link to={ROUTES.login} className="font-medium text-[#171916] underline">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
