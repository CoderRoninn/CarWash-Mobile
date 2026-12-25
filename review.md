# Code Review — `feature/LoginScreen`

**Hiçbir dosyayı veya kodu değiştirmedim.** `develop` branch’iyle karşılaştırarak mevcut branch’teki 24 commit’i ve 37 değişen dosyayı inceledim.

| Önem derecesi | Bulgu sayısı |
| ------------- | ------------ |
| 🔴 Critical   | 0            |
| 🟠 Major      | 0            |
| 🟡 Minor      | 1            |
| **Toplam**    | **1**       |

TypeScript denetimi, kullanılmayan import ve parametre kontrolleri başarıyla geçti. Bağımlılıklar güncel npm güvenlik kayıtlarıyla karşılaştırıldı.

Ekranın yalnızca tasarım aşamasında olabileceğini dikkate aldım. Bu nedenle henüz uygulanmamış giriş işlevlerini ayrıca belirttim.

---

# 🟡 MINOR

## 1. Dört fonksiyon 30 satır sınırını aşıyor

**Severity — Minor | SRP**

TypeScript kaynaklarını analiz ederek fonksiyon uzunluklarını çıkardım.

| Dosya                                                                                              | Fonksiyon          | Satır sayısı |
| -------------------------------------------------------------------------------------------------- | ------------------ | ------------ |
| [LoginForm/styles.ts (line 6)]\(D:/Projects/CarWash/src/components/login/LoginForm/styles.ts#L6)   | `createStyles`     | 72           |
| [LoginForm/index.tsx (line 11)]\(D:/Projects/CarWash/src/components/login/LoginForm/index.tsx#L11) | `LoginForm`        | 59           |
| [Button/styles.ts (line 6)]\(D:/Projects/CarWash/src/components/primitives/Button/styles.ts#L6)    | `createStyles`     | 48           |
| [typography.ts (line 15)]\(D:/Projects/CarWash/src/const/theme/typography.ts#L15)                  | `createTypography` | 32           |

**Sorun**

Özellikle `LoginForm` aynı anda telefon alanı, doğrulama butonu, ayırıcı ve sosyal giriş seçeneklerini yönetiyor.

**Çözüm**

`LoginForm` içerisindeki sorumlulukları şu şekilde ayır.

```
LoginForm
├── PhoneInput
├── VerificationButton
├── FormDivider
└── SocialLoginButtons
```

Öncelikle `PhoneInput` ve `SocialLoginButtons` bileşenlerini ayırmak yeterli olacaktır.

Stil fonksiyonları büyük ölçüde deklaratif olduğundan yalnızca satır sayılarını azaltmak amacıyla parçalanmalarını önermiyorum. Ortak stillerin çıkarılması mevcut uzunlukları zaten azaltacaktır.

---

# Önceliklendirilmiş iyileştirme planı

| Sıra | Yapılacak işlem                                            | Bulgular   | Öncelik |
| ---- | ---------------------------------------------------------- | ---------- | ------- |
| 1    | LoginForm sorumluluklarını ayır                            | #1         | P1      |

---

## Genel değerlendirmem

Aktif review listesinde yalnızca 30 satır sınırını aşan fonksiyonlar kaldı. Küçük ekran optimizasyonu PR-1 bölümüne taşındı.

İnceleme statik analiz ve dosya yazmayan doğrulamalarla gerçekleştirildi. Fiziksel cihaz veya emülatör üzerinde görsel test yapmadım. Backend ve oturum yönetimi henüz bulunmadığından bunlara ilişkin güvenlik varsayımlarını bulgu olarak eklemedim.

**Hiçbir dosya değiştirilmedi, paket kurulmadı, commit veya push yapılmadı.**

---

# PR-1

Login tasarımından sonraki geliştirme aşamalarında ele alınacak bulgular. Bu bölüm aktif review sayısına dahil değildir.

## 1. Ortak Button bileşeni kalıcı olarak devre dışı

**Dosyalar**

- [src/components/primitives/Button/index.tsx (line 15)]\(D:/Projects/CarWash/src/components/primitives/Button/index.tsx#L15)
- [src/components/primitives/Button/props.ts (line 4)]\(D:/Projects/CarWash/src/components/primitives/Button/props.ts#L4)

**Severity — Major**

**Sorun**

`Pressable` üzerinde `disabled` koşulsuz tanımlanmış. Ayrıca `ButtonProps` içerisinde `onPress` bulunmuyor.

Bunun sonucunda şu üç buton da işlevsiz durumda.

- Doğrulama Kodu Gönder
- Google ile devam et
- Apple ile devam et

Sorun doğrudan ortak bileşende olduğu için gelecekte bu bileşeni kullanan diğer ekranları da etkiliyor.

**Çözüm**

`ButtonProps` içerisine şu özellikleri ekle.

- `onPress`
- `disabled`
- `loading`

`disabled` değerinin bileşeni kullanan ekran tarafından belirlenmesini sağla. Yükleme sırasında tekrar basılmasını engelle ve devre dışı görünümü için ayrı stil oluştur.

Giriş servislerinin henüz geliştirilmemiş olması durumunda ilgili ekran butonları bilinçli olarak devre dışı bırakabilir.

---

---

## 2. Bağımlılıklarda iki bilinen güvenlik kaydı bulunuyor

**Dosyalar**

- [package-lock.json (line 1159)]\(D:/Projects/CarWash/package-lock.json#L1159)
- [package-lock.json (line 4911)]\(D:/Projects/CarWash/package-lock.json#L4911)

**Severity — Minor | Security**

**Sorun**

423 farklı npm paketinin sürümlerini npm güvenlik servisiyle karşılaştırdım.

`minimatch@10.2.6` için iki adet orta seviyeli güvenlik kaydı mevcut.

| Güvenlik kaydı                                                           | Sorun                          | Düzeltilen sürüm |
| ------------------------------------------------------------------------ | ------------------------------ | ---------------- |
| [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) | Aşırı kaynak tüketimi          | 11.0.1           |
| [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) | Hatalı dosya deseni eşleştirme | 11.0.8           |

Bağımlılık zinciri şu şekilde.

```
expo
└── @expo/fingerprint
    └── minimatch@10.2.6
```

Kurulu `@expo/fingerprint` kaynak kodunu da inceledim. İlk güvenlik kaydının gerektirdiği yapılandırma kullanılmıyor. İkinci kayıttaki `escape()` fonksiyonunun kullanıldığı bir çağrı da bulamadım.

Dolayısıyla mevcut uygulamada sömürülebilir bir güvenlik açığı olduğunu doğrulamadım.

Bu bağımlılık `develop` branch’inde de mevcut.

**Çözüm**

Uyumlu bir Expo veya `@expo/fingerprint` güncellemesi üzerinden iki güvenlik kaydını da gideren `minimatch` sürümüne geç. Major sürümü zorla değiştirmeden önce Expo uyumluluğunu doğrula.

---

## 3. Telefon numarası alanı kullanıcı girdisi kabul etmiyor

**Dosya:** [src/components/login/LoginForm/index.tsx (line 18)]\(D:/Projects/CarWash/src/components/login/LoginForm/index.tsx#L18)

**Severity — Major**

**Sorun**

Telefon numarası alanı `TextInput` yerine `Text` bileşenlerinden oluşturulmuş. Kullanıcı numara giremiyor ve görünen telefon numarası sabit bir çeviri değerinden geliyor.

**Çözüm**

- Kontrollü bir `TextInput` kullan.
- `value` ve `onChangeText` bağlantılarını oluştur.
- Telefon klavyesini etkinleştir.
- Numaranın uzunluğunu ve formatını doğrula.
- Örnek numarayı gerçek `placeholder` olarak göster.
- Erişilebilirlik etiketini giriş alanına bağla.

**Not:** PR yalnızca görsel tasarım teslimiyse bu madde tamamlanmamış işlev olarak değerlendirilebilir.

---

## 4. Dil seçimi yalnızca uygulama başlatılırken yapılıyor

**Dosya:** [src/localization/index.ts (line 8)]\(D:/Projects/CarWash/src/localization/index.ts#L8)

**Severity — Minor | Correctness**

**Sorun**

Dil seçimi yalnızca `Localization.getLocales()[0]` üzerinden yapılıyor.

Bunun iki sonucu var.

- Uygulama çalışırken cihaz dili değişirse mevcut kod dili yeniden değerlendirmiyor.
- Kullanıcının ikinci dil tercihi destekleniyor olsa bile dikkate alınmıyor.

Mevcut i18next yapılandırmasını çalıştırarak ikinci durumu doğruladım.

| Cihaz dil sıralaması | Seçilen dil |
| -------------------- | ----------- |
| İngilizce, Türkçe    | İngilizce   |
| Türkçe, İngilizce    | Türkçe      |
| Almanca, İngilizce   | Türkçe      |

**Çözüm**

Desteklenen ilk dili cihazın tercih listesinden seç. Dil değişikliklerini `useLocales()` üzerinden takip ederek gerektiğinde `i18n.changeLanguage()` çağır.

[Expo SDK 58 Localization dokümantasyonu](https://docs.expo.dev/versions/v58.0.0/sdk/localization/)

---

## 5. Küçük ekranlarda içeriğin ekran dışına taşması

**Dosyalar**

- [src/screens/Login/index.tsx (line 16)]\(D:/Projects/CarWash/src/screens/Login/index.tsx#L16)
- [src/screens/Login/styles.ts (line 15)]\(D:/Projects/CarWash/src/screens/Login/styles.ts#L15)
- [src/const/theme/sizes.ts (line 31)]\(D:/Projects/CarWash/src/const/theme/sizes.ts#L31)

**Severity — Major**

**Sorun**

Ekranın tamamı normal bir `View` içerisinde bulunuyor. Kaydırma desteği yok. Araba görselinin yüksekliği ise ekran genişliğine göre belirleniyor.

Mevcut stil değerlerini kullanarak minimum içerik yüksekliğini hesapladım.

| Ekran ölçüsü | Minimum içerik yüksekliği | Metinler için kalan alan |
| ------------ | ------------------------- | ------------------------ |
| 320 × 568    | 586,4                     | −18,4                    |
| 360 × 640    | 607,3                     | 32,7                     |
| 375 × 667    | 615,2                     | 51,8                     |
| 600 × 800    | 822,9                     | −22,9                    |
| 768 × 1024   | 910,8                     | 113,2                    |

Bu hesaplamaya başlık, açıklama ve diğer metinlerin yüksekliği ile Safe Area boşlukları henüz dahil edilmedi.

Özellikle küçük ekranlarda alttaki giriş butonlarının görünmemesi ve erişilememesi riski bulunuyor.

**Çözüm**

- İçerik kapsayıcısını `ScrollView` yap.
- `contentContainerStyle` üzerinden `flexGrow: 1` kullan.
- Araba görseline ekran yüksekliğine bağlı maksimum yükseklik tanımla.
- Büyük sistem yazı boyutlarıyla da test et.

**Öncelik açısından ilk düzeltilmesi gereken problem bu.**

---
