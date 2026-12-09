import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ROUTES } from '@/constants/routes';
import { PageHead } from '@/components/common/PageHead';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const [notice, setNotice] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    setNotice(
      `Sign-in request validated for ${values.email}. Backend session authentication will be wired in Phase 4.`
    );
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
            <Link to={ROUTES.register} className="font-medium text-[#171916] underline">
              Create a guest account
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
