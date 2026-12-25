'use server'

import config from '@payload-config'
import { handleServerFunctions } from '@payloadcms/next/layouts'
import type { ServerFunctionClient } from 'payload'
import { importMap } from './admin/importMap.js'

// Keep the Payload form action in its own module so Next registers it for every admin route.
export const serverFunction: ServerFunctionClient = async (args) => {
  return handleServerFunctions({ ...args, config, importMap })
}
