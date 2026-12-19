---
title: QR code attendance app
outcome: Students sign in to class by scanning a QR code
intro: "Students sign in to class by scanning a QR code with their phone, so the teacher no longer reads out the register."
year: 2023
type: School
order: 60
status: live
stat:
  value: 6 of 7
  label: goals fully met, tested with the teacher
stats:
  - { value: "4", label: "parts working together" }
  - { value: "6 of 7", label: "goals fully met (the 7th came close)" }
  - { value: "5 min", label: "after which a scan is marked late" }
client:
  name: A teacher at my school
  about: an English teacher who had to take the register every lesson
preview:
  kind: attendance
  caption: "Each student scans in; late and absent are marked by themselves."
tags: [Java, Android, Spring Boot, MariaDB, Firebase Authentication, Java Swing]
role:
  title: IB Computer Science internal assessment
  summary: "Built solo in my last year of school, for a real teacher with a real problem."
  points:
    - { title: "Finding the problem", text: "It started with interviews. A new rule meant a register in every lesson, and calling out names was eating into teaching time. Her answers became the seven goals the app was judged on." }
    - { title: "Choosing the parts", text: "A phone can’t safely talk straight to a database, so a small server sits in between. Java runs through all four parts, which keeps the whole thing easier to look after." }
    - { title: "Checking with her", text: "Each goal was tested with the teacher in a final session. Six were fully met, and her feedback, like wanting to see the whole class at once, went into the next steps." }
    - { title: "The near miss", text: "The prediction landed within about 10%, not the 5% aimed for, because early absences weighed too heavily. Working out why, and how to fix it, taught me as much as building it." }
  skills: [Client interviews, Requirements, User testing, Honest evaluation]
build:
  items:
    - { label: "Phone app", text: "Android, in Java. Google sign-in through Firebase Authentication, limited to school accounts. ZXing scans the QR code and Volley sends the scan to the server." }
    - { label: "Server", text: "A Spring Boot REST endpoint receives each scan (class, student ID, time and name), marks it late after 5 minutes and saves it with prepared SQL statements." }
    - { label: "Database", text: "MariaDB with three tables: users, registrations and school days." }
    - { label: "Teacher’s app", text: "A Java Swing desktop app. The register can be searched by day or by student; a query joins the scans with the class list, so students who never scanned show as absent." }
    - { label: "Prediction", text: "Logarithmic regression on each student’s running attendance rate, read off at the last day of the year. Chosen over a straight line, which let one early absence drag the forecast too low. Tested to about ±10% (the goal was ±5%)." }
    - { label: "Status", text: "A working prototype on a local network, tested with the teacher." }
demo:
  kind: attendance
  title: See it work
  caption: "Press Start to watch a class arrive. Then tap a student to see their predicted attendance."
note: "The students, names and times in the demo are invented."
---
