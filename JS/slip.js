const galleryPhoto = document.getElementById("gallery-photo");
const imgPhoto = document.querySelectorAll(".extra-photo");

let isOpen = false;
let timers = [];

function toggleExtraPhotos() {
  // ล้างตัวจับเวลาเก่า กันกดรัว ๆ แล้วจังหวะเพี้ยน
  timers.forEach((id) => clearTimeout(id));
  timers = [];

  isOpen = !isOpen;

  if (isOpen) {
    galleryPhoto.classList.add("open");

    imgPhoto.forEach((photo, index) => {
      const timerId = setTimeout(() => {
        photo.classList.add("show");
      }, index * 250);
      timers.push(timerId);
    });
  } else {
    imgPhoto.forEach((photo) => {
      photo.classList.remove("show");
    });

    const timerId = setTimeout(() => {
      galleryPhoto.classList.remove("open");
    }, 300);
    timers.push(timerId);
  }
}

// 
const img = document.getElementById("autoPhoto");

// แก้ชื่อไฟล์และนามสกุลทั้ง 3 รูปตรงนี้ให้ตรงกับไฟล์จริง
const images = ["./รูป/atvy1.png", "./รูป/atvy2.png", "./รูป/atvy3.png"];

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
