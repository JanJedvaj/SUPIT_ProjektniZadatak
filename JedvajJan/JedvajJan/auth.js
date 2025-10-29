function init() {

  //submitanje butona
  var $submitBtn = $("form#auth button[type='submit']");
  $("form#auth").submit(function(e) {
    //odbija defaultno
    e.preventDefault();
    //u tom slucaju zakljucava gumb
    $submitBtn.attr("disabled", true);

  //ajax request
    var response = $.post({
      url: e.target.action,
      data: JSON.stringify(Object.fromEntries(new FormData(e.target))),
      processData: false,
      //json
      contentType: "application/json",
    });
    response.done(function(data) {
      //ako request nije uspjesan onemoguci button i vrati nazad, nije uspjela prijava
      if (!data.isSuccess) {
        $("#error").show().html(data.errorMessages.join("<br>"));
        $submitBtn.attr("disabled", false);
        return;
      }
      //vracanje na login
      if (!data.data) {
        location.href = "/login.html"
        return;
      }
      //uspjesna prijava
      $("#success").show().next().hide();
      signIn(data.data);
      setTimeout(function() {
        location.href = "/index.html";
      }, 3000);
    });
  });
}

function signIn(data) {
  var username = data.username;
  var token = data.token;
  $(".nav-link[href='/login.html']").hide();
  $(".nav-link[href='/odjava']").show();
  $("#header-username").text(username);
  $.ajaxSetup({ headers: { Authorization: "Bearer " + token } });
  localStorage.setItem("username", username);
  localStorage.setItem("token", token);
   //spremanje tokena u local storage
}

function signOut(e) {
  if (e) e.preventDefault();
  $(".nav-link[href='/login.html']").show();
  $(".nav-link[href='/odjava']").hide();
  $("#header-username").empty();
  $.ajaxSetup({ headers: { Authorization: "" } });
  localStorage.clear();
  // ciscenje lokalnog storagea
}

$(".nav-link[href='/odjava']").on("click", signOut);

init();