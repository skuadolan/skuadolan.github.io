/**
 * Kontrak tipe untuk Design System Primitives & UI Components.
 */

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'danger'
  | 'warning'
  | 'info'
  | 'success'
  | 'outline'
  | 'ghost'

export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export interface ButtonProps {
  variant?: ButtonVariant
  size?: ComponentSize
  loading?: boolean
  disabled?: boolean
  iconLeft?: string
  iconRight?: string
  type?: 'button' | 'submit' | 'reset'
  block?: boolean
}

export type CardVariant = 'default' | 'bordered' | 'elevated' | 'flat'

export interface CardProps {
  variant?: CardVariant
  title?: string
  subtitle?: string
  padded?: boolean
  hoverable?: boolean
}

export interface ModalProps {
  modelValue: boolean
  title?: string
  description?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  closable?: boolean
  closeOnBackdrop?: boolean
}

export type InputMode = 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url'

export interface InputProps {
  id?: string
  name?: string
  label?: string
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search'
  inputmode?: InputMode
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  error?: string
  hint?: string
  size?: ComponentSize
  iconLeft?: string
  iconRight?: string
}

export type ThemePreference = 'system' | 'light' | 'dark'

export interface ThemeState {
  current: 'light' | 'dark'
  preference: ThemePreference
}
