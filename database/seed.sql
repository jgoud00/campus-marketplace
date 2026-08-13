-- seed.sql

-- Insert Users (Password is 'password123' hashed with bcrypt for all of them)
INSERT INTO users (name, email, password) VALUES 
('Alice Student', 'alice@campus.edu', '$2b$10$UuP/VlZ8.T1R3h2Q.Gz38O5/f/rLpWv10.eS/j4.H.Z1qZ7MvGj.O'),
('Bob Engineer', 'bob@campus.edu', '$2b$10$UuP/VlZ8.T1R3h2Q.Gz38O5/f/rLpWv10.eS/j4.H.Z1qZ7MvGj.O'),
('Charlie Arts', 'charlie@campus.edu', '$2b$10$UuP/VlZ8.T1R3h2Q.Gz38O5/f/rLpWv10.eS/j4.H.Z1qZ7MvGj.O')
ON CONFLICT DO NOTHING;

-- Insert Listings
INSERT INTO listings (title, description, price, category, condition, seller_id) VALUES 
('Casio FX-991EX', 'Slightly used scientific calculator, works perfectly.', 900, 'Electronics', 'Good', 1),
('Engineering Mathematics 10th Ed', 'No highlights or pen marks.', 450, 'Books', 'Like New', 1),
('Hercules Cycle', '2 years old, recently serviced.', 2500, 'Cycles', 'Fair', 2),
('Study Table', 'Wooden table, compact size perfect for hostel room.', 800, 'Furniture', 'Good', 2),
('CS201 Data Structures Notes', 'Handwritten notes for the entire semester.', 100, 'Notes', 'Good', 3),
('Winter Jacket', 'Size M, very warm, used for one season.', 1200, 'Clothing', 'Excellent', 3)
ON CONFLICT DO NOTHING;

-- Insert Wishlists (Alice likes Bob's table, Bob likes Alice's calculator)
INSERT INTO wishlists (user_id, listing_id) VALUES 
(1, 4), 
(2, 1)
ON CONFLICT DO NOTHING;

-- Insert Reports (Charlie reports the cycle as overpriced/fraud)
INSERT INTO reports (user_id, listing_id, reason) VALUES 
(3, 3, 'This user is trying to sell a completely broken cycle for too much money.')
ON CONFLICT DO NOTHING;
