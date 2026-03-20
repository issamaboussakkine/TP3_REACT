function AudioPlayer() {
  return (
    <div style={{ margin: '20px', textAlign: 'center' }}>
      <h4>Lecteur audio</h4>
      <audio 
        controls 
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
        style={{ width: '100%', maxWidth: '300px' }}
      >
        Votre navigateur ne supporte pas l'élément audio.
      </audio>
      <p style={{ fontSize: '0.9em', color: '#999' }}>Musique de démonstration</p>
    </div>
  );
}

export default AudioPlayer;