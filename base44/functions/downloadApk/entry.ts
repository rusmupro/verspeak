Deno.serve(async (req) => {
  try {
    const googleDriveUrl = "https://drive.google.com/uc?export=download&id=1NJMOEfLVWnhDTFapCiQb4ZrOi_A1v7Nu";
    
    const response = await fetch(googleDriveUrl);
    
    if (!response.ok) {
      return Response.json({ error: "Failed to download APK" }, { status: 500 });
    }

    const buffer = await response.arrayBuffer();

    return Response.json({ data: Array.from(new Uint8Array(buffer)) });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});