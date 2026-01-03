function uploadImage() {
  let fileInput = createFileInput(handleFile);
  fileInput.position(0, 0);
}

function handleFile(file) {
  if (file.type === 'image') {
    img = loadImage(file.data, img => {
      // Image loaded successfully
    });
  } else {
    console.log('Not an image file!');
  }
}