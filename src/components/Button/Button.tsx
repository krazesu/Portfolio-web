import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type To } from 'react-router-dom'
import './Button.css'

type Variant = 'primary' | 'secondary' | 'ghost'

interface CommonProps {
  variant?: Variant
  children: ReactNode
  className?: string
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined; to?: undefined }
type AnchorProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; to?: undefined }
type RouterProps = CommonProps & { to: To; href?: undefined }

/** Renders a <button>, an external <a>, or a router <Link> depending on props. */
export default function Button(props: ButtonProps | AnchorProps | RouterProps) {
  const { variant = 'primary', className = '', children } = props
  const classes = `btn btn--${variant} ${className}`.trim()

  if (props.to !== undefined) {
    return <Link to={props.to} className={classes}>{children}</Link>
  }
  if (props.href !== undefined) {
    const { variant: _v, className: _c, children: _ch, ...rest } = props
    const external = /^https?:\/\//.test(props.href)
    return (
      <a {...rest} className={classes} {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}>
        {children}
      </a>
    )
  }
  const { variant: _v, className: _c, children: _ch, ...rest } = props
  return <button {...rest} className={classes}>{children}</button>
}
