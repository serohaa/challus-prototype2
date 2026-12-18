import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { cn } from '@/lib/utils'
import { useAppContainer } from '@/lib/container'

const Dialog = DialogPrimitive.Root
const DialogTrigger = DialogPrimitive.Trigger
const DialogClose = DialogPrimitive.Close

// 375px 앱 화면 안에서만 어두워지도록 fixed 대신 absolute 사용
const DialogOverlay = React.forwardRef(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'absolute inset-0 z-50 bg-black/[.48] backdrop-blur-[4px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
      className
    )}
    {...props}
  />
))
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

/** variant 'center' = 가운데 카드, 'sheet' = 아래에서 올라오는 시트 */
const DialogContent = React.forwardRef(({ className, overlayClassName, children, variant = 'center', ...props }, ref) => {
  const container = useAppContainer()
  return (
    <DialogPrimitive.Portal container={container}>
      <DialogOverlay className={overlayClassName} />
      <DialogPrimitive.Content
        ref={ref}
        aria-describedby={undefined}
        className={cn(
          'absolute z-50 bg-background outline-none duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
          variant === 'center' &&
            'left-1/2 top-1/2 w-[calc(100%-64px)] max-w-[311px] -translate-x-1/2 -translate-y-1/2 rounded-[26px] px-5 pb-5 pt-[50px] text-center',
          variant === 'sheet' &&
            'inset-x-0 bottom-0 max-h-full overflow-y-auto rounded-t-[26px] px-[25px] pb-[25px] pt-5 data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom',
          className
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
})
DialogContent.displayName = DialogPrimitive.Content.displayName

const DialogTitle = React.forwardRef(({ className, ...props }, ref) => (
  <DialogPrimitive.Title ref={ref} className={cn('text-[15px] font-bold', className)} {...props} />
))
DialogTitle.displayName = DialogPrimitive.Title.displayName

const DialogDescription = React.forwardRef(({ className, ...props }, ref) => (
  <DialogPrimitive.Description ref={ref} className={cn('text-xs text-[#555]', className)} {...props} />
))
DialogDescription.displayName = DialogPrimitive.Description.displayName

export { Dialog, DialogTrigger, DialogClose, DialogContent, DialogTitle, DialogDescription }
