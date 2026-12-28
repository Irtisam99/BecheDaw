import { checkPhoto } from "@/lib/validation";

// The browser sends the photo here, and we send it to imgbb.
// This way the imgbb key stays secret on the server.
export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const photo = formData.get("image");

    const error = checkPhoto(photo instanceof File ? photo : null);
    if (error) return Response.json({ message: error }, { status: 400 });

    const body = new FormData();
    body.append("image", photo as File);

    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${process.env.IMAGE_BB_KEY}`,
      { method: "POST", body }
    );
    if (!response.ok) throw new Error(`imgbb answered ${response.status}`);

    const result = await response.json();
    return Response.json({ url: result.data.url });
  } catch (error) {
    console.error("Photo upload failed:", error);
    return Response.json(
      { message: "The photo could not be uploaded. Try another one." },
      { status: 502 }
    );
  }
}
