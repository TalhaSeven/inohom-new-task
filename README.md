# 🏠 Inohom Smart Home Control Panel

> GST Elektronik Frontend Developer Task - Akıllı Ev Senaryo Kontrol Paneli

![Next.js](https://img.shields.io/badge/Next.js-16.1.1-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?logo=tailwind-css)

## 📋 Proje Açıklaması

Bu proje, akıllı ev sistemleri için bir **senaryo kontrol paneli** uygulamasıdır. Kullanıcılar mevcut cihaz kontrollerinden seçim yaparak, belirli süreler ve sıralamayla çalışacak senaryolar oluşturabilirler.

### Özellikler

| Özellik                  | Açıklama                                               |
| ------------------------ | ------------------------------------------------------ |
| 🎯 **Kontrol Ekleme**    | Sol panelden EKLE butonu ile sağ panele kontrol ekleme |
| 🔄 **Sıralama**          | Eklenen kontrolleri yukarı/aşağı taşıma                |
| ⏱️ **Gecikme Süresi**    | Her kontrol için -10, -1, +1, +10 saniye ayarı         |
| 🗑️ **Silme**             | Senaryodan kontrol çıkarma                             |
| 🔍 **Filtreleme**        | Hepsi, Alan, Tip, a-z sıralama seçenekleri             |
| 🌡️ **Sıcaklık Kontrolü** | Kombi gibi cihazlar için sıcaklık ayarı                |
| 💾 **Kaydetme**          | Senaryo ismi ile kaydetme                              |

---

## 🚀 Kurulum

```bash
# Repository'yi klonla
git clone <repo-url>
cd inohom-new-task

# Bağımlılıkları yükle
npm install

# Development server'ı başlat
npm run dev
```

Tarayıcıda **http://localhost:3000** adresini açın.

---

## 🏗️ Proje Yapısı

```
src/
├── app/
│   ├── globals.css          # Global stiller
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Ana sayfa
├── components/
│   ├── Header.tsx           # Üst bar (senaryo ismi, butonlar)
│   ├── FilterBar.tsx        # Filtre seçenekleri
│   ├── ControlItem.tsx      # Sol panel kontrol öğesi
│   ├── LeftPanel.tsx        # Sol panel container
│   ├── ScenarioItem.tsx     # Sağ panel senaryo öğesi
│   ├── RightPanel.tsx       # Sağ panel container
│   └── ControlPanel.tsx     # Ana bileşen (state yönetimi)
├── data/
│   └── controls.ts          # Mock kontrol verileri
└── types.ts                 # TypeScript tip tanımları
```

---

## 🎨 Kullanılan Teknolojiler

- **Next.js 16** - React framework (App Router)
- **TypeScript** - Tip güvenliği
- **Tailwind CSS 4** - Utility-first CSS framework
- **React Hooks** - State management (useState, useCallback, useMemo)

---

## 📱 Ekran Görüntüleri

### Ana Ekran

- **Sol Panel**: Mevcut kontrol listesi, filtreleme seçenekleri, EKLE butonları
- **Sağ Panel**: Senaryoya eklenen kontroller, gecikme süreleri, sıralama/silme butonları
- **Header**: Senaryo ismi input, İPTAL ve KAYDET butonları

---

## 📝 Task Gereksinimleri Karşılama Durumu

| Gereksinim                        | Durum                            |
| --------------------------------- | -------------------------------- |
| React (TypeScript) kullanımı      | ✅ Next.js + TypeScript          |
| Sol panel kategori sıralaması     | ✅ Hepsi/Alan/Tip/a-z filtreleri |
| EKLE butonu ile sağ panele ekleme | ✅ Çalışıyor                     |
| Sağ panelde yukarı/aşağı sıralama | ✅ Ok butonları ile              |
| Sağ panelden silme                | ✅ Çöp kutusu ikonu ile          |
| Kontroller arası gecikme süresi   | ✅ -10/-1/+1/+10 sn butonları    |
| 1024x600 ve 600x1024 responsive   | ✅ Flex layout ile               |

---


## 📄 Lisans

Bu proje GST Elektronik frontend developer pozisyonu için hazırlanmış bir iş başvurusu projesidir.
