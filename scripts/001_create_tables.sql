-- Create tables and seed data for SKILLQUEST
-- This script will create the database structure and populate it with initial data

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Note: Tables will be created by Prisma migrations
-- This script focuses on seeding the initial data

-- Translating all role data to Indonesian
-- Insert Roles
INSERT INTO roles (id, name, title, description, icon, color) VALUES
('role_1', 'frontend_developer', 'Pengembang Frontend', 'Ciptakan pengalaman pengguna yang indah dan interaktif menggunakan teknologi web modern. Kuasai HTML, CSS, JavaScript, dan framework populer seperti React atau Vue.js.', '🎨', '#3B82F6'),
('role_2', 'backend_developer', 'Pengembang Backend', 'Bangun aplikasi server-side yang kuat dan API. Bekerja dengan database, logika server, dan pastikan aplikasi berjalan lancar di balik layar.', '⚙️', '#10B981'),
('role_3', 'fullstack_developer', 'Pengembang Full-Stack', 'Jembatani kesenjangan antara pengembangan frontend dan backend. Tangani pengembangan sisi klien dan server dengan fleksibilitas.', '🚀', '#8B5CF6'),
('role_4', 'data_scientist', 'Ilmuwan Data', 'Ekstrak wawasan dari data menggunakan analisis statistik, pembelajaran mesin, dan visualisasi data. Ubah data mentah menjadi intelijen bisnis yang dapat ditindaklanjuti.', '📊', '#F59E0B'),
('role_5', 'devops_engineer', 'Insinyur DevOps', 'Sederhanakan proses pengembangan dan deployment. Kelola infrastruktur, otomatisasi alur kerja, dan pastikan sistem yang andal dan skalabel.', '🔧', '#EF4444'),
('role_6', 'mobile_developer', 'Pengembang Mobile', 'Buat aplikasi mobile native dan cross-platform. Kembangkan untuk iOS, Android, atau keduanya menggunakan framework pengembangan mobile modern.', '📱', '#06B6D4'),
('role_7', 'ui_ux_designer', 'Desainer UI/UX', 'Rancang antarmuka pengguna yang intuitif dan indah. Fokus pada pengalaman pengguna, desain visual, dan menciptakan produk yang disukai pengguna untuk berinteraksi.', '🎯', '#EC4899'),
('role_8', 'cybersecurity_specialist', 'Spesialis Keamanan Siber', 'Lindungi aset dan sistem digital dari ancaman keamanan. Implementasikan langkah-langkah keamanan, lakukan penilaian, dan tanggapi insiden.', '🛡️', '#DC2626');

-- Translating all questions to Indonesian
-- Insert sample questions for the questionnaire
INSERT INTO questions (id, text, type, options, category, weight, "order") VALUES
('q1', 'Seberapa besar Anda menikmati membuat desain visual dan antarmuka pengguna?', 'scale', '{"min": 1, "max": 5, "labels": ["Tidak sama sekali", "Sedikit", "Cukup", "Lumayan", "Sangat"]}', 'interests', 1.0, 1),
('q2', 'Seberapa nyaman Anda dengan menulis dan debugging kode?', 'scale', '{"min": 1, "max": 5, "labels": ["Tidak nyaman", "Sedikit nyaman", "Cukup nyaman", "Sangat nyaman", "Amat sangat nyaman"]}', 'skills', 1.0, 2),
('q3', 'Aktivitas mana yang paling menarik minat Anda?', 'multiple_choice', '{"options": ["Membangun antarmuka pengguna", "Bekerja dengan database", "Menganalisis pola data", "Mengamankan sistem", "Mengelola infrastruktur"]}', 'interests', 1.0, 3),
('q4', 'Seberapa penting keseimbangan kerja-hidup bagi Anda?', 'scale', '{"min": 1, "max": 5, "labels": ["Tidak penting", "Sedikit penting", "Cukup penting", "Sangat penting", "Amat sangat penting"]}', 'values', 0.8, 4),
('q5', 'Apakah Anda lebih suka bekerja pada proyek sendiri atau dalam tim?', 'multiple_choice', '{"options": ["Sangat suka sendiri", "Suka sendiri", "Tidak ada preferensi", "Suka tim", "Sangat suka tim"]}', 'personality', 0.9, 5);

-- Insert role scores (how much each question contributes to each role)
INSERT INTO role_scores (id, role_id, question_id, score) VALUES
-- Frontend Developer scores
('rs1', 'role_1', 'q1', 0.9), -- Visual design interest
('rs2', 'role_1', 'q2', 0.8), -- Coding comfort
('rs3', 'role_1', 'q3', 0.95), -- UI building interest
-- Backend Developer scores  
('rs4', 'role_2', 'q2', 0.9), -- Coding comfort
('rs5', 'role_2', 'q3', 0.85), -- Database work interest
-- Data Scientist scores
('rs6', 'role_4', 'q3', 0.9), -- Data analysis interest
('rs7', 'role_4', 'q2', 0.7); -- Some coding needed

-- Translating all quest data to Indonesian
-- Insert sample quests for Frontend Developer
INSERT INTO quests (id, title, description, type, difficulty, xp_reward, time_estimate, resources, prerequisites, role_id, "order") VALUES
('quest_1', 'Kuasai Dasar-dasar HTML & CSS', 'Pelajari blok bangunan pengembangan web. Kuasai HTML semantik dan CSS modern termasuk Flexbox dan Grid.', 'learning', 'beginner', 100, '1-2 minggu', '{"links": ["https://developer.mozilla.org/en-US/docs/Web/HTML", "https://css-tricks.com/snippets/css/a-guide-to-flexbox/"]}', '{}', 'role_1', 1),
('quest_2', 'Bangun Website Interaktif Pertama Anda', 'Buat website portofolio responsif menggunakan HTML, CSS, dan vanilla JavaScript.', 'project', 'beginner', 150, '2-3 minggu', '{"links": ["https://www.freecodecamp.org/news/how-to-build-a-portfolio-website/"]}', '{"completed_quests": ["quest_1"]}', 'role_1', 2),
('quest_3', 'Pelajari Dasar-dasar React', 'Selami React dan pelajari komponen, state, props, dan hooks untuk membangun antarmuka pengguna yang dinamis.', 'learning', 'intermediate', 200, '3-4 minggu', '{"links": ["https://react.dev/learn", "https://www.freecodecamp.org/news/react-beginner-handbook/"]}', '{"completed_quests": ["quest_1", "quest_2"]}', 'role_1', 3);

-- Translating all badge data to Indonesian
-- Insert sample badges
INSERT INTO badges (id, name, description, icon, color, criteria) VALUES
('badge_1', 'Langkah Pertama', 'Selesaikan quest pertama Anda', '🌟', '#F59E0B', '{"type": "quest_completion", "count": 1}'),
('badge_2', 'Pembelajar Cepat', 'Selesaikan 3 quest dalam satu minggu', '⚡', '#3B82F6', '{"type": "quests_in_timeframe", "count": 3, "days": 7}'),
('badge_3', 'Berdedikasi', 'Selesaikan total 10 quest', '🏆', '#10B981', '{"type": "total_quests", "count": 10}'),
('badge_4', 'Naik Level', 'Capai level 5', '📈', '#8B5CF6', '{"type": "level_reached", "level": 5}');
