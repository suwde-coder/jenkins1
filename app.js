const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const port = process.env.PORT || 3000;

const DATA_FILE = path.join(__dirname, 'data.json');

// Yardımcı fonksiyonlar: Veriyi yükle ve kaydet
function loadData() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      const initialData = [
        { id: 1, title: 'Matematik Ödevi', description: 'Sayfa 50-60 arası çözülecek.', completed: false, dueDate: '2026-03-01' },
        { id: 2, title: 'Jenkins Araştırması', description: 'Pipeline yapıları incelenecek.', completed: true, dueDate: '2026-02-25' }
      ];
      fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
      return initialData;
    }
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Veri yükleme hatası:', error);
    return [];
  }
}

function saveData(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Veri kaydetme hatası:', error);
  }
}

app.use(express.json());
app.use(express.static('public'));

// In-memory data is now replaced by file-based data
// let homeworks = loadData();

// Tüm ödevleri getir
app.get('/api/homework', (req, res) => {
  const homeworks = loadData();
  res.json(homeworks);
});

// İstatistikleri getir
app.get('/api/stats', (req, res) => {
  const homeworks = loadData();
  const total = homeworks.length;
  const completed = homeworks.filter(h => h.completed).length;
  res.json({ total, completed });
});

// Yeni ödev ekle
app.post('/api/homework', (req, res) => {
  const homeworks = loadData();
  const { title, description, dueDate, attachmentUrl } = req.body;
  const newHomework = {
    id: homeworks.length > 0 ? Math.max(...homeworks.map(h => h.id)) + 1 : 1,
    title,
    description,
    dueDate: dueDate || 'Tarih Belirtilmedi',
    attachmentUrl: attachmentUrl || null,
    completed: false
  };
  homeworks.push(newHomework);
  saveData(homeworks);
  res.status(201).json(newHomework);
});

// Ödev durumunu güncelle
app.patch('/api/homework/:id', (req, res) => {
  const homeworks = loadData();
  const id = parseInt(req.params.id);
  const homework = homeworks.find(h => h.id === id);
  if (homework) {
    homework.completed = !homework.completed;
    saveData(homeworks);
    res.json(homework);
  } else {
    res.status(404).json({ message: 'Ödev bulunamadı' });
  }
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Uygulama http://localhost:${port} adresinde çalışıyor`);
  });
}

module.exports = app;
