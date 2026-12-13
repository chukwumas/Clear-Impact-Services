# CISL Africa Firestore Security Specification

## 1. Data Invariants
1. **Default-Deny Catch-All**: No collection outside explicitly defined paths can be read or written.
2. **Verified Admin Identity**: Administrative privileges require `request.auth != null && request.auth.token.email_verified == true` and either the bootstrapped owner email (`chukwumanwala@gmail.com`) or an existing lowercase document in `/approvedAdmins/{email}`.
3. **PII Isolation**: `/inquiries` and `/downloadRequests` contain visitor names, emails, and phone numbers. Public visitors may ONLY `create` new validated documents (`status == 'New'`); `get`, `list`, `update`, and `delete` are strictly restricted to approved admins.
4. **Master Gate on Subcollections**: `/gallery/{albumId}/photos/{photoId}` cannot be created unless the parent `/gallery/{albumId}` exists and `albumId` matches the path parameter.
5. **Strict Schema & No Shadow Fields**: Every write validates required keys (`hasAll`), allowed keys (`hasOnly`), exact field types, string/numeric bounds, safe image URLs, and server-enforced timestamps (`request.time`).
6. **Immutable Fields**: `createdAt`, `albumId`, and visitor PII on `/inquiries` cannot be altered after creation. Admin updates on `/inquiries` may only modify `['status', 'updatedAt']`.
7. **Owner Lockout Protection**: The bootstrapped owner email cannot be deleted from `/approvedAdmins`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Fail with PERMISSION_DENIED)
1. **Unauthenticated Lead Scraping**: `GET /inquiries` or `GET /inquiries/inq_1` as anonymous user -> DENIED.
2. **Non-Admin Signed-In Lead Scraping**: `GET /inquiries` as random verified Google user not in `/approvedAdmins` -> DENIED.
3. **Unverified Email Spoofing**: Request with `request.auth.token.email == 'chukwumanwala@gmail.com'` and `email_verified == false` -> DENIED.
4. **Self-Privilege Escalation**: Non-admin attempts `CREATE /approvedAdmins/attacker@evil.com` -> DENIED.
5. **Shadow Field Injection on Inquiry**: Public `CREATE /inquiries/inq_ghost` with extra field `{ isAdmin: true }` -> DENIED by `hasOnly`.
6. **Status Shortcutting on Inquiry Create**: Public `CREATE /inquiries/inq_closed` with `status: 'Closed'` -> DENIED (`status == 'New'` enforced).
7. **Backdated Timestamp Spoofing**: Public `CREATE /inquiries/inq_time` with client-forged `createdAt` != `request.time` -> DENIED.
8. **ID Poisoning**: `CREATE /inquiries/../../../etc/passwd` or 200-char junk document ID -> DENIED by `isValidId()`.
9. **XSS / Script URL Injection in CMS Image**: Admin attempts `CREATE /team/m1` with `imageUrl: 'javascript:alert(1)'` -> DENIED by `isValidImageUrl()`.
10. **Orphaned Gallery Photo**: Admin attempts `CREATE /gallery/nonexistent_album/photos/p1` -> DENIED by parent `exists()` Master Gate.
11. **Inquiry PII Tampering on Admin Update**: Admin attempts `UPDATE /inquiries/inq_1` changing `email` or `message` -> DENIED by `affectedKeys().hasOnly(['status', 'updatedAt'])`.
12. **Resource Exhaustion (1MB String)**: Public `CREATE /inquiries/inq_huge` with 50,000-character `message` -> DENIED by `message.size() <= 2000`.
