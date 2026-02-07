BEGIN;

-- Seed Categories
INSERT INTO categories (name, slug, description) VALUES
('Limited Edition', 'limited-edition', 'Exclusive handcrafted pieces with limited availability.'),
('Signature', 'signature', 'Our most iconic and beloved designs.'),
('New Arrival', 'new-arrival', 'The latest additions to our collection.'),
('Classic', 'classic', 'Timeless designs that never go out of style.')
ON CONFLICT (slug) DO NOTHING;

-- Seed Products
INSERT INTO products (name, slug, description, price, category_id, images, stock_quantity, is_featured)
SELECT 
    'The Aurelia Tote', 
    'aurelia-tote', 
    'A spacious and elegant tote handcrafted with premium cotton yarn.', 
    1250.00, 
    id, 
    ARRAY['https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1935&auto=format&fit=crop'], 
    10, 
    true
FROM categories WHERE slug = 'limited-edition'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, category_id, images, stock_quantity, is_featured)
SELECT 
    'Luna Mini Clutch', 
    'luna-mini-clutch', 
    'The perfect evening companion, featuring a delicate crochet pattern.', 
    850.00, 
    id, 
    ARRAY['https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=1974&auto=format&fit=crop'], 
    15, 
    true
FROM categories WHERE slug = 'signature'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, category_id, images, stock_quantity, is_featured)
SELECT 
    'Seraphina Shoulder Bag', 
    'seraphina-shoulder-bag', 
    'A versatile shoulder bag with intricate detailing.', 
    1100.00, 
    id, 
    ARRAY['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2069&auto=format&fit=crop'], 
    8, 
    true
FROM categories WHERE slug = 'new-arrival'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, category_id, images, stock_quantity, is_featured)
SELECT 
    'Bianca Bucket Bag', 
    'bianca-bucket-bag', 
    'A modern take on the classic bucket bag, hand-crocheted for durability.', 
    950.00, 
    id, 
    ARRAY['https://images.unsplash.com/photo-1566150905458-1bf1fd113f0d?q=80&w=2070&auto=format&fit=crop'], 
    12, 
    true
FROM categories WHERE slug = 'classic'
ON CONFLICT (slug) DO NOTHING;

COMMIT;