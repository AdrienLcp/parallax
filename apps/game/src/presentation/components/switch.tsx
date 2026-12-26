import type React from 'react'
import {
  SwitchButton,
  SwitchField,
  type SwitchFieldProps
} from 'react-aria-components'

import './switch.sass'

type SwitchProps = Omit<SwitchFieldProps, 'children' | 'className'> & {
  /** The label, read with the switch and pressed like it. */
  children: React.ReactNode
}

/** An on/off setting that applies at once, its track drawn before the label. */
export const Switch: React.FC<SwitchProps> = ({ children, ...props }) => (
  <SwitchField {...props}>
    <SwitchButton className='switch'>
      <span aria-hidden='true' className='track'>
        <span className='thumb' />
      </span>
      <span className='switch-label'>{children}</span>
    </SwitchButton>
  </SwitchField>
)
