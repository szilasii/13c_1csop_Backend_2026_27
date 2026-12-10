-- SQLBook: Code
-- Active: 1796728828473@@127.0.0.1@3306@webshop
created database webshop default CHARSET set = 'utf8mb4';

drop database if exists webshop;
created database webshop;
use webshop;

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    brand VARCHAR(50) NOT NULL,
    price INT NOT NULL,
    currency VARCHAR(3) DEFAULT 'HUF',
    stock INT NOT NULL DEFAULT 0,
    rating DECIMAL(2,1) DEFAULT NULL,
    active BOOLEAN DEFAULT TRUE,
    description TEXT,
    image VARCHAR(255) DEFAULT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
drop table if exists users;
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    role ENUM('admin', 'user') DEFAULT 'user',
    avatar VARCHAR(255) DEFAULT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO products (id, name, category, brand, price, currency, stock, rating, active, description, image) VALUES
(1, 'Laptop Pro 15', 'Laptop', 'TechMaster', 349990, 'HUF', 12, 4.8, TRUE, 'Nagy teljesítményű 15 colos laptop munkára és játékra.', 'laptop-pro-15.jpg'),
(2, 'Laptop Air 14', 'Laptop', 'TechMaster', 289990, 'HUF', 18, 4.6, TRUE, 'Könnyű és vékony laptop mindennapi használatra.', 'laptop-air-14.jpg'),
(3, 'OfficeBook 15', 'Laptop', 'OfficeTech', 219990, 'HUF', 25, 4.4, TRUE, 'Megbízható notebook irodai munkához.', 'officebook-15.jpg'),
(4, 'Gaming Beast X', 'Laptop', 'GameTech', 599990, 'HUF', 7, 4.9, TRUE, 'Erős gamer laptop modern játékokhoz.', 'gaming-beast-x.jpg'),
(5, 'StudentBook 13', 'Laptop', 'EduTech', 159990, 'HUF', 32, 4.2, TRUE, 'Kompakt laptop tanuláshoz és otthoni használatra.', 'studentbook-13.jpg'),
(6, 'UltraBook 16', 'Laptop', 'TechMaster', 429990, 'HUF', 9, 4.7, TRUE, 'Prémium kialakítású ultrabook nagy kijelzővel.', 'ultrabook-16.jpg'),
(7, 'Mini Laptop 11', 'Laptop', 'MobileTech', 129990, 'HUF', 41, 4.1, TRUE, 'Kis méretű laptop utazáshoz.', 'mini-laptop-11.jpg'),
(8, 'CreatorBook 17', 'Laptop', 'DesignTech', 529990, 'HUF', 5, 4.8, TRUE, 'Nagy teljesítményű notebook kreatív munkához.', 'creatorbook-17.jpg'),
(9, 'BusinessBook 14', 'Laptop', 'OfficeTech', 319990, 'HUF', 14, 4.5, TRUE, 'Üzleti felhasználásra optimalizált notebook.', 'businessbook-14.jpg'),
(10, 'TravelBook 14', 'Laptop', 'MobileTech', 249990, 'HUF', 21, 4.3, TRUE, 'Hosszú üzemidejű hordozható laptop.', 'travelbook-14.jpg'),
(11, 'Smartphone X1', 'Telefon', 'SmartTech', 189990, 'HUF', 30, 4.5, TRUE, 'Modern okostelefon nagy kijelzővel.', 'smartphone-x1.jpg'),
(12, 'Smartphone X2', 'Telefon', 'SmartTech', 239990, 'HUF', 22, 4.7, TRUE, 'Középkategóriás telefon nagy teljesítménnyel.', 'smartphone-x2.jpg'),
(13, 'Smartphone Pro', 'Telefon', 'SmartTech', 399990, 'HUF', 10, 4.9, TRUE, 'Prémium okostelefon fejlett kamerával.', 'smartphone-pro.jpg'),
(14, 'Phone Lite', 'Telefon', 'MobileTech', 99990, 'HUF', 45, 4.0, TRUE, 'Megfizethető okostelefon alapfelhasználásra.', 'phone-lite.jpg'),
(15, 'Phone Max', 'Telefon', 'SmartTech', 329990, 'HUF', 16, 4.6, TRUE, 'Nagy kijelzős prémium telefon.', 'phone-max.jpg'),
(16, 'PowerPhone 5000', 'Telefon', 'PowerTech', 169990, 'HUF', 27, 4.4, TRUE, 'Nagy akkumulátorral rendelkező okostelefon.', 'powerphone-5000.jpg'),
(17, 'Compact Phone', 'Telefon', 'MobileTech', 139990, 'HUF', 19, 4.2, TRUE, 'Kompakt méretű modern okostelefon.', 'compact-phone.jpg'),
(18, 'PhotoPhone Pro', 'Telefon', 'PhotoTech', 449990, 'HUF', 8, 4.9, TRUE, 'Kiemelkedő kamerarendszerrel rendelkező telefon.', 'photophone-pro.jpg'),
(19, 'EcoPhone', 'Telefon', 'GreenTech', 119990, 'HUF', 35, 4.1, TRUE, 'Kedvező árú, környezetbarát telefon.', 'ecophone.jpg'),
(20, 'Business Phone', 'Telefon', 'OfficeTech', 199990, 'HUF', 24, 4.3, TRUE, 'Üzleti kommunikációhoz fejlesztett okostelefon.', 'business-phone.jpg'),
(21, 'Tablet 10', 'Tablet', 'TechMaster', 129990, 'HUF', 26, 4.4, TRUE, '10 colos tablet szórakozáshoz és tanuláshoz.', 'tablet-10.jpg'),
(22, 'Tablet Pro 12', 'Tablet', 'TechMaster', 259990, 'HUF', 15, 4.8, TRUE, 'Nagy teljesítményű professzionális tablet.', 'tablet-pro-12.jpg'),
(23, 'Kids Tablet', 'Tablet', 'EduTech', 79990, 'HUF', 38, 4.2, TRUE, 'Gyerekek számára készült strapabíró tablet.', 'kids-tablet.jpg'),
(24, 'Drawing Tablet', 'Tablet', 'DesignTech', 149990, 'HUF', 11, 4.6, TRUE, 'Digitális rajzoláshoz használható grafikus tablet.', 'drawing-tablet.jpg'),
(25, 'Mini Tablet 8', 'Tablet', 'MobileTech', 89990, 'HUF', 29, 4.1, TRUE, 'Kompakt méretű tablet utazáshoz.', 'mini-tablet-8.jpg'),
(26, 'Tablet Air', 'Tablet', 'MobileTech', 179990, 'HUF', 17, 4.5, TRUE, 'Vékony és könnyű tablet.', 'tablet-air.jpg'),
(27, 'Reader Tablet', 'Tablet', 'BookTech', 109990, 'HUF', 20, 4.3, TRUE, 'Olvasáshoz optimalizált tablet.', 'reader-tablet.jpg'),
(28, 'Gaming Tablet', 'Tablet', 'GameTech', 199990, 'HUF', 12, 4.7, TRUE, 'Nagy teljesítményű tablet játékokhoz.', 'gaming-tablet.jpg');


