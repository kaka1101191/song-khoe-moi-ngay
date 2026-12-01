const db = require('../config/db');

exports.getVideoDetail = async (req, res) => {
  try {
    const [videos] = await db.query('SELECT * FROM VideoBaiTap LIMIT 1');
    const [comments] = await db.query(
      'SELECT b.maBL, b.noiDung, n.hoTen FROM BinhLuan b JOIN NguoiDung n ON b.maND = n.maND ORDER BY b.maBL DESC'
    );
    res.json({ video: videos[0], comments });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi tải video' });
  }
};

exports.likeVideo = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('UPDATE VideoBaiTap SET luotThich = luotThich + 1 WHERE maVideo = ?', [id]);
    res.json({ message: 'Đã thích video' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi tăng lượt thích' });
  }
};

exports.addComment = async (req, res) => {
  const { noiDung, maVideo } = req.body;
  if (!noiDung) return res.status(400).json({ error: 'Nội dung không được trống' });
  try {
    await db.query('INSERT INTO BinhLuan (noiDung, maND, maVideo) VALUES (?, 1, ?)', [noiDung, maVideo || 1]);
    res.status(201).json({ message: 'Đã thêm bình luận' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi gửi bình luận' });
  }
};

exports.donate = async (req, res) => {
  const { soTien, congThanhToan } = req.body;
  try {
    await db.query(
      'INSERT INTO QuyenGop (soTien, congThanhToan, trangThai, maND) VALUES (?, ?, "success", 1)',
      [soTien || 50000, congThanhToan || 'VNPay']
    );
    res.status(201).json({ message: 'Quyên góp thành công! Cảm ơn bạn.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi giao dịch quyên góp' });
  }
};
