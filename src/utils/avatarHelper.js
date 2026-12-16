/**
 * Utility helper to handle user avatar processing & image uploads
 */

export function processAvatarFile(file, maxSize = 128) {
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error('Chưa chọn tệp ảnh'));
    if (!file.type || !file.type.startsWith('image/')) {
      return reject(new Error('Vui lòng chọn tệp định dạng hình ảnh (PNG, JPG, WebP, GIF)!'));
    }

    // Limit original file size to 10MB before canvas scaling
    if (file.size > 10 * 1024 * 1024) {
      return reject(new Error('Tệp ảnh quá lớn (vui lòng chọn ảnh < 10MB)'));
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          // Scale down to a square or max dimension bounding box
          if (width > height) {
            if (width > maxSize) {
              height = Math.round((height * maxSize) / width);
              width = maxSize;
            }
          } else {
            if (height > maxSize) {
              width = Math.round((width * maxSize) / height);
              height = maxSize;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          // Convert to JPEG with good compression (~10-15KB)
          const base64 = canvas.toDataURL('image/jpeg', 0.85);
          resolve(base64);
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = () => reject(new Error('Không thể xử lý định dạng ảnh này'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('Lỗi khi đọc file ảnh'));
    reader.readAsDataURL(file);
  });
}

export function isImageAvatar(avatar) {
  if (!avatar || typeof avatar !== 'string') return false;
  return (
    avatar.startsWith('data:image/') ||
    avatar.startsWith('http://') ||
    avatar.startsWith('https://') ||
    avatar.startsWith('blob:') ||
    avatar.length > 20
  );
}
