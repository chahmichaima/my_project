class Video {
  constructor(title, uploader, time) {
    this.title = title;
    this.uploader = uploader;
    this.time = time;
  }
  watch() {
    console.log(`${this.uploader} watched all ${this.time} of ${this.title}!`);
  }
}
const video1 = new Video("JavaScript ES6 Classes", "Alex", 600);
video1.watch();
const video2 = new Video("Async JS Deep Dive", "Maya", 1200);
video2.watch();
const videosData = [
  { title: "Intro to Arrays", uploader: "Liam", time: 300 },
  { title: "Array.prototype.reduce()", uploader: "Sofia", time: 480 },
  { title: "Object Destructuring", uploader: "Noah", time: 420 },
  { title: "Prototypes vs Classes", uploader: "Chloe", time: 750 },
  { title: "DOM Events", uploader: "Ethan", time: 540 }
];
const videoInstances = videosData.map(({ title, uploader, time }) => {
  const video = new Video(title, uploader, time);
  video.watch();
  return video;
});