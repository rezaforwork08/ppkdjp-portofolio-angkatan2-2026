<?php
session_start();
require 'config.php';

// jika email sudah terisi dan password sudah terisi
// jika button di submit
if (isset($_POST['submit'])) {
    $email = mysqli_real_escape_string($config, $_POST['email']);
    $password = $_POST['password'];

    // cari data berdasarkan kondisi email sama dengan email yang di input
    // admin@gmail.com di table ada
    $query = mysqli_query($config, "SELECT * FROM users WHERE email='$email'");

    // jika ada atau sesuai atau ketemu
    if (mysqli_num_rows($query) === 1) {
        // create data dengan assoc
        $user = mysqli_fetch_assoc($query);
        // password_verify(): ngecek password yang di input sama gak kaya yang di hash
        // 12345 : $%%*!(())
        // password_verify($password, $user['password'])
        if (password_verify($password, $user['password'])) {
            $_SESSION['ID_USER'] = $user['id'];
            $_SESSION['FULLNAME'] = $user['name'];
            header("location:home.php");
            exit;
        }
    }
    header("location:index.php?login=failed");
}


?>
<!DOCTYPE html>

<!-- =========================================================
* Sneat - Bootstrap 5 HTML Admin Template - Pro | v1.0.0
==============================================================

* Product Page: https://themeselection.com/products/sneat-bootstrap-html-admin-template/
* Created by: ThemeSelection
* License: You must have a valid license purchased in order to legally use the theme for your project.
* Copyright ThemeSelection (https://themeselection.com)

=========================================================
 -->
<!-- beautify ignore:start -->
<html
    lang="en"
    class="light-style customizer-hide"
    dir="ltr"
    data-theme="theme-default"
    data-assets-path="../assets/"
    data-template="vertical-menu-template-free">

<head>
    <meta charset="utf-8" />
    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0, user-scalable=no, minimum-scale=1.0, maximum-scale=1.0" />

    <title>Login Admin | Portofolio Reza</title>

    <meta name="description" content="" />

    <?php require 'inc/css.php'; ?>


    <!-- Page CSS -->

    <!-- Page -->
    <link rel="stylesheet" href="../assets/assets/vendor/css/pages/page-auth.css" />

</head>

<body>
    <!-- Content -->

    <div class="container-xxl">
        <div class="authentication-wrapper authentication-basic container-p-y">
            <div class="authentication-inner">
                <!-- Register -->
                <div class="card">
                    <div class="card-body">
                        <!-- Logo -->
                        <!-- /Logo -->
                        <h4 class="mb-2">Welcome to Admin Panel!</h4>
                        <p class="mb-4">Please sign-in to your account and start the adventure</p>

                        <form id="formAuthentication" class="mb-3" action="" method="POST">
                            <div class="mb-3">
                                <label for="email" class="form-label">Email or Username</label>
                                <input
                                    type="text"
                                    class="form-control"
                                    id="email"
                                    name="email"
                                    placeholder="Enter your email or username"
                                    autofocus required />
                            </div>
                            <div class="mb-3 form-password-toggle">
                                <div class="d-flex justify-content-between">
                                    <label class="form-label" for="password">Password</label>
                                    <a href="auth-forgot-password-basic.html">
                                        <small>Forgot Password?</small>
                                    </a>
                                </div>
                                <div class="input-group input-group-merge">
                                    <input
                                        type="password"
                                        id="password"
                                        class="form-control"
                                        name="password"
                                        required
                                        placeholder="&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;&#xb7;"
                                        aria-describedby="password" />
                                    <span class="input-group-text cursor-pointer"><i class="bx bx-hide"></i></span>
                                </div>
                            </div>
                            <div class="mb-3">
                                <div class="form-check">
                                    <input class="form-check-input" type="checkbox" id="remember-me" />
                                    <label class="form-check-label" for="remember-me"> Remember Me </label>
                                </div>
                            </div>
                            <div class="mb-3">
                                <button class="btn btn-primary d-grid w-100" type="submit" name="submit">Sign in</button>
                            </div>
                        </form>

                    </div>
                </div>
                <!-- /Register -->
            </div>
        </div>
    </div>

    <!-- / Content -->


    <!-- Core JS -->
    <?php require 'inc/js.php' ?>
</body>

</html>