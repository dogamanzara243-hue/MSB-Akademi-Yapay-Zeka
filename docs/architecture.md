# Teknik Mimari

## İlk prototip
- Statik HTML, CSS ve JavaScript.
- Kullanıcı arayüzü ve yerel etkileşim.
- Sunucu, veritabanı, üçüncü taraf API veya model çağrısı yok.
- Kullanıcı metni ağ üzerinden gönderilmez ve depolanmaz.

## Hedef mimari
1. Web istemcisi: sohbet arayüzü, oturum ve kaynak görüntüleme.
2. Sunucu API katmanı: kimlik doğrulama, yetkilendirme, istek doğrulama ve hız sınırlama.
3. Kaynak alma/indeksleme: yalnızca onaylı dokümanları işler.
4. Retrieval katmanı: erişim kurallarına uyan belge parçalarını bulur.
5. Model sağlayıcı adaptörü: API anahtarı yalnızca sunucu tarafında tutulur.
6. Yanıt doğrulama katmanı: kaynak atıfları ve belirsizlik kontrolleri.

Bu hedef katmanlar prototipte henüz uygulanmamıştır.