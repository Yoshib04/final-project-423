const imageModules = import.meta.glob('/public/images/**/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  query: '?url',
  import: 'default',
  eager: true,
});
const videoModules = import.meta.glob('/public/videos/**/*.{mp4,webm,ogg,mov,MP4,WEBM,OGG,MOV}', {
  query: '?url',
  import: 'default',
  eager: true,
});

export function getImagesByFolder(folderName) {
  const images = [];
  for (const path in imageModules) {
    if (path.includes(`/public/images/${folderName}/`)) {
      images.push(String(imageModules[path]).replace('/public', ''));
    }
  }
  return images;
}

export function getVideosByFolder(folderName) {
  const videos = [];
  for (const path in videoModules) {
    if (path.includes(`/public/videos/${folderName}/`)) {
      videos.push(String(videoModules[path]).replace('/public', ''));
    }
  }
  return videos;
}
