import './style.css'
import { animate, spring } from 'animejs';

animate('.bio-text', {
    translateX: '20rem',
    ease: spring({
        bounce: 0.4,
        duration: 500
    })
});

animate('.profile-picture', {
    translateY: '-20rem',
    ease: spring({
        bounce: 0.4,
        duration: 500
    })
});

// Animate border as a progress bar loading from left to right
animate('.hero-border', {
    '--border-progress': ['0%', '100%'],
    easing: 'easeInOutQuad',
    duration: 1500,
    delay: 800
});