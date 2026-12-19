# QR code attendance app (`/work/attendance-app/`)

Ben's IB Computer Science internal assessment (school, 2023). Built solo for an English
teacher at his school: an Android app (Google sign-in, QR scan), a Spring Boot server, a
MariaDB database and a Java Swing desktop app with an attendance prediction.

## Decisions (Ben, 2026-12-19)

- Year 2023 (the demo video in his submission is dated January 2023).
- Don't name the teacher or the school.
- Don't show the mark.
- No code: the submission zip holds only the write-up PDFs and a video, and the code stays private.

## Facts used, from the write-up (Criteria A, C, E)

- 7 success criteria; 6 met, the 7th (prediction within ±5%) "near": tested at about ±10%,
  because early absences weighed too heavily.
- Late = scan more than 5 minutes into the lesson. 85% is the attendance target the prediction checks against.
- Prediction: logarithmic regression on the running attendance rate, read off at the last
  day of the year; chosen over linear regression.
- A prototype on a local network, tested with the teacher; not rolled out.

## The demo

`src/components/demos/attendance/`: a five-step overview, then one invented lesson
(`src/data/attendance-app/sample.ts`): press Start, rows fill in as students scan, then the
prediction chart for the at-risk student (tap any row for others). The fit in `sample.ts`
redoes the app's maths on invented records. Home preview: `previews/attendance.astro`.
