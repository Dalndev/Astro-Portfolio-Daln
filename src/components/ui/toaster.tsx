import { useToast } from "@/hooks/use-toast";
import { ToastProvider } from "@/components/ui/toast";
import { Toast } from "@/components/ui/toast";
import { ToastViewport } from "@/components/ui/toast";
import { ToastTitle } from "@/components/ui/toast";
import { ToastDescription } from "@/components/ui/toast";
import { ToastClose } from "@radix-ui/react-toast";

export function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider>
      {toasts.map(({id, title, description, action, ...props}) => (
        <Toast key={id} {...props}>
          <div className="grid gap-1">
            { title && <ToastTitle>{title}</ToastTitle>}
            { description && <ToastDescription>{description}</ToastDescription>}
            { action }
          </div>
          <ToastClose />
        </Toast>
      ))}
      <ToastViewport />
    </ToastProvider>
  );
}
