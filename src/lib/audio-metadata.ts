export async function extractAudioMetadata(file: File) {
  let jsmediatags;
  if (window.jsmediatags) {
    jsmediatags = window.jsmediatags;
  } else {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/jsmediatags@3.9.7/dist/jsmediatags.min.js';
      script.onload = resolve;
      script.onerror = reject;
      document.body.appendChild(script);
    });
    jsmediatags = window.jsmediatags;
  }
  return new Promise((resolve) => {
    jsmediatags.read(file, {
      onSuccess: ({ tags }) => {
        resolve({
          title: tags.title || file.name.split('.')[0] || 'Unknown Title',
          artist: tags.artist || 'Unknown Artist',
          album: tags.album || 'Unknown Album',
          picture: tags.picture || null,
          genre: tags.genre || 'Unknown Genre',
          year: tags.year || null,
        });
      },
      onError: () => {
        resolve({
          title: file.name.split('.')[0] || 'Unknown Title',
          artist: 'Unknown Artist',
          album: 'Unknown Album',
          picture: null,
          genre: 'Unknown Genre',
          year: null,
        });
      },
    });
  });
}