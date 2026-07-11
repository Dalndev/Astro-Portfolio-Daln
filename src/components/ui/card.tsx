import { cn } from "@/utils/cn";
import type React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

const Card: React.FC<CardProps> = ({ className, ...props }) => (
  <div 
    className={cn(
      'w-full h-max rounded-lg border-2 shadow-md border-woodsmoke-950/50 bg-woodsmoke-100/50 dark:border-woodsmoke-900/75 dark:bg-woodsmoke-950', className
    )} 
    {...props} 
  />
);

interface CardHeaderProps 
  extends React.HTMLAttributes<HTMLDivElement> { };

const CardHeader: React.FC<CardHeaderProps> = ({ className, ...props }) => (
  <div
    className={cn('flex flex-col space-y-1.5 p-5', className)}
    {...props}
  />
);

interface cardTitleProps 
  extends React.HTMLAttributes<HTMLDivElement> { };

const CardTitle: React.FC<cardTitleProps> = ({ className, ...props }) => (
  <div
    className={cn(
      'text-lg font-semibold leading-none', className
    )}
    {...props}
  />
);

interface CardDescriptionProps 
  extends React.HTMLAttributes<HTMLDivElement> { };

const CardDescription: React.FC<CardDescriptionProps> = ({ className, ...props}) => (
  <div
    className={cn('text-sm text-woodsmoke-300', className)}
    {...props}
  />
);

interface CardContentProps 
  extends React.HTMLAttributes<HTMLDivElement> { };

const CardContent: React.FC<CardContentProps> = ({ className, ...props }) => (
  <div
    className={cn('p-5 pt-0', className)}
    {...props}
  />
);

interface CardFooterProps
  extends React.HTMLAttributes<HTMLDivElement> { };

const CardFooter: React.FC<CardFooterProps> = ({ className, ...props }) => (
  <div
    className={cn('flex items-center p-5 pt-0', className)}
    {...props}
  />
);

export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
