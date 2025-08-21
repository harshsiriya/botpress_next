export async function POST(req) {
  try {
    const body = await req.json();

    const response = await fetch(
      "https://webhook.botpress.cloud/6f125c4c-42f2-49e5-a7f1-889495f4cc78",
      {
        method: "POST",
        headers: {
          "Authorization": "Bearer bp_pat_YGRu3oZLuYufdnXOIaEiTDnCgJ3MxH9ICzpH",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: "user_123456",
          messageId: "msg_" + Date.now(),
          conversationId: "conv_123456",
          type: "text",
          text: body.text,  // send user input here
          payload: { text: body.text },
        }),
      }
    );

    const data = await response.json();
    return Response.json({ success: true, data });
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}
