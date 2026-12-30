/* ============================================================
   BCSL504 Web Technology Lab - Main JavaScript & jQuery File
   Author: Smitha C Naik (4PM24CS152)
   Features:
     1. Fade-in animation on page load
     2. Mobile navbar menu toggle
     3. Dark / Light theme toggle (saved in localStorage)
     4. Print Resume button handler
     5. Contact form validation on contact.html
     6. Graceful fallback if images/photo.jpg is not added yet
   ============================================================ */

$(document).ready(function () {
  // 1. Fade-in effect for main page content
  $(".fade-in").hide().fadeIn(450);

  // 2. Dark / Light Mode Toggle (remember user choice across pages)
  var savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    $("body").addClass("dark-mode");
    $("#theme-toggle").text("Light Mode");
  }

  $("#theme-toggle").on("click", function () {
    $("body").toggleClass("dark-mode");

    if ($("body").hasClass("dark-mode")) {
      localStorage.setItem("theme", "dark");
      $(this).text("Light Mode");
    } else {
      localStorage.setItem("theme", "light");
      $(this).text("Dark Mode");
    }
  });

  // 3. Mobile Hamburger Menu Toggle
  $("#menu-toggle").on("click", function () {
    var $nav = $("#nav-links");
    $nav.slideToggle(200, function () {
      // Keep aria-expanded accurate for accessibility
      var isVisible = $nav.is(":visible");
      $("#menu-toggle").attr("aria-expanded", isVisible);
    });
  });

  // Reset inline display when resizing back to desktop width
  $(window).on("resize", function () {
    if ($(window).width() > 768) {
      $("#nav-links").removeAttr("style");
    }
  });

  // 4. Print Resume Button
  $("#print-btn").on("click", function () {
    window.print();
  });

  // 5. Fallback message if images/photo.jpg has not been placed yet
  $(".profile-photo").on("error", function () {
    $(this).hide();
    $("#photo-fallback").show();
  });

  // 6. Contact Form Validation (Demo Only on contact.html)
  $("#contact-form").on("submit", function (event) {
    event.preventDefault(); // Stop page reload because there is no backend

    // Clear previous errors and status message
    $(".error-msg").text("");
    $("#contact-form input, #contact-form textarea").removeClass("input-error");
    $("#form-status").hide().removeClass("form-success").text("");

    var name = $.trim($("#name").val());
    var email = $.trim($("#email").val());
    var subject = $.trim($("#subject").val());
    var message = $.trim($("#message").val());
    var isValid = true;

    // Validate Name
    if (name.length < 2) {
      $("#name-error").text("Please enter your name (at least 2 characters).");
      $("#name").addClass("input-error");
      isValid = false;
    }

    // Validate Email using a standard pattern
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
      $("#email-error").text("Please enter your email address.");
      $("#email").addClass("input-error");
      isValid = false;
    } else if (!emailPattern.test(email)) {
      $("#email-error").text("Please enter a valid email address.");
      $("#email").addClass("input-error");
      isValid = false;
    }

    // Validate Subject
    if (subject.length < 3) {
      $("#subject-error").text("Please enter a subject (at least 3 characters).");
      $("#subject").addClass("input-error");
      isValid = false;
    }

    // Validate Message
    if (message.length < 10) {
      $("#message-error").text("Please enter a message (at least 10 characters).");
      $("#message").addClass("input-error");
      isValid = false;
    }

    // Show demo confirmation if all fields pass
    if (isValid) {
      $("#form-status")
        .addClass("form-success")
        .text(
          "Validation successful! (Demo only: no backend is connected, so no email was sent.)"
        )
        .fadeIn(300);

      // Clear form inputs after successful demo validation
      $("#contact-form")[0].reset();
    }
  });
});
