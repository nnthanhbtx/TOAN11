# Phase 0: Payload-First Security Specification (`security_spec.md`)

## 1. Data Invariants
1. **Path ID Integrity**: Every `/exam_submissions/{submissionId}` and `/custom_exams/{examId}` document ID must satisfy `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, length 3..128) and match `incoming().id == documentId`.
2. **Strict Schema & Zero Shadow Fields**: `ExamSubmission` must contain exact required keys (`id`, `roomCode`, `studentName`, `className`, `examId`, `examTitle`, `totalScore`, `part1Score`, `part2Score`, `part3Score`, `part4Score`, `durationSeconds`, `rank`, `submittedAt`, `createdAt`, `violationCount`, `violationDetails`) via `.hasAll()` and `.hasOnly()`.
3. **Score & Duration Boundaries**: `totalScore` in `[0, 10]`, `part1Score` in `[0, 10]`, `part2Score` in `[0, 10]`, `part3Score` in `[0, 10]`, `part4Score` in `[0, 10]`, `durationSeconds` in `[1, 86400]`, `violationCount` in `[0, 500]`.
4. **Temporal Integrity**: `incoming().createdAt == request.time`.
5. **Immutable Submissions**: Once created, `ExamSubmission` documents are immutable (`allow update: if false;`) to prevent tampering with submitted grades.
6. **Scoped List Query Enforcement**: Every `allow list` on `/exam_submissions` and `/custom_exams` explicitly checks `resource.data.roomCode == 'toan11_shared'`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow Field Injection**: Adding `"isTeacherVerified": true` to `/exam_submissions/sub_1` -> `PERMISSION_DENIED`.
2. **Path ID Poisoning**: Document ID with special chars or >128 chars -> `PERMISSION_DENIED`.
3. **ID Mismatch**: Document path `/exam_submissions/sub_1` with payload `id: "sub_2"` -> `PERMISSION_DENIED`.
4. **Out-of-Bounds Score**: `totalScore: 999` or `totalScore: -5` -> `PERMISSION_DENIED`.
5. **Forged Timestamp**: `createdAt` not equal to `request.time` -> `PERMISSION_DENIED`.
6. **Oversized String DoS**: `studentName` with 5000 chars (> 120 max) -> `PERMISSION_DENIED`.
7. **Invalid Rank Enum**: `rank: "Hack"` not in allowed enum -> `PERMISSION_DENIED`.
8. **Score Tampering via Update**: Attempting `updateDoc` on an existing `/exam_submissions/sub_1` -> `PERMISSION_DENIED`.
9. **Wrong Room Scope**: `roomCode: "other_room"` -> `PERMISSION_DENIED`.
10. **Missing Required Field**: Omitting `className` or `violationDetails` -> `PERMISSION_DENIED`.
11. **Type Confusion**: Passing `totalScore: "10"` (string instead of number) -> `PERMISSION_DENIED`.
12. **Unscoped List Scraping**: Querying documents where `roomCode != 'toan11_shared'` -> `PERMISSION_DENIED`.
