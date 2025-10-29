var coursesURL = "https://www.fulek.com/data/api/supit/curriculum-list/hr";
var courseURL = "https://www.fulek.com/data/api/supit/get-curriculum";

var selectedCourses = [];

//dohvacanje svih predmeta uz potreban token
function init() {
  var selectedCourses = [];
  var kolegiji = [];
  $("#courses").show();
  var courses = [];
  $.ajaxSetup({ headers: { Authorization: "Bearer " + localStorage.getItem("token") } });
  $.getJSON(coursesURL, function(data) {
    courses = data.data;
        for (var i = 0; i < courses.length; i++) {
          kolegiji.push(courses[i].kolegij);
        }
      $("#curriculum input").autocomplete({
        source: kolegiji,
        delay: 0,
        select: function(e, ui) {
          var id = courses.find(function(i) { return i.kolegij == ui.item.label; }).id;
          if (selectedCourses.every(function(i) { return i.id != id; })) {
            $.getJSON(courseURL + "/" + id, function(data) {
              addCourse(data.data);

               //$(e.target).val("");
            });
          }
        },
      });
    })
    .fail(function() {
    alert("Greška prilikom dohvaćanja nastavnog plana! Bit ćete odjavljeni.");
    signOut();
  });

//dodavanje predmeta
  function addCourse(course) {
    selectedCourses.push(course);
    updateTotals();
    var $tr = $("<tr><td>" + course.kolegij + "</td><td>" + course.ects + "</td><td>" + course.sati + "</td><td>" + course.predavanja + "</td><td>" + course.vjezbe + "</td><td>" + course.tip + "</td></tr>");
    var $del = $("<td><button class='btn btn-danger'>Obriši</button></td>");
    $del.on("click", function() {
      var index = selectedCourses.indexOf(course);
      if (index > -1) {
        selectedCourses.splice(index, 1);
      }
      updateTotals();
      $tr.remove();
    });
    $("#totals").before($tr.append($del));
  }
  function updateTotals() {
    var vals = ["ects", "sati", "predavanja", "vjezbe"];
    for (var i = 0; i < vals.length; i++) {
      var val = vals[i];
      var total = 0;
      for (var j = 0; j < selectedCourses.length; j++) {
        total += selectedCourses[j][val];
        $("#courses table")[selectedCourses.length ? "show" : "hide"]();
      }
      $("#" + val).text(total);
    }
  }
}


init();