insert into users (id, name, password, email, role, avatar) values
(1, 'admin', jelszo_hash('jelszo'), 'maci@laci.hu', 'admin', NULL);        

INSERT INTO users  SET `id` = NULL, `name` = 'Maci Laci', `password` = jelszo_hash('jelszo'), `email` = 'maci@lacik.hu', `role` = 'user', `avatar` = NULL, `createdAt` = NULL, `updatedAt` = NULL;
select * from products;
SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci;
 ALTER TABLE users AUTO_INCREMENT = 1;

drop function if exists jelszo_hash;
create function jelszo_hash(jelszo varchar(50))
returns varchar(100)
not DETERMINISTIC
no sql
begin
    declare salt VARCHAR(16); 
    declare hashed_jelszo VARCHAR(64);
    set salt = LEFT(UUID(), 16); 
    set hashed_jelszo = sha2(CONCAT(salt, jelszo), 256); 
    return CONCAT(salt,':', hashed_jelszo);
end;
drop function if exists jelszo_ellenorzes;
create function jelszo_ellenorzes(jelszo varchar(50), hashed_jelszo varchar(100))
returns boolean
DETERMINISTIC
BEGIN
    declare salt varchar(16);
    declare eredeti_hash varchar(64);
    set salt = SUBSTRING_INDEX(hashed_jelszo, ':', 1);
    set eredeti_hash = SUBSTRING_INDEX(hashed_jelszo, ':', -1);
    return sha2(CONCAT(salt, jelszo), 256) = eredeti_hash;
END;
drop function if exists login;
create function login(e_mail varchar(50), jelszo varchar(100))
returns int
DETERMINISTIC
BEGIN
    declare user_id int;
    set user_id = -1;
    select id into user_id from users where email = e_mail and (jelszo_ellenorzes(jelszo, password) = 1);
    return user_id;
END;

select * from users where id = 1;

select login('maci@lacik.hu', 'jelsz');
select jelszo_ellenorzes("jelszo","182bb68a-f2f5-11:0ca35a5686482c1231affbb19d913f6e11d742b6c2db185e68e5f5e8b6b69b02")