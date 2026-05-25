<?php
$_host_name = "localhost";
$_username  = "root";
$_password  = "";
$_database  = "portofolio_2026";


try {
    $config     = mysqli_connect($_host_name, $_username, $_password, $_database) or die("Error config");
} catch (\Throwable $th) {
    echo $th->getMessage();
}
