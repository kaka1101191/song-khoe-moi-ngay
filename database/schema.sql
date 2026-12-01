CREATE DATABASE IF NOT EXISTS song_khoe_moi_ngay;
USE song_khoe_moi_ngay;

CREATE TABLE IF NOT EXISTS NguoiDung (
    maND INT PRIMARY KEY AUTO_INCREMENT,
    hoTen VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    matKhau VARCHAR(255) NOT NULL,
    vaiTro VARCHAR(30) NOT NULL DEFAULT 'user'
);

CREATE TABLE IF NOT EXISTS LichTrinh (
    maLich INT PRIMARY KEY AUTO_INCREMENT,
    tieuDe VARCHAR(150) NOT NULL,
    gioTap VARCHAR(20) NOT NULL,
    tanSuat VARCHAR(50) NOT NULL,
    trangThai BOOLEAN NOT NULL DEFAULT TRUE,
    maND INT NOT NULL,
    FOREIGN KEY (maND) REFERENCES NguoiDung(maND)
);

CREATE TABLE IF NOT EXISTS VideoBaiTap (
    maVideo INT PRIMARY KEY AUTO_INCREMENT,
    tieuDe VARCHAR(200) NOT NULL,
    danhMuc VARCHAR(50) NOT NULL,
    urlCDN VARCHAR(500) NOT NULL,
    luotThich INT NOT NULL DEFAULT 0,
    ngayDang DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    maND INT NOT NULL,
    FOREIGN KEY (maND) REFERENCES NguoiDung(maND)
);

CREATE TABLE IF NOT EXISTS QuyenGop (
    maGD INT PRIMARY KEY AUTO_INCREMENT,
    soTien DECIMAL(12, 2) NOT NULL,
    congThanhToan VARCHAR(50) NOT NULL,
    trangThai VARCHAR(30) NOT NULL DEFAULT 'success',
    ngayGD DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    maND INT NOT NULL,
    FOREIGN KEY (maND) REFERENCES NguoiDung(maND)
);

CREATE TABLE IF NOT EXISTS BinhLuan (
    maBL INT PRIMARY KEY AUTO_INCREMENT,
    noiDung TEXT NOT NULL,
    ngayTao DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    maND INT NOT NULL,
    maVideo INT NOT NULL,
    FOREIGN KEY (maND) REFERENCES NguoiDung(maND),
    FOREIGN KEY (maVideo) REFERENCES VideoBaiTap(maVideo)
);

-- Dữ liệu mẫu (Seed Data)
INSERT INTO NguoiDung (hoTen, email, matKhau, vaiTro) VALUES
('Võ Văn Hiệp', 'hiep@songkhoe.vn', '123456', 'user'),
('Minh Anh', 'minhanh@songkhoe.vn', '123456', 'user');

INSERT INTO LichTrinh (tieuDe, gioTap, tanSuat, trangThai, maND) VALUES
('Chạy bộ buổi sáng', '06:00 AM', 'Hằng ngày', TRUE, 1),
('Tập Yoga thư giãn', '18:00 PM', 'Thứ 2, 4, 6', FALSE, 1),
('Cardio đốt mỡ 20 phút', '19:30 PM', 'Thứ 3, 5, 7', TRUE, 1);

INSERT INTO VideoBaiTap (tieuDe, danhMuc, urlCDN, luotThich, maND) VALUES
('Bài tập Cardio đốt mỡ toàn thân 15 phút', 'Cardio', 'https://cdn.songkhoe.vn/cardio15.mp4', 1240, 1);

INSERT INTO BinhLuan (noiDung, maND, maVideo) VALUES
('Bài tập rất hiệu quả, tập xong đổ mồ hôi cực đã!', 2, 1);
