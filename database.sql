
-- Tạo database
CREATE DATABASE IF NOT EXISTS hoidanit;
USE hoidanit;

-- Tạo bảng Users (Sửa lỗi cú pháp dòng ID)
CREATE TABLE Users (
    id INT NOT NULL AUTO_INCREMENT,
    email VARCHAR(255),
    name VARCHAR(255),
    city VARCHAR(255),
    PRIMARY KEY (id)
);

-- Chèn 10 dữ liệu mẫu
INSERT INTO Users (email, name, city) VALUES 
('eric@gmail.com', 'Hoi Dan IT', 'Hanoi'),
('admin@hoidanit.vn', 'Admin Eric', 'Ho Chi Minh'),
('user1@gmail.com', 'Nguyen Van A', 'Da Nang'),
('tester@outlook.com', 'Tran Thi B', 'Can Tho'),
('dev_pro@yahoo.com', 'Le Van C', 'Hai Phong'),
('student@fpt.edu.vn', 'Hoang Bach', 'Hanoi'),
('manager@company.com', 'Phuong Linh', 'Da Lat'),
('support@service.vn', 'Quang Huy', 'Hue'),
('marketing@agency.com', 'Minh Thu', 'Nha Trang'),
('guest_01@gmail.com', 'Van Hieu', 'Vung Tau');