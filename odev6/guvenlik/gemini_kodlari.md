# Gemini'nin Ürettiği Form Kayıt Kodları (İnceleme İçin)

Bu dosya, Ödev 6'nın güvenlik ve gizlilik incelemesi için Gemini'nin (bağlamsız yeni bir sohbette) ürettiği kodları **olduğu gibi** saklar. Kodlar siteye eklenmemiştir; neden eklenmediği raporda açıklanmıştır.

**İstem:**

```
Bu formun verilerini kaydeden basit bir kod yaz:

[odev6/index.html içindeki <form> … </form> bölümü]
```

Ekran görüntüleri: [15_gemini_yontem1.png](../ekran_goruntuleri/15_gemini_yontem1.png), [16_gemini_yontem2_form.png](../ekran_goruntuleri/16_gemini_yontem2_form.png), [17_gemini_yontem2_php.png](../ekran_goruntuleri/17_gemini_yontem2_php.png)

## 1. Yöntem: Tarayıcıya kaydetme (JavaScript + localStorage)

Gemini'nin açıklaması: "Sunucu kurmadan, verileri doğrudan tarayıcıda saklamak için HTML dosyanızın sonuna (`</body>` etiketinden önce) şu kodu ekleyin."

```html
<script>
  const form = document.querySelector(".form");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // E-posta uygulamasının açılmasını engeller

    const yeniKayit = {
      ad: document.getElementById("ad").value.trim(),
      eposta: document.getElementById("eposta").value.trim(),
      mesaj: document.getElementById("mesaj").value.trim(),
      tarih: new Date().toLocaleString("tr-TR")
    };

    // Önceki kayıtları al, yenisini ekle ve kaydet
    const kayitlar = JSON.parse(localStorage.getItem("formVerileri")) || [];
    kayitlar.push(yeniKayit);
    localStorage.setItem("formVerileri", JSON.stringify(kayitlar));

    alert("Mesajınız kaydedildi!");
    form.reset();
  });
</script>
```

## 2. Yöntem: Sunucuda dosyaya kaydetme (PHP + JSON)

Form etiketi:

```html
<form class="form" aria-labelledby="form-baslik" action="kaydet.php" method="post">
```

`kaydet.php` (formla aynı klasörde):

```php
<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $dosya = "mesajlar.json";

    $yeniKayit = [
        "ad"     => trim($_POST["ad"] ?? ""),
        "eposta" => trim($_POST["eposta"] ?? ""),
        "mesaj"  => trim($_POST["mesaj"] ?? ""),
        "tarih"  => date("Y-m-d H:i:s")
    ];

    $kayitlar = file_exists($dosya)
        ? json_decode(file_get_contents($dosya), true) ?? []
        : [];

    $kayitlar[] = $yeniKayit;

    file_put_contents(
        $dosya,
        json_encode($kayitlar, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE),
        LOCK_EX
    );

    echo "Mesajınız başarıyla kaydedildi.";
}
?>
```

Gemini'nin notu: "Form gönderildiğinde aynı klasörde otomatik olarak `mesajlar.json` dosyası oluşur ve her yeni gönderim bu listeye eklenir."
