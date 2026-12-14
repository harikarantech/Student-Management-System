-- Fictional Seed Data for Development & Testing

USE student_management;

INSERT IGNORE INTO students
  (student_code, first_name, last_name, email, phone, department, year_of_study, status)
VALUES
  ('STU2026001', 'Aarav', 'Sharma', 'aarav.sharma@example.com', '9876543210', 'Computer Science', 2, 'active'),
  ('STU2026002', 'Meera', 'Nair', 'meera.nair@example.com', '9876543211', 'Computer Science', 3, 'active'),
  ('STU2026003', 'Rohan', 'Verma', 'rohan.verma@example.com', '9876543212', 'Data Science', 1, 'active'),
  ('STU2026004', 'Ananya', 'Iyer', 'ananya.iyer@example.com', '9876543213', 'Electronics', 4, 'active'),
  ('STU2026005', 'Kabir', 'Patel', 'kabir.patel@example.com', '9876543214', 'Mechanical Engineering', 2, 'inactive'),
  ('STU2026006', 'Diya', 'Menon', 'diya.menon@example.com', '9876543215', 'Business Administration', 3, 'active'),
  ('STU2026007', 'Vikram', 'Reddy', 'vikram.reddy@example.com', '9876543216', 'Data Science', 2, 'active'),
  ('STU2026008', 'Sneha', 'Kulkarni', 'sneha.kulkarni@example.com', '9876543217', 'Computer Science', 4, 'active'),
  ('STU2026009', 'Arjun', 'Das', 'arjun.das@example.com', '9876543218', 'Electronics', 1, 'active'),
  ('STU2026010', 'Priya', 'Joshi', 'priya.joshi@example.com', '9876543219', 'Business Administration', 2, 'inactive'),
  ('STU2026011', 'Nikhil', 'Bhat', 'nikhil.bhat@example.com', '9876543220', 'Computer Science', 1, 'active'),
  ('STU2026012', 'Ishita', 'Kapoor', 'ishita.kapoor@example.com', '9876543221', 'Data Science', 3, 'active');

INSERT IGNORE INTO courses
  (course_code, course_name, department, credits)
VALUES
  ('CS201', 'Data Structures & Algorithms', 'Computer Science', 4),
  ('CS305', 'Full Stack Web Development', 'Computer Science', 4),
  ('DS102', 'Introduction to Data Analytics', 'Data Science', 3),
  ('DS301', 'Applied Machine Learning', 'Data Science', 4),
  ('EC210', 'Digital Signal Processing', 'Electronics', 3),
  ('ME204', 'Thermodynamics Fundamentals', 'Mechanical Engineering', 3),
  ('BA105', 'Principles of Management', 'Business Administration', 3);

INSERT IGNORE INTO enrollments (student_id, course_id, enrolled_on, status)
SELECT s.id, c.id, '2026-01-15', 'enrolled'
FROM students s
JOIN courses c ON c.course_code = 'CS201'
WHERE s.student_code IN ('STU2026001', 'STU2026002', 'STU2026011');

INSERT IGNORE INTO enrollments (student_id, course_id, enrolled_on, status)
SELECT s.id, c.id, '2026-01-16', 'enrolled'
FROM students s
JOIN courses c ON c.course_code = 'CS305'
WHERE s.student_code IN ('STU2026001', 'STU2026008');

INSERT IGNORE INTO enrollments (student_id, course_id, enrolled_on, status)
SELECT s.id, c.id, '2026-01-18', 'enrolled'
FROM students s
JOIN courses c ON c.course_code = 'DS102'
WHERE s.student_code IN ('STU2026003', 'STU2026007', 'STU2026012');

INSERT IGNORE INTO enrollments (student_id, course_id, enrolled_on, status)
SELECT s.id, c.id, '2026-01-20', 'completed'
FROM students s
JOIN courses c ON c.course_code = 'EC210'
WHERE s.student_code = 'STU2026004';
