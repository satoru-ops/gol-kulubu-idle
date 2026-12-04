# Gol Kulübü

Türkçe idle futbol menajer oyunu. Telefonda tek elle kullanılacak şekilde tasarlanmıştır.

## Oyun özellikleri

- Oyuncu başına overall geliştirme ve pozisyona özel şut/pas/kondisyon antrenmanı
- Transfer pazarı; Lionel Messi, Cristiano Ronaldo, Kylian Mbappé, Erling Haaland, Arda Güler ve daha fazla yıldız oyuncu
- 11 kişilik kadro sınırı, farklı mevkiler ve başlangıç kadrosu
- Haftalık maç simülasyonu, galibiyet/mağlubiyet, jeton ve taraftar ödülleri
- Gençlik akademisi, sponsorlar ve stadyum geliştirmeleri
- Cihazda otomatik kayıt ve tesislerden çevrimdışı pasif gelir

İlerleme tarayıcı/cihaz depolamasında tutulur. Tekrar başlarken aynı cihaz ve tarayıcı verilerini kullanın.

## Android APK

Bu proje Capacitor ile Android uygulamasına paketlenecek şekilde yapılandırılmıştır. Java JDK ve Android SDK kurulu bir bilgisayarda:

```sh
npm install
npm run android:add
npm run android:sync
```

Ardından Android Studio'da `android` klasörünü açıp **Build > Build APK(s)** seçin. APK Android Studio'nun `android/app/build/outputs/apk/debug/app-debug.apk` klasöründe oluşur. GitHub Actions da her `main` güncellemesinde debug APK'yı derleyip GitHub Release'e ekler.

Gerçek oyuncuların adları oyundaki kurgusal değerlerle kullanılır; oyun herhangi bir oyuncu lisansı veya resmi takım bağlantısı iddia etmez.
