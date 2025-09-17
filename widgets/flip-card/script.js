grist.ready({ requiredAccess: 'full' });

let token = "";
let baseUrl = "";

let switching = false

const $card = $("#card")
const $front = $("#front")
const $back = $("#back")

$card.click(() => {
  if ( $("#back").attr("src") ) {
    if (switching) {
      return false
    }
    switching = true

    $card.toggleClass('is-switched')
    $card.children().children().toggleClass('is-active')
    switching = false
  }

  return false
})

function clear() {
  $front.prop("hidden", true);
  $front.attr("src", "");

  $back.prop("hidden", true);
  $back.attr("src", "");
}

function updateImages( attachments ) {
  clear()
  $('#card').removeClass('is-switched')

  if ( attachments.length > 0 ) {
    $front.prop("hidden", false);
    $front.attr("src", `${baseUrl}/attachments/${attachments[0]}/download?auth=${token}` );
    if ( attachments.length > 1 ) {
      $back.prop("hidden", false);
      $back.attr("src", `${baseUrl}/attachments/${attachments[1]}/download?auth=${token}`);
    }
  }
}

grist.onRecord(record => {
  grist.docApi.getAccessToken({ readOnly: true }).then(response => {
    token = response.token;
    baseUrl = response.baseUrl;

    if (record.image) {
      updateImages(record.image);
    } else {
      clear();
    }
  });
});