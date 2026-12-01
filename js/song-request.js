const songRequestForm = document.getElementById('song-request-form');
const songRequestStatus = document.getElementById('song-request-status');
const songPostUrl = (window.SONG_POST_URL || '').trim();

if (songRequestForm && songRequestStatus) {
  songRequestForm.addEventListener('submit', async event => {
    event.preventDefault();
    const submitButton = songRequestForm.querySelector('button[type="submit"]');
    const payload = Object.fromEntries(new FormData(songRequestForm).entries());

    if (!songPostUrl) {
      songRequestStatus.innerText = 'Song requests are not configured right now. Please try again later.';
      songRequestStatus.style.color = '#b22222';
      return;
    }

    submitButton.disabled = true;
    songRequestStatus.innerText = 'Sending your request...';
    songRequestStatus.style.color = '';

    try {
      const submissionPayload = new URLSearchParams({
        ...payload
      });

      try {
        const response = await fetch(songPostUrl, {
          method: 'POST',
          mode: 'cors',
          body: submissionPayload
        });
        const responseText = await response.text();
        const responseJson = responseText ? JSON.parse(responseText) : null;

        if (!response.ok || (responseJson && responseJson.ok === false)) {
          throw new Error((responseJson && responseJson.error) || response.statusText || 'Request failed.');
        }
      } catch (corsError) {
        console.warn('Song request response could not be read:', corsError);
        await fetch(songPostUrl, {
          method: 'POST',
          mode: 'no-cors',
          body: submissionPayload
        });
      }

      songRequestStatus.innerText = 'Thanks! Your song request has been sent to Shawn and Sarah.';
      songRequestStatus.style.color = '#2d6a4f';
      songRequestForm.reset();
    } catch (error) {
      console.error('Song request submission failed:', error);
      songRequestStatus.innerText = 'Your song request could not be sent right now. Please try again.';
      songRequestStatus.style.color = '#b22222';
    } finally {
      submitButton.disabled = false;
    }
  });
}
