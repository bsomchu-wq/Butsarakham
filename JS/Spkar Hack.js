const img = document.getElementById("autoPhoto");

// แก้ชื่อไฟล์และนามสกุลทั้ง 3 รูปตรงนี้ให้ตรงกับไฟล์จริง
const images = ["./รูป/sm1.png", "./รูป/sm2.png", "./รูป/sm3.png", "./รูป/sm4.png"];

let index = 0;
let timer = null;

// โหลดรูปล่วงหน้ากันภาพกระพริบ
images.forEach((src) => {
  const preload = new Image();
  preload.src = src;
});

// แตะที่รูป 1 ครั้งเพื่อเริ่มวนลูปไม่หยุด
img.addEventListener("click", () => {
  if (timer !== null) return;
  changeImage();
  timer = setInterval(changeImage, 2500);
});

function changeImage() {
  img.classList.add("fade");
  setTimeout(() => {
    index = (index + 1) % images.length;
    img.src = images[index];
    img.classList.remove("fade");
  }, 200);
}
