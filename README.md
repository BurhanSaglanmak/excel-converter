# Excel Converter (XLSX → JSON / CSV / XLSX)  
# Excel Dönüştürücü (XLSX → JSON / CSV / XLSX)

This Node.js project converts Excel files (`.xlsx`) into different formats: **JSON**, **CSV**, or a new **XLSX** file.  
Bu Node.js projesi, Excel dosyalarını (`.xlsx`) farklı formatlara dönüştürür: **JSON**, **CSV** veya yeni bir **XLSX** dosyası.

---

## 🚀 Features / Özellikler
- Convert Excel to **JSON** / Excel’i **JSON** formatına dönüştür  
- Convert Excel to **CSV** / Excel’i **CSV** formatına dönüştür  
- Re-create or export to **XLSX** / Excel dosyasını yeniden oluştur veya dışa aktar  
- Easy command-line control / Komut satırından kolay kontrol

---

## 📦 Installation / Kurulum

1. Make sure you have **Node.js** installed.  
   **Node.js** yüklü olduğundan emin olun.  
2. Install the dependencies / Bağımlılıkları yükleyin:

```bash

npm install


⚙️ Usage / Kullanım

npm run json   # Creates data.json / JSON dosyası oluşturur
npm run csv    # Creates data.csv / CSV dosyası oluşturur
npm run xlsx   # Creates data.xlsx / XLSX dosyası oluşturur


📁 File Structure / Dosya Yapısı

excel-converter/
├── data.xlsx        # Input Excel file / Girdi Excel dosyası
├── data.json        # Output (if JSON selected) / Çıktı (JSON seçildiyse)
├── data.csv         # Output (if CSV selected) / Çıktı (CSV seçildiyse)
├── main.js          # Main script / Ana script
├── package.json     # Node configuration / Node yapılandırması
└── README.md        # Documentation / Dokümantasyon