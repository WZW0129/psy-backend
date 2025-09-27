import express from 'express';
import cors from 'cors';
import { connectDB } from './db.js';
import Diary from './models/Diary.js';

const app = express();
const PORT = process.env.PORT || 5001;

// 连接数据库
connectDB();

// 中间件
app.use(cors());
app.use(express.json());

// 测试接口
app.get('/api/hello', (req, res) => {
  res.json({ message: "Hello Psychology" });
});

// 保存日记
app.post('/api/diary', async (req, res) => {
  try {
    const { userId, content, mood, emoji } = req.body;
    await Diary.create({ userId, content, mood, emoji });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// 心情曲线（近7天）
app.get('/api/diary/chart', async (req, res) => {
  try {
    const seven = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const list = await Diary.find({ createdat: { $gte: seven } })
      .select('createdat mood emoji -_id')
      .sort({ createdat: 1 });

    const map = { 开心: 5, 期待: 4, 平静: 3, 低落: 2, 焦虑: 1 };
    const data = list.map(d => ({
      date: d.createdat.toISOString().slice(0, 10),
      moodValue: map[d.mood] || 3,
      emoji: d.emoji
    }));
    res.json(data);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 启动
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});


