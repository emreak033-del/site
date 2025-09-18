 const audio = document.getElementById('myAudio');
        const startButton = document.getElementById('startButton');

        // Sayfa açılır açılmaz kullanıcı tıklayınca çalsın
        startButton.addEventListener('click', () => {
            audio.play().then(() => {
                console.log("Müzik çalıyor!");
                startButton.style.display = "none"; // Butonu gizle
            }).catch(error => {
                alert("Müzik çalınamadı: " + error);
            });
        });

        // Opsiyonel: otomatik çalma denemesi (tarayıcı izin verirse)
        window.addEventListener('load', () => {
            audio.play().catch(() => {
                // Otomatik çalma engellendi, kullanıcı tıklamalı
            });
        });
  // Tanışma tarihi (Yıl, Ay-1, Gün, Saat, Dakika)
  const startDate = new Date(2024, 9, 28, 18, 56); // 10 Temmuz 2023, 14:30

  function updateCounter() {
    const now = new Date();

    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();
    let hours = now.getHours() - startDate.getHours();
    let minutes = now.getMinutes() - startDate.getMinutes();
    let seconds = now.getSeconds() - startDate.getSeconds();

    // Negatif değerleri düzeltme
    if (seconds < 0) {
      seconds += 60;
      minutes--;
    }
    if (minutes < 0) {
      minutes += 60;
      hours--;
    }
    if (hours < 0) {
      hours += 24;
      days--;
    }
    if (days < 0) {
      const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days += prevMonthDays;
      months--;
    }
    if (months < 0) {
      months += 12;
      years--;
    }

    // Metni oluştur
    let result = "";
    if (years > 0) result += years + " yıl, ";
    if (months > 0) result += months + " ay, ";
    if (days > 0) result += days + " gün, ";
    result += hours + " saat, " + minutes + " dakika, " + seconds + " saniye";

    document.getElementById("fullTime").textContent = result;
    document.getElementById("dateDisplay").textContent = startDate.toLocaleString("tr-TR");
  }

  // İlk çalıştırma ve her saniyede güncelleme
  updateCounter();
  setInterval(updateCounter, 1000);

      /* ---------- Typewriter mesajlar ---------- */
      const messages = [
        "Bana bakan bir çift",
        "Güzel gözden başka",
        "Dünyalık bir mevzu yoktur ",
        "Benim için",
        "Gözlerinin içindeki...",
        "Gülümsemeni görmek için",
        "yaşıyorum ve seni seviyorum",
      ];
      let idx = 0;
      const tw = document.getElementById("tw");
      function rotateMessages() {
        tw.style.animation = "none";
        void tw.offsetWidth;
        tw.textContent = messages[idx];
        tw.style.animation = null;
        idx = (idx + 1) % messages.length;
      }
      rotateMessages();
      setInterval(rotateMessages, 4200);

 

      /* ---------- Gallery modal ---------- */
      const gallery = document.getElementById("gallery");
      const modal = document.getElementById("modal");
      const modalImg = document.getElementById("modalImg");
      gallery.addEventListener("click", (e) => {
        const thumb = e.target.closest(".thumb");
        if (!thumb) return;
        const src =
          thumb.dataset.src ||
          (thumb.querySelector("img") && thumb.querySelector("img").src);
        if (!src) return;
        modalImg.src = src;
        modal.classList.add("open");
      });
      modal.addEventListener("click", () => {
        modal.classList.remove("open");
      });

      /* ---------- Surprise note ---------- */
      const surpriseBtn = document.getElementById("surpriseBtn");
      const noteBox = document.getElementById("noteBox");
      surpriseBtn.addEventListener("click", () => {
        // kısa animasyon
        noteBox.style.display = "block";
        noteBox.animate(
          [
            { opacity: 0, transform: "translateY(8px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 360, easing: "cubic-bezier(.2,.9,.3,1)" }
        );
      });
      const loveQuotes = [
      "Seninle geçen her saniye, ömrümden çaldığım en güzel armağan. 💖",
      "Kalbimin en derin köşesinde hep sen varsın… ve hep olacaksın. 🌹",
      "Gözlerin bana geleceğimi değil, sonsuzluğumu fısıldıyor. ✨",
      "Sen benim şarkımın nakaratı, hayallerimin en güzel yerisin. 🎶",
      "Bir gün değil, her gün yeniden sana âşık oluyorum. 💕",
      "Kalbim, senin adını attığı her atışta yeniden yazıyor. 💝",
      "Seninle gülmek, bütün dertlerimi unutturuyor. 🌸",
      "Sana dokunmak, yıldızlara dokunmak gibi. 🌌"
    ];

    const loveQuoteBtn = document.getElementById("loveQuoteBtn");
    const loveQuoteBox = document.getElementById("loveQuoteBox");

    loveQuoteBtn.addEventListener("click", () => {
      const randomIndex = Math.floor(Math.random() * loveQuotes.length);
      loveQuoteBox.style.opacity = 0;
      setTimeout(() => {
        loveQuoteBox.textContent = loveQuotes[randomIndex];
        loveQuoteBox.style.opacity = 1;
      }, 300);
    });
     const loveScoreBtn = document.getElementById("loveScoreBtn");
    const loveScoreBox = document.getElementById("loveScoreBox");

    loveScoreBtn.addEventListener("click", () => {
      // Rastgele % üret (ama hep yüksek olsun 😍)
      const randomScore = Math.floor(Math.random() * 10) + 100; // 90-99 arası
      const special = ["∞", "999", "1000"]; // sürpriz özel değerler
      const isSpecial = Math.random() < 0.2; // %20 ihtimalle özel değer çıkar

      loveScoreBox.style.opacity = 0;

      setTimeout(() => {
        loveScoreBox.textContent = `Bugünkü aşk seviyemiz: %${isSpecial ? special[Math.floor(Math.random()*special.length)] : randomScore}😍`;
        loveScoreBox.style.opacity = 1;
      }, 300);
    });

        

      

      /* ---------- Floating hearts canvas ---------- */
      const canvas = document.getElementById("hearts");
      const ctx = canvas.getContext("2d");
      let W = (canvas.width = document.getElementById("card").clientWidth);
      let H = (canvas.height = document.getElementById("card").clientHeight);
      window.addEventListener("resize", () => {
        W = canvas.width = document.getElementById("card").clientWidth;
        H = canvas.height = document.getElementById("card").clientHeight;
      });

      function rand(min, max) {
        return Math.random() * (max - min) + min;
      }
      class Heart {
        constructor() {
          this.x = rand(0, W);
          this.y = H + rand(10, 120);
          this.size = rand(8, 24);
          this.speed = rand(0.3, 1.1);
          this.angle = rand(0, Math.PI * 2);
          this.spin = rand(-0.02, 0.02);
          this.opacity = rand(0.3, 0.95);
          this.color = `rgba(255,${Math.floor(rand(80, 140))}, ${Math.floor(
            rand(120, 170)
          )}, ${this.opacity})`;
        }
        update() {
          this.y -= this.speed;
          this.angle += this.spin;
          this.x += Math.sin(this.angle) * 0.6;
          if (this.y < -40) {
            this.y = H + rand(10, 120);
            this.x = rand(0, W);
          }
        }
        draw() {
          const s = this.size;
          ctx.save();
          ctx.translate(this.x, this.y);
          ctx.rotate(this.angle);
          // draw heart shape (simple)
          ctx.beginPath();
          ctx.moveTo(0, -s / 2);
          ctx.bezierCurveTo(s / 2, -s * 0.9, s * 1.1, -s * 0.05, 0, s);
          ctx.bezierCurveTo(-s * 1.1, -s * 0.05, -s / 2, -s * 0.9, 0, -s / 2);
          ctx.closePath();
          ctx.fillStyle = this.color;
          ctx.fill();
          ctx.restore();
        }
      }
      const hearts = [];
      for (let i = 0; i < 18; i++) hearts.push(new Heart());

      function anim() {
        ctx.clearRect(0, 0, W, H);
        for (const h of hearts) {
          h.update();
          h.draw();
        }
        requestAnimationFrame(anim);
      }
      anim();

      /* ---------- Small polish: clicking card creates little heart pop ---------- */
      document.getElementById("card").addEventListener("click", (e) => {
        const r = document.createElement("div");
        r.textContent = "❤";
        r.style.position = "absolute";
        r.style.left =
          e.clientX - e.currentTarget.getBoundingClientRect().left + "px";
        r.style.top =
          e.clientY - e.currentTarget.getBoundingClientRect().top + "px";
        r.style.pointerEvents = "none";
        r.style.transform = "translate(-50%,-50%)";
        r.style.fontSize = "20px";
        r.style.opacity = "1";
        r.style.transition = "transform 700ms ease-out, opacity 700ms ease-out";
        r.style.color = "rgba(255,107,154,0.95)";
        e.currentTarget.appendChild(r);
        requestAnimationFrame(() => {
          r.style.transform = "translate(-50%,-120%) scale(1.6)";
          r.style.opacity = "0";
        });
        setTimeout(() => r.remove(), 800);
      });
