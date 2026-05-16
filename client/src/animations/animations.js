export default function initAnimation() {
  const setupText = (selector, config) => {
    document.querySelectorAll(selector).forEach((container) => {
      const text = container.textContent.trim();
      container.textContent = "";

      const animated = [];

      // Split into words FIRST
      const words = text.split(" ");

      words.forEach((word, wordIndex) => {
        const wordSpan = document.createElement("span");
        wordSpan.className = "word";
        wordSpan.style.display = "inline-block";
        wordSpan.style.whiteSpace = "nowrap";

        // Split word into letters
        [...word].forEach((char) => {
          const letter = document.createElement("span");
          letter.className = "letter";
          letter.textContent = char;
          wordSpan.appendChild(letter);

          animated.push({
            el: letter,
            ox: 0,
            oy: 0,
            x: 0,
            y: 0,
            tx: 0,
            ty: 0,
          });
        });

        container.appendChild(wordSpan);

        // Space BETWEEN words (not inside)
        if (wordIndex < words.length - 1) {
          container.appendChild(document.createTextNode(" "));
        }
      });

      // Capture positions
      const capture = () => {
        animated.forEach((item) => {
          const r = item.el.getBoundingClientRect();
          item.ox = r.left + r.width / 2;
          item.oy = r.top + r.height / 2;
        });
      };

      setTimeout(capture, 100);
      window.addEventListener("resize", capture);

      // Hover-only animation
      container.addEventListener("mousemove", (e) => {
        animated.forEach((item) => {
          const dx = item.ox - e.clientX;
          const dy = item.oy - e.clientY;
          const dist = Math.hypot(dx, dy) || 0.001;

          if (dist < config.radius) {
            const force = (1 - dist / config.radius) * config.strength;
            item.tx = (dx / dist) * force;
            item.ty = (dy / dist) * force;
          } else {
            item.tx = 0;
            item.ty = 0;
          }
        });
      });

      container.addEventListener("mouseleave", () => {
        animated.forEach((item) => {
          item.tx = 0;
          item.ty = 0;
        });
      });

      // Animation loop
      const animate = () => {
        animated.forEach((item) => {
          item.x += (item.tx - item.x) * 0.12;
          item.y += (item.ty - item.y) * 0.12;
          item.el.style.transform = `translate(${item.x}px, ${item.y}px)`;
        });
        requestAnimationFrame(animate);
      };

      animate();
    });
  };

  // Paragraph: subtle
  setupText(".anime-text", {
    radius: 60,
    strength: 18,
  });

  // Title: aggressive
  setupText(".anime-header", {
    radius: 140,
    strength: 160,
  });
}
