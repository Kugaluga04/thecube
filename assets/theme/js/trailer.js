(function () {
    'use strict';

    var section = document.getElementById('gameplay');   // the big welcome section
    if (!section) { return; }

    var videoId = section.getAttribute('data-video-id');  // the 11-character YouTube video id
    if (!/^[A-Za-z0-9_-]{11}$/.test(videoId || '')) {
        console.warn('trailer.js: data-video-id is missing or not a valid YouTube video id.');
        return;
    }

    var backgroundBox = document.getElementById('heroVideo');        // empty box behind the title
    var openButton    = document.getElementById('openTrailer');      // the round purple play button
    var modal         = section.querySelector('.modalWindow');       // the dark pop-up layer
    var videoBox      = section.querySelector('.modalWindow-video'); // the box that holds the big video
    var closeButton   = section.querySelector('.modalWindow .close');
    var music         = document.getElementById('bg_music');         // the game's background music
    var musicWasPlaying = false;

    // Builds a safe, official YouTube embed iframe with the options we pass in.
    function makeIframe(options, title) {
        var iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube.com/embed/' + videoId + '?' + options;
        iframe.title = title;
        iframe.setAttribute('frameborder', '0');
        iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
        iframe.setAttribute('allowfullscreen', '');
        iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin'); // YouTube needs the referrer to allow the embed
        return iframe;
    }

    // ---------- 1. Background video ----------
    function startBackgroundVideo() {
        if (!backgroundBox) { return; }

        // Picture shown first (and kept if the video cannot play): the video's own thumbnail.
        backgroundBox.style.backgroundImage =
            'url("https://i.ytimg.com/vi/' + videoId + '/maxresdefault.jpg"), url("https://i.ytimg.com/vi/' + videoId + '/hqdefault.jpg")';

        // People who asked their device for less motion only get the picture.
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }

        // Silent + looping + no controls. (Browsers only allow autoplay when the video is muted.)
        var options = 'autoplay=1&mute=1&loop=1&playlist=' + videoId +
                      '&controls=0&rel=0&playsinline=1&modestbranding=1&disablekb=1&iv_load_policy=3&fs=0';
        var iframe = makeIframe(options, 'The CUBE trailer (background)');
        iframe.setAttribute('tabindex', '-1');
        iframe.setAttribute('aria-hidden', 'true');
        backgroundBox.appendChild(iframe);
    }

    // ---------- 2. Trailer pop-up ----------
    function openTrailer() {
        if (!modal || !videoBox) { return; }
        videoBox.innerHTML = '';                                   // start clean
        videoBox.appendChild(makeIframe('autoplay=1&rel=0&modestbranding=1&playsinline=1', 'The CUBE trailer'));
        modal.style.display = 'table';                             // the pop-up layer uses the "table" layout
        if (music && !music.paused) { musicWasPlaying = true; music.pause(); } // trailer sound replaces the game music
        if (closeButton) { closeButton.focus(); }
    }

    function closeTrailer() {
        if (!modal || modal.style.display === 'none') { return; }
        videoBox.innerHTML = '';                                   // removing the iframe also stops the video
        modal.style.display = 'none';
        if (music && musicWasPlaying) { musicWasPlaying = false; music.play(); }
        if (openButton) { openButton.focus(); }
    }

    if (openButton) { openButton.addEventListener('click', openTrailer); }
    if (closeButton) {
        closeButton.addEventListener('click', closeTrailer);
        closeButton.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { closeTrailer(); } });
    }
    if (modal) {
        // Click on the dark area (not on the video itself) closes the pop-up.
        modal.addEventListener('click', function (e) { if (!videoBox.contains(e.target)) { closeTrailer(); } });
    }
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeTrailer(); } });

    startBackgroundVideo();
})();