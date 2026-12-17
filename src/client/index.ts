import { createConfigClientPlugin } from '@dsh-plugin/dsh-config-api/client'

export const { name, inject, apply } = createConfigClientPlugin({
  id: 'dsh-shell-select',
  packageName: '@dsh-plugin/dsh-shell-select',
})
