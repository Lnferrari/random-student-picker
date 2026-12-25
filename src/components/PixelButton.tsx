import type { ComponentProps } from 'react'

type PixelButtonProps = Omit<ComponentProps<'button'>, 'className'> & {
  variant?: 'primary' | 'warning' | 'danger'
  fullWidth?: boolean
}

export function PixelButton({
  variant = 'primary',
  fullWidth = false,
  type = 'button',
  ...props
}: PixelButtonProps) {
  const className = `pixel-button pixel-button--${variant}${fullWidth ? ' pixel-button--full' : ''}`
  return <button {...props} type={type} className={className} />
}
