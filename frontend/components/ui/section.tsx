import React from 'react';
import { cn } from '@/lib/utils';
import { Container } from './container';

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  spacing?: 'sm' | 'md' | 'lg' | 'none';
  useContainer?: boolean;
  containerSize?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
}

export function Section({
  className,
  spacing = 'md',
  useContainer = true,
  containerSize = 'xl',
  children,
  ...props
}: SectionProps) {
  const spacings = {
    none: 'py-0',
    sm: 'py-8 md:py-12',
    md: 'py-12 md:py-20',
    lg: 'py-16 md:py-28',
  };

  const content = useContainer ? (
    <Container size={containerSize}>{children}</Container>
  ) : (
    children
  );

  return (
    <section className={cn(spacings[spacing], className)} {...props}>
      {content}
    </section>
  );
}
