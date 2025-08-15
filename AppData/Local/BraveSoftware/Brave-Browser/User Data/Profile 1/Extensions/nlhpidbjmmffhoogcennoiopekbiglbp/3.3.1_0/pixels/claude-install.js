(function () {
  function getCookie(name) {
    var nameEQ = name + '=';
    var ca = document.cookie.split(';');
    for (var i = 0; i < ca.length; i++) {
      var c = ca[i];
      while (c.charAt(0) == ' ') c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  }
  function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    var results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
  }
  function showMessage(message) {
    var messageDiv = document.createElement('div');
    messageDiv.style.position = 'fixed';
    messageDiv.style.top = '10px';
    messageDiv.style.left = '50%';
    messageDiv.style.transform = 'translateX(-50%)';
    messageDiv.style.backgroundColor = '#4CAF50';
    messageDiv.style.color = 'white';
    messageDiv.style.padding = '15px';
    messageDiv.style.borderRadius = '5px';
    messageDiv.style.zIndex = '1000';
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);
    setTimeout(function () {
      document.body.removeChild(messageDiv);
    }, 5000);
  }
  var pixel = getCookie('pixel-b9fff838-3f0c-4a5e-a059-1c0ee5a07dea');
  if (!pixel) {
    window.trackEvent('b9fff838-3f0c-4a5e-a059-1c0ee5a07dea', 'pageview');
  }
  window.trackEvent = function (pixelId, eventType) {
    var img = new Image();
    img.src =
      'https://onlineapp.pro/api/pixel?id=' +
      encodeURIComponent(pixelId) +
      '&eventType=' +
      encodeURIComponent(eventType);
  };
  // Check for installation verification parameter
  var verifyInstall = getUrlParameter('verify_pixel');
  if (verifyInstall === 'true') {
    showMessage('Pixel is correct!');
  }
})();
