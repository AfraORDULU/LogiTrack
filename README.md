# 📦 LogiTrack - Kargo Takip Yönetim Sistemi (Backend SSR)

Bu proje, Next.js 15 (Turbopack) ve MongoDB Atlas bulut veri tabanı entegrasyonu kullanılarak geliştirilmiş, Server-Side Rendering (SSR) mimarisine sahip modern ve minimal bir kargo takip backend sistemidir. Samsun Multimedya Atölyesi bünyesindeki zorunlu yaz stajı kapsamında backend mimarilerini ve veri tabanı mantığını kavramak amacıyla sıfırdan geliştirilmiştir.

##  Öne Çıkan Özellikler

- **Modern API Altyapısı:** Next.js App Router mimarisine uygun olarak `src/app/api/shipments/route.js` üzerinde kargo verilerini yöneten GET endpoint'i oluşturulmuştur.
- **Bulut Veri Tabanı Entegrasyonu:** Veriler lokalde bırakılmamış, MongoDB Atlas bulut mimarisindeki `staj_db` veri tabanına canlı olarak bağlanmıştır.
- **Server-Side Rendering (SSR):** Kargo verileri kullanıcı sayfaya girdiği anda doğrudan sunucu tarafında (`getShipments`) çekilerek güvenli ve hızlı bir şekilde HTML olarak üretilir.

##  Kullanılan Teknolojiler

- **Framework:** Next.js 15 (App Router & Turbopack)
- **Database:** MongoDB Atlas (Bulut NoSQL Veri Tabanı)
- **Driver:** Resmi `mongodb` Node.js Client
- **Styling:** Tailwind CSS

##  Proje Yapısı

```text
tekrar/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── shipments/
│   │   │       └── route.js  --> API Endpoint (Veri Çekme)
│   │   ├── page.js           --> Frontend Arayüzü (SSR)
│   │   └── layout.js
│   └── lib/
│       └── mongodb.js        --> MongoDB Bulut Bağlantı Köprüsü
├── .env.local                --> Gizli Bağlantı Şifreleri (Git-Ignored)
└── .env.example              --> Kurulum Şablonu