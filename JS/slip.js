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
