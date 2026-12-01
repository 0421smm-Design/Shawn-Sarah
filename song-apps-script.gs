function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, message: 'Song request endpoint is ready.' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const payload = e && e.parameter ? e.parameter : {};
    const song = (payload.song || '').trim();
    const artist = (payload.artist || '').trim();
    const guest = (payload.guest || '').trim() || 'Not provided';

    if (!song || !artist) {
      throw new Error('Both song title and artist are required.');
    }

    MailApp.sendEmail({
      to: '0421smm@gmail.com',
      subject: `Wedding Song Request - ${song}`,
      body: [
        'Hello Shawn and Sarah,',
        '',
        'You received a new song request.',
        '',
        `Song: ${song}`,
        `Artist: ${artist}`,
        `Requested by: ${guest}`,
        '',
        'Thanks!'
      ].join('\n')
    });

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, message: 'Song request received.' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: error.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
