import assert from 'node:assert/strict'
import test from 'node:test'
import { Users } from '../src/collections/Users'

import { canManageContent, canManageMembers, canManageUsers, isSuperAdmin, isSuperAdminEmail } from '../src/lib/admin-access'

const superAdmin = { collection: 'users' as const, email: 'kieran@podium.dev', role: 'super-admin' as const }
const editor = { collection: 'users' as const, email: 'editor@example.com', role: 'editor' as const }

test('super admins can manage users, members and content', () => {
  assert.equal(isSuperAdmin(superAdmin), true)
  assert.equal(canManageUsers(superAdmin), true)
  assert.equal(canManageMembers(superAdmin), true)
  assert.equal(canManageContent(superAdmin), true)
})

test('editors can manage content but not access or member administration', () => {
  assert.equal(isSuperAdmin(editor), false)
  assert.equal(canManageUsers(editor), false)
  assert.equal(canManageMembers(editor), false)
  assert.equal(canManageContent(editor), true)
})

test('member sessions are not treated as CMS administrators', () => {
  const member = { collection: 'members', email: 'member@example.com', role: 'super-admin' }
  assert.equal(isSuperAdmin(member), false)
  assert.equal(canManageContent(member), false)
})

test('only the two approved owner emails can be super admins', () => {
  assert.equal(isSuperAdminEmail('uriah@podium.dev'), true)
  assert.equal(isSuperAdminEmail(' KIERAN@PODIUM.DEV '), true)
  assert.equal(isSuperAdminEmail('someone@example.com'), false)

  const unapprovedSuperAdmin = { collection: 'users' as const, email: 'someone@example.com', role: 'super-admin' as const }
  assert.equal(isSuperAdmin(unapprovedSuperAdmin), false)
  assert.equal(canManageUsers(unapprovedSuperAdmin), false)
  assert.equal(canManageMembers(unapprovedSuperAdmin), false)
  assert.equal(canManageContent(unapprovedSuperAdmin), false)
})

test('Payload can refresh the editing user without opening the team list or other profiles', async () => {
  const read = Users.access!.read!
  const check = (user: unknown, id?: number | string) =>
    read({ id, req: { user } } as Parameters<typeof read>[0])
  const current = { ...editor, id: 17 }
  assert.equal(await check(current, '17'), true)
  assert.equal(await check(current, 18), false)
  assert.equal(await check(current), false)
  assert.equal(await check({ ...current, collection: 'members' }, 17), false)
  assert.equal(await check(null, 17), false)
  assert.equal(await check(superAdmin), true)
})
