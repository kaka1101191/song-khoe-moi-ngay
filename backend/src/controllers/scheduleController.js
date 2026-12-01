const db = require('../config/db');

exports.getSchedules = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM LichTrinh ORDER BY maLich DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi lấy danh sách lịch trình' });
  }
};

exports.createSchedule = async (req, res) => {
  const { tieuDe, gioTap, tanSuat } = req.body;
  if (!tieuDe || !gioTap || !tanSuat) {
    return res.status(400).json({ error: 'Vui lòng nhập đầy đủ thông tin' });
  }
  try {
    const [result] = await db.query(
      'INSERT INTO LichTrinh (tieuDe, gioTap, tanSuat, trangThai, maND) VALUES (?, ?, ?, TRUE, 1)',
      [tieuDe, gioTap, tanSuat]
    );
    res.status(201).json({ maLich: result.insertId, tieuDe, gioTap, tanSuat, trangThai: 1 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi lưu lịch trình' });
  }
};

exports.toggleSchedule = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('UPDATE LichTrinh SET trangThai = NOT trangThai WHERE maLich = ?', [id]);
    res.json({ message: 'Cập nhật trạng thái nhắc nhở thành công' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi cập nhật trạng thái' });
  }
};
