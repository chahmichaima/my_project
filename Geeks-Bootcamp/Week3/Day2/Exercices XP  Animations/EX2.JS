function myMove() {
  const container = document.getElementById("container");
  const box = document.getElementById("animate");
  let position = 0;
  box.style.left = "0px";
  const maxPosition = container.clientWidth - box.offsetWidth; 
  const intervalId = setInterval(() => {
    if (position >= maxPosition) {
      clearInterval(intervalId);
      return;
    }
    position += 1;
    box.style.left = `${position}px`;
  }, 1);
}