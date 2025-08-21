export async function GET() {
  try {
    const response = await fetch("https://botpress-webhook.vercel.app/api/webhook");
    const data = await response.json();

    return Response.json({ success: true, data });
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}
