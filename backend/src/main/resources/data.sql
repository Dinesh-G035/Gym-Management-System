-- Seed data for Gym Management System
-- This file runs on application startup

-- SCHEMA FIX: Ensure renewal_id has AUTO_INCREMENT
-- This fixes the issue where renewal_id doesn't have a default value

ALTER TABLE renewals MODIFY renewal_id BIGINT AUTO_INCREMENT;
-- Plans
INSERT IGNORE INTO plans (plan_id, plan_name, duration_months, price, benefits, is_active, created_at, updated_at) VALUES
(1, 'Monthly Basic', 1, 999.00, 'Gym access, Locker facility, Free WiFi', true, NOW(), NOW()),
(2, 'Quarterly Standard', 3, 2499.00, 'Gym access, Locker facility, Free WiFi, 2 Personal training sessions/month, Diet consultation', true, NOW(), NOW()),
(3, 'Half-Yearly Premium', 6, 4499.00, 'Gym access, Locker facility, Free WiFi, 4 Personal training sessions/month, Diet consultation, Swimming pool access, Sauna', true, NOW(), NOW()),
(4, 'Annual Elite', 12, 7999.00, 'Full gym access, Locker, WiFi, Unlimited PT sessions, Diet plan, Pool, Sauna, Steam room, Group classes, Towel service', true, NOW(), NOW()),
(5, 'Student Monthly', 1, 699.00, 'Gym access during off-peak hours, Locker facility', true, NOW(), NOW());

-- Trainers
INSERT IGNORE INTO trainers (trainer_id, name, email, phone, specialization, availability, member_count, created_at, updated_at) VALUES
(1, 'Rajesh Kumar', 'rajesh@gym.com', '9876543210', 'Strength Training', 'Available', 0, NOW(), NOW()),
(2, 'Priya Sharma', 'priya@gym.com', '9876543211', 'Yoga & Flexibility', 'Available', 0, NOW(), NOW()),
(3, 'Amit Patel', 'amit@gym.com', '9876543212', 'CrossFit & HIIT', 'Available', 0, NOW(), NOW()),
(4, 'Sneha Reddy', 'sneha@gym.com', '9876543213', 'Cardio & Weight Loss', 'Available', 0, NOW(), NOW()),
(5, 'Vikram Singh', 'vikram@gym.com', '9876543214', 'Bodybuilding', 'On Leave', 0, NOW(), NOW());

-- Members
INSERT IGNORE INTO members (member_id, name, email, phone, age, gender, address, plan_id, trainer_id, join_date, expiry_date, status, created_at, updated_at) VALUES
(1, 'Arjun Mehta', 'arjun@email.com', '9001234567', 25, 'Male', '123 MG Road, Mumbai', 4, 1, '2026-01-15', '2027-01-15', 'ACTIVE', NOW(), NOW()),
(2, 'Kavitha Nair', 'kavitha@email.com', '9001234568', 30, 'Female', '456 Park Street, Delhi', 3, 2, '2026-02-01', '2026-08-01', 'ACTIVE', NOW(), NOW()),
(3, 'Rahul Deshmukh', 'rahul@email.com', '9001234569', 22, 'Male', '789 Lake View, Pune', 2, 3, '2026-03-10', '2026-06-10', 'ACTIVE', NOW(), NOW()),
(4, 'Ananya Gupta', 'ananya@email.com', '9001234570', 28, 'Female', '321 Jubilee Hills, Hyderabad', 1, 4, '2026-03-20', '2026-04-20', 'ACTIVE', NOW(), NOW()),
(5, 'Suresh Iyer', 'suresh@email.com', '9001234571', 35, 'Male', '654 Brigade Road, Bangalore', 4, 1, '2025-06-01', '2026-06-01', 'ACTIVE', NOW(), NOW()),
(6, 'Meera Joshi', 'meera@email.com', '9001234572', 27, 'Female', '987 FC Road, Pune', 5, 2, '2026-03-01', '2026-04-01', 'ACTIVE', NOW(), NOW()),
(7, 'Deepak Kapoor', 'deepak@email.com', '9001234573', 40, 'Male', '147 Connaught Place, Delhi', 3, 3, '2025-12-15', '2026-06-15', 'INACTIVE', NOW(), NOW()),
(8, 'Pooja Rao', 'pooja@email.com', '9001234574', 24, 'Female', '258 Koramangala, Bangalore', 2, 4, '2026-01-20', '2026-04-20', 'ACTIVE', NOW(), NOW());

-- Update trainer member counts
UPDATE trainers SET member_count = 2 WHERE trainer_id = 1;
UPDATE trainers SET member_count = 2 WHERE trainer_id = 2;
UPDATE trainers SET member_count = 2 WHERE trainer_id = 3;
UPDATE trainers SET member_count = 2 WHERE trainer_id = 4;

-- Renewals
INSERT IGNORE INTO renewals (renewal_id, member_id, plan_id, renewal_date, expiry_date, amount_paid, created_at) VALUES
(1, 1, 4, '2026-01-15', '2027-01-15', 7999.00, NOW()),
(2, 5, 4, '2025-06-01', '2026-06-01', 7999.00, NOW()),
(3, 2, 3, '2026-02-01', '2026-08-01', 4499.00, NOW());
