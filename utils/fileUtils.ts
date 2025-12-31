export const fileToBase64 = (file: File): Promise<{ mimeType: string; data: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // result is in format "data:image/jpeg;base64,LzlqLzRBQ...""
      // we need to split it into mimeType and the actual base64 data
      const [header, data] = result.split(',');
      if (!header || !data) {
        return reject(new Error("Invalid file format for base64 conversion."));
      }
      const mimeType = header.split(':')[1].split(';')[0];
      if (!mimeType) {
        return reject(new Error("Could not determine MIME type from file."));
      }
      resolve({ mimeType, data });
    };
    reader.onerror = (error) => reject(error);
  });
};
