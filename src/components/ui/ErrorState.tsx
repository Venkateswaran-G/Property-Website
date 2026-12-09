import { AlertTriangle } from 'lucide-react';
import { Button } from './Button';

export interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Unable to load content',
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="border border-[#E7E3DA] bg-[#FFFFFF] px-6 py-12 text-center"
    >
      <AlertTriangle className="mx-auto h-6 w-6 text-[#C6A46A]" aria-hidden="true" />
      <h3 className="mt-3 font-editorial text-2xl text-[#171916]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-[#343832]">{message}</p>
      {onRetry && (
        <div className="mt-6 flex justify-center">
          <Button variant="outline" size="sm" onClick={onRetry}>
            Try Again
          </Button>
        </div>
      )}
    </div>
  );
}
