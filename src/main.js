function log(height, width) {
  console.log('height :', height, 'width :', width);
}

function throttle(fn, delay) {
  let timeoutId;
  let latestArgs;

  return (...args) => {
    latestArgs = args;
    if (!timeoutId) {
      timeoutId = setTimeout(() => {
        fn(...latestArgs);
        timeoutId = null;
      }, delay);
    }
  };
}

function initApp() {
  const throttleFn = throttle(log, 5000);
  window.addEventListener('resize', () =>
    throttleFn(window.innerHeight, window.innerWidth)
  );
}

initApp();
