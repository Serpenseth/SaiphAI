const imageURLHandler = {
  create(source, imageType) {
    const type = `image/${imageType}`;
    const blob = new Blob([new Uint8Array(source)], { type: type });

    return { url: URL.createObjectURL(blob), blob: blob }
  },
}

export { imageURLHandler };
