# ASJ Group Security Specification

## 1. Data Invariants
1. Public catalog collections (`services`, `projects`, `jobs`, `gallery`) are readable by all visitors so the corporate website renders without requiring sign-in, while all writes (`create`, `update`, `delete`) require a verified administrator (`isAdmin()`).
2. `enquiries` contain PII (`name`, `email`, `phone`). Public visitors may only `create` valid enquiries with `status == 'new'` and server timestamps (`request.time`). Only verified administrators may `get`, `list`, `update`, or `delete` enquiries.
3. No document may carry undeclared shadow fields (`keys().hasOnly(...)` on create and `affectedKeys().hasOnly(...)` on update).
4. All document IDs are validated with `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, `size() <= 128`).
5. `createdAt` and `createdBy` are immutable after creation; `updatedAt` must equal `request.time`.
6. Bounded array guard on `services.capabilities` (`size() <= 8`, first element type-checked when non-empty).
7. Admin identity checks always require `request.auth.token.email_verified == true` for the bootstrapped admin email (`vedantmeena9977@gmail.com`) or existence in `/admins/{uid}`.

## 2. The "Dirty Dozen" Attack Payloads
1. **Unauthenticated Catalog Write**: Create `/projects/evil-1` without auth → DENIED.
2. **Non-Admin Service Delete**: Delete `/services/srv-1` as normal verified user → DENIED.
3. **Shadow Field Injection on Enquiry**: Create `/enquiries/enq-1` with extra `isPriorityAdmin: true` → DENIED.
4. **Enquiry Status Pre-Escalation**: Create `/enquiries/enq-2` with `status: 'responded'` instead of `'new'` → DENIED.
5. **PII Read Leak (Get)**: Read `/enquiries/enq-1` as signed-in non-admin user → DENIED.
6. **PII List Scrape**: List `/enquiries` as signed-in non-admin user → DENIED.
7. **Email Spoofing**: Access admin endpoints with email `vedantmeena9977@gmail.com` and `email_verified: false` → DENIED.
8. **ID Poisoning**: Write `/projects/` with a 200-char ID or `$bad` characters → DENIED.
9. **Oversized Message DoS**: Create `/enquiries/enq-3` with 5000-character `message` → DENIED.
10. **Unbounded Capabilities Array**: Create `/services/srv-2` with 20 elements in `capabilities` → DENIED.
11. **Client Timestamp Forgery**: Create `/projects/proj-2` with backdated `createdAt` not matching `request.time` → DENIED.
12. **Self-Assigned Admin Escalation**: Non-admin creates `/admins/{ownUid}` with `role: 'super_admin'` → DENIED.
