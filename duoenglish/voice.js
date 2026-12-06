(() => {
  'use strict';
  const player = new Audio();
  player.id = 'cfsNeuralAudio';
  player.hidden = true;
  document.body.appendChild(player);
  player.preload = 'auto';
  player.setAttribute('playsinline', '');
  player.preservesPitch = true;
  let generation = 0;
  let activeUtterance = null;
  let engine = 'studio';
  const status = (text, error = false) => {
    if(error) window.cfsAudioError(text);
    else window.cfsAudioState(text);
  };
  function stop(){
    generation++;
    player.onended = null;
    player.onerror = null;
    player.pause();
    player.removeAttribute('src');
    player.load();
    if(window.speechSynthesis) window.speechSynthesis.cancel();
    activeUtterance = null;
  }
  function speakSequence(texts, rate = 1){
    stop();
    const token = generation;
    if(!Array.isArray(texts) || !texts.length || texts.some(text => typeof text !== 'string' || !text.trim())){
      status('No narration text is available for this selection.', true);
      return;
    }
    let index = 0;
    function next(){
      if(token !== generation) return;
      if(index === texts.length){
        activeUtterance = null;
        status('Finished speaking. Tap a speaker to practice again.');
        return;
      }
      const text = texts[index++];
      if(engine === 'device'){
        if(!window.speechSynthesis){
          status('Device speech is unavailable. Select American English · Neural.', true);
          return;
        }
        const voices = window.speechSynthesis.getVoices();
        const american = voices.filter(voice => /^en[-_]US$/i.test(voice.lang));
        const voice = american.find(voice => /Samantha|Ava|Allison|Aria|Jenny/i.test(voice.name)) || american[0];
        const utterance = new SpeechSynthesisUtterance(text);
        activeUtterance = utterance;
        utterance.lang = 'en-US';
        if(voice) utterance.voice = voice;
        utterance.rate = rate;
        utterance.onend = next;
        utterance.onerror = event => {
          if(token === generation && !['canceled','interrupted'].includes(event.error)){
            status('Device voice could not play. Tap again or select Neural voice.', true);
          }
        };
        status('Speaking · device American English' + (rate < 1 ? ' · slow' : '') + '.');
        window.speechSynthesis.speak(utterance);
        return;
      }
      const file = AUDIO_MANIFEST.clips[text];
      if(!file){
        status('This narration recording is missing. Select Device voice or try another card.', true);
        return;
      }
      player.src = 'audio/' + file;
      player.playbackRate = rate;
      player.defaultPlaybackRate = rate;
      player.onended = next;
      player.onerror = () => {
        if(token === generation) status('Audio could not load. Check your connection, then tap the speaker again.', true);
      };
      status('Playing · American English neural voice' + (rate < 1 ? ' · slow' : '') + '.');
      const playback = player.play();
      if(playback) playback.catch(error => {
        if(token !== generation || error.name === 'AbortError') return;
        if(error.name === 'NotAllowedError'){
          status('Tap a speaker to enable audio in Safari. Then use Read this card or Hear sentence.', true);
        }else{
          status('Audio playback failed. Check your connection and tap again.', true);
        }
      });
    }
    next();
  }
  window.CFSVoice = {
    stop, speakSequence,
    setEngine(value){
      if(!['studio','device'].includes(value)) throw new Error('Unknown voice engine');
      stop();
      engine = value;
      localStorage.setItem('cfs_english_voice_engine', value);
    },
    getEngine: () => engine
  };
})();
