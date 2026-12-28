// Sends a photo to our upload route.
// Gives back { url } when it works, or { error } with a message.
export async function uploadPhoto(photo: File) {
  const formData = new FormData();
  formData.append("image", photo);

  try {
    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });
    const result = await response.json();

    if (!response.ok) return { error: String(result.message) };
    return { url: String(result.url) };
  } catch {
    return { error: "The photo could not be uploaded. Check your internet." };
  }
}
