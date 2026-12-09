import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '@/constants/brand';
import { ROUTES } from '@/constants/routes';
import { PageHead } from '@/components/common/PageHead';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

const contactSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name.'),
  email: z.string().email('Please enter a valid email address.'),
  subject: z.string().min(3, 'Please specify an enquiry subject.'),
  message: z.string().min(10, 'Please include a brief note (at least 10 characters).'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactPage() {
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async () => {
    setSent(true);
    reset();
  };

  return (
    <>
      <PageHead
        title="Private Concierge & Contact — AUREVA"
        description="Speak directly with the AUREVA Mayfair concierge desk for bespoke stays, private viewings, and estate enquiries."
        canonicalPath={ROUTES.contact}
      />

      <section className="border-b border-[#E7E3DA] bg-[#FFFFFF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#858B78]">
            Mayfair Desk
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-normal text-[#171916] sm:text-6xl">
            Private Concierge
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-5">
          <h2 className="font-editorial text-3xl text-[#171916]">Direct Enquiries</h2>
          <p className="text-sm leading-relaxed text-[#343832]">
            Whether arranging a multi-generational Cotswold gathering, helicopter transfer, or
            private chef residency, our Mayfair desk responds personally within two hours.
          </p>
          <div className="space-y-4 border-t border-[#E7E3DA] pt-6 text-sm text-[#171916]">
            <p className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-[#C6A46A]" aria-hidden="true" />
              {BRAND.email}
            </p>
            <p className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-[#C6A46A]" aria-hidden="true" />
              {BRAND.phone}
            </p>
            <p className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-[#C6A46A]" aria-hidden="true" />
              {BRAND.address}
            </p>
          </div>
        </div>

        <div className="border border-[#E7E3DA] bg-[#FFFFFF] p-8 lg:col-span-7">
          {sent ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-[#C6A46A]" aria-hidden="true" />
              <h3 className="mt-4 font-editorial text-2xl text-[#171916]">Enquiry Received</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#343832]">
                Thank you. A senior AUREVA concierge advisor will respond shortly.
              </p>
              <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <Input
                label="Full Name"
                placeholder="Lady Eleanor Ashworth"
                error={errors.fullName?.message}
                {...register('fullName')}
              />
              <Input
                label="Email Address"
                type="email"
                placeholder="name@domain.co.uk"
                error={errors.email?.message}
                {...register('email')}
              />
              <Input
                label="Subject"
                placeholder="Ashbourne Manor — Festive Week Availability"
                error={errors.subject?.message}
                {...register('subject')}
              />
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-medium tracking-[0.08em] uppercase text-[#343832]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Preferred dates, party size, and any bespoke requests..."
                  className="w-full border border-[#E7E3DA] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#171916] placeholder:text-[#858B78]"
                  {...register('message')}
                />
                {errors.message && (
                  <p role="alert" className="text-xs text-red-700">
                    {errors.message.message}
                  </p>
                )}
              </div>
              <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting}>
                Send Enquiry
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
