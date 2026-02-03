$(document).ready(function () {
    $("#formone").submit(function (event) {
        event.preventDefault();
        const examnumber = $("#exam-number").val();
        const examyear = $("#exam-year").val();
        const exam = $("#exam").val();
        const name = $("#name").val();
        const center = $("#center").val()
        const subject1 = $("#subject-1").val();
        const grade1 = $("#grade-1").val();
        const subject2 = $("#subject-2").val();
        const grade2 = $("#grade-2").val();
        const subject3 = $("#subject-3").val();
        const grade3 = $("#grade-3").val();
        const subject4 = $("#subject-4").val();
        const grade4 = $("#grade-4").val();
        const subject5 = $("#subject-5").val();
        const grade5 = $("#grade-5").val();
        const subject6 = $("#subject-6").val();
        const grade6 = $("#grade-6").val();
        const subject7 = $("#subject-7").val();
        const grade7 = $("#grade-7").val();
        const subject8 = $("#subject-8").val();
        const grade8 = $("#grade-8").val();
        const subject9 = $("#subject-9").val();
        const grade9 = $("#grade-9").val();


        $(".exam-number1").text(examnumber);
        $(".exam-year1").text(examyear);
        $(".exam1").text(exam);
        $(".name1").text(name);
        $(".center1").text(center);

        $(".subject-1a").text(subject1)
        $(".grade-1a").text(grade1)
        $(".subject-2a").text(subject2)
        $(".grade-2a").text(grade2)
        $(".subject-3a").text(subject3)
        $(".grade-3a").text(grade3)
        $(".subject-4a").text(subject4)
        $(".grade-4a").text(grade4)
        $(".subject-5a").text(subject5)
        $(".grade-5a").text(grade5)
        $(".subject-6a").text(subject6)
        $(".grade-6a").text(grade6)
        $(".subject-7a").text(subject7)
        $(".grade-7a").text(grade7)
        $(".subject-8a").text(subject8)
        $(".grade-8a").text(grade8)
        $(".subject-9a").text(subject9)
        $(".grade-9a").text(grade9)


        $(".section5").show();
    })


















})