import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "@/utils/cn";
import type React from "react";

const Dialog = DialogPrimitive.Root;

const DialogTrigger = DialogPrimitive.Trigger;

const DialogClose = DialogPrimitive.Close;

interface DialogOverlayProps 
  extends React.ComponentProps<typeof DialogPrimitive.Overlay> {}

const DialogOverlay: React.FC<DialogOverlayProps> = ({ className, ...props }) => (
  <DialogPrimitive.Overlay
    className={cn(
      "fixed inset-0 z-50 bg-woodsmoke-950/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", 
      className
    )}
    {...props}
  />
);

interface DialogProps 
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithRef<typeof DialogPrimitive.Content> { };

const DialogContent: React.FC<DialogProps> = ({ children, className, ref, ...props }) => (
  <DialogPrimitive.Portal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed top-[50%] left-[50%] z-50 grid w-[calc(100%-20px)] max-h-[calc(100vh-20px)] bg-woodsmoke-950 max-w-lg p-6 rounded-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-woodsmoke-900/50 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]", 
        className
      )}
      {...props}
    >
      {children}
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
);

interface DialogHeaderProps 
  extends React.HTMLAttributes<HTMLDivElement> { };

const DialogHeader: React.FC<DialogHeaderProps> = ({ className, ...props }) => (
  <div
    className={cn(
      "flex flex-col space-y-1.5 text-center sm:text-left", 
      className
    )}
    {...props}
  />
);

interface DialogFooterProps 
  extends React.HTMLAttributes<HTMLDivElement> { };

const DialogFooter: React.FC<DialogFooterProps> = ({ className, ...props }) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", 
      className
    )}
    {...props}
  />
);

interface DialogTitleProps 
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title> { };

const DialogTitle: React.FC<DialogTitleProps> = ({ className, ...props }) => (
  <DialogPrimitive.Title
    className={cn(
      "text-lg font-semibold leading-none tracking-normal", 
      className
    )}
    {...props}
  />
);

interface DialogDescriptionProps 
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description> { };

const DialogDescription: React.FC<DialogDescriptionProps> = ({ className, ...props }) => (
  <DialogPrimitive.Description
    className={cn(
      "text-sm font-normal text-woodsmoke-300", 
      className
    )}
    {...props}
  />
);

export { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose };