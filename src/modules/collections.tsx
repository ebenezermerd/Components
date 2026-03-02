import type { ReactNode } from 'react'

import { AccountMenu, ActionMenu, ConfirmActionDialog, SignInCard, SignUpCard, UploadDropzone } from '@/modules'
import {
  accountMenuSnippet,
  actionMenuSnippet,
  confirmActionDialogSnippet,
  signInCardSnippet,
  signUpCardSnippet,
  uploadDropzoneSnippet,
} from '@/modules/component-snippets'

type CollectionItem = {
  title: string
  description: string
  code: string
  preview: ReactNode
}

export type ComponentCollection = {
  badge: string
  title: string
  description: string
  items: CollectionItem[]
}

export const componentCollections: ComponentCollection[] = [
  {
    badge: 'Input + Files',
    title: 'Upload Components',
    description:
      'Polished upload patterns that mirror shadcn philosophy: modular source files, easy-to-copy code, and production-ready styles.',
    items: [
      {
        title: 'Upload / Dropzone',
        description: 'Drag-and-drop area with click-to-upload behavior and selected file state.',
        code: uploadDropzoneSnippet,
        preview: <UploadDropzone />,
      },
    ],
  },
  {
    badge: 'Authentication',
    title: 'Auth Forms',
    description:
      'Reusable sign-in and sign-up UI blocks for onboarding experiences. Each card is standalone and can be copied into any project.',
    items: [
      {
        title: 'Sign In Card',
        description: 'Simple and modern sign-in panel with optional provider actions.',
        code: signInCardSnippet,
        preview: <SignInCard />,
      },
      {
        title: 'Sign Up Card',
        description: 'Multi-field sign-up flow with a secure call to action.',
        code: signUpCardSnippet,
        preview: <SignUpCard />,
      },
    ],
  },
  {
    badge: 'Menus + Dialogs',
    title: 'Action Surfaces',
    description:
      'Command surfaces for contextual actions: dropdown menus and confirmation dialogs designed to fit dashboards and apps.',
    items: [
      {
        title: 'Action Menu',
        description: 'Compact action dropdown for cards, table rows, and list items.',
        code: actionMenuSnippet,
        preview: <ActionMenu />,
      },
      {
        title: 'Account Menu',
        description: 'Avatar-triggered account dropdown with profile and billing links.',
        code: accountMenuSnippet,
        preview: <AccountMenu />,
      },
      {
        title: 'Confirm Action Dialog',
        description: 'Reusable destructive confirmation dialog with safe defaults.',
        code: confirmActionDialogSnippet,
        preview: <ConfirmActionDialog />,
      },
    ],
  },
]
