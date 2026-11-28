import { AlertTriangle } from '@untitledui/icons';
import { Component, type ReactNode } from 'react';

import { Button } from '@/components/base/buttons/button';

interface ErrorBoundaryProps {
  readonly children: ReactNode;
  /** What failed, in the message people see ("Votacions"). */
  readonly label: string;
  readonly onClose: () => void;
  /** The button's text: "Tanca" for a panel, "Torna a carregar" for the app. */
  readonly actionLabel?: string;
}

interface ErrorBoundaryState {
  readonly error: Error | null;
}

/**
 * Keeps a crash in one panel from blanking the whole app: the panel is
 * replaced by a message with the error, and the rest keeps working. React
 * only offers this as a class component.
 */
// eslint-disable-next-line functional/no-classes -- React error boundaries must be classes
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return { error: error instanceof Error ? error : new Error(String(error)) };
  }

  override render(): ReactNode {
    // eslint-disable-next-line functional/no-this-expressions -- React's class API
    const { error } = this.state;
    // eslint-disable-next-line functional/no-this-expressions -- React's class API
    const { children, label, onClose, actionLabel = 'Tanca' } = this.props;
    if (error === null) {
      return children;
    }
    return (
      <section
        role="alert"
        className="fixed inset-x-3 bottom-24 z-30 flex flex-col gap-3 rounded-2xl bg-primary p-5 shadow-xl ring-1 ring-secondary sm:inset-x-auto sm:right-4 sm:w-96"
      >
        <p className="flex items-center gap-2 text-md font-semibold text-primary">
          <AlertTriangle aria-hidden="true" className="size-5 text-fg-warning-primary" />
          {label}: alguna cosa ha fallat
        </p>
        <p className="text-sm break-words text-tertiary">{error.message}</p>
        <Button color="secondary" onPress={onClose}>
          {actionLabel}
        </Button>
      </section>
    );
  }
}